import urllib.request
import os

images = {
    "urea.jpg": "https://agribegri.com/admin/images/product_images/1628165682-nano-urea.jpg",
    "coragen.jpg": "https://agribegri.com/admin/images/product_images/1587802830-coragen.jpg",
    "dap.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/DAP_fertilizer.JPG/800px-DAP_fertilizer.JPG",
    "neem.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Neem_oil.JPG/800px-Neem_oil.JPG",
    "wheat.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Wheat_seeds_2.jpg/800px-Wheat_seeds_2.jpg",
    "roundup.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Roundup_weedkiller.jpg/800px-Roundup_weedkiller.jpg",
    "npk.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/NPK_fertilizer.JPG/800px-NPK_fertilizer.JPG",
    "cotton.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Cotton_seed.jpg/800px-Cotton_seed.jpg"
}

os.makedirs("public/assets", exist_ok=True)
for name, url in images.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            with open("public/assets/" + name, "wb") as f:
                f.write(response.read())
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed {name}: {e}")
