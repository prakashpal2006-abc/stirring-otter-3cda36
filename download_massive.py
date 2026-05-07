import urllib.request
import re
import os
import urllib.parse

queries = {
    "fert_urea.jpg": "IFFCO Neem Coated Urea 45kg bag",
    "fert_dap.jpg": "IFFCO DAP fertilizer 50kg bag",
    "fert_npk.jpg": "Mahadhan NPK 19 19 19 fertilizer",
    "fert_zinc.jpg": "Zinc Sulphate agriculture bag",
    "fert_npk12.jpg": "IFFCO NPK 12 32 16 fertilizer bag",
    "fert_mop.jpg": "MOP Muriate of Potash fertilizer bag",
    
    "pest_coragen.jpg": "FMC Coragen insecticide bottle",
    "pest_roundup.jpg": "Bayer Roundup herbicide bottle",
    "pest_neem.jpg": "Katra Neem oil bottle agriculture",
    "pest_alika.jpg": "Syngenta Alika insecticide bottle",
    "pest_mida.jpg": "Tata Mida insecticide bottle",
    "pest_phoskill.jpg": "UPL Phoskill insecticide bottle",
    
    "seed_rice.jpg": "Pusa Basmati rice seed bag",
    "seed_corn.jpg": "Pioneer Corn seed bag",
    "seed_cotton.jpg": "Nuziveedu BT Cotton seeds bag",
    "seed_tomato.jpg": "Syngenta Tomato seeds packet",
    "seed_mustard.jpg": "Advanta Mustard seeds bag",
    "seed_wheat.jpg": "Wheat seed bag 10kg agriculture",
    
    "tool_sprayer.jpg": "Agriculture Knapsack Sprayer pump 16L",
    "tool_secateurs.jpg": "Falcon Secateurs pruning shears agriculture",
    "tool_sickle.jpg": "Agriculture hand sickle tool",
    "tool_pump.jpg": "Kisan Kraft water pump 1HP",
    "tool_hoe.jpg": "Agriculture hoe phawda tool",
    "tool_pipe.jpg": "Drip irrigation pipe bundle",
    
    "crop_wheat.jpg": "Wheat grain sack agriculture",
    "crop_rice.jpg": "Basmati Rice grain sack",
    "crop_cotton.jpg": "BT Cotton field agriculture",
    "crop_sugarcane.jpg": "Sugarcane harvest agriculture",
    "crop_onion.jpg": "Red Onion sack mandi",
    "crop_potato.jpg": "Potato sack mandi",
    "crop_tomato.jpg": "Tomato crates mandi",
    "crop_mustard.jpg": "Mustard seeds pile mandi",
    "crop_soybean.jpg": "Soybean seeds sack mandi",
    "crop_chana.jpg": "Chana Dal sack mandi"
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
