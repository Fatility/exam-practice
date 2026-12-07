// Draws each child's app icon: an original cartoon character on their own colour.
// Run from build/: node make_icons.js  (writes ../<kid>/icon-192.png and icon-512.png)
const {chromium}=require('playwright');
const skin='#e7b18c',skinShade='#d99b74',ink='#2a1b14';
const face=(mouth)=>`
 <ellipse cx="256" cy="250" rx="92" ry="102" fill="${skin}"/>
 <ellipse cx="166" cy="258" rx="16" ry="22" fill="${skinShade}"/><ellipse cx="346" cy="258" rx="16" ry="22" fill="${skinShade}"/>
 <ellipse cx="222" cy="258" rx="11" ry="13" fill="${ink}"/><ellipse cx="290" cy="258" rx="11" ry="13" fill="${ink}"/>
 <circle cx="226" cy="253" r="4" fill="#fff"/><circle cx="294" cy="253" r="4" fill="#fff"/>
 <ellipse cx="200" cy="292" rx="14" ry="8" fill="#f08a8a" opacity=".45"/><ellipse cx="312" cy="292" rx="14" ry="8" fill="#f08a8a" opacity=".45"/>
 <path d="M250 272 q6 12 12 0" stroke="${skinShade}" stroke-width="5" fill="none" stroke-linecap="round"/>
 ${mouth}`;
const KIDS={
 falisha:{bg:'#d6336c',svg:`
 <path d="M150 230 Q140 120 256 112 Q372 120 362 230 L372 400 Q330 420 300 380 L212 380 Q182 420 140 400 Z" fill="${ink}"/>
 <path d="M110 512 Q120 380 256 372 Q392 380 402 512 Z" fill="#f2c230"/>
 <rect x="232" y="330" width="48" height="50" fill="${skinShade}"/>
 ${face('<path d="M226 306 Q256 334 286 306 Z" fill="#fff" stroke="#9c3b3b" stroke-width="5" stroke-linejoin="round"/>')}
 <path d="M162 232 Q170 150 256 146 Q300 148 330 175 Q290 170 262 200 Q240 178 200 196 Q176 208 162 232 Z" fill="${ink}"/>
 <path d="M168 196 Q256 120 344 196" stroke="#1e2a4a" stroke-width="16" fill="none" stroke-linecap="round"/>
 <path d="M150 230 Q146 330 176 380 L196 380 Q170 320 172 240 Z M362 230 Q366 330 336 380 L316 380 Q342 320 340 240 Z" fill="${ink}"/>`},
 azlan:{bg:'#1c6fd6',svg:`
 <path d="M110 512 Q120 380 256 372 Q392 380 402 512 Z" fill="#1f6b4f"/>
 <circle cx="256" cy="452" r="34" fill="#fff"/><path d="M234 430 q10 22 0 44 M278 430 q-10 22 0 44" stroke="#d64545" stroke-width="4" fill="none"/>
 <rect x="232" y="330" width="48" height="50" fill="${skinShade}"/>
 ${face('<path d="M232 308 Q256 324 280 308" stroke="#8a3a2e" stroke-width="6" fill="none" stroke-linecap="round"/>')}
 <path d="M160 246 Q150 140 256 132 Q362 140 352 246 Q344 200 330 190 Q300 214 250 206 Q290 196 300 184 Q250 200 200 196 Q176 206 160 246 Z" fill="${ink}"/>`}};
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [slug,k] of Object.entries(KIDS))for(const s of [192,512]){
 await p.setViewportSize({width:s,height:s});
 await p.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 512 512"><rect width="512" height="512" fill="${k.bg}"/><circle cx="256" cy="256" r="200" fill="#fff" opacity=".14"/>${k.svg}</svg></body>`);
 await p.screenshot({path:`../${slug}/icon-${s}.png`});}
await b.close()})();
