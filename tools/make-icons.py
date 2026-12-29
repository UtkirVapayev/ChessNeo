# Ilova belgisini art.js dagi shakllardan chizadi (playwright kerak)
import json, os, subprocess
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app')
art = json.loads(subprocess.check_output(['node', '-e', "var s=require('fs').readFileSync(process.argv[1],'utf8');var A=new Function(s+';return ART')();console.log(JSON.stringify([A.star(54,54,34),A.body[4]+A.base]))", R + '/assets/art.js']))
def svg(bg, vb): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="100%" height="100%"><style>.ln{{fill:none}}</style>{bg}<path d="{art[0]}" fill="#2E8C94"/><g transform="translate(33.5 32) scale(.41)" fill="#FFFBF2" stroke="#121A3A" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">{art[1]}</g></svg>'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    def shot(html, n, path):
        g = b.new_page(viewport={'width': n, 'height': n}); g.set_content('<body style="margin:0;background:transparent">' + html); g.screenshot(path=path, omit_background=True); g.close()
    shot(svg('', '0 0 108 108'), 432, R + '/res/drawable-xxxhdpi/ic_fg.png')
    for d, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
        shot(svg('<rect x="16" y="16" width="76" height="76" rx="18" fill="#121A3A"/>', '16 16 76 76'), n, f'{R}/res/mipmap-{d}/ic_launcher.png')
    b.close()
