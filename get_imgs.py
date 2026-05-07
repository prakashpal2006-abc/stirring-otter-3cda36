import urllib.request
import urllib.parse
import re
import os

queries = {
    "urea.jpg": "IFFCO Neem Coated Urea bag 45kg",
    "dap.jpg": "DAP fertilizer bag 50kg IFFCO",
    "neem.jpg": "Katra Neem oil bottle agriculture",
    "seed.jpg": "Pusa Basmati rice seed bag 10kg",
    "npk.jpg": "Mahadhan NPK 19 19 19 fertilizer bag",
    "herbicide.jpg": "Bayer Roundup herbicide bottle",
    "coragen.jpg": "FMC Coragen insecticide bottle",
    "zinc.jpg": "Zinc Sulphate agriculture bag"
}

for filename, query in queries.items():
    try:
        url = 'https://html.duckduckgo.com/html/?q=' + urllib.parse.quote(query)
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        links = re.findall(r'src=\"(https://external-content.duckduckgo.com/iu/\?u=.*?)\"', html)
        if links:
            img_url = links[0].replace('&amp;', '&')
            req2 = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req2) as resp:
                with open("public/images/" + filename, "wb") as f:
                    f.write(resp.read())
            print(f"Downloaded {filename}")
    except Exception as e:
        print(f"Failed {filename}: {e}")
