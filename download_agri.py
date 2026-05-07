import urllib.request
import re
import os

queries = {
    "dap.jpg": "dap-fertilizer",
    "seed.jpg": "wheat-seeds",
    "roundup.jpg": "roundup-herbicide",
    "npk.jpg": "npk-19-19-19",
    "zinc.jpg": "zinc-sulphate",
    "cotton.jpg": "cotton-seeds"
}

os.makedirs("public/assets", exist_ok=True)
for name, query in queries.items():
    try:
        req = urllib.request.Request(f'https://agribegri.com/search.php?q={query}', headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        urls = re.findall(r'https://agribegri.com/admin/images/product_images/[^\"]+\.jpg', html)
        if urls:
            with urllib.request.urlopen(urllib.request.Request(urls[0], headers={'User-Agent': 'Mozilla/5.0'})) as response:
                with open("public/assets/" + name, "wb") as f:
                    f.write(response.read())
            print(f"Downloaded {name} from {urls[0]}")
        else:
            print(f"No image found for {query}")
    except Exception as e:
        print(f"Failed {name}: {e}")
