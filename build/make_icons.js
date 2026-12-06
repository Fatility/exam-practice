const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [slug,col,L] of [['falisha','#d6336c','F'],['azlan','#1c6fd6','A']])for(const s of [192,512]){
 await p.setViewportSize({width:s,height:s});
 await p.setContent(`<body style="margin:0;width:${s}px;height:${s}px;background:${col};display:grid;place-items:center;font-family:Arial Black,Arial,sans-serif;color:#fff"><div style="position:relative;width:60%;height:60%;display:grid;place-items:center"><div style="position:absolute;inset:0;border-radius:22%;background:#ffd84d"></div><span style="position:relative;font-weight:900;font-size:${s*.36}px;color:${col}">${L}</span><span style="position:absolute;right:-6%;bottom:-8%;font-weight:900;font-size:${s*.15}px;background:#fff;color:${col};border-radius:50%;width:${s*.22}px;height:${s*.22}px;display:grid;place-items:center">✓</span></div></body>`);
 await p.screenshot({path:`../${slug}/icon-${s}.png`});}
await b.close()})();
