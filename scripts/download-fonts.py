"""One-time asset preparation. Runtime and builds do not contact Google Fonts."""
import re
import urllib.request
from pathlib import Path
root = Path(__file__).resolve().parents[1]
target = root / 'public' / 'fonts'
target.mkdir(parents=True, exist_ok=True)
url = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Montserrat:wght@400;500&family=Pinyon+Script&display=swap'
request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
css = urllib.request.urlopen(request).read().decode()
for i, asset in enumerate(dict.fromkeys(re.findall(r'url\((https[^)]+)\)', css))):
    name = f'font-{i}.' + ('woff2' if '.woff2' in asset else 'ttf')
    (target / name).write_bytes(urllib.request.urlopen(asset).read())
    css = css.replace(asset, '/fonts/' + name)
(root / 'src' / 'app' / 'fonts.css').write_text(css, encoding='utf-8')
print('Self-hosted fonts saved.')
