import urllib.request
import re
import json
import time

keywords = ["abstract", "landscape", "stars", "geometry", "ocean", "nature", "dream", "surreal", "cityscape", "clouds", "fractal", "nebula", "scenery", "flowers", "forest", "mountains", "space", "water", "cyberpunk", "art", "painting", "sculpture", "ancient", "future"]
urls = set()

print("Starting to fetch...")
for kw in keywords:
    for page in range(1, 4):
        try:
            url = f"https://cn.bing.com/images/search?q={kw}&first={(page-1)*35+1}"
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            html = urllib.request.urlopen(req).read().decode('utf-8')
            found = re.findall(r'https://tse[1-4][^\s"\'&<>]*id=OIP\.[A-Za-z0-9_-]+', html)
            for f in found:
                urls.add(f)
            print(f"Keyword: {kw}, Page: {page}, Total distinct URLs: {len(urls)}")
            if len(urls) >= 2000:
                break
        except Exception as e:
            print("Error:", e)
        time.sleep(0.5)
    if len(urls) >= 2000:
        break

url_list = list(urls)[:2000]
print(f"Collected {len(url_list)} URLs.")

with open('image_pool.js', 'w', encoding='utf-8') as f:
    f.write("const BING_IMAGE_POOL = ")
    json.dump(url_list, f)
    f.write(";\n")
print("Done.")
