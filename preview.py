"""Build a portable, double-click preview from the compiled website."""
import re, base64
from pathlib import Path
root=Path(__file__).resolve().parent
site=root/'dist/client'
assets=site/'assets'
def data(path):
    if not path.exists(): path=site/path.name
    mime={'.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'}[path.suffix]
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
css=next(assets.glob('*.css')).read_text(encoding='utf8')
css=re.sub(r'url\(([^)]+)\)',lambda m:'url('+data(assets/m[1].strip('"\''))+')',css)
js=next(assets.glob('*.js')).read_text(encoding='utf8').replace('./logo.webp',data(site/'logo.webp')).replace('</script','<\\/script')
# La copie hors ligne reste sur le classement local et l'e-mail.
config=(root/'public/config.js').read_text(encoding='utf8')+';window.DMG.aiUrl="";window.DMG.formUrl="";'
html='<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>D&amp;M Green</title><style>'+css+'</style><body><div id="root"></div><script>'+config+'</script><script>'+js+'</script></body></html>'
(root/'OPEN-ME.html').write_text(html,encoding='utf8')
