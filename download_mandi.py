import urllib.request
import re
import os
import urllib.parse

queries = {
    "mandi_azadpur.jpg": "Azadpur Mandi Delhi crowd",
    "mandi_lasalgaon.jpg": "Lasalgaon Onion Mandi",
    "mandi_khanna.jpg": "Khanna Anaj Mandi Punjab",
    "mandi_unjha.jpg": "Unjha Spice Mandi Gujarat",
    "mandi_vashi.jpg": "Vashi APMC market Mumbai",
    "mandi_ghazipur.jpg": "Ghazipur Sabzi Mandi",
    "mandi_neemuch.jpg": "Neemuch Mandi MP",
    "mandi_ooty.jpg": "Ooty vegetable market",
    "mandi_yeshwantpur.jpg": "Yeshwantpur APMC Mandi",
    "mandi_guntur.jpg": "Guntur Mirchi Yard AP"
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
