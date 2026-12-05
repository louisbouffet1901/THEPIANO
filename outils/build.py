#!/usr/bin/env python3
"""Empreinte de la version (V12) : écrit version.js et sw.js.

Usage : python3 outils/build.py 12.0   (depuis la racine du dépôt)

- ASSETS (sw.js) : tous les fichiers de la racine, sauf README.md et sw.js, triés, précédés de "./".
  Le dossier outils/ (scripts de construction et de test) n'est pas mis en cache.
- BUILD : « piano- » + 12 caractères de l'empreinte SHA-256 des fichiers mis en cache (version.js exclu, puisqu'il la
  contient). Une nouvelle empreinte = un nouveau cache : l'appli propose « Recharger » quand il est prêt.
"""
import datetime
import hashlib
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

if len(sys.argv) != 2 or not re.fullmatch(r'\d+\.\d+', sys.argv[1]):
    sys.exit('usage : python3 outils/build.py <version, ex. 12.0>')
app_version = sys.argv[1]
built = datetime.date.today().isoformat()

files = sorted(f for f in os.listdir('.') if os.path.isfile(f) and f not in ('README.md', 'sw.js') and not f.startswith('.'))
h = hashlib.sha256()
for f in files:
    if f == 'version.js':
        continue
    h.update(f.encode())
    with open(f, 'rb') as fh:
        h.update(hashlib.sha256(fh.read()).digest())
build = 'piano-' + h.hexdigest()[:12]

with open('version.js', 'w', encoding='utf-8') as fh:
    fh.write('// Généré par outils/build.py — ne pas modifier à la main.\n'
             f"export const APP_VERSION = '{app_version}';\n"
             f"export const BUILD = '{build}';\n"
             f"export const BUILT = '{built}';\n")

sw = open('sw.js', encoding='utf-8').read()
sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{build}';", sw, count=1)
sw = re.sub(r"const BUILT = '[^']*';", f"const BUILT = '{built}';", sw, count=1)
assets = ['./'] + files
sw = re.sub(r'const ASSETS = \[.*?\];', 'const ASSETS = ' + json.dumps(assets, ensure_ascii=False, separators=(',', ':')) + ';', sw, count=1, flags=re.S)
with open('sw.js', 'w', encoding='utf-8') as fh:
    fh.write(sw)

print(f'{app_version} · {build} · {built} · {len(assets)} fichiers en cache')
