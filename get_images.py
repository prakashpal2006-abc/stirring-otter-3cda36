import urllib.request
import re

urls = {
    "urea": "https://www.bighaat.com/products/iffco-nano-urea-liquid",
    "dap": "https://www.bighaat.com/products/mahadhan-bensulf-super-fast-fertilizer",
    "neem": "https://www.bighaat.com/products/katra-neem-oil-10000-ppm",
    "coragen": "https://www.bighaat.com/products/fmc-coragen-insecticide",
    "seed": "https://www.bighaat.com/products/pioneer-p3302-mustard-seeds",
    "npk": "https://www.bighaat.com/products/aries-agromin-max-fertilizer",
    "herbicide": "https://www.bighaat.com/products/bayer-roundup-herbicide",
    "cotton": "https://www.bighaat.com/products/rashi-neo-bg-ii-cotton-seeds"
}

for name, url in urls.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        match = re.search(r'property="og:image" content="(.*?)"', html)
        if match:
            print(f"{name}: {match.group(1)}")
    except Exception as e:
        print(f"{name}: Failed")
