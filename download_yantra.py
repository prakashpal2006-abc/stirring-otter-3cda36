import urllib.request
import re
import os
import urllib.parse

queries = {
    "yantra_mahindra.jpg": "Mahindra 575 DI Tractor agriculture",
    "yantra_drone.jpg": "Agriculture Spraying Drone 10L",
    "yantra_harvester.jpg": "Mini Harvester Combine agriculture",
    "yantra_rotavator.jpg": "Tractor Rotavator agriculture",
    "yantra_johndeere.jpg": "John Deere 5310 Tractor",
    "yantra_seeddrill.jpg": "Seed Drill Machine agriculture",
    "yantra_leveler.jpg": "Laser Land Leveler agriculture",
    "yantra_transplanter.jpg": "Paddy Transplanter machine",
    "yantra_loader.jpg": "Sugarcane Loader tractor attachment",
    "yantra_thresher.jpg": "Multi crop thresher agriculture"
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
