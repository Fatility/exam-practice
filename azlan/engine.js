const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const fmt=n=>n.toLocaleString('en-US');
const fr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);if(n>d){const w=Math.floor(n/d);return w+' '+(n-w*d)+'/'+d}return n+'/'+d};
const fd=h=>(h/100).toFixed(2).replace(/\.?0+$/,'');
// Difficulty: LV is 0 (Easy), 1 (Medium) or 2 (Hard); L(easy,medium,hard) picks the value for the current level.
let LV=1;const L=(a,b,c)=>[a,b,c][LV];
const NAMES=['Ali','Sara','Hamza','Ayesha','Zain','Fatima','Usman','Hira'];
function mk(topic,q,ans,wrongs,why,f){
  f=f||(x=>typeof x==='number'?fmt(x):String(x));
  const A=f(ans),seen=new Set([A]),opts=[A];
  for(const w of wrongs){if(opts.length===4)break;if(typeof w==='number'&&(w<0||!Number.isFinite(w)||!Number.isInteger(w)))continue;const s=f(w);if(!seen.has(s)){seen.add(s);opts.push(s)}}
  for(let k=1;opts.length<4&&typeof ans==='number'&&k<60;k++)for(const c of [ans+k,ans-k]){if(c<0||opts.length===4)continue;const s=f(c);if(!seen.has(s)){seen.add(s);opts.push(s)}}
  return {topic,q,a:A,opts:shuffle(opts),why};
}
const tm=m=>{m=((m%720)+720)%720;const h=Math.floor(m/60)||12;return h+':'+String(m%60).padStart(2,'0')};
const N=x=>x<0?'−'+(-x):fmt(x);
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const SVG=(vb,body)=>`<svg viewBox="${vb}" role="img" aria-hidden="true" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto">${body}</svg>`;
const angSvg=a=>{const cx=110,cy=120,R=95,r2=26,rad=a*Math.PI/180,x=cx+R*Math.cos(rad),y=cy-R*Math.sin(rad),ax=cx+r2*Math.cos(rad),ay=cy-r2*Math.sin(rad),h=a>180?240:140;
  const arc=a===90?`<path d="M${cx+18} ${cy}V${cy-18}H${cx}" fill="none" stroke="var(--k)" stroke-width="3"/>`:`<path d="M${cx+r2} ${cy}A${r2} ${r2} 0 ${a>180?1:0} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="var(--k)" stroke-width="3"/>`;
  return SVG(`0 0 260 ${h}`,`<g stroke="currentColor" stroke-width="4" stroke-linecap="round"><line x1="${cx}" y1="${cy}" x2="${cx+R+30}" y2="${cy}"/><line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/></g>${arc}<circle cx="${cx}" cy="${cy}" r="5" fill="currentColor"/>`)};
