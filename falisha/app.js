{
const $=s=>document.querySelector(s);
const PRAISE=['Correct!','Well done!','Great work!','Spot on!','Excellent!','You got it!'];
const S={pickMode:'practice',sub:SUBJECTS[0].id,topics:{},count:15,qs:[],i:0,ans:[],t0:0,locked:false};
SUBJECTS.forEach(s=>S.topics[s.id]=new Set(Object.keys(s.topics)));
const cur=()=>SUBJECTS.find(s=>s.id===S.sub);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
try{const l=localStorage.getItem('subject');if(l&&SUBJECTS.some(s=>s.id===l))S.sub=l}catch(e){}
const LEVELS=['Easy','Medium','Hard'];
const subName=id=>(SUBJECTS.find(s=>s.id===id)||{}).name||id;
const setFor=id=>(remote().settings||[]).find(x=>x.child===KID.name&&String(x.subject).toLowerCase()===subName(id).toLowerCase());
const starsOf=p=>p>=90?3:p>=75?2:p>=60?1:0;
const dkey=d=>{d=new Date(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// Streak and stars, from this tablet's full tests in every subject.
function myStars(){const full=[];SUBJECTS.forEach(s=>(store.get('hist-'+s.id)||[]).forEach(x=>{if(isFull(x,s.id))full.push(x)}));
  const days=new Set(full.map(x=>dkey(x.t)));let streak=0,d=new Date();if(!days.has(dkey(d)))d.setDate(d.getDate()-1);while(days.has(dkey(d))){streak++;d.setDate(d.getDate()-1)}
  const wk=Date.now()-7*864e5,st=x=>starsOf(Math.round(x.s/x.n*100));return {streak,week:full.filter(x=>x.t>=wk).reduce((a,x)=>a+st(x),0),total:full.reduce((a,x)=>a+st(x),0)}}
function daysTo(ymd){const m=String(ymd||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return null;const t=new Date(+m[1],m[2]-1,+m[3]),n=new Date();n.setHours(0,0,0,0);return Math.round((t-n)/864e5)}
// Roblox time (exam season rules): only full tests taken in Exam mode, at Medium or Hard, with 15 or more questions earn. 80%+ earns 10 minutes, 90%+ 15, 95%+ 20, up to 30 minutes a day.
const RBX_CAP=30,rbxFor=p=>p>=95?20:p>=90?15:p>=80?10:0,RBX_RULE='Only Exam mode tests at Medium or Hard with 15+ questions earn time: 80% gives 10 minutes, 90% gives 15, 95% gives 20.',rbxOk=x=>!!x.exam&&x.n>=15&&(x.lv??1)>=1;
function rbxToday(){const today=dkey(Date.now());let m=0;SUBJECTS.forEach(s=>(store.get('hist-'+s.id)||[]).forEach(x=>{if(isFull(x,s.id)&&rbxOk(x)&&dkey(x.t)===today)m+=rbxFor(Math.round(x.s/x.n*100))}));return Math.min(RBX_CAP,m)}
function paintRbx(){const m=rbxToday();$('#rbxtext').textContent=`${m} of ${RBX_CAP}`;$('#rbxfill').style.width=(m/RBX_CAP*100)+'%';$('#rbx').classList.toggle('full',m>=RBX_CAP);
  $('#rbxnote').textContent=m>=RBX_CAP?'All earned today. Show Dad!':'Exams at Medium or Hard, 15+ questions, 80% or more.'}
function paintExtras(){paintRbx();const me=myStars();$('#mstreak').textContent=me.streak;$('#mweek').textContent=me.week;$('#mtotal').textContent=me.total;
  // exam countdown with what to revise
  const ex=(remote().settings||[]).filter(x=>x.child===KID.name&&x.examDate).map(x=>({x,d:daysTo(x.examDate)})).filter(o=>o.d!==null&&o.d>=0).sort((a,b)=>a.d-b.d);
  const bn=$('#banner');bn.innerHTML='';bn.hidden=!ex.length;$('#noexam').hidden=!!ex.length;ex.forEach(({x,d})=>{const sub=SUBJECTS.find(s=>s.name.toLowerCase()===String(x.subject).toLowerCase());
    const st=sub?stats(sub.id):null,weak=st&&st.by?Object.entries(st.by).filter(([,v])=>v[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,2).map(([t])=>t):[];
    const div=document.createElement('div');div.innerHTML='<b></b><span></span>';div.firstChild.textContent=d===0?`${x.subject} exam today. Good luck!`:d===1?`${x.subject} exam tomorrow`:`${x.subject} exam in ${d} days`;
    div.lastChild.textContent=!sub?'This subject is not in the app yet.':weak.length?`Revise: ${weak.join(' and ')}.`:'Take a full test to see what to revise.';bn.appendChild(div)});
  // sibling board
  const b=remote().board,br=$('#brows');br.innerHTML='';if(!b){const p=document.createElement('p');p.className='sub';p.textContent='Shows when the tablet is online.';br.appendChild(p)}if(b)Object.entries(b).sort((a,c)=>c[1].starsWeek-a[1].starsWeek).forEach(([k,v])=>{const row=document.createElement('div');row.className='brow'+(k===KID.name?' me2':'');
    row.innerHTML='<span class="n"></span><span class="v"><b></b>stars</span><span class="v"><b></b>day streak</span>';row.children[0].textContent=k;row.children[1].firstChild.textContent=v.starsWeek;row.children[2].firstChild.textContent=v.streak;br.appendChild(row)});
  // target and reward for the open subject
  const set=setFor(S.sub),st=stats(S.sub),g=$('#goal');g.hidden=!(set&&set.target);if(set&&set.target){const avg=st&&st.count?st.avg:0,done=st&&st.count&&avg>=set.target;
    g.classList.toggle('done',!!done);$('#gtext').textContent=done?`Target reached: ${avg}% average (target ${set.target}%)!`:st&&st.count?`Target: ${set.target}% average. Now ${avg}%.`:`Target: ${set.target}% average. Take a full test to start.`;$('#gfill').style.width=Math.min(100,avg/set.target*100)+'%'}
  const rw=$('#reward');rw.hidden=!(set&&set.reward)||/roblox/i.test(set.reward);if(set&&set.reward)rw.textContent=`Reward: ${set.reward} for a full test of ${set.rewardAt||0}% or more.`}
function level(id){const v=store.get('level-'+id);return v===0||v===1||v===2?v:1}
function paintControls(){const lv=level(S.sub);document.querySelectorAll('#level button').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.l===lv);b.disabled=+b.dataset.l<lv});
  document.querySelectorAll('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.pickMode));
  $('#modenote').textContent=(S.pickMode==='exam'?'Exam: timed, and answers are shown only at the end, like the real paper. ':'Practice: each answer is marked straight away. ')+`Level ${LEVELS[lv]} moves up after a full test of 85% or more, and down after 50% or less. You can move up yourself, but only a low score moves you down.`}
function show(id){['home','quiz','done','fixed'].forEach(s=>$('#'+s).hidden=s!==id);window.scrollTo(0,0)}
function paintHome(){
  const sb=$('#subs');sb.innerHTML='';
  SUBJECTS.forEach(s=>{const b=document.createElement('button');b.className='sub-t';b.setAttribute('aria-pressed',s.id===S.sub);
    b.innerHTML='<b></b><span class="meta"></span>';b.firstChild.textContent=s.name;
    const st=stats(s.id);b.querySelector('.meta').textContent=st&&st.count?`Average ${st.avg}% · ${st.count} test${st.count>1?'s':''}`:`${Object.keys(s.topics).length} topics · no tests yet`;
    b.onclick=()=>{S.sub=s.id;try{localStorage.setItem('subject',s.id)}catch(e){}paintHome()};sb.appendChild(b)});
  const c=cur();$('#ptitle').textContent=`${c.name} topics`;$('#pnote').textContent=c.note||'From the midterm syllabus. Tap a topic to leave it out.';
  const ch=$('#chips');ch.innerHTML='';Object.keys(c.topics).forEach(t=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.setAttribute('aria-pressed',S.topics[S.sub].has(t));
    b.onclick=()=>{const T=S.topics[S.sub];T.has(t)?T.delete(t):T.add(t);b.setAttribute('aria-pressed',T.has(t));paintStart()};ch.appendChild(b)});
  paintStart();paintControls();paintProgress();paintExtras();paintToday()}
function paintStart(){const c=cur(),full=S.topics[S.sub].size===nT(c.id);$('#start').disabled=!S.topics[S.sub].size;$('#start').textContent=full?`Start full ${c.name} test`:'Start practice';
  $('#fullnote').textContent=full?'Full test: every topic is included and the score counts toward the average.':'Practice only: some topics are switched off, so this score will not count toward the average.';$('#fullnote').className='mode '+(full?'on':'off');$('#alltopics').hidden=full}
document.querySelectorAll('#mode button').forEach(b=>b.onclick=()=>{S.pickMode=b.dataset.m;paintControls()});
document.querySelectorAll('#level button').forEach(b=>b.onclick=()=>{if(+b.dataset.l<level(S.sub))return;store.set('level-'+S.sub,+b.dataset.l);paintControls()});
$('#alltopics').onclick=()=>{S.topics[S.sub]=new Set(Object.keys(cur().topics));paintHome()};
document.querySelectorAll('#count button').forEach(b=>b.onclick=()=>{S.count=+b.dataset.n;document.querySelectorAll('#count button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
function build(){const c=cur(),ts=[...S.topics[S.sub]];S.mode='test';S.exam=S.pickMode==='exam';S.timeUp=false;S.levelUsed=level(S.sub);LV=S.levelUsed;S.full=ts.length===nT(c.id);const want=S.full?Math.max(S.count,ts.length):S.count;let list=S.full?boosted(ts,want):[];while(list.length<want)list=list.concat(shuffle(ts));list=shuffle(list.slice(0,want));
  const seen=new Set();S.qs=list.map(t=>{let q,n=0;do{q=c.topics[t]();n++}while(seen.has(q.q+q.a)&&n<8);seen.add(q.q+q.a);return q});S.qs.forEach(q=>{q.typed=canType(q)&&Math.random()<[.2,.35,.5][S.levelUsed]});S.i=0;S.ans=[];S.dur=[];S.t0=Date.now();S.left=0;S.awayAt=0;S.slip=false;$('#warn').hidden=true;guardBack();if(S.exam)startTimer();else stopTimer()}
// Weak-topic boost: every topic once, then the spare questions go mostly to topics with low scores so far.
function boosted(ts,want){const st=stats(S.sub);if(!st||!st.count)return [];const w=ts.map(t=>{const b=st.by[t];return b&&b[1]?Math.max(.15,1-b[0]/b[1]):.6});
  const list=[...ts];for(let k=ts.length;k<want;k++){let x=Math.random()*w.reduce((a,b)=>a+b,0),i=0;while(x>w[i]&&i<w.length-1){x-=w[i];i++}list.push(ts[i])}return list}
const nT=id=>Object.keys(SUBJECTS.find(s=>s.id===id).topics).length;
const isFull=(x,id)=>x.full!==undefined?x.full:Object.keys(x.by||{}).length>=nT(id);
function stats(id){const all=store.get('hist-'+id)||[],h=all.filter(x=>isFull(x,id));if(!all.length)return null;if(!h.length)return {count:0,avg:0,best:0,last:0,recent:all.slice(-8).reverse(),by:{},practice:all.length};const pc=x=>Math.round(x.s/x.n*100),ps=h.map(pc);
  const by={};h.forEach(x=>Object.entries(x.by||{}).forEach(([t,[c,m]])=>{by[t]=by[t]||[0,0];by[t][0]+=c;by[t][1]+=m}));
  return {count:h.length,avg:Math.round(ps.reduce((a,b)=>a+b,0)/ps.length),best:Math.max(...ps),last:ps[ps.length-1],recent:all.slice(-8).reverse(),by,practice:all.length-h.length}}
function bars(el,by){el.innerHTML='';Object.entries(by).sort((x,y)=>x[1][0]/x[1][1]-y[1][0]/y[1][1]).forEach(([t,[c,m]])=>{const p=c/m,col=p>=.8?'var(--ok)':p>=.5?'var(--k)':'var(--bad)';
    const a=document.createElement('span');a.textContent=t;const b=document.createElement('span');b.className='b';b.innerHTML=`<i style="width:${Math.max(p*100,3)}%;background:${col}"></i>`;const v=document.createElement('span');v.className='v';v.textContent=`${Math.round(p*100)}%`;el.append(a,b,v)})}
function paintProgress(){const c=cur(),st=stats(c.id);$('#prtitle').textContent=`${c.name} progress`;$('#prempty').hidden=!!st;$('#prbody').hidden=!st;if(!st)return;
  const d=v=>st.count?v:'–';$('#pcount').textContent=st.count;$('#pavg').textContent=d(st.avg+'%');$('#pbest').textContent=d(st.best+'%');$('#plast').textContent=d(st.last+'%');
  $('#pnotefull').textContent=`Only full tests (all topics) count. Practice tests: ${st.practice}.`;
  bars($('#ptp'),st.by);
  const ul=$('#precent');ul.innerHTML='';st.recent.forEach(x=>{const li=document.createElement('li'),d=new Date(x.t),pc=Math.round(x.s/x.n*100);
    li.innerHTML='<span></span><b></b>';li.firstChild.textContent=d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+', '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
    li.lastChild.textContent=(x.rushed?'Rushed · ':x.left?'Left app · ':isFull(x,c.id)?'':'Practice · ')+(x.exam?'Exam · ':'')+(x.lv!==undefined?LEVELS[x.lv]+' · ':'')+`${x.s}/${x.n} · ${pc}%`;li.lastChild.style.color=pc>=80?'var(--ok)':pc>=50?'var(--ink)':'var(--bad)';ul.appendChild(li)})}
// Split an explanation into numbered steps (one sentence each, keeping decimals like 0.5 intact).
const steps=w=>String(w||'').split(/(?<=[.!?])\s+(?=[A-Z0-9(])/).map(x=>x.trim()).filter(Boolean);
const regen=t=>{const c=cur();LV=S.levelUsed??level(S.sub);let q,n=0;do{q=c.topics[t]();n++}while(S.qs.some(o=>o.q===q.q&&o.a===q.a)&&n<8);return q};
const score=()=>S.ans.filter((a,i)=>a===S.qs[i].a).length;
// Typed answers: number answers (with Rs or a unit) can be typed instead of picked.
const numVal=x=>{const t=String(x??'').replace(/−/g,'-').replace(/^\s*Rs\.?\s*/i,'').replace(/\s*(°C|°|cm²|cm|minutes?|mL|kg|km|m|g|L)\s*$/,'').replace(/,/g,'').trim();return /^-?\d+(\.\d+)?$/.test(t)?Number(t):NaN};
const canType=q=>q.topic!=='Measuring angles'&&!/[\/:×]/.test(q.a)&&!/^[−-]/.test(q.a)&&!Number.isNaN(numVal(q.a));
const typedVal=(q,v)=>{v=String(v||'').trim();return !v?undefined:numVal(v)===numVal(q.a)?q.a:v};
function showQ(){const q=S.qs[S.i];$('#qwho').textContent=cur().name+(S.mode==='replay'?' · fixing mistakes':S.exam?' · exam':'');$('#qn').textContent=`Question ${S.i+1} of ${S.qs.length}`;$('#sc').textContent=S.exam?'':`Score ${score()}`;$('#bar').style.width=(S.i/S.qs.length*100)+'%';
  $('#qt').textContent=q.topic;$('#qq').textContent=q.q;const fg=$('#qfig');fg.hidden=!q.svg;fg.innerHTML=q.svg||'';const o=$('#opts');o.innerHTML='';
  const tf=$('#typed'),tin=$('#tin');tf.hidden=!q.typed;o.hidden=!!q.typed;
  if(q.typed){const pre=/^Rs/.test(q.a)?'Rs':'',m=String(q.a).match(/(°C|°|cm²|cm|minutes?|mL|kg|km|m|g|L)\s*$/);$('#tpre').textContent=pre;$('#tunit').textContent=m?m[1]:'';
    tin.value=S.ans[S.i]&&S.exam?S.ans[S.i]:'';tin.className='';tin.disabled=false;$('#tcheck').hidden=S.exam;setTimeout(()=>tin.focus(),50)}
  else q.opts.forEach((t,j)=>{const b=document.createElement('button');b.className='opt'+(S.exam&&S.ans[S.i]===t?' chosen':'');b.innerHTML=`<span class="key">${j+1}</span><span></span>`;b.lastChild.textContent=t;b.onclick=()=>answer(j);o.appendChild(b)});
  S.qStart=Date.now();$('#fb').hidden=true;const n=$('#next');n.hidden=!S.exam;n.textContent=S.i===S.qs.length-1?'Finish exam':'Next question';S.locked=false}
$('#typed').addEventListener('submit',e=>{e.preventDefault();if(S.exam){$('#next').click();return}const v=$('#tin').value.trim();if(!v)return;submit(typedVal(S.qs[S.i],v))});
function answer(j){const q=S.qs[S.i];if(S.exam){S.ans[S.i]=q.opts[j];[...$('#opts').children].forEach((b,k)=>b.classList.toggle('chosen',k===j));return}submit(q.opts[j],j)}
function submit(p,j){if(S.locked)return;S.locked=true;const q=S.qs[S.i],ok=p===q.a;S.ans[S.i]=p;S.dur[S.i]=Date.now()-S.qStart;
  if(q.typed){const tin=$('#tin');tin.disabled=true;tin.className=ok?'ok':'no';$('#tcheck').hidden=true}
  else [...$('#opts').children].forEach((b,k)=>{b.disabled=true;if(q.opts[k]===q.a)b.classList.add('right');else if(k===j)b.classList.add('wrong')});
  const fb=$('#fb');fb.hidden=false;fb.className='fb '+(ok?'good':'bad');$('#fbh').textContent=ok?pick(PRAISE):`Not quite. The answer is ${q.a}.`;$('#fbw').textContent=ok?q.why:'';$('#fbw').hidden=!ok;$('#fbwork').hidden=ok;if(!ok){const ol=$('#fbsteps');ol.innerHTML='';steps(q.why).forEach(x=>{const li=document.createElement('li');li.textContent=x;ol.appendChild(li)});const tp=(cur().tips||{})[q.topic];$('#fbtip').hidden=!tp;$('#fbtip').textContent=tp||'';if(S.mode==='replay')S.qs.push(regen(q.topic))}
  $('#sc').textContent=`Score ${score()}`;$('#bar').style.width=((S.i+1)/S.qs.length*100)+'%';const n=$('#next');n.hidden=false;n.textContent=S.i===S.qs.length-1?'See my score':'Next question';n.focus()}
// Exam mode timer: about 75–90 seconds a question (more on Easy, less on Hard). Time up ends the exam.
let tick=null;function stopTimer(){clearInterval(tick);tick=null;$('#timer').hidden=true}
function startTimer(){stopTimer();const per=(KID.grade<=3?90:75)*[1.3,1,.8][S.levelUsed];S.deadline=Date.now()+Math.round(S.qs.length*per)*1000;const el=$('#timer');el.hidden=false;
  const upd=()=>{const left=Math.max(0,Math.round((S.deadline-Date.now())/1000));el.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;el.classList.toggle('low',left<=60);if(!left&&!$('#quiz').hidden){if(S.qs[S.i].typed)S.ans[S.i]=typedVal(S.qs[S.i],$('#tin').value);S.timeUp=true;finish()}};upd();tick=setInterval(upd,1000)}
$('#next').onclick=()=>{if(S.exam){if(S.qs[S.i].typed)S.ans[S.i]=typedVal(S.qs[S.i],$('#tin').value);S.dur[S.i]=(S.dur[S.i]||0)+Date.now()-S.qStart}if(S.i<S.qs.length-1){S.i++;showQ()}else if(S.mode==='replay')finishReplay();else finish()};
// Mistake replay: a fresh question on each topic that went wrong; a wrong answer adds another, until each is right. Not counted.
function startReplay(){const wrong=S.last||[];if(!wrong.length)return;S.mode='replay';S.exam=false;stopTimer();LV=S.levelUsed??LV;S.qs=[];shuffle(wrong).forEach(t=>S.qs.push(regen(t)));S.i=0;S.ans=[];S.left=0;S.awayAt=0;S.slip=false;$('#warn').hidden=true;guardBack();show('quiz');showQ()}
function finishReplay(){const tries=S.qs.length,fixed=(S.last||[]).length;$('#fxm').textContent=`${KID.name} fixed ${fixed} mistake${fixed>1?'s':''} in ${tries} question${tries>1?'s':''}. Practice like this is not counted in the average.`;show('fixed')}
$('#replay').onclick=startReplay;
$('#fxagain').onclick=()=>{build();show('quiz');showQ()};
$('#fxhome').onclick=()=>{show('home');paintHome()};
$('#start').onclick=()=>{build();show('quiz');showQ()};
$('#quit').onclick=()=>{stopTimer();show('home');paintHome()};
$('#home2').onclick=()=>{show('home');paintHome()};
$('#again').onclick=()=>{build();show('quiz');showQ()};
document.addEventListener('keydown',e=>{if($('#quiz').hidden||S.locked||S.qs[S.i].typed)return;const i='1234'.indexOf(e.key);if(i>=0&&i<S.qs[S.i].opts.length)answer(i)});
function finish(){stopTimer();const n=S.qs.length,s=score(),pc=Math.round(s/n*100),mins=Math.max(1,Math.round((Date.now()-S.t0)/60000)),nm=KID.name;
  const hist=store.get('hist-'+S.sub)||[];const fast=S.qs.filter((q,i)=>(S.dur[i]??1e9)<3000).length,rushed=!S.timeUp&&fast>=Math.max(3,Math.ceil(n*.3));S.rushed=rushed;
  const counted=S.full&&!S.left&&!rushed;hist.push({t:Date.now(),s,n,by:{},full:counted,left:S.left,exam:S.exam,lv:S.levelUsed,rushed});
  $('#rs').textContent=`${s}/${n}`;$('#rp').textContent=pc+'%';
  $('#rm').textContent=pc>=90?`Brilliant, ${nm}! Ready for the exam.`:pc>=70?`Good work, ${nm}. Fix the mistakes below.`:`Keep going, ${nm}. Go over the mistakes, then try a new test.`;
  $('#rt').textContent=`${S.exam?'Exam · ':''}${LEVELS[S.levelUsed]} · Time: ${mins} minute${mins>1?'s':''}`+(S.timeUp?' (time ran out)':'');
  const ns=counted?starsOf(pc):0;$('#rstars').textContent=S.rushed?'Rushed tests do not earn stars':counted?(ns?`${ns} of 3 stars earned`:'No stars this time. 60% earns one.'):'Practice tests do not earn stars';
  const earns=counted&&rbxOk({exam:S.exam,n,lv:S.levelUsed}),before=rbxToday(),after=earns?Math.min(RBX_CAP,before+rbxFor(pc)):before,gain=after-before,rbx=$('#rrbx');S.rbxGain=gain;
  rbx.hidden=!counted;if(counted)rbx.textContent=!S.exam?'Practice mode does not earn Roblox time. Take a full test in Exam mode.':S.levelUsed<1?'Easy level does not earn Roblox time. Take the exam at Medium or Hard.':n<15?'Roblox time needs a test of 15 or more questions.':gain?`+${gain} minutes of Roblox! Today: ${after} of ${RBX_CAP}.`:before>=RBX_CAP?`Roblox for today is full (${RBX_CAP} minutes).`:'Score 80% or more in Exam mode to earn Roblox time.';
  const rset=setFor(S.sub),rr=$('#rreward');rr.hidden=!(counted&&rset&&rset.reward&&pc>=(rset.rewardAt||0));if(!rr.hidden)rr.textContent=`You earned: ${rset.reward}! Dad gets an email about it.`;
  if(counted){const lv=S.levelUsed;if(pc>=85&&lv<2){store.set('level-'+S.sub,lv+1);$('#rt').textContent+=` · Level up! Next tests are ${LEVELS[lv+1]}.`}else if(pc<=50&&lv>0){store.set('level-'+S.sub,lv-1);$('#rt').textContent+=` · Next tests drop to ${LEVELS[lv-1]}.`}}
  const by={};S.qs.forEach((q,i)=>{by[q.topic]=by[q.topic]||[0,0];by[q.topic][1]++;if(S.ans[i]===q.a)by[q.topic][0]++});
  hist[hist.length-1].by=by;store.set('hist-'+S.sub,hist.slice(-300));
  queueScore({time:new Date().toISOString(),child:KID.name,subject:cur().name,score:s,total:n,percent:pc,counted:counted?'yes':rushed?'rushed':'no',left:S.left,topics:Object.entries(by).map(([t,[c,m]])=>`${t}:${c}/${m}`).concat([`@mode=${S.exam?'exam':'practice'}`,`@level=${LEVELS[S.levelUsed]}`,`@roblox=${S.rbxGain||0}`]).join('; ')});const st=stats(S.sub);$('#ravg').textContent=S.rushed?`Rushed: ${fast} answers came in under 3 seconds, so this test does not count. Read each question properly.`:S.left?`Left the app ${S.left} time${S.left>1?'s':''} during the test, so it does not count. ${cur().name} average stays ${st.count?st.avg+'%':'empty'}.`:!S.full?`Practice test: not counted. ${cur().name} average stays ${st.count?st.avg+'%':'empty until a full test'}.`:st.count>1?`${cur().name} average: ${st.avg}% over ${st.count} full tests`:'First full test saved. Your average starts here.';
  const tp=$('#tp');tp.innerHTML='';Object.entries(by).sort((x,y)=>x[1][0]/x[1][1]-y[1][0]/y[1][1]).forEach(([t,[c,m]])=>{const p=c/m,col=p>=.8?'var(--ok)':p>=.5?'var(--k)':'var(--bad)';
    const a=document.createElement('span');a.textContent=t;const b=document.createElement('span');b.className='b';b.innerHTML=`<i style="width:${Math.max(p*100,3)}%;background:${col}"></i>`;const v=document.createElement('span');v.className='v';v.textContent=`${c}/${m}`;tp.append(a,b,v)});
  const ml=$('#mist');ml.innerHTML='';const wr=S.qs.map((q,i)=>[q,S.ans[i]]).filter(([q,a])=>a!==q.a);
  S.last=wr.map(([q])=>q.topic);const rb=$('#replay');rb.hidden=!wr.length;rb.textContent=`Redo my mistakes (${wr.length})`;
  if(!wr.length){const li=document.createElement('li');li.textContent='No mistakes. Every answer was right.';ml.appendChild(li)}
  wr.forEach(([q,a])=>{const li=document.createElement('li');li.innerHTML='<div class="q"></div><div>Your answer: <span class="ya"></span> · Correct: <span class="ca"></span></div><div class="w"></div>';li.querySelector('.q').textContent=q.q;if(q.svg)li.querySelector('.q').insertAdjacentHTML('afterend',q.svg);li.querySelector('.ya').textContent=a===undefined?'No answer':a;li.querySelector('.ca').textContent=q.a;li.querySelector('.w').textContent=q.why;const tp=(cur().tips||{})[q.topic];if(tp){const d=document.createElement('div');d.className='tipline';d.textContent='Remember: '+tp;li.appendChild(d)}ml.appendChild(li)});
  show('done')}
// Leaving the app during a test (switching window, split screen, another app) voids the test.
const inTest=()=>!$('#quiz').hidden;
function away(){if(inTest()&&!S.awayAt)S.awayAt=Date.now()}
function back(){if(!S.awayAt)return;const gone=Date.now()-S.awayAt;S.awayAt=0;if(gone<1500||!inTest())return;const w=$('#warn');w.hidden=false;
  // One short slip (under 10 seconds) per test is forgiven, e.g. pressing Back or Home by mistake.
  if(gone<10000&&!S.slip){S.slip=true;w.textContent='You left the app for a moment. That one is forgiven, but next time this test will not count.';return}
  S.left++;w.textContent=`You left the app (${S.left} time${S.left>1?'s':''}). This test will not count toward your average.`}
// The Back button during a test stays in the test instead of closing the app.
function guardBack(){try{history.pushState({test:1},'')}catch(e){}}
window.addEventListener('popstate',()=>{if(inTest()){guardBack();const w=$('#warn');w.hidden=false;w.textContent='The Back button does not work during a test. Use Stop test to leave.'}});
document.addEventListener('visibilitychange',()=>document.hidden?away():back());
window.addEventListener('blur',away);window.addEventListener('focus',back);
// Send finished tests to the parent's scoreboard. Kept in an outbox until sent, so offline tests arrive later.
function queueScore(row){const box=store.get('outbox')||[];box.push(row);store.set('outbox',box.slice(-500));flushScores()}
let flushing=false;
async function flushScores(){if(flushing||typeof SCORE_URL==='undefined'||!SCORE_URL||!navigator.onLine)return;flushing=true;
  // Only remove a row from the outbox once the script answers "ok", so nothing is lost while the script is broken.
  try{let box=store.get('outbox')||[];while(box.length){const r=await fetch(SCORE_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(box[0])});const t=(await r.text()).trim();if(t!=='ok')break;box.shift();store.set('outbox',box)}}catch(e){}flushing=false;setTimeout(()=>typeof loadRemote==='function'&&loadRemote(),2500)}
// One-time resend: earlier versions could drop tests while the script was not working, so queue every test kept on this tablet once.
if(!store.get('resync1')){const box=store.get('outbox')||[],have=new Set(box.map(x=>x.time));SUBJECTS.forEach(sb=>(store.get('hist-'+sb.id)||[]).forEach(x=>{const time=new Date(x.t).toISOString();if(have.has(time))return;const pc=Math.round(x.s/x.n*100);
  box.push({time,child:KID.name,subject:sb.name,score:x.s,total:x.n,percent:pc,counted:isFull(x,sb.id)?'yes':'no',left:x.left||0,topics:Object.entries(x.by||{}).map(([t,[c,m]])=>`${t}:${c}/${m}`).join('; ')})}));
  box.sort((a,b)=>a.time<b.time?-1:1);store.set('outbox',box.slice(-500));store.set('resync1',true)}
window.addEventListener('online',flushScores);setTimeout(flushScores,1500);
// Messages to Dad travel through the same outbox as scores.
$('#msgopen').onclick=()=>setTab('messages');
$('#msgcancel').onclick=()=>{$('#msgtext').value='';$('#msgstatus').hidden=true};
$('#msgform').addEventListener('submit',e=>{e.preventDefault();const text=$('#msgtext').value.trim();if(!text)return;
  queueScore({type:'message',time:new Date().toISOString(),child:KID.name,text});$('#msgtext').value='';
  const st=$('#msgstatus');st.hidden=false;st.textContent=navigator.onLine?'Sent to Dad.':'Saved. It will go to Dad when the internet is back.';
  setTimeout(()=>{$('#msgstatus').hidden=true},4000)});
// Settings from Dad's sheet (targets, rewards, exam dates) and this week's sibling board, cached for offline use.
const remote=()=>store.get('remote')||{};
async function loadRemote(){if(typeof SCORE_URL==='undefined'||!SCORE_URL||!navigator.onLine)return;try{const r=await fetch(SCORE_URL,{cache:'no-store'});const j=await r.json();if(j&&Array.isArray(j.settings)){store.set('remote',j);if(!$('#home').hidden)paintHome()}}catch(e){}}
setTimeout(loadRemote,800);window.addEventListener('online',loadRemote);
// Tabs along the bottom: Home, Practice, Progress, Messages.
function setTab(name){['home','practice','progress','messages'].forEach(t=>{$('#tab-'+t).hidden=t!==name});
  document.querySelectorAll('#tabs button').forEach(b=>{if(b.dataset.tab===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});window.scrollTo(0,0);if(name==='messages')setTimeout(()=>$('#msgtext').focus(),50)}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));
// One-tap exam: every topic, Exam mode, 15 questions, at the current level (the test that earns Roblox time).
function quickStart(id){S.sub=id;try{localStorage.setItem('subject',id)}catch(e){}S.topics[id]=new Set(Object.keys(SUBJECTS.find(s=>s.id===id).topics));S.pickMode='exam';S.count=Math.max(S.count,15);
  document.querySelectorAll('#count button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.n===S.count));build();show('quiz');showQ()}
function paintToday(){const h=new Date().getHours(),part=h<12?'Good morning':h<17?'Good afternoon':'Good evening',m=rbxToday(),left=RBX_CAP-m;
  const ex=(remote().settings||[]).filter(x=>x.child===KID.name&&x.examDate).map(x=>({x,d:daysTo(x.examDate)})).filter(o=>o.d!==null&&o.d>=0).sort((a,b)=>a.d-b.d)[0];
  $('#greet').textContent=`${part}, ${KID.name}.`;$('#finding').textContent=left>0?`${left} minutes of Roblox left to earn today.`:'All your Roblox time is earned today.';
  $('#greetsub').textContent=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+(ex?` · ${ex.x.subject} exam ${ex.d===0?'today':ex.d===1?'tomorrow':'in '+ex.d+' days'}`:'')+` · Grade ${KID.grade}`;
  // start rows: one per subject, nearest exam first
  const order=SUBJECTS.map(s=>{const e=(remote().settings||[]).find(x=>x.child===KID.name&&String(x.subject).toLowerCase()===s.name.toLowerCase()&&daysTo(x.examDate)!==null&&daysTo(x.examDate)>=0);return {s,d:e?daysTo(e.examDate):999}}).sort((a,b)=>a.d-b.d);
  const sr=$('#startrows');sr.innerHTML='';order.forEach(({s,d},i)=>{const lv=LEVELS[level(s.id)],mins=Math.round(15*(KID.grade<=3?90:75)*[1.3,1,.8][level(s.id)]/60);
    const row=document.createElement('div');row.className='srow';row.innerHTML='<div class="t"><b></b><span></span></div><button class="btn"></button>';
    row.querySelector('b').textContent=s.name+(d===0?' · exam today':d===1?' · exam tomorrow':d<999?` · exam in ${d} days`:'');
    row.querySelector('span').textContent=`${lv} · 15 questions · about ${mins} minutes`;const bt=row.querySelector('button');bt.className='btn '+(i===0?'primary big':'ghost');bt.textContent=`Start ${s.name} exam`;bt.onclick=()=>quickStart(s.id);sr.appendChild(row)});
  // average tile and weakest topics for the first subject
  const first=order[0].s,st=stats(first.id);$('#avglab').textContent=`${first.name} average`;$('#havg').textContent=st&&st.count?st.avg+'%':'–';$('#avgcap').textContent=st&&st.count?`${st.count} full test${st.count>1?'s':''}`:'No full tests yet';
  const wk=$('#weak');wk.innerHTML='';const weak=st&&st.by?Object.entries(st.by).filter(([,v])=>v[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,3):[];
  if(!weak.length){const p=document.createElement('p');p.className='sub';p.textContent='Take a full test to find out.';wk.appendChild(p)}
  weak.forEach(([t,[c,n]])=>{const pc=Math.round(c/n*100),r=document.createElement('div');r.className='wrow';r.innerHTML='<b></b><span></span><span class="mbar"><i></i></span>';r.children[0].textContent=t;r.children[1].textContent=pc+'%';r.querySelector('i').style.width=Math.max(pc,3)+'%';wk.appendChild(r)});
  $('#practiseweak').hidden=!weak.length;$('#practiseweak').onclick=()=>{S.sub=first.id;S.topics[first.id]=new Set(weak.map(([t])=>t));S.pickMode='practice';paintHome();setTab('practice')}}
paintHome();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
