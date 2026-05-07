import urllib.request
import re
import os

queries = {
    "urea.jpg": "IFFCO Neem Coated Urea 45kg bag",
    "coragen.jpg": "FMC Coragen insecticide bottle",
    "dap.jpg": "IFFCO DAP fertilizer 50kg bag",
    "neem.jpg": "Katra Neem oil bottle agriculture",
    "wheat.jpg": "Pusa Basmati rice seed bag",
    "npk.jpg": "Mahadhan NPK 19 19 19 fertilizer",
    "roundup.jpg": "Bayer Roundup herbicide bottle",
    "zinc.jpg": "Zinc Sulphate agriculture bag"
}

os.makedirs("public/images", exist_ok=True)
for name, query in queries.items():
    try:
        url = 'https://www.bing.com/images/search?q=' + urllib.parse.quote(query)
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        links = re.findall(r'murl&quot;:&quot;(http[^&]+(?:jpg|jpeg|png))&quot;', html)
        if links:
            for img_url in links:
                try:
                    req2 = urllib.request.Request(img_url, headers={'User-Agent': 'Mozilla/5.0'})
                    with urllib.request.urlopen(req2, timeout=5) as resp:
                        with open("public/images/" + name, "wb") as f:
                            f.write(resp.read())
                    print(f"Downloaded {name}")
                    break
                except:
                    continue
    except Exception as e:
        print(f"Failed {name}: {e}")