const ATYPES=[['Acute angle','less than 90°',()=>r(10,85)],['Right angle','exactly 90°',()=>90],['Obtuse angle','more than 90° but less than 180°',()=>r(95,175)],['Straight angle','exactly 180°',()=>180],['Reflex angle','more than 180° but less than 360°',()=>r(190,350)],['Full angle','exactly 360° (a full turn)',()=>360]];
const PROPS=[['Even',n=>n%2===0],['Multiple of 3',n=>n%3===0],['Multiple of 5',n=>n%5===0],['Square number',n=>Number.isInteger(Math.sqrt(n))],['Prime',isPrime],['More than 30',n=>n>30],['Multiple of 4',n=>n%4===0]];
const an=t=>(/^[AEIOU]/.test(t)?'An ':'A ')+t.toLowerCase();
const notL=s=>'Not '+s[0].toLowerCase()+s.slice(1);
const SQ=[1,4,9,16,25,36,49,64,81,100,121,144],TRI=[1,3,6,10,15,21,28,36,45,55,66,78];
const ORD=['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th','11th','12th'];
const G5={
 'Types of angles':()=>{const v=r(0,2),i=r(0,5),[t,d,g]=ATYPES[i],others=shuffle(ATYPES.filter((_,j)=>j!==i).map(x=>x[0]));
  if(v===0){const a=g();return mk('Types of angles',`An angle measures ${a}°. What type of angle is it?`,t,others,`${an(t)} is ${d}.`)}
  if(v===1)return mk('Types of angles',`An angle that is ${d} is called a…`,t,others,`Definition: ${an(t).toLowerCase()} is ${d}.`);
  const j=[0,1,2,4][r(0,3)],[t2,d2,g2]=ATYPES[j],a=g2(),q=mk('Types of angles','What type of angle is shown?',t2,shuffle(ATYPES.filter((_,k)=>k!==j).map(x=>x[0])),`The marked angle is ${d2}, so it is ${an(t2).toLowerCase()}.`);q.svg=angSvg(a);return q},
 'Measuring angles':()=>{const a=L(r(2,17)*10,r(3,34)*5,r(3,34)*5),ty=a<90?'acute (less than 90°)':a>90?'obtuse (between 90° and 180°)':'a right angle';
  const w=shuffle([180-a,a+30,a-30,a+45,a-45,a+60,a-60,...(LV===2?[a+10,a-10,a+15,a-15,a+20,a-20]:[])]).filter(x=>x>=5&&x<=175&&Math.abs(x-a)>=L(30,20,10));
  const q=mk('Measuring angles','Estimate the size of the marked angle.',a,w,`The angle is ${ty}, so it is about ${a}°. With a protractor, put the centre on the corner and read the scale that starts at 0° on the flat arm${a!==90?`; reading the other scale would wrongly give ${180-a}°`:''}.`,x=>x+'°');q.svg=angSvg(a);return q},
 'Angles on a line':()=>{const v=r(0,2);
  if(v===0){const a=r(25,155),t=180-a;return mk('Angles on a line',`Two angles sit together on a straight line. One is ${a}°. What is the other?`,t,[360-a,Math.abs(90-a),t+10,t-10],`Angles on a straight line add up to 180°. 180 − ${a} = ${t}°.`,x=>x+'°')}
  if(v===1){const a=r(60,150),b=r(60,150),t=360-a-b;return mk('Angles on a line',`Three angles meet around a point. Two of them are ${a}° and ${b}°. What is the third?`,t,[180-a-b+360>0?Math.abs(180-a-b):t+20,t+10,t-10,a+b],`Angles around a point add up to 360° (a full turn). 360 − ${a} − ${b} = ${t}°.`,x=>x+'°')}
  const a=r(15,75),t=90-a;return mk('Angles on a line',`A right angle is split into two parts. One part is ${a}°. What is the other part?`,t,[180-a,t+10,t-10,a],`A right angle is 90°. 90 − ${a} = ${t}°.`,x=>x+'°')},
 'Number sequences':()=>{const v=r(0,3);
  if(v===3){const s=r(2,9),st=L(r(2,4),r(3,7),r(6,12)),t=[0,1,2,3,4].map(i=>s-i*st).filter((_,i)=>i<5);
   return mk('Number sequences',`Count back in ${st}s: ${t.slice(0,3).map(N).join(', ')}, ?, …  What is the next number?`,N(t[3]),[N(Math.abs(t[3])),N(t[3]+1),N(t[3]-1),N(t[3]-st)],`Keep subtracting ${st}: ${N(t[2])} − ${st} = ${N(t[3])}. Counting past zero gives negative numbers.`)}
  const up=Math.random()<.6,st=L(r(2,5),r(2,12),r(7,25)),s=up?r(1,60):r(5*st+5,5*st+90),t=[0,1,2,3,4,5].map(i=>s+(up?1:-1)*i*st),rule=(up?'Add ':'Subtract ')+st;
  if(v===0)return mk('Number sequences',`What comes next? ${t.slice(0,4).map(fmt).join(', ')}, ?`,t[4],[t[4]+(up?st:-st),t[3],t[4]+1,t[4]-1],`The rule is: ${rule.toLowerCase()} each time. ${fmt(t[3])} ${up?'+':'−'} ${st} = ${fmt(t[4])}.`);
  if(v===1)return mk('Number sequences',`Find the missing number: ${fmt(t[0])}, ${fmt(t[1])}, ?, ${fmt(t[3])}, ${fmt(t[4])}`,t[2],[t[2]+1,t[2]-1,t[2]+(up?st:-st),t[1]+1],`The terms go ${up?'up':'down'} by ${st}. ${fmt(t[1])} ${up?'+':'−'} ${st} = ${fmt(t[2])}.`);
  return mk('Number sequences',`What is the term-to-term rule? ${t.slice(0,5).map(fmt).join(', ')}, …`,rule,[(up?'Subtract ':'Add ')+st,(up?'Add ':'Subtract ')+(st+1),(up?'Add ':'Subtract ')+(st-1),'Multiply by 2'],`Each term is ${st} ${up?'more':'less'} than the one before, so the rule is: ${rule.toLowerCase()}.`)},
 'Square and triangular numbers':()=>{const v=r(0,3);
  if(v===0){const s=pick(SQ.slice(1,10));return mk('Square and triangular numbers','Which of these is a square number?',s,shuffle([s+1,s-1,s+2,pick([15,21,28,45,55])]),`${s} = ${Math.sqrt(s)} × ${Math.sqrt(s)}, so it is a square number.`)}
  if(v===1){const t=pick([3,6,10,15,21,28,45,55]);return mk('Square and triangular numbers','Which of these is a triangular number?',t,shuffle([t+1,t-1,t+2,t+4]),`Triangular numbers are 1, 3, 6, 10, 15, 21, 28, 36, 45, 55… (add 2, then 3, then 4, and so on). ${t} is one of them.`)}
  if(v===2){const n=r(3,12),s=n*n;return mk('Square and triangular numbers',`What is the ${ORD[n-1]} square number?`,s,[n*2,(n+1)*(n+1),(n-1)*(n-1),n+n+1],`The ${ORD[n-1]} square number is ${n} × ${n} = ${s}.`)}
  const k=r(4,8),nx=TRI[k];return mk('Square and triangular numbers',`What is the next triangular number? ${TRI.slice(0,k).join(', ')}, ?`,nx,[nx+1,nx-1,TRI[k-1]+k,TRI[k-1]*2],`The gaps grow by 1 each time. ${TRI[k-1]} + ${k+1} = ${nx}.`)},
 'Place value':()=>{const v=r(0,2);
  if(v===0){const n=r(100000,999999),ds=String(n).split('').map(Number),nm=['hundred thousands','ten thousands','thousands','hundreds','tens','ones'],pv=[100000,10000,1000,100,10,1];let i;do{i=r(0,5)}while(ds[i]===0);const d=ds[i];
   return mk('Place value',`In ${fmt(n)}, what is the value of the digit in the ${nm[i]} place?`,d*pv[i],shuffle(pv.filter((_,j)=>j!==i).map(p=>d*p)),`The digit is ${d} in the ${nm[i]} place, so its value is ${d} × ${fmt(pv[i])} = ${fmt(d*pv[i])}.`)}
  if(v===1){const w=r(11,99),t=r(1,9),h=r(1,9),isT=Math.random()<.5,d=isT?t:h,s=`${w}.${t}${h}`;
   return mk('Place value',`In ${s}, what is the value of the digit ${d} in the ${isT?'tenths':'hundredths'} place?`,isT?`0.${t}`:`0.0${h}`,[String(d),isT?`0.0${t}`:`0.${h}`,`${d}0`,isT?`${t}00`:`0.00${h}`],`The ${isT?'first':'second'} digit after the decimal point is ${isT?'tenths':'hundredths'}, so ${d} is worth ${isT?`0.${t}`:`0.0${h}`}.`)}
  const a=r(1,9),b=r(1,9),c=r(1,9),d=r(1,9),n=a*10000+b*1000+c*10+d;
  return mk('Place value',`What is ${fmt(a*10000)} + ${fmt(b*1000)} + ${c*10} + ${d}?`,n,[a*10000+b*1000+c*100+d*10,a*1000+b*100+c*10+d,a*100000+b*10000+c*10+d],`There are no hundreds, so put 0 in the hundreds place: ${fmt(n)}.`)},
 'Rounding':()=>{const n=r(1001,9998),P=[[10,'ten'],[100,'hundred'],[1000,'thousand']],[p,nm]=pick(P),rd=x=>Math.round(n/x)*x,a=rd(p),fl=Math.floor(n/p)*p,ce=Math.ceil(n/p)*p;
  return mk('Rounding',`Round ${fmt(n)} to the nearest ${nm}.`,a,[fl===a?ce:fl,...P.filter(x=>x[0]!==p).map(x=>rd(x[0])),a+p],`Look at the digit to the right of the ${nm}s place. 5 or more rounds up; less than 5 rounds down. ${fmt(n)} → ${fmt(a)}.`)},
 'Estimation':()=>{const v=r(0,2),r100=x=>Math.round(x/100)*100,r10=x=>Math.round(x/10)*10,r1k=x=>Math.round(x/1000)*1000;
  if(v===0){let a,b;do{a=r(112,888);b=r(112,788)}while(a%100===50||b%100===50);const e=r100(a)+r100(b);return mk('Estimation',`Estimate ${a} + ${b} by rounding each number to the nearest hundred.`,e,[a+b,e+100,e-100,e+200],`${a} ≈ ${r100(a)} and ${b} ≈ ${r100(b)}. ${r100(a)} + ${r100(b)} = ${fmt(e)}.`)}
  if(v===1){let a;do{a=r(21,98)}while(a%10===5||a%10===0);const b=r(3,9),e=r10(a)*b;return mk('Estimation',`Which is the best estimate of ${a} × ${b}?`,`${r10(a)} × ${b} = ${fmt(e)}`,[`${r10(a)+10} × ${b} = ${fmt((r10(a)+10)*b)}`,`${r10(a)-10} × ${b} = ${fmt((r10(a)-10)*b)}`,`${a} + ${b} = ${a+b}`,`${r10(a)} + ${b} = ${r10(a)+b}`],`Round ${a} to ${r10(a)}, then multiply: ${r10(a)} × ${b} = ${fmt(e)}. The exact answer is ${fmt(a*b)}, which is close.`)}
  let a,b;do{a=r(5100,9800);b=r(1100,4800)}while(a%1000===500||b%1000===500||r1k(a)<=r1k(b));const e=r1k(a)-r1k(b);return mk('Estimation',`Estimate ${fmt(a)} − ${fmt(b)} by rounding to the nearest thousand.`,e,[a-b,e+1000,e-1000,r1k(a)+r1k(b)],`${fmt(a)} ≈ ${fmt(r1k(a))} and ${fmt(b)} ≈ ${fmt(r1k(b))}. ${fmt(r1k(a))} − ${fmt(r1k(b))} = ${fmt(e)}.`)},
 'Types of numbers':()=>{const v=r(0,4),PR=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71],OC=[9,15,21,25,27,33,35,39,45,49,51,57,63,65,69,77,81,87,91];
  if(v===0){const p=pick(PR.slice(3));return mk('Types of numbers','Which of these numbers is prime?',p,shuffle(OC).slice(0,4),`${p} has exactly two factors: 1 and ${p}. The others can be divided by another number (e.g. ${pick(OC)}).`)}
  if(v===1){const c=pick(OC);let f=3;while(c%f)f+=2;return mk('Types of numbers','Which of these numbers is composite?',c,shuffle(PR.slice(3)).slice(0,4),`${c} = ${f} × ${c/f}, so it has more than two factors. It is composite.`)}
  if(v===2){const o=r(100,4999)*2+1;return mk('Types of numbers','Which of these numbers is odd?',o,[o+1,o-1,o+3,o-3],`A number is odd if its ones digit is 1, 3, 5, 7 or 9. ${fmt(o)} ends in ${o%10}.`)}
  if(v===3){const D=[['A number with exactly two factors, 1 and itself, is a…','Prime number'],['A number with more than two factors is a…','Composite number'],['A number made by multiplying a whole number by itself is a…','Square number'],['A number that can be divided by 2 exactly is an…','Even number'],['A number that leaves 1 left over when divided by 2 is an…','Odd number']],[q,a]=pick(D);
   return mk('Types of numbers',q,a,shuffle(D.map(x=>x[1]).filter(x=>x!==a)),`Definition: ${q.replace('…',' '+a.toLowerCase())}.`)}
  return mk('Types of numbers','The number 1 is…','Neither prime nor composite',['A prime number','A composite number','An even number'],'1 has only one factor (itself). A prime needs exactly two factors, so 1 is neither prime nor composite.')},
 'Venn and Carroll diagrams':()=>{let i,j;do{i=r(0,6);j=r(0,6)}while(i===j||[i,j].sort().join()==='0,6'||[i,j].sort().join()==='0,4');const [n1,f1]=PROPS[i],[n2,f2]=PROPS[j],n=r(2,60),A=f1(n),B=f2(n);
  const ph=x=>x.startsWith('Multiple')||x.startsWith('Square')?'a '+x.toLowerCase():x.toLowerCase(),said=`${n} is ${A?'':'not '}${ph(n1)} and ${B?'':'not '}${ph(n2)}`;const T='font-size="14" fill="currentColor" font-family="Nunito,sans-serif"';
  if(Math.random()<.5){const reg=A&&B?'B':A?'A':B?'C':'D';
   const q=mk('Venn and Carroll diagrams',`In which region of the Venn diagram does ${n} go?`,reg,['A','B','C','D'].filter(x=>x!==reg),`${said}, so it goes in region ${reg}${reg==='B'?' (the overlap)':reg==='D'?' (outside both circles)':''}.`);
   q.svg=SVG('0 0 320 200',`<rect x="6" y="6" width="308" height="188" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="125" cy="112" r="68" fill="var(--f)" fill-opacity=".14" stroke="var(--f)" stroke-width="3"/><circle cx="195" cy="112" r="68" fill="var(--a)" fill-opacity=".14" stroke="var(--a)" stroke-width="3"/><text x="88" y="30" text-anchor="middle" font-weight="800" ${T}>${n1}</text><text x="232" y="30" text-anchor="middle" font-weight="800" ${T}>${n2}</text><g font-size="22" font-weight="800" text-anchor="middle" fill="currentColor" font-family="Nunito,sans-serif"><text x="92" y="120">A</text><text x="160" y="120">B</text><text x="228" y="120">C</text><text x="28" y="182">D</text></g>`);return q}
  const reg=A?(B?'A':'B'):(B?'C':'D');
  const q=mk('Venn and Carroll diagrams',`In which box of the Carroll diagram does ${n} go?`,reg,['A','B','C','D'].filter(x=>x!==reg),`${said}, so it goes in box ${reg}.`);
  q.svg=SVG('0 0 380 170',`<g stroke="currentColor" stroke-width="2" fill="none"><rect x="140" y="50" width="240" height="118"/><line x1="140" y1="109" x2="380" y2="109"/><line x1="260" y1="50" x2="260" y2="168"/></g><text x="200" y="38" text-anchor="middle" font-weight="800" ${T}>${n2}</text><text x="320" y="38" text-anchor="middle" font-weight="800" ${T}>${notL(n2)}</text><text x="132" y="85" text-anchor="end" font-weight="800" ${T}>${n1}</text><text x="132" y="144" text-anchor="end" font-weight="800" ${T}>${notL(n1)}</text><g font-size="22" font-weight="800" text-anchor="middle" fill="currentColor" font-family="Nunito,sans-serif"><text x="200" y="87">A</text><text x="320" y="87">B</text><text x="200" y="146">C</text><text x="320" y="146">D</text></g>`);return q},
 'Tables (2 to 12)':()=>{const v=r(0,2),a=L(r(2,6),r(2,12),r(6,12)),b=L(pick([2,3,4,5,10]),pick([6,7,8,9,11,12,r(2,12)]),pick([7,8,9,11,12])),c=a*b;
  if(v===0)return mk('Tables (2 to 12)',`${a} × ${b} = ?`,c,[a*(b+1),a*(b-1),(a+1)*b,c+2],`From the ${b} times table: ${a} × ${b} = ${c}.`);
  if(v===1)return mk('Tables (2 to 12)',`? × ${b} = ${c}`,a,[a+1,a-1,b,a+2],`${c} ÷ ${b} = ${a}, so ${a} × ${b} = ${c}.`);
  return mk('Tables (2 to 12)',`${c} ÷ ${b} = ?`,a,[a+1,a-1,a+2,b],`${b} × ${a} = ${c}, so ${c} ÷ ${b} = ${a}.`)},
 'Mental maths':()=>{const v=r(0,4);
  if(v===0){const a=L(r(11,49),r(26,99),r(126,499));return mk('Mental maths',`Double ${a}.`,2*a,[2*a+10,2*a-10,a+2,2*a+1],`Double the tens and the ones: ${a-a%10} × 2 = ${2*(a-a%10)}, ${a%10} × 2 = ${2*(a%10)}. Total ${2*a}.`)}
  if(v===1){const a=L(r(11,49)*2,r(56,499)*2,r(251,999)*2);return mk('Mental maths',`What is half of ${a}?`,a/2,[a/2+10,a/2-10,a*2,a/2+5],`Half of ${a} is ${a/2}, because ${a/2} + ${a/2} = ${a}.`)}
  if(v===2){const a=r(12,99),m=pick([10,100,1000]);return mk('Mental maths',`${a} × ${fmt(m)} = ?`,a*m,[a*m/10,a*m*10,a+m,a*m/100],`Multiplying by ${fmt(m)} shifts every digit ${String(m).length-1} place${m>10?'s':''} left: ${fmt(a*m)}.`)}
  if(v===3){const a=r(23,78),b=L(pick([9,19]),pick([19,29,39,49,59]),pick([99,199,299]));return mk('Mental maths',`${a} + ${b} = ?`,a+b,[a+b+1,a+b-1,a+b+10,a+b-10],`Add ${b+1}, then take 1 away: ${a} + ${b+1} = ${a+b+1}, minus 1 = ${a+b}.`)}
  const a=r(21,95)*10,b=pick([99,98,199,49]);return mk('Mental maths',`${a} − ${b} = ?`,a-b,[a-b-1,a-b+1,a-b+10,a-b-10],`Take away ${b+(b%10===9?1:2)}, then add back ${b%10===9?1:2}: ${a-b}.`)},
 'Word problems':()=>{const nm=pick(NAMES),v=r(0,4);
  if(v===0){const p=r(6,12),k=r(4,9);return mk('Word problems',`Crayons come in packs of ${p}. ${nm} buys ${k} packs. How many crayons is that?`,p*k,[p+k,p*k+p,p*k-k,p*(k+1)],`${k} packs × ${p} crayons = ${p*k} crayons.`)}
  if(v===1){const s=r(5,20),st=pick([5,10,15]),d=r(5,8),a=s+(d-1)*st;return mk('Word problems',`${nm} saves Rs ${s} on day 1, Rs ${s+st} on day 2 and Rs ${s+2*st} on day 3. The pattern continues. How much does ${nm} save on day ${d}?`,a,[a+st,a-st,s*d,s+d*st],`The amount goes up by ${st} each day. Day ${d} = ${s} + ${d-1} × ${st} = Rs ${a}.`,x=>'Rs '+fmt(x))}
  if(v===2){const t=r(2,9),f=r(t+2,t+9),a=t-f;return mk('Word problems',`The temperature at night is ${t}°C. It falls by ${f}°C. What is the new temperature?`,N(a)+'°C',[N(-a)+'°C',N(t+f)+'°C',N(a+1)+'°C',N(a-1)+'°C'],`Count back ${f} from ${t}: down ${t} reaches 0, then ${f-t} more gives ${N(a)}°C.`)}
  if(v===3){const p=r(45,145),k=r(2,3),tot=p*k,ch=500-tot;return mk('Word problems',`${nm} buys ${k} books at Rs ${p} each and pays with a Rs 500 note. How much change does ${nm} get?`,ch,[500-p,tot,ch+10,ch-10],`Cost: ${k} × ${p} = Rs ${tot}. Change: 500 − ${tot} = Rs ${ch}.`,x=>'Rs '+fmt(x))}
  const n=r(1201,8799),rd=Math.round(n/100)*100;return mk('Word problems',`A school library has ${fmt(n)} books. About how many books is that, to the nearest hundred?`,rd,[Math.round(n/1000)*1000,Math.round(n/10)*10,rd+100,rd-100],`The tens digit is ${Math.floor(n/10)%10}, so ${fmt(n)} rounds ${Math.floor(n/10)%10>=5?'up':'down'} to ${fmt(rd)}.`)}
};
const dotsSvg=(ro,co)=>{const s=26,w=co*s+20,h=ro*s+20;let d='';for(let i=0;i<ro;i++)for(let j=0;j<co;j++)d+=`<circle cx="${20+j*s}" cy="${20+i*s}" r="9" fill="var(--k)"/>`;return SVG(`0 0 ${w+6} ${h+6}`,d).replace('max-width:440px','max-width:'+Math.min(440,(w+6)*1.6)+'px')};
const barSvg=(bars,n,k)=>{const W=300,h=46,g=16;let d='',left=k;for(let b=0;b<bars;b++){const y=6+b*(h+g);for(let i=0;i<n;i++){const on=left>0;left-=on?1:0;d+=`<rect x="${6+i*W/n}" y="${y}" width="${W/n}" height="${h}" fill="${on?'var(--k)':'none'}" fill-opacity="${on?.85:0}" stroke="currentColor" stroke-width="2.5"/>`}}return SVG(`0 0 312 ${bars*(h+g)-g+12}`,d)};
const pieSvg=(n,k)=>{const cx=90,cy=90,R=80;let d='';for(let i=0;i<n;i++){const a1=-Math.PI/2+i*2*Math.PI/n,a2=a1+2*Math.PI/n,x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1),x2=cx+R*Math.cos(a2),y2=cy+R*Math.sin(a2);d+=`<path d="M${cx} ${cy}L${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${i<k?'var(--k)':'none'}" fill-opacity=".85" stroke="currentColor" stroke-width="2.5"/>`}return SVG('0 0 180 180',d).replace('max-width:440px','max-width:220px')};
const clockSvg=(h,m)=>{const c=100;let d=`<circle cx="${c}" cy="${c}" r="92" fill="var(--bg)" stroke="currentColor" stroke-width="4"/>`;for(let i=0;i<60;i++){const a=i*Math.PI/30,L=i%5?6:12;d+=`<line x1="${(c+88*Math.sin(a)).toFixed(1)}" y1="${(c-88*Math.cos(a)).toFixed(1)}" x2="${(c+(88-L)*Math.sin(a)).toFixed(1)}" y2="${(c-(88-L)*Math.cos(a)).toFixed(1)}" stroke="currentColor" stroke-width="${i%5?1.5:3}"/>`}
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;d+=`<text x="${(c+64*Math.sin(a)).toFixed(1)}" y="${(c-64*Math.cos(a)+7).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor" font-family="Nunito,sans-serif">${i}</text>`}
  const ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30;d+=`<line x1="${c}" y1="${c}" x2="${(c+44*Math.sin(ha)).toFixed(1)}" y2="${(c-44*Math.cos(ha)).toFixed(1)}" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${(c+72*Math.sin(ma)).toFixed(1)}" y2="${(c-72*Math.cos(ma)).toFixed(1)}" stroke="var(--k)" stroke-width="5" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="6" fill="currentColor"/>`;
  return SVG('0 0 200 200',d).replace('max-width:440px','max-width:240px')};
