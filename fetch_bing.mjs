import https from 'https';
import fs from 'fs';

const keywords = ["abstract", "landscape", "stars", "geometry", "ocean", "nature", "dream", "surreal", "cityscape", "clouds", "fractal", "nebula", "scenery", "flowers", "forest", "mountains", "space", "water", "cyberpunk", "art", "painting", "sculpture", "ancient", "future"];
const urls = new Set();

const fetchPage = (url) => new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve(data));
    }).on('error', reject);
});

async function main() {
    console.log("Starting to fetch...");
    for (const kw of keywords) {
        for (let page = 1; page <= 4; page++) {
            try {
                const url = `https://cn.bing.com/images/search?q=${kw}&first=${(page - 1) * 35 + 1}`;
                const html = await fetchPage(url);
                const regex = /https:\/\/tse[1-4][^\s"'&<>]*id=OIP\.[A-Za-z0-9_-]+/g;
                let match;
                while ((match = regex.exec(html)) !== null) {
                    urls.add(match[0]);
                }
                console.log(`Keyword: ${kw}, Page: ${page}, Total distinct URLs: ${urls.size}`);
                if (urls.size >= 2000) break;
            } catch (e) {
                console.error("Error:", e);
            }
            await new Promise(r => setTimeout(r, 500));
        }
        if (urls.size >= 2000) break;
    }

    const urlList = Array.from(urls).slice(0, 2000);
    console.log(`Collected ${urlList.length} URLs.`);
    
    fs.writeFileSync('image_pool.js', 'const BING_IMAGE_POOL = ' + JSON.stringify(urlList) + ';\n');
    console.log("Done.");
}

main();
