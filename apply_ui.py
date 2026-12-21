#!/usr/bin/env python3
"""Install or remove the additive UI layer in a local copy of c2crs."""
import argparse, pathlib, shutil, sys
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('repo', type=pathlib.Path, help='directory containing index.html and data.js')
p.add_argument('--remove', action='store_true', help='remove only the two injected tags')
a=p.parse_args()
root=a.repo.resolve(); target=root/'index.html'
if not target.is_file() or not (root/'data.js').is_file(): sys.exit('Missing index.html or data.js in repository directory')
css=b'<!-- C2CRS UI PRO CSS -->\n<link rel="stylesheet" href="ui-pro.css">\n'
js=b'<!-- C2CRS UI PRO JS -->\n<script src="ui-pro.js"></script>\n'
raw=target.read_bytes(); nl=b'\r\n' if b'\r\n' in raw else b'\n'; css=css.replace(b'\n',nl);js=js.replace(b'\n',nl)
if a.remove:
    target.write_bytes(raw.replace(css,b'').replace(js,b'')); print('UI tags removed. Asset files are left in place.');sys.exit(0)
for marker in (b'function showPerson(',b'function render(',b'id="pic"',b'id="pinfo"',b'function draw('):
    if marker not in raw: sys.exit('Incompatible source: '+marker.decode())
if (css in raw)!=(js in raw):sys.exit('Partial installation detected. Restore original tags before installing.')
if css not in raw:
    if raw.count(b'</head>')!=1 or raw.count(b'</body>')!=1:sys.exit('Unexpected HTML structure; no files changed.')
    backup=root/'index.before-ui-pro.html'
    if not backup.exists():shutil.copy2(target,backup)
    out=raw.replace(b'</head>',css+b'</head>').replace(b'</body>',js+b'</body>')
    assert out.replace(css,b'').replace(js,b'')==raw
    target.write_bytes(out)
for name in ('ui-pro.css','ui-pro.js'):
    src=pathlib.Path(__file__).resolve().parent/name; dst=root/name
    if src.resolve()!=dst.resolve():shutil.copy2(src,dst)
print('Installed. data.js unchanged. Publish index.html, ui-pro.css, ui-pro.js only.')