const hm=(h,m)=>h+':'+String(m).padStart(2,'0');
const nxt=h=>h%12+1;
const words=(h,m)=>m===0?`${h} o'clock`:m===15?`quarter past ${h}`:m===30?`half past ${h}`:m===45?`quarter to ${nxt(h)}`:m<30?`${m} minutes past ${h}`:`${60-m} minutes to ${nxt(h)}`;
const EQ=[[1,2],[1,3],[1,4],[2,3],[3,4],[1,5]];
const G3={
 'Multiplication and division':()=>{const v=r(0,3);
  if(v===0){const ro=r(2,5),co=r(3,8),q=mk('Multiplication and division','Which number sentence matches this array?',`${ro} × ${co} = ${ro*co}`,[`${ro} + ${co} = ${ro+co}`,`${ro} × ${co} = ${ro*co+ro}`,`${ro} × ${co+1} = ${ro*(co+1)}`,`${ro*co} ÷ ${ro} = ${ro}`],`There are ${ro} rows with ${co} dots in each row. ${ro} × ${co} = ${ro*co}.`);q.svg=dotsSvg(ro,co);return q}
  const a=L(r(2,5),r(2,10),r(5,10)),b=L(r(2,5),r(2,10),r(5,10)),c=a*b;
  if(v===1)return mk('Multiplication and division',`${a} × ${b} = ${c}. Which division fact is also true?`,`${c} ÷ ${b} = ${a}`,[`${c} ÷ ${a} = ${c}`,`${a} ÷ ${b} = ${c}`,`${c} × ${b} = ${a}`,`${c} ÷ ${b} = ${b}`].filter(x=>x!==`${c} ÷ ${b} = ${a}`),`Division undoes multiplication. If ${a} × ${b} = ${c}, then ${c} ÷ ${b} = ${a} and ${c} ÷ ${a} = ${b}.`);
  if(v===2)return mk('Multiplication and division',`${c} ÷ ? = ${a}`,b,[b+1,b-1,c-a,a],`${a} × ${b} = ${c}, so ${c} ÷ ${b} = ${a}.`);
  const t=r(2,9);return mk('Multiplication and division',`${t} × 10 = ?`,t*10,[t+10,t*100,t,t*10+1],`Multiplying by 10 moves the digit one place to the left and puts 0 in the ones place: ${t*10}.`)},
 '2, 4 and 8 times tables':()=>{const v=r(0,3),n=L(r(2,5),r(2,10),r(6,12));
  if(v===0)return mk('2, 4 and 8 times tables',`2 × ${n} = ${2*n}. Double it to find 4 × ${n}. What is 4 × ${n}?`,4*n,[2*n+2,4*n+4,3*n,4*n-4],`4 is double 2, so 4 × ${n} is double ${2*n} = ${4*n}.`);
  if(v===1)return mk('2, 4 and 8 times tables',`4 × ${n} = ${4*n}. Double it to find 8 × ${n}. What is 8 × ${n}?`,8*n,[4*n+4,8*n+8,8*n-8,6*n],`8 is double 4, so 8 × ${n} is double ${4*n} = ${8*n}.`);
  if(v===2){const t=pick([2,4,8]);return mk('2, 4 and 8 times tables',`${t} × ${n} = ?`,t*n,[t*(n+1),t*(n-1),t+n,t*n+2],`Count in ${t}s ${n} times: ${t} × ${n} = ${t*n}.`)}
  return mk('2, 4 and 8 times tables',`Which is double 4 × ${n}?`,`8 × ${n}`,[`6 × ${n}`,`4 × ${n*2+1}`,`2 × ${n}`,`4 × ${n+2}`],`Doubling 4 gives 8, so double 4 × ${n} is 8 × ${n} = ${8*n}.`)},
 '3, 6 and 9 times tables':()=>{const v=r(0,3),n=L(r(2,5),r(2,10),r(6,12));
  if(v===0)return mk('3, 6 and 9 times tables',`3 × ${n} = ${3*n}. Double it to find 6 × ${n}. What is 6 × ${n}?`,6*n,[3*n+3,6*n+6,6*n-6,9*n],`6 is double 3, so 6 × ${n} is double ${3*n} = ${6*n}.`);
  if(v===1)return mk('3, 6 and 9 times tables',`3 × ${n} = ${3*n}. Use it to find 9 × ${n}.`,9*n,[6*n,9*n+9,9*n-9,3*n+9],`9 is 3 lots of 3, so 9 × ${n} = ${3*n} + ${3*n} + ${3*n} = ${9*n}.`);
  if(v===2){const t=pick([3,6,9]);return mk('3, 6 and 9 times tables',`${t} × ${n} = ?`,t*n,[t*(n+1),t*(n-1),t+n,t*n+3],`Count in ${t}s ${n} times: ${t} × ${n} = ${t*n}.`)}
  const t=pick([3,6,9]),m=t*r(2,10);let w=[];for(let x=m-8;x<=m+8&&w.length<12;x++)if(x>0&&x%t)w.push(x);
  return mk('3, 6 and 9 times tables',`Which number is in the ${t} times table?`,m,shuffle(w),`${m} = ${t} × ${m/t}, so it is in the ${t} times table.`)},
 'Fractions of shapes':()=>{const shaded=Math.random()<.7,useP=Math.random()<.5,n=useP?pick([2,3,4,6,8]):r(3,10),k=r(1,n-1),ask=shaded?k:n-k;
  const q=mk('Fractions of shapes',`What fraction of the shape is ${shaded?'shaded':'not shaded'}?`,`${ask}/${n}`,[`${n-ask}/${n}`,`${n}/${ask}`,`${ask}/${n-ask||n+1}`,`${ask}/${n+1}`,`1/${n}`],`The shape has ${n} equal parts and ${ask} ${ask===1?'is':'are'} ${shaded?'shaded':'not shaded'}, so ${ask}/${n}.`);q.svg=useP?pieSvg(n,k):barSvg(1,n,k);return q},
 'Equivalent fractions':()=>{const [a,b]=pick(EQ),mul=r(2,4),v=r(0,2);
  if(v===0){const q=mk('Equivalent fractions',`The two bars are the same size. ${a}/${b} of the top bar is shaded. How much of the bottom bar is shaded?`,`${a*mul}/${b*mul}`,[`${a}/${b*mul}`,`${a*mul}/${b}`,`${a*mul+1}/${b*mul}`,`${a*mul-1||a*mul+2}/${b*mul}`],`${a}/${b} covers the same amount as ${a*mul}/${b*mul}. They are equivalent fractions.`);
   q.svg=SVG('0 0 312 120',barSvg(1,b,a).match(/<rect[^]*<\/svg>/)[0].replace('</svg>','')+barSvg(1,b*mul,a*mul).match(/<rect[^]*<\/svg>/)[0].replace('</svg>','').replace(/y="6"/g,'y="66"'));return q}
  if(v===1)return mk('Equivalent fractions',`${a}/${b} = ?/${b*mul}`,a*mul,[a+mul,a*mul+1,b*mul-a*mul,a],`Multiply the top and bottom by the same number. ${b} × ${mul} = ${b*mul}, so ${a} × ${mul} = ${a*mul}.`);
  const w=[[1,3],[2,3],[1,4],[3,4],[1,2],[2,5]].filter(x=>x[0]*b!==a*x[1]).map(x=>`${x[0]*mul}/${x[1]*mul>12?x[1]:x[1]*mul}`);
  return mk('Equivalent fractions',`Which fraction is equal to ${a}/${b}?`,`${a*mul}/${b*mul}`,shuffle([`${a+1}/${b+1}`,...w]),`${a}/${b}: multiply top and bottom by ${mul} to get ${a*mul}/${b*mul}. Same amount, different number of parts.`)},
 'Proper and improper fractions':()=>{const v=r(0,3),d=r(2,8);
  if(v===0){const n=d+r(1,d-1>0?d-1:1);const w=shuffle([1,2,3].map(i=>Math.max(1,d-i))).map(x=>`${x}/${d}`);return mk('Proper and improper fractions','Which of these is an improper fraction?',`${n}/${d}`,[...new Set(w),`1/${d+1}`,`${d-1}/${d+2}`],`In an improper fraction the top number is bigger than (or equal to) the bottom number. ${n} is bigger than ${d}.`)}
  if(v===1){const p=r(1,d-1);return mk('Proper and improper fractions','Which of these is a proper fraction?',`${p}/${d}`,[`${d+1}/${d}`,`${d+2}/${d}`,`${d+3}/${d}`,`${d}/${d-1||1}`],`In a proper fraction the top number is smaller than the bottom number. ${p} is smaller than ${d}, so ${p}/${d} is less than one whole.`)}
  if(v===2){const D=[['A fraction where the top number is smaller than the bottom number is called…','A proper fraction'],['A fraction where the top number is bigger than the bottom number is called…','An improper fraction']],[q,a]=pick(D);return mk('Proper and improper fractions',q,a,['A proper fraction','An improper fraction','A whole number','An equal fraction'].filter(x=>x!==a),`${a} has its top number ${a.includes('improper')?'bigger':'smaller'} than its bottom number.`)}
  const n=pick([2,3,4]),k=n+r(1,n-1),q=mk('Proper and improper fractions',`Each shape is one whole cut into ${n} equal parts. What fraction is shaded altogether?`,`${k}/${n}`,[`${k}/${2*n}`,`${n}/${k}`,`${k-n}/${n}`,`${k+1}/${n}`],`Each whole has ${n} parts. ${k} parts are shaded, so it is ${k}/${n}, an improper fraction (more than one whole).`);q.svg=barSvg(2,n,k);return q},
 'Time':()=>{const v=r(0,4);
  if(v<=1){const h=r(1,12),m=v===0?L(pick([0,15,30,45]),r(0,11)*5,r(0,59)):pick([0,15,30,45]);const q=v===0?mk('Time','What time does the clock show?',hm(h,m),[m?hm(Math.round(m/5)||12,h*5%60):hm(nxt(h),0),hm(nxt(h),m),hm(h===1?12:h-1,m),hm(h,(m+5)%60),hm(h,(m+30)%60)],`The short hand points ${m>0?'just past '+h:'to '+h} (the hour). The long hand points to ${m%5?'between two numbers':m?m/5:12}, which means ${m} minutes. So it is ${hm(h,m)}.`):mk('Time','How do we say the time on this clock?',words(h,m),[words(nxt(h),m),words(h===1?12:h-1,m),...[0,15,30,45].filter(x=>x!==m).map(x=>words(h,x))],`The long hand is on ${m?m/5:12} and the short hand is near ${m===45?nxt(h):h}, so we say "${words(h,m)}".`);q.svg=clockSvg(h,m);return q}
  if(v===2){const C=[['days in a week',7],['months in a year',12],['minutes in an hour',60],['seconds in a minute',60],['hours in a day',24],['days in a year (not a leap year)',365]],[t,a]=pick(C);return mk('Time',`How many ${t}?`,a,shuffle([7,12,24,30,60,100,365,366].filter(x=>x!==a)),`There are ${a} ${t}.`)}
  if(v===3){const s=r(1,11)*60+pick([0,5,10,15,20,30]),du=pick([10,15,20,25,30,35,40,45]),e=s+du;return mk('Time',`A TV show starts at ${tm(s)} and ends at ${tm(e)}. How long is it?`,du,[du+5,du-5,du+10,60-du],`Count on from ${tm(s)} to ${tm(e)}: that is ${du} minutes.`,x=>x+' minutes')}
  const h=r(2,5);return mk('Time',`How many minutes are there in ${h} hours?`,h*60,[h*100,h*60+60,h*30,h*24],`1 hour = 60 minutes, so ${h} × 60 = ${h*60} minutes.`,x=>x+' minutes')},
 'Tables (1 to 10)':()=>{const v=r(0,2),a=L(r(1,5),r(1,10),r(4,10)),b=L(pick([2,5,10]),pick([6,7,8,9,r(1,10)]),pick([6,7,8,9])),c=a*b;
  if(v===0)return mk('Tables (1 to 10)',`${a} × ${b} = ?`,c,[a*(b+1),a*(b-1)||c+3,(a+1)*b,c+2],`From the ${b} times table: ${a} × ${b} = ${c}.`);
  if(v===1)return mk('Tables (1 to 10)',`? × ${b} = ${c}`,a,[a+1,a-1||a+3,b,a+2],`${c} ÷ ${b} = ${a}, so ${a} × ${b} = ${c}.`);
  return mk('Tables (1 to 10)',`${c} ÷ ${b} = ?`,a,[a+1,a-1||a+3,a+2,b===a?b+4:b],`${b} × ${a} = ${c}, so ${c} ÷ ${b} = ${a}.`)},
 'Mental maths':()=>{const v=r(0,4);
  if(v===0){const a=L(r(11,25),r(12,49),r(51,99));return mk('Mental maths',`Double ${a}.`,2*a,[2*a+10,2*a-10,a+2,2*a+1],`Double the tens and the ones: ${a-a%10} + ${a-a%10} = ${2*(a-a%10)}, ${a%10} + ${a%10} = ${2*(a%10)}. Total ${2*a}.`)}
  if(v===1){const a=L(r(5,20)*2,r(6,49)*2,r(26,99)*2);return mk('Mental maths',`What is half of ${a}?`,a/2,[a/2+10,a/2-1,a*2,a/2+5],`Half of ${a} is ${a/2}, because ${a/2} + ${a/2} = ${a}.`)}
  if(v===2){const a=L(r(1,9)*10,r(11,89),r(11,89));return mk('Mental maths',`${a} + ? = 100`,100-a,[110-a,90-a,101-a,a],`Count on from ${a} to the next ten, then to 100: ${100-a}.`)}
  if(v===3){const a=r(23,68),b=pick([9,19,29]);return mk('Mental maths',`${a} + ${b} = ?`,a+b,[a+b+1,a+b-1,a+b+10,a+b-10],`Add ${b+1}, then take away 1: ${a+b+1} − 1 = ${a+b}.`)}
  const a=r(45,99),b=r(11,a-20);return mk('Mental maths',`${a} − ${b} = ?`,a-b,[a-b+1,a-b-1,a-b+10,a-b-10],`Take away the tens, then the ones: ${a} − ${b-b%10} = ${a-b+b%10}, then − ${b%10} = ${a-b}.`)},
 'Word problems':()=>{const nm=pick(NAMES),v=r(0,3);
  if(v===0){const ro=r(3,9),pe=pick([2,3,4,6,8,9]),a=ro*pe;return mk('Word problems',`There are ${ro} boxes with ${pe} cupcakes in each box. How many cupcakes are there altogether?`,a,[ro+pe,a+pe,a-ro,a+1],`${ro} boxes × ${pe} cupcakes = ${a} cupcakes.`)}
  if(v===1){const n=pick([2,3,4,6,8]),q=r(2,9);return mk('Word problems',`${n*q} stickers are shared equally among ${n} children. How many stickers does each child get?`,q,[q+1,q-1,n,n*q-n],`${n*q} ÷ ${n} = ${q}, because ${n} × ${q} = ${n*q}.`)}
  if(v===2){const d=pick([4,6,8]),k=r(1,d-1);return mk('Word problems',`${nm} cuts a cake into ${d} equal pieces and eats ${k}. What fraction of the cake is left?`,`${d-k}/${d}`,[`${k}/${d}`,`${d}/${d-k}`,`${d-k}/${k}`,`${d-k+1>d?1:d-k+1}/${d}`],`${d} − ${k} = ${d-k} pieces are left out of ${d}, so ${d-k}/${d}.`)}
  const s=r(7,10)*60+pick([0,15,30]),du=pick([15,30,45]);return mk('Word problems',`${nm} starts homework at ${tm(s)} and works for ${du} minutes. What time does ${nm} finish?`,tm(s+du),[tm(s+du+15),tm(s+du-5),tm(s+60),tm(s+du+5)],`Count on ${du} minutes from ${tm(s)}: ${tm(s+du)}.`)}
};

