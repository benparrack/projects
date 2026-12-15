#!/usr/bin/env python3
"""Builds data/puzzles.json from the Lichess puzzle database (CC0).

Run: curl -O https://database.lichess.org/lichess_db_puzzle.csv.zst
     zstd -dc lichess_db_puzzle.csv.zst | python3 tools/build_puzzles.py > data/puzzles.json
Keeps well-tested, popular puzzles: up to PER_BUCKET per 50-point rating band, then tops up thin themes.
"""
import csv, hashlib, json, sys
from collections import defaultdict

PER_BUCKET, THEME_MIN = 160, 120
SKIP = {'long', 'short', 'veryLong', 'oneMove', 'master', 'masterVsMaster', 'superGM', 'mix', 'playerGames'}
buckets, by_theme = defaultdict(list), defaultdict(list)
for row in csv.DictReader(sys.stdin):
    if int(row['Popularity']) < 80 or int(row['NbPlays']) < 600 or int(row['RatingDeviation']) > 90:
        continue
    r = int(row['Rating'])
    if not 400 <= r < 3000:
        continue
    themes = [t for t in row['Themes'].split() if t not in SKIP]
    # Stable pseudo-random order, so a rebuild picks the same puzzles.
    key = hashlib.md5(row['PuzzleId'].encode()).hexdigest()
    p = (key, row['PuzzleId'], row['FEN'], row['Moves'], r, ' '.join(themes))
    b = r // 50
    if len(buckets[b]) < PER_BUCKET * 3:
        buckets[b].append(p)
    for t in themes:
        if len(by_theme[t]) < THEME_MIN * 3:
            by_theme[t].append(p)

chosen = {}
for b in buckets.values():
    for p in sorted(b)[:PER_BUCKET]:
        chosen[p[1]] = p
count = defaultdict(int)
for p in chosen.values():
    for t in p[5].split():
        count[t] += 1
for t, ps in by_theme.items():
    for p in sorted(ps):
        if count[t] >= THEME_MIN:
            break
        if p[1] not in chosen:
            chosen[p[1]] = p
            for t2 in p[5].split():
                count[t2] += 1
out = sorted(chosen.values(), key=lambda p: p[4])
json.dump([[p[1], p[2], p[3], p[4], p[5]] for p in out], sys.stdout, separators=(',', ':'))
print(f'{len(out)} puzzles, {len(count)} themes', file=sys.stderr)
print(' '.join(f'{t}:{n}' for t, n in sorted(count.items(), key=lambda x: -x[1])), file=sys.stderr)
