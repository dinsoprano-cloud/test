import re
import os

target_files = [
    'about.html',
    'consultation.html',
    'contacts.html',
    'faq.html',
    'news.html',
    'partners.html',
    'reports.html'
]

# 1. Read index.html to extract source blocks
with open('index.html', 'r', encoding='utf-8') as f:
    index_html = f.read()

def get_block(name, text):
    # e.g. finding <!-- TOPBAR --> ... <!-- HEADER -->
    # Actually, we can use regex
    pattern = rf"(<!-- ══════════════ {name} ══════════════ -->.*?)(?=<!-- ══════════════|$|<main>)"
    match = re.search(pattern, text, re.DOTALL | re.IGNORECASE)
    if match:
        return match.group(1).strip()
    # Alternate simple fallback logic if exact comments missing in old ones
    return ""

topbar_src = get_block('TOPBAR', index_html)
header_src = get_block('HEADER', index_html)
mobile_nav_src = get_block('MOBILE NAV', index_html)
footer_src = get_block('FOOTER', index_html)

for filename in target_files:
    if not os.path.exists(filename):
        continue
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Simple regex replacing for the entire blocks if the target has them
    # Because target files might have minified HTML, we replace from <div class="topbar" to <!-- HEADER -->
    # Actually, replacing using robust regex:
    content = re.sub(r'<div class="topbar".*?(?=<!-- HEADER|<!-- ══════════════ HEADER)', topbar_src + '\n\n  ', content, flags=re.DOTALL)
    
    content = re.sub(r'<header class="header.*?(?=<!-- MOBILE NAV|<!-- ══════════════ MOBILE NAV|<div class="mobile-nav)', header_src + '\n\n  ', content, flags=re.DOTALL)
    
    content = re.sub(r'<div class="mobile-nav.*?(?=<!-- MAIN|<main|<!-- ══════════════ MAIN)', mobile_nav_src + '\n\n  ', content, flags=re.DOTALL)
    
    content = re.sub(r'<footer class="footer".*?(?=<!-- JS|<!-- ══════════════ JS|</body)', footer_src + '\n\n  ', content, flags=re.DOTALL)

    # Now fix the active links logic
    # First, strip active state from home link
    content = content.replace('nav__link--active" aria-current="page"', 'nav__link"')
    content = content.replace('nav__link--active"', 'nav__link"')

    # Inject it to the current filename
    # e.g., href="./about.html" class="nav__link" -> href="./about.html" class="nav__link nav__link--active" aria-current="page"
    link_search = f'href="./{filename}" class="nav__link"'
    link_replace = f'href="./{filename}" class="nav__link nav__link--active" aria-current="page"'
    content = content.replace(link_search, link_replace)

    # For mobile nav which doesn't have aria-current normally in this code, we just add active class or keep it same.
    # Actually, mobile nav links in index.html don't have an active class.

    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)

print("Sync complete.")