// Question bank helper for fixed questions: [question, answer, [wrong answers], explanation]
// Fixed questions. Easy uses the basic set, Medium mixes in the harder set, Hard is mostly the harder set.
// Word answers in spelling topics (past tenses, plurals, short forms) can be typed instead of picked.
const TEXT_TYPED=['Apostrophes','Regular and irregular verbs','Irregular verbs','Plural nouns'];
// Question banks: each question is asked once before any repeats, across tests and app restarts.
// Recently asked questions are remembered on the tablet; on Medium and Hard the hard questions come first.
// Missed questions (miss-<kid>-<topic>, set in finish) come back once per test while REASK.on; build() turns it on, mistake replay turns it off.
let REASK={on:false};
function bank(topic,items,hard){hard=hard||[];let pool=[],lv=-1;const key='seen-'+KID.name+'-'+topic,mkey='miss-'+KID.name+'-'+topic;
  const miss=()=>{try{return JSON.parse(localStorage.getItem(mkey))||[]}catch(e){return[]}};
  const seen=()=>{try{return JSON.parse(localStorage.getItem(key))||[]}catch(e){return[]}},
  mark=q=>{try{const list=seen().filter(x=>x!==q);list.push(q);const all=LV===0||!hard.length?items.length:items.length+hard.length;localStorage.setItem(key,JSON.stringify(list.slice(-Math.max(1,all-2))))}catch(e){}};
  const id=x=>x[0]+'|'+x[1],order=list=>{const sn=seen(),fresh=shuffle(list.filter(x=>!sn.includes(id(x)))),old=list.filter(x=>sn.includes(id(x))).sort((x,y)=>sn.indexOf(id(y))-sn.indexOf(id(x)));return old.concat(fresh)},
  // Hard: unseen hard questions first, then unseen basic ones, and only then the ones asked before (so seen hard ones never jump ahead of unseen basic ones).
  hardFirst=()=>{const sn=seen(),f=l=>shuffle(l.filter(x=>!sn.includes(id(x))));return items.concat(hard).filter(x=>sn.includes(id(x))).sort((x,y)=>sn.indexOf(id(y))-sn.indexOf(id(x))).concat(f(items),f(hard))};
  return()=>{const ms=miss(),av=!hard.length||LV===0?items:items.concat(hard);let it=null;
  // Re-ask: the oldest missed question this level can use, once per topic per test. Missed questions are kept out of the normal pool.
  if(REASK.on&&!REASK[topic]){REASK[topic]=1;for(const m of ms){it=av.find(x=>id(x)===m);if(it)break}}
  const all=av.every(x=>ms.includes(id(x)));
  while(!it){if(!pool.length||lv!==LV){lv=LV;pool=!hard.length||LV===0?order(items):LV===1?order(items.concat(hard)):hardFirst()}it=pool.pop();if(!all&&ms.includes(id(it)))it=null}
  const [q,a,w,why]=it;mark(q+'|'+a);const o=mk(topic,q,a,shuffle(w),why);o.bid=q+'|'+a;o.textType=TEXT_TYPED.includes(topic)&&!/^(Which|Choose)/.test(q)&&!/usually/.test(q)&&/^[A-Za-z' ]{1,24}$/.test(a);return o}}

// "Remember" tips shown with the worked steps after a wrong answer.
const TIPS5={
 'Types of angles':'Acute is less than 90°. Right is exactly 90°. Obtuse is between 90° and 180°. Straight is 180°. Reflex is between 180° and 360°. Full is 360°.',
 'Measuring angles':'First decide: is it smaller than a right angle (acute) or bigger (obtuse)? Then read the protractor scale that starts at 0° on the flat arm.',
 'Angles on a line':'Angles on a straight line add up to 180°. Around a point they add up to 360°. A right angle is 90°. Take away the angles you know.',
 'Number sequences':'Find the gap between two terms next to each other. That gap is the rule. Use it to go forwards or backwards.',
 'Square and triangular numbers':'Square numbers: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100. Triangular numbers: 1, 3, 6, 10, 15, 21, 28, 36, 45, 55.',
 'Place value':'Each place is 10 times the place to its right: ones, tens, hundreds, thousands, ten thousands. After the decimal point come tenths, then hundredths.',
 'Rounding':'Look at the digit just to the right of the place you are rounding to. 0 to 4 rounds down. 5 to 9 rounds up.',
 'Estimation':'Round each number first, then do the easy sum. An estimate is close, not exact.',
 'Types of numbers':'Even numbers end in 0, 2, 4, 6 or 8. A prime has exactly 2 factors. A composite has more than 2. The number 1 is neither.',
 'Venn and Carroll diagrams':'Check each label one at a time: yes or no? Both yes goes in the overlap (Venn) or top-left box (Carroll). Both no goes outside the circles or in the bottom-right box.',
 'Tables (2 to 12)':'Use a fact you know: 7 × 8 is 7 × 4 doubled. Division is the times table backwards.',
 'Mental maths':'Use friendly numbers: to add 29, add 30 and take 1 away. To double, add the number to itself.',
 'Word problems':'Find the numbers and what the question asks. Decide: add, subtract, multiply or divide? Then check the answer makes sense.'
};
const TIPS3={
 'Multiplication and division':'Multiplication is equal groups. Division is sharing equally: the times table backwards.',
 '2, 4 and 8 times tables':'Double the 2 times table to get the 4 times table. Double the 4 times table to get the 8 times table.',
 '3, 6 and 9 times tables':'Double the 3 times table to get the 6 times table. The 9 times table is three lots of the 3 times table.',
 'Fractions of shapes':'The bottom number is how many equal parts there are. The top number is how many parts you count.',
 'Equivalent fractions':'Multiply the top and the bottom by the same number and the fraction stays the same size.',
 'Proper and improper fractions':'Proper: top number smaller than the bottom (less than one whole). Improper: top number bigger than or equal to the bottom (one whole or more).',
 'Time':'The short hand shows hours, the long hand shows minutes. Each number on the clock is 5 minutes. 60 minutes make 1 hour.',
 'Tables (1 to 10)':'Count up the times table to the number you need. For division, ask: which number times this one makes the total?',
 'Mental maths':'Make tens: count on to the next ten, then on to the answer. To add 19, add 20 and take 1 away.',
 'Word problems':'Read it twice. Groups with the same number in each means multiply. Shared equally means divide.'
};
const SUBJECTS=[];
