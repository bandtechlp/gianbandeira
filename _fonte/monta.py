"""Monta as páginas do site: python3 _fonte/monta.py
Cada arquivo de _fonte/paginas tem: linha 1 título, linha 2 descrição, resto conteúdo.
O topo e o rodapé ficam aqui e valem para todas. Produtos: catalogo.js"""
import pathlib
R=pathlib.Path(__file__).parent; S=R.parent
IC={'insta':'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/><circle cx="17.300" cy="6.700" r=".6"/>','busca':'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>','carrinho':'<path d="M2 3h3l3 12h11l3-9H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>','zap':'<path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.5z"/><path d="M8.5 9c0 3.500 3 6.500 6.500 6.500l1-2-2.200-1-1 .9c-1-.4-1.800-1.200-2.200-2.200l.9-1-1-2.200z"/>','arte':'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="m14 6 4 4"/>','certo':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>','envio':'<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="6.500" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>','doc':'<path d="M6 2h9l4 4v16H6z"/><path d="M9 11h7M9 15h7"/>','pc':'<path d="M3 4h18v12H3zM8 21h8M12 16v5"/>','imp':'<path d="M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7z"/>','ant':'<path d="m15 5-7 7 7 7"/>','prox':'<path d="m9 5 7 7-7 7"/>'}
def ic(n): return f'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">{IC[n]}</svg>'
ZAP='https://wa.me/5599991351548?text=Ol%C3%A1%2C%20Giancarlos!%20Vi%20seu%20site%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.'
MENU=[('defensio.html','Defensio'),('loja.html?c=plaquinhas','Plaquinhas'),('loja.html?c=trofeus','Troféus'),('bandtech.html#grafica','Gráfica'),('bandtech.html#ti','Informática'),('bandtech.html#documentos','Documentos'),('bandtech.html#games','Games')]
def topo(cur):
  m=''.join(f'<a href="{h}"{" aria-current=\"page\"" if h==cur else ""}>{t}</a>' for h,t in MENU)
  return f'''<div class="aviso"><div class="f"><span>Você aprova a arte antes de pagar</span><span class="so">Envio para todo o Brasil</span></div></div>
<header>
<div class="f l1"><a class="marca" href="./" aria-label="BandTech, início">Band<span>Tech</span></a>
<form class="busca" action="loja.html" role="search"><input name="q" type="search" aria-label="O que você procura?" placeholder="O que você procura?" maxlength="60" required><button aria-label="Buscar">{ic('busca')}</button></form>
<div class="acoes"><a href="{ZAP}" target="_blank" rel="noopener">{ic('zap')}<span class="t">WhatsApp</span></a><a href="pedido.html">{ic('carrinho')}<span class="t">Carrinho</span><span data-conta hidden></span></a></div></div>
<nav class="menu" aria-label="Categorias"><div class="f">{m}</div></nav>
</header>'''
RODAPE=f'''<footer id="contato"><div class="f"><div class="g4">
<div><h2>Atendimento</h2><p>Fale comigo pelo WhatsApp:</p><a class="zap" href="{ZAP}" target="_blank" rel="noopener">(99) 99135-1548</a></div>
<div><h2>Loja</h2><ul><li><a href="loja.html?c=plaquinhas">Plaquinhas</a></li><li><a href="loja.html?c=trofeus">Troféus</a></li><li><a href="bandtech.html">Serviços BandTech</a></li><li><a href="pedido.html">Carrinho</a></li></ul></div>
<div><h2>Redes</h2><ul><li><a href="https://www.instagram.com/bandtechlp" data-goatcounter-click="clique-site-instagram-bandtech" data-goatcounter-title="Botão Instagram BandTech no site" target="_blank" rel="noopener">Instagram BandTech</a></li><li><a href="https://www.instagram.com/lojadefensiolp/" data-goatcounter-click="clique-site-instagram-defensio" data-goatcounter-title="Botão Instagram Defensio no site" target="_blank" rel="noopener">Instagram Defensio</a></li><li><a href="https://www.tiktok.com/@gianbandeira" target="_blank" rel="noopener">TikTok</a></li><li><a href="https://www.facebook.com/share/1EVhBVPXzF/" target="_blank" rel="noopener">Facebook</a></li></ul></div>
<div><h2>Defensio</h2><address>Rua São João, nº 496, Rodoviária<br>Lago da Pedra, MA<br>CEP 65715-000</address><ul><li><a href="defensio.html">Conhecer a Defensio</a></li><li><a href="sobre.html">Quem atende você</a></li></ul></div>
</div><p class="fimzinho">© 2026 BandTech Soluções Digitais. Lago da Pedra, MA.</p></div></footer>'''
for p in sorted((R/'paginas').glob('*.html')):
  t,d,b=p.read_text().split('\n',2)
  for k in IC: b=b.replace('{{'+k+'}}',ic(k))
  (S/p.name).write_text(f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title>
<meta name="description" content="{d}">
<meta name="theme-color" content="#12140d">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<link rel="stylesheet" href="estilo.css">
<link rel="stylesheet" href="loja.css">
<script data-goatcounter="https://bandtechlp.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</head>
<body>
{topo(p.name)}
<main>
{b.strip()}
</main>
{RODAPE}
<script src="catalogo.js"></script>
<script src="loja.js"></script>
</body>
</html>
''')
