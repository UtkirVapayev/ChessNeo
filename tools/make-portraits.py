# Qahramon portretlarini va bosh rasmni 3D modellardan chizadi (playwright kerak)
import base64, os
from playwright.sync_api import sync_playwright
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'assets')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    g = b.new_page(); g.goto('file://' + os.path.abspath(A) + '/index.html')
    def save(n, js): open(f'{A}/img/{n}.webp', 'wb').write(base64.b64decode(g.evaluate(js).split(',')[1]))
    for t in range(1, 7):
        for c in (1, -1): save(f'p{t}{"w" if c > 0 else "b"}', f'Living.portrait({t},{c},280,280)')
    for k in g.evaluate('Living.skins'):
        save(f'trio-{k}', f'Living.portrait(0,1,400,300,"trio","{k}")')
        if k != 'firuza':
            for t in range(1, 7):
                for c in (1, -1): save(f'{k}-p{t}{"w" if c > 0 else "b"}', f'Living.portrait({t},{c},220,220,false,"{k}")')
    save('set-qahramon', 'Living.portrait(0,1,420,280,"trio","firuza")')
    for k in g.evaluate('Living.sets'):
        save(f'set-{k}', f'Living.portrait(0,1,420,280,"set","{k}")')
        save(f'hero-{k}', f'Living.portrait(0,1,1200,560,true,"{k}")')
        for t in range(1, 7):
            for c in (1, -1): save(f'{k}-p{t}{"w" if c > 0 else "b"}', f'Living.portrait({t},{c},220,220,false,"{k}")')
    save('hero', 'Living.portrait(0,1,1200,560,true)'); b.close()
