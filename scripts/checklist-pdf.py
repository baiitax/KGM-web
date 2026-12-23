"""Rebuild public/downloads/saudi-entry-checklist-{en,fr,ar}.pdf from the running site.

Usage: npm run build && npm run start, then: python3 scripts/checklist-pdf.py [base-url]
Needs: pip install playwright && playwright install chromium
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
out = pathlib.Path(__file__).parent.parent / "public/downloads"
out.mkdir(parents=True, exist_ok=True)
CSS = """
@page{size:A4;margin:16mm 16mm 14mm}
body>*{display:none}#sheet{display:block!important;color:#0d131f;background:#fff;font-size:10pt;line-height:1.5}
#sheet .top{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5pt solid #c5a059;padding-bottom:4mm}
#sheet img{height:13mm;width:auto}#sheet h1{font-size:21pt;margin:7mm 0 2mm}#sheet .in{color:#475569;max-width:150mm}
#sheet .g{columns:2;column-gap:10mm;margin-top:6mm}#sheet section{break-inside:avoid;margin-bottom:6mm}
#sheet h2{font-size:12pt;color:#735823;border-bottom:.5pt solid #c5a059;padding-bottom:1.5mm;margin-bottom:2.5mm}
#sheet li{display:flex;gap:2.5mm;margin-bottom:1.8mm}#sheet li:before{content:"";flex:none;width:3.4mm;height:3.4mm;margin-top:.7mm;border:.8pt solid #0d131f;border-radius:.5mm}
#sheet footer{display:block!important;border-top:.5pt solid #c5a059;padding-top:3mm;margin-top:2mm;font-size:9pt;color:#475569}
"""
JS = """() => {
  const s = document.querySelector('#checklist'), q = (e) => e.textContent;
  const groups = [...s.querySelectorAll('ol > li')].map((g) => `<section><h2>${q(g.querySelector('h3'))}</h2><ul>${[...g.querySelectorAll('li')].map((x) => `<li><span>${q(x)}</span></li>`).join('')}</ul></section>`).join('');
  const d = document.createElement('div'); d.id = 'sheet';
  d.innerHTML = `<div class="top"><img src="/images/logo.png"><bdi dir="ltr">RC 1539036 · MISA 24926271382</bdi></div><h1>${q(s.querySelector('h2'))}</h1><p class="in">${q(s.querySelector('h2 + p'))}</p><div class="g">${groups}</div><footer><bdi dir="ltr">+966 566 630 610 · Info@kgmlimited.com · kgmlimited.com</bdi></footer>`;
  document.body.append(d);
}"""
with sync_playwright() as p:
    page = p.chromium.launch().new_page()
    for lang in ("en", "fr", "ar"):
        page.goto(f"{base}/{lang}/saudi-consultancy", wait_until="networkidle")
        page.evaluate(JS)
        page.add_style_tag(content=CSS)
        page.wait_for_timeout(300)
        page.pdf(path=str(out / f"saudi-entry-checklist-{lang}.pdf"), prefer_css_page_size=True, print_background=True)
        print("wrote", lang)
