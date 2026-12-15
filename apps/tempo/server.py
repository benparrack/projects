#!/usr/bin/env python3
"""Tempo: serves the page and keeps your training history in one JSON file.

Run: python3 server.py   (PORT=5220 by default, data in ~/.local/share/tempo/state.json, one backup a day)
"""
import json, os, shutil, time
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

HERE = Path(__file__).resolve().parent
PORT = int(os.environ.get('PORT', '5220'))
DATA = Path(os.environ.get('TEMPO_DATA', Path.home() / '.local/share/tempo'))
STATE, BACKUPS = DATA / 'state.json', DATA / 'backups'


def read_state():
    return json.loads(STATE.read_text()) if STATE.exists() else None


def write_state(new):
    DATA.mkdir(parents=True, exist_ok=True)
    if STATE.exists():  # one backup per day, last 30 kept
        BACKUPS.mkdir(exist_ok=True)
        day = BACKUPS / f'state-{time.strftime("%Y-%m-%d")}.json'
        if not day.exists():
            shutil.copy2(STATE, day)
            for old in sorted(BACKUPS.glob('state-*.json'))[:-30]:
                old.unlink()
    tmp = STATE.with_suffix('.tmp')
    tmp.write_text(json.dumps(new, ensure_ascii=False, separators=(',', ':')))
    os.replace(tmp, STATE)


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.wasm': 'application/wasm', '.js': 'text/javascript', '.mjs': 'text/javascript'}

    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(HERE), **k)

    def log_message(self, *a):
        pass

    def end_headers(self):
        # The engine and data files are big and never change between versions of a file name; the app's own code does.
        big = self.path.startswith('/vendor/') or self.path.startswith('/data/')
        self.send_header('Cache-Control', 'max-age=86400' if big else 'no-store')
        super().end_headers()

    def reply(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def same_origin(self):
        # Writes only from this page, never from some other site the browser has open.
        return self.headers.get('Origin') in (f'http://127.0.0.1:{PORT}', f'http://localhost:{PORT}')

    def do_GET(self):
        if self.path == '/api/state':
            return self.reply(200, {'state': read_state()})
        return super().do_GET()

    def do_PUT(self):
        if self.path != '/api/state' or not self.same_origin():
            return self.reply(403, {'error': 'forbidden'})
        try:
            n = int(self.headers.get('Content-Length') or 0)
            if n > 30_000_000:
                raise ValueError('too large')
            new = json.loads(self.rfile.read(n) or b'null')
            if not isinstance(new, dict) or not isinstance(new.get('rev'), int) or not isinstance(new.get('puzzle'), dict):
                raise ValueError('not a Tempo state')
        except ValueError as e:
            return self.reply(400, {'error': str(e)})
        cur = read_state()
        # Another window saved since this one loaded: refuse, so neither silently overwrites the other.
        if cur and cur.get('rev', 0) != new['rev']:
            return self.reply(409, {'error': 'changed elsewhere', 'state': cur})
        new['rev'] += 1
        write_state(new)
        return self.reply(200, {'rev': new['rev']})


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
