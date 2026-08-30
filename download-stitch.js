const fs = require('fs');
const path = require('path');
const https = require('https');

const screens = [
  {
    id: '2277eb2facf240068bc03b9d7ae25186',
    name: 's18_station_intelligence',
    img: 'https://lh3.googleusercontent.com/aida/AEtjO1V7hYfuOJ9RKplzRWkJwyiLYwC3_1D6CZ84HIi0X_CA5vYTbIS_JHY3avLohN7LHizbsPBAkl3rq9U9-urU-UbJEUtzpELXsYnDABeGL0STC9QGFxZOcBO11i8g9e36xkxuWPWAqlXn_NkytA7nQmnxgw5zHWkq_PW8BgYXiuQwgAbmZ7wnKA--l2TaAxikaUi3zXqKgnvftUuO0qDjrmXtJykolg-pU2Kt-p5W5HOIuZWWVfwqHFH10Q',
    html: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzAwMDY1YTNlOGM0NTc2ZDQwMWI0ZTQ0Yzg5MzUzYzI0EgsSBxCqtubjmgcYAZIBIgoKcHJvamVjdF9pZBIUQhI0NjU4ODI0NTM0MDk4ODg3ODk&filename=&opi=89354086'
  },
  {
    id: '1423ad26fcc14d98a79499a572e45495',
    name: 'overview_command_center',
    img: 'https://lh3.googleusercontent.com/aida/AEtjO1W2K8nm2hLzI2gfVJqyzofLa-b9UdOdJEbPhz8e6hq1r_yGKT2fd7bR4rHb-ZbS9U8X5k-icsmzU386Spza59DHRd537iGbctMhLxEX40psOndCMEoZcA7Rq-bYK2StGJw5DflT_z849QPU1LALWxhxzDwf8LXrt2aYg_5DIKhMnw2eti5wsuMCfZP-Du1QOjHCAwjxxBhFD9UciHyugeDqoWRc0kLrcXF51sLzSXL_CLQfMbVIzjmXZw',
    html: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzAwMDY1YTM2Y2JhNDFhMzUwMmQzY2I2NmQ3MWQzOTE2EgsSBxCqtubjmgcYAZIBIgoKcHJvamVjdF9pZBIUQhI0NjU4ODI0NTM0MDk4ODg3ODk&filename=&opi=89354086'
  },
  {
    id: 'f9492aa49b114d55a1e04d14cd4c616e',
    name: 'defect_intelligence',
    img: 'https://lh3.googleusercontent.com/aida/AEtjO1WFFeGxDsa1OsKg0KVRSdEaE5uj-rykgL9xQ1rV4Px8md8gJgLZenX2C-l8md_nLxpnryLo5kFem3KMegqcvUcROM3lzv2K6njgG6aGVY-oTwNBWTlRPWVf5RC1DkxjV5XQT-k-eVQsOpINCGT3cE3ImlXVYwDf57ovyVZH5zWW133Ev2n-zLuISRa6KXMmBfT4m9WzcK6l9ZQICwBSoOyZnke4Uk5NmCbopzrBLNyXCP6I1WrJPEv6',
    html: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzAwMDY1YTM2Y2FlOTM3MjkwN2M0ZTA1OWVjMDhiYWM3EgsSBxCqtubjmgcYAZIBIgoKcHJvamVjdF9pZBIUQhI0NjU4ODI0NTM0MDk4ODg3ODk&filename=&opi=89354086'
  },
  {
    id: 'fe5c15dc7ee24816bb79a076cc79a02c',
    name: 'simulation_control_center',
    img: 'https://lh3.googleusercontent.com/aida/AEtjO1UMj6lAKhiZNDYuIn6q57kUNOHD83AQcm6WaoYbj_GCo2ocQy7TofRN7mSjBENrxe6J5D1ZhoK-NOIxN3RElLXk-YxyX4NZOVghGlPzz9AR-dbgIPh9NOEZSF57DJxTS4L1IJJBgK7wfDgr3VxJBBz1c9Gq3HOnd-fIzFMFqssVAyL4lGJpphuL8SIoR4GT2avgAcVb9iEcTvGClPFA0zSHVlWMn1Pd0KIKu7o3wrxCTqffhBRQO9qBVQ',
    html: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzAwMDY1YTM2Y2EwOGU4NDgwNzNhYzU5MDBkMDI5YThlEgsSBxCqtubjmgcYAZIBIgoKcHJvamVjdF9pZBIUQhI0NjU4ODI0NTM0MDk4ODg3ODk&filename=&opi=89354086'
  },
  {
    id: '4a5abc8ef3e842878f7dee29234e7c54',
    name: 'recommendations',
    img: 'https://lh3.googleusercontent.com/aida/AEtjO1XIDdfZ9bcVbnnoRMW0encjqCgWnEwclXft62CNqtzmG3b7MKDWDd1ejGSnTXLVvRpXfxZTtQIoTyLPAf2fPIG8UlhyIthgvrdxUyIRevAwYIbtRjfGRHYboQpLYHOkoChN5WKfds8uX3KqdS3i1PLnAOZ3UDx55YSC4jUSdbbESKczqbgOmVjBzWra2E0jNM-NK3YRqh6V4gCDdW5H7X3el-DmqSkfgBcHArxAPra0w0WeoJUzj9KK',
    html: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzAwMDY1YTM2Y2EzNTI4MzYwN2M0YzE1ZWNmMGFlYzMwEgsSBxCqtubjmgcYAZIBIgoKcHJvamVjdF9pZBIUQhI0NjU4ODI0NTM0MDk4ODg3ODk&filename=&opi=89354086'
  },
  {
    id: '7d39c7cdab4a41ee8e7bf5afcfdd015b',
    name: 'line_twin_digital_factory',
    img: 'https://lh3.googleusercontent.com/aida/AEtjO1XpGSr-FldIa0nmPJ_kZg3DeGKdZPxyHUwpiRnXh3eRFHxksxC8jZumvo_hOricHjKJHljDTDNokD0aZbWcx296MEPClhzP34hSkqB-FeD9PFIX8h6dU0euQouENJQYKtfIhovqrOx5Ihvh9a4cfudRR0VGWRbpzGGhFPj2HzhOs-Gaj2agQzx2qUHmNjlUpiFo7HdFL-ZAvUfcwpy8UOqNWm9YCGE4lfJtdrDj6OkrfMraq29nTyQo',
    html: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzAwMDY1YTM2Y2FkMmVjYWIwNzc5ODRmNGMxMmM0NjA4EgsSBxCqtubjmgcYAZIBIgoKcHJvamVjdF9pZBIUQhI0NjU4ODI0NTM0MDk4ODg3ODk&filename=&opi=89354086'
  },
  {
    id: '2d082a919a7047d0b881d4cbc02b68bc',
    name: 'root_cause_analysis',
    img: 'https://lh3.googleusercontent.com/aida/AEtjO1X6ESY9PW_LfDh7Hj1qpSkPTRUEIusVf4CPWo9mK4of-6brEFA5atYT5V8v9w0fLFeKEMMkBskwVMVJoNh03GAOKYl13KBoxtKAYiIs7lGFu7ShKc1L3EZXUDApErS5erv7-8vW0BaXlNMM6CGmEGOStuZvpTLBog7uBx5Nu4ps1gFvZn9jReJo-LueUHf6zUU-L5ktFHHHBmZ8nf6Dib_RUzp7fm62vkVTg3oxaQWoWwGNpjQDKUDH3A',
    html: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzAwMDY1YTNjNTkxNmM4YTIwMmQzY2I2NmQ3MWQzOTE2EgsSBxCqtubjmgcYAZIBIgoKcHJvamVjdF9pZBIUQhI0NjU4ODI0NTM0MDk4ODg3ODk&filename=&opi=89354086'
  }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const getUrl = (targetUrl) => {
      https.get(targetUrl, (response) => {
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          getUrl(response.headers.location);
          return;
        }
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download ${targetUrl}, status: ${response.statusCode}`));
          return;
        }
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    };
    getUrl(url);
  });
}

async function run() {
  for (const s of screens) {
    console.log(`Downloading ${s.name}...`);
    const imgPath = path.join(__dirname, 'stitch-reference', 'screenshots', `${s.name}.png`);
    const htmlPath = path.join(__dirname, 'stitch-reference', 'html', `${s.name}.html`);
    await download(s.img, imgPath);
    await download(s.html, htmlPath);
    console.log(`Saved ${s.name}`);
  }
  console.log('Finished downloading all Stitch reference screens!');
}

run().catch(console.error);
