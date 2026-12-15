#!/usr/bin/env python3
"""Pursuits: serves the page, keeps the state in one JSON file, and opens the other project apps.

Run: python3 server.py   (PORT=5210 by default, data in ~/.local/share/pursuits/state.json)
"""
import json, os, re, shlex, shutil, subprocess, time
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

HERE = Path(__file__).resolve().parent
PORT = int(os.environ.get('PORT', '5210'))
DATA = Path(os.environ.get('PURSUITS_DATA', Path.home() / '.local/share/pursuits'))
STATE, BACKUPS = DATA / 'state.json', DATA / 'backups'
APPS_DIR = Path(os.environ.get('PURSUITS_APPS', Path.home() / '.local/share/applications'))
# The only things the page may open: app id -> launcher. A path (#/...) is passed on as APP_PATH (see app-launch).
LAUNCHERS = {
    'atlas': 'flags.desktop', 'crux': 'crux.desktop', 'backpack': 'backpack.desktop', 'daily': 'daily-learning.desktop',
    'limber': 'limber.desktop', 'internship': 'internship-bot.desktop', 'waveform': 'waveform14.desktop',
    'gameterminal': 'game-terminal.desktop', 'skills': 'skills.desktop', 'tempo': 'tempo.desktop',
}
SAFE_PATH = re.compile(r'^#/[\w/-]{0,80}$')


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
    tmp.write_text(json.dumps(new, ensure_ascii=False, indent=1))
    os.replace(tmp, STATE)


def launch(app, path=''):
    exec_line = next((l[5:] for l in (APPS_DIR / LAUNCHERS[app]).read_text().splitlines() if l.startswith('Exec=')), None)
    if not exec_line:
        raise ValueError('launcher has no Exec line')
    args = [a for a in shlex.split(exec_line) if not re.fullmatch(r'%[a-zA-Z]', a)]
    env = {**os.environ, 'APP_PATH': path} if path else os.environ
    subprocess.Popen(args, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(HERE), **k)

    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def reply(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def body(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n > 5_000_000:
            raise ValueError('too large')
        return json.loads(self.rfile.read(n) or b'null')

    def same_origin(self):
        # Writes and launches only from this page, never from some other site the browser has open.
        return self.headers.get('Origin') in (f'http://127.0.0.1:{PORT}', f'http://localhost:{PORT}')

    def do_GET(self):
        if self.path == '/api/state':
            return self.reply(200, {'state': read_state()})
        if self.path == '/skills-data.js':  # the Skills catalog's list, so goals can link to a guide
            src = HERE.parent / 'skills' / 'skills.js'
            body = src.read_bytes() if src.exists() else b'window.SKILLS = [];'
            self.send_response(200)
            self.send_header('Content-Type', 'text/javascript')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            return self.wfile.write(body)
        return super().do_GET()

    def do_PUT(self):
        if self.path != '/api/state' or not self.same_origin():
            return self.reply(403, {'error': 'forbidden'})
        try:
            new = self.body()
            if not isinstance(new, dict) or not isinstance(new.get('goals'), list) or not isinstance(new.get('rev'), int):
                raise ValueError('not a Pursuits state')
        except ValueError as e:
            return self.reply(400, {'error': str(e)})
        cur = read_state()
        # Another window saved since this one loaded: refuse, so neither silently overwrites the other.
        if cur and cur.get('rev', 0) != new['rev']:
            return self.reply(409, {'error': 'changed elsewhere', 'state': cur})
        new['rev'] += 1
        write_state(new)
        return self.reply(200, {'rev': new['rev']})

    def do_POST(self):
        if self.path != '/api/launch' or not self.same_origin():
            return self.reply(403, {'error': 'forbidden'})
        try:
            req = self.body()
            app, path = req.get('app'), req.get('path') or ''
            if app not in LAUNCHERS or (path and not SAFE_PATH.match(path)):
                raise ValueError('unknown app')
            launch(app, path)
        except (ValueError, OSError, AttributeError) as e:
            return self.reply(400, {'error': str(e)})
        return self.reply(200, {'ok': True})


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
