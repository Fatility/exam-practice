// Checks every fixed question bank in subjects/<kid>/*.js. Run: node build/check_banks.js
// Fails on: a question repeated within a topic (same question and answer, the id the app uses), an answer that is also one of its own wrong answers,
// fewer than 3 wrong answers, or an empty explanation. Prints the number of questions per topic.
const fs=require('fs'),path=require('path'),vm=require('vm');
const dir=path.join(__dirname,'subjects');let bad=0;
for(const kid of fs.readdirSync(dir)){
  const ctx=vm.createContext({console,localStorage:{getItem:()=>null,setItem:()=>{}},KID:{name:kid,grade:0}});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'src','engine.js'),'utf8'),ctx);
  const got=[];ctx.bank=(topic,items,hard)=>{got.push({topic,items,hard:hard||[]});return()=>null};
  for(const f of fs.readdirSync(path.join(dir,kid)).filter(f=>f.endsWith('.js')).sort()){
    got.length=0;vm.runInContext(fs.readFileSync(path.join(dir,kid,f),'utf8'),ctx,{filename:f});
    for(const {topic,items,hard} of got){const seen=new Set(),err=m=>{bad++;console.log(`FAIL ${kid}/${f} [${topic}] ${m}`)};
      for(const it of items.concat(hard)){const [q,a,w,why]=it,k=(q+'|'+a).trim().toLowerCase();
        if(seen.has(k))err(`duplicate question: ${q}`);seen.add(k);
        if(!Array.isArray(w)||w.length<3)err(`fewer than 3 wrong answers: ${q}`);
        else if(w.some(x=>String(x).trim()===String(a).trim()))err(`answer is also a wrong answer: ${q}`);
        if(!String(why||'').trim())err(`empty explanation: ${q}`)}
      console.log(`${kid}/${f} [${topic}] ${items.length} basic + ${hard.length} hard = ${items.length+hard.length}`)}}}
console.log(bad?`${bad} problem(s) found`:'All banks OK');process.exit(bad?1:0);
