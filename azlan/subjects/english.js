// Azlan, Grade 3 English: midterm syllabus (Grammar Booklet pages 30-39, Cambridge Primary Units 3 and 4,
// Reader stories, Poems Booklet, unseen comprehension). Each bank item: [question, answer, [wrong answers], explanation].
(()=>{
const WORDS=['apple','ball','cat','dog','egg','fish','goat','hat','ink','jam','kite','lion','moon','nest','owl','pen','queen','rain','sun','tree','umbrella','van','water','yak','zebra',
  'bag','bed','bird','boat','book','cake','car','cup','desk','door','frog','game','girl','gold','milk','mango','map','mouse','sand','ship','star','table','tiger','toy'];
const alpha=()=>{const v=r(0,2);let ws;
  if(LV===0||v===0){do{ws=shuffle(WORDS).slice(0,4)}while(new Set(ws.map(w=>w[0])).size<4)}
  else{const L1=pick(['b','c','d','g','m','s','t']);ws=shuffle(WORDS.filter(w=>w[0]===L1)).slice(0,4);if(ws.length<4){do{ws=shuffle(WORDS).slice(0,4)}while(new Set(ws.map(w=>w[0])).size<4)}}
  const sorted=[...ws].sort();const same=new Set(ws.map(w=>w[0])).size<4;
  if(v===2){const ord=sorted.join(', ');const wr=new Set();while(wr.size<3){const p=shuffle(ws).join(', ');if(p!==ord)wr.add(p)}
    return mk('Alphabetical order','Which list is in alphabetical order?',ord,[...wr],same?'They all start with the same letter, so look at the second letter (and the third if needed).':`Look at the first letters: ${sorted.map(w=>w[0]).join(', ')}. That is the order of the alphabet.`)}
  const first=v===0||Math.random()<.5,ans=first?sorted[0]:sorted[3];
  return mk('Alphabetical order',`Which word comes ${first?'first':'last'} in alphabetical order? ${ws.join(', ')}`,ans,ws.filter(w=>w!==ans),same?`All start with "${ws[0][0]}", so compare the second letters: ${sorted.join(', ')}.`:`In ABC order they go: ${sorted.join(', ')}.`)};
const E={
 'Alphabetical order':alpha,
 'Synonyms':bank('Synonyms',[
  ["Which word means the same as 'big'?","large",["small","tiny","short"],"Synonyms are words with the same meaning. Big and large mean the same."],
  ["Which word means the same as 'happy'?","glad",["sad","angry","tired"],"Happy and glad mean the same."],
  ["Which word means the same as 'small'?","little",["huge","tall","wide"],"Small and little mean the same."],
  ["Which word means the same as 'fast'?","quick",["slow","lazy","late"],"Fast and quick mean the same."],
  ["Which word means the same as 'begin'?","start",["finish","stop","end"],"Begin and start mean the same."],
  ["Which word means the same as 'shut'?","close",["open","push","pull"],"Shut and close mean the same."],
  ["Which word means the same as 'angry'?","cross",["kind","calm","pleased"],"Angry and cross mean the same."],
  ["Which word means the same as 'look'?","see",["hear","smell","taste"],"Look and see are synonyms."],
  ["Which word means the same as 'shout'?","yell",["whisper","sleep","sit"],"Shout and yell mean the same."],
  ["Which word means the same as 'pretty'?","beautiful",["ugly","dirty","old"],"Pretty and beautiful mean the same."],
  ["Which word means the same as 'scared'?","afraid",["brave","bold","happy"],"Scared and afraid mean the same."],
  ["Which word means the same as 'jump'?","leap",["sit","crawl","sleep"],"Jump and leap mean the same."],
  ["Which word means the same as 'end'?","finish",["start","begin","open"],"End and finish mean the same."],
  ["Which word means the same as 'cold'?","chilly",["hot","warm","sunny"],"Cold and chilly mean the same."],
  ["Which pair of words are synonyms?","sad and unhappy",["hot and cold","up and down","big and small"],"Sad and unhappy mean the same. The others are opposites."],
  ["Which pair of words are synonyms?","shut and close",["fast and slow","day and night","old and new"],"Shut and close mean the same; the others are opposites."],
  ["Choose a synonym for the word in capitals: 'The giant was HUGE.'","enormous",["tiny","short","weak"],"Huge and enormous both mean very big."],
  ["Choose a synonym for the word in capitals: 'The rabbit was QUICK.'","fast",["slow","sleepy","quiet"],"Quick and fast mean the same."]
 ]),
 'Irregular verbs':bank('Irregular verbs',[
  ["What is the past tense of 'go'?","went",["goed","gone","goes"],"Go is irregular: go → went."],
  ["What is the past tense of 'eat'?","ate",["eated","eaten","eats"],"Eat is irregular: eat → ate."],
  ["What is the past tense of 'see'?","saw",["seed","seen","sees"],"See is irregular: see → saw."],
  ["What is the past tense of 'come'?","came",["comed","come","comes"],"Come is irregular: come → came."],
  ["What is the past tense of 'sit'?","sat",["sitted","sits","sitten"],"Sit is irregular: sit → sat."],
  ["What is the past tense of 'take'?","took",["taked","taken","tooked"],"Take is irregular: take → took."],
  ["What is the past tense of 'make'?","made",["maked","makes","maden"],"Make is irregular: make → made."],
  ["What is the past tense of 'give'?","gave",["gived","given","gives"],"Give is irregular: give → gave."],
  ["What is the past tense of 'find'?","found",["finded","fond","finds"],"Find is irregular: find → found."],
  ["What is the past tense of 'drink'?","drank",["drinked","drunk","drinks"],"Drink is irregular: drink → drank."],
  ["What is the past tense of 'fly'?","flew",["flied","flown","flyed"],"Fly is irregular: fly → flew."],
  ["What is the past tense of 'buy'?","bought",["buyed","brought","buys"],"Buy is irregular: buy → bought."],
  ["What is the past tense of 'sing'?","sang",["singed","sung","sings"],"Sing is irregular: sing → sang."],
  ["What is the past tense of 'write'?","wrote",["writed","written","writes"],"Write is irregular: write → wrote."],
  ["Choose the right word: 'Yesterday I ___ to the park.'","went",["go","goed","going"],"Yesterday = past, so go becomes went."],
  ["Choose the right word: 'Last night we ___ a film.'","saw",["see","seed","seeing"],"Last night = past, so see becomes saw."],
  ["Which verb is irregular?","run",["jump","play","walk"],"Run → ran. Jump, play and walk just add -ed."]
 ]),
 'Plural nouns':bank('Plural nouns',[
  ["What is the plural of 'box'?","boxes",["boxs","boxies","box"],"Words ending in x add -es: box → boxes."],
  ["What is the plural of 'baby'?","babies",["babys","babyes","babies'"],"Consonant + y: change y to i and add -es: babies."],
  ["What is the plural of 'child'?","children",["childs","childes","childrens"],"Child is special: child → children."],
  ["What is the plural of 'mouse'?","mice",["mouses","mices","mouse"],"Mouse is special: mouse → mice."],
  ["What is the plural of 'leaf'?","leaves",["leafs","leafes","leavs"],"Many words ending in f change to -ves: leaf → leaves."],
  ["What is the plural of 'bus'?","buses",["buss","busies","bus"],"Words ending in s add -es: bus → buses."],
  ["What is the plural of 'tooth'?","teeth",["tooths","toothes","teeths"],"Tooth is special: tooth → teeth."],
  ["What is the plural of 'foot'?","feet",["foots","feets","footes"],"Foot is special: foot → feet."],
  ["What is the plural of 'sheep'?","sheep",["sheeps","sheepes","shoop"],"Sheep stays the same: one sheep, two sheep."],
  ["What is the plural of 'dish'?","dishes",["dishs","dishies","dish"],"Words ending in sh add -es: dish → dishes."],
  ["What is the plural of 'lady'?","ladies",["ladys","ladyes","ladis"],"Consonant + y: change y to i and add -es: ladies."],
  ["What is the plural of 'man'?","men",["mans","mens","manes"],"Man is special: man → men."],
  ["What is the plural of 'knife'?","knives",["knifes","knifs","knive"],"Knife → knives (f changes to v, add -es)."],
  ["What is the plural of 'toy'?","toys",["toies","toyes","toy"],"Vowel + y: just add s: toys."],
  ["What is the plural of 'watch'?","watches",["watchs","watchies","watch"],"Words ending in ch add -es: watches."],
  ["What is the plural of 'goose'?","geese",["gooses","geeses","goose"],"Goose is special: goose → geese."]
 ]),
 'Singular and plural':bank('Singular and plural',[
  ["Is 'cats' singular or plural?","plural",["singular","neither","both"],"Cats means more than one cat: plural."],
  ["Is 'pencil' singular or plural?","singular",["plural","neither","both"],"Pencil means just one: singular."],
  ["Is 'children' singular or plural?","plural",["singular","neither","both"],"Children means more than one child: plural."],
  ["What is the singular of 'puppies'?","puppy",["puppie","puppys","pup"],"Puppies → one puppy."],
  ["What is the singular of 'women'?","woman",["womans","women","womens"],"Women → one woman."],
  ["What is the singular of 'wolves'?","wolf",["wolve","wolfs","wolv"],"Wolves → one wolf."],
  ["Choose the right word: 'The dogs ___ loudly.'","bark",["barks","barking","barked's"],"Plural 'dogs' goes with 'bark' (no s)."],
  ["Choose the right word: 'The bird ___ in the tree.'","sings",["sing","singing","sungs"],"Singular 'bird' goes with 'sings'."],
  ["Choose the right word: 'There ___ three apples.'","are",["is","am","be"],"More than one (three apples) goes with 'are'."],
  ["Choose the right word: 'There ___ one cake.'","is",["are","am","were"],"One cake goes with 'is'."],
  ["Which word is singular?","tooth",["teeth","feet","mice"],"Tooth means one. Teeth, feet and mice are plural."],
  ["Which sentence is correct?","The boys are playing.",["The boys is playing.","The boy are playing.","The boys am playing."],"Plural 'boys' goes with 'are'."],
  ["Change to plural: 'one fox'","two foxes",["two foxs","two foxies","two fox"],"Words ending in x add -es."]
 ]),
 'Poems':bank('Poems',[
  ["What is a poem from a different culture?","a poem from another country or people, with their own ideas and words",["a poem with no words","a story with chapters","a list of instructions"],"These poems show how people in other places live, celebrate and think."],
  ["What is a verse (stanza) in a poem?","a group of lines together",["one single word","the title","the poet's name"],"Poems are split into verses, groups of lines, like paragraphs in a story."],
  ["What is rhyme?","words that end with the same sound",["words that mean the same","very long words","words in ABC order"],"Cat and hat rhyme: they end with the same sound."],
  ["Which pair of words rhyme?","cat and hat",["cat and dog","sun and moon","tree and leaf"],"Cat and hat end with the same sound, -at."],
  ["Which pair of words rhyme?","fly and sky",["fly and bird","sky and blue","fly and bee"],"Fly and sky both end with the -y sound."],
  ["What is repetition in a poem?","words or lines that are said again and again",["a word with a different meaning","a full stop","a new title"],"Repeating words or lines makes a poem fun to say and easy to remember."],
  ["In 'There Was an Old Lady', what did the old lady swallow first?","a fly",["a spider","a bird","a horse"],"The poem starts with the old lady swallowing a fly."],
  ["In 'There Was an Old Lady', why did she swallow the spider?","to catch the fly",["because she was hungry for cake","to make friends","by mistake while sleeping"],"Each animal is swallowed to catch the one before it: the spider was to catch the fly."],
  ["Why is 'There Was an Old Lady' funny?","She keeps swallowing bigger and bigger animals.",["She tells jokes.","She wins a race.","She sings in a choir."],"It is silly and impossible, and it keeps getting bigger, which makes it funny."],
  ["'There Was an Old Lady' repeats and adds a line each verse. What is this kind of poem called?","a cumulative poem",["a shape poem","a riddle","a letter"],"Each verse adds something new and repeats what came before: a cumulative poem."],
  ["In 'The Quarrel', what happens between the two children?","They argue and then make up.",["They win a prize.","They go on holiday.","They never speak again."],"The poem is about a quarrel (an argument) and making friends again."],
  ["What is a quarrel?","an argument",["a party","a holiday","a song"],"To quarrel means to argue."],
  ["What is the message of 'The Quarrel'?","Saying sorry and making up is better than staying angry.",["Always win every argument.","Never talk to your family.","Shouting is the best way."],"The children feel better once one says sorry and they are friends again."]
 ]),
 'Myths and legends':bank('Myths and legends',[
  ["What is a myth?","an old story that often explains how something began, with gods or magic",["a true news report","a recipe","a list of facts"],"Myths are very old stories, often explaining something in nature, with gods and magic."],
  ["What is a legend?","an old story about a hero, which may be partly true",["a shopping list","a poem about the weather","a joke"],"Legends tell of heroes and brave deeds; some may be based on real people."],
  ["Which is most likely in a myth?","gods, monsters or magic",["a phone and a computer","a bus timetable","a science test"],"Myths often have gods, monsters and magic."],
  ["In 'Theseus and the Minotaur', what was the Minotaur?","a monster that was half man and half bull",["a kind king","a big ship","a small dog"],"The Minotaur was half man, half bull."],
  ["Where did the Minotaur live?","in a maze called the labyrinth",["in a tree house","under the sea","in a school"],"The Minotaur lived in the labyrinth, a maze on the island of Crete."],
  ["Who helped Theseus find his way out of the labyrinth?","Ariadne",["the Minotaur","a giant","a spider"],"Ariadne, King Minos's daughter, helped him."],
  ["How did Theseus find his way back out of the maze?","He followed a ball of thread.",["He followed the stars.","He dug a tunnel.","He flew out."],"Ariadne gave him thread to unroll on the way in, so he could follow it back out."],
  ["What kind of character is Theseus?","a brave hero",["a lazy king","a scary monster","a funny clown"],"Theseus is the hero who faces the Minotaur."],
  ["'The First Spider' explains how spiders came to be. What kind of story is that?","a myth",["a news report","an instruction text","a diary"],"A story explaining how something began, often with gods or magic, is a myth."],
  ["In the Greek myth of the first spider, what was Arachne very good at?","weaving",["running","singing","cooking"],"Arachne was a wonderful weaver, which is why spiders weave webs."],
  ["What lesson do many myths teach?","not to be too proud or boastful",["always eat sweets","never go to school","be lazy"],"In many myths, being too proud gets a character into trouble."]
 ]),
 'Reading':bank('Reading',[
  ["Read: 'Sara put on her coat and took her umbrella. Dark clouds filled the sky.' What was the weather probably like?","rainy",["sunny and hot","snowy","windless and clear"],"Dark clouds and an umbrella tell us rain was coming."],
  ["Read: 'Ali yawned and rubbed his eyes. The clock said ten o'clock at night.' How did Ali feel?","sleepy",["excited","hungry","angry"],"Yawning, rubbing his eyes and a late time show he was sleepy."],
  ["Read: 'The cat jumped onto the table and knocked over the milk.' What fell over?","the milk",["the cat","the table","the chair"],"The cat knocked over the milk."],
  ["Read: 'Hamza smiled from ear to ear when he saw his birthday cake.' How did Hamza feel?","happy",["sad","scared","bored"],"Smiling from ear to ear means very happy."],
  ["Read: 'Bees make honey. They collect nectar from flowers.' Where do bees get nectar?","from flowers",["from trees' roots","from rivers","from honey jars"],"The text says they collect nectar from flowers."],
  ["Read: 'Ayesha's hands were shaking as she walked onto the stage.' How did Ayesha feel?","nervous",["sleepy","hungry","bored"],"Shaking hands before going on stage shows she was nervous."],
  ["Read: 'The ground was white and the children built a snowman.' What season is it?","winter",["summer","spring","autumn"],"Snow and a snowman mean winter."],
  ["Read: 'Zain dropped his ice cream and started to cry.' Why did Zain cry?","He dropped his ice cream.",["He won a race.","He was laughing.","He was sleepy."],"The first part of the sentence tells us why: he dropped his ice cream."],
  ["What does 'unseen comprehension' mean?","reading a new passage and answering questions about it",["copying from the book","writing a poem","learning spellings"],"Unseen means you have not read it before. Read slowly and look for clues in the text."],
  ["When answering a reading question, what should you do first?","read the passage carefully",["guess quickly","skip to the last line","copy the title"],"Read the whole passage, then find the answer in the text."]
 ])
};
const T={
 'Alphabetical order':'Look at the first letter of each word. If two words start with the same letter, look at the second letter.',
 'Synonyms':'Synonyms are words that mean the same, like big and large. Opposites (big and small) are antonyms, not synonyms.',
 'Irregular verbs':'Irregular verbs do not add -ed in the past: go → went, eat → ate, see → saw, come → came, take → took.',
 'Plural nouns':'Most words add -s. Add -es after s, x, sh, ch. Consonant + y → -ies. Some change: child → children, mouse → mice, foot → feet.',
 'Singular and plural':'Singular means one, plural means more than one. One thing goes with is; more than one goes with are.',
 'Poems':'Look for rhyme (same end sound), repetition (said again) and verses (groups of lines).',
 'Myths and legends':'Myths explain how things began, often with gods and magic. Legends are about heroes. Theseus beat the Minotaur in the labyrinth with Ariadne’s thread.',
 'Reading':'Read the whole passage first. Find the sentence that gives the answer, and look for clues about feelings and weather.'
};
SUBJECTS.push({id:'english',name:'English',icon:'Aa',topics:E,tips:T,note:'From the midterm syllabus: Grammar Booklet pages 30 to 39, Cambridge Units 3 and 4, the Reader, and the Poems Booklet. Tap a topic to leave it out.'});
})();
