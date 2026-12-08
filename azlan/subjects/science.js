// Azlan, Grade 3 Science: test syllabus (How Can We Classify Animals? Booklet pp. 11-31; The Human Body Booklet pp. 46-50,
// Workbook pp. 31, 34, 35; Light Workbook pp. 65-69; Earth in Space Workbook pp. 76-79).
// Each item: [question, answer, [wrong answers], explanation].
(()=>{
const H={
 'Classifying animals':[
  ["Which animal is a mammal that can fly?","bat",["sparrow","butterfly","eagle"],"A bat has fur and feeds its babies milk, so it is a mammal, even though it flies."],
  ["Which animal is a mammal that lives in the sea?","whale",["shark","octopus","crab"],"A whale breathes air and feeds its babies milk. A shark is a fish."],
  ["A frog lays eggs in water and has smooth, wet skin. What group is it in?","amphibians",["reptiles","fish","mammals"],"Amphibians start life in water and later live on land too."],
  ["Which is NOT an insect?","spider",["ant","bee","butterfly"],"A spider has 8 legs. Insects have 6 legs."],
  ["Which animal is a reptile?","crocodile",["frog","dolphin","penguin"],"Crocodiles have dry, scaly skin and lay eggs on land."],
  ["A penguin cannot fly. Why is it still a bird?","it has feathers, a beak and lays eggs",["it lives in the cold","it can swim","it is black and white"],"All birds have feathers and beaks and lay eggs."]
 ],
 'The human body':[
  ["Which bones protect your heart and lungs?","ribs",["skull","leg bones","finger bones"],"The ribs make a cage around the heart and lungs."],
  ["What happens to a muscle when it pulls a bone?","it gets shorter and fatter (contracts)",["it gets longer","it breaks","it turns into bone"],"Muscles pull by getting shorter. They can only pull, not push."],
  ["What is the place where two bones meet called?","a joint",["a muscle","a vein","a rib"],"Knees, elbows and shoulders are joints. They let us bend."]
 ],
 'Light':[
  ["When does your shadow look shortest?","at midday, when the sun is high",["early morning","late evening","at night"],"When the sun is high in the sky, shadows are short."],
  ["The moon shines at night. Is it a light source?","no, it reflects light from the sun",["yes, it makes its own light","yes, it is on fire","no, it is made of ice"],"The moon has no light of its own. It reflects sunlight."],
  ["Why is a shadow formed?","an object blocks the light",["light goes through the object","the object makes darkness","the sun turns off"],"Light travels in straight lines. When something blocks it, a shadow forms behind it."]
 ],
 'Earth in space':[
  ["Why does the sun seem to move across the sky?","the Earth is spinning",["the sun goes around the Earth every day","the clouds push it","the moon pulls it"],"The sun stays still. The Earth spins, so the sun seems to move."],
  ["In which direction does the sun rise?","east",["west","north","south"],"The sun rises in the east and sets in the west."],
  ["About how long does the moon take to go around the Earth?","about a month",["one day","one year","one hour"],"The moon orbits the Earth about once a month."]
 ]
};
const S={
 'Classifying animals':bank('Classifying animals',[
  ["What does it mean to classify animals?","to sort them into groups by what they are like",["to count them","to feed them","to draw them"],"We put animals with the same features in the same group."],
  ["What is a vertebrate?","an animal with a backbone",["an animal without a backbone","an animal with wings","an animal that lives in water"],"Vertebrates have a backbone inside their body."],
  ["What is an invertebrate?","an animal without a backbone",["an animal with a backbone","a very big animal","an animal with fur"],"Worms, insects and snails have no backbone."],
  ["Which animal is a vertebrate?","dog",["worm","snail","ant"],"A dog has a backbone."],
  ["Which animal is an invertebrate?","earthworm",["cat","fish","eagle"],"An earthworm has no backbone."],
  ["Which group of animals has fur or hair and feeds babies milk?","mammals",["birds","fish","reptiles"],"Mammals have fur or hair and feed their young milk."],
  ["Which group of animals has feathers and a beak?","birds",["mammals","fish","insects"],"All birds have feathers and beaks."],
  ["Which group of animals has gills, fins and scales?","fish",["birds","mammals","amphibians"],"Fish breathe with gills and swim with fins."],
  ["Which group has dry, scaly skin, like snakes and lizards?","reptiles",["amphibians","mammals","birds"],"Reptiles have dry scales."],
  ["Which group lives in water and on land and has moist skin, like frogs?","amphibians",["reptiles","fish","birds"],"Frogs and toads are amphibians."],
  ["How many legs does an insect have?","6",["8","4","10"],"Insects have 6 legs and 3 body parts."],
  ["Which animal is a mammal?","cow",["hen","lizard","fish"],"A cow has hair and feeds its calf milk."],
  ["Which animal is a bird?","parrot",["bat","butterfly","bee"],"A parrot has feathers and a beak."],
  ["Which animal is a fish?","shark",["dolphin","whale","turtle"],"A shark has gills and fins. Dolphins and whales are mammals."],
  ["Which animal is an insect?","ant",["spider","worm","snail"],"An ant has 6 legs."],
  ["How do fish breathe under water?","with gills",["with lungs","through their tail","with feathers"],"Gills take oxygen from water."],
  ["Which body covering does a bird have?","feathers",["fur","scales","shell"],"Feathers keep birds warm and help them fly."]
 ],H['Classifying animals']),
 'The human body':bank('The human body',[
  ["What is the skeleton?","all the bones in the body",["all the muscles","the skin","the blood"],"Our skeleton is made of bones joined together."],
  ["Name one job of the skeleton.","it holds the body up (support)",["it digests food","it pumps blood","it helps us see"],"The skeleton supports, protects and helps us move."],
  ["Which bone protects your brain?","skull",["ribs","spine","knee cap"],"The skull is a hard case around the brain."],
  ["What is the backbone also called?","spine",["skull","rib","hip"],"The spine runs down the middle of your back."],
  ["What helps bones to move?","muscles",["hair","nails","teeth"],"Muscles pull on bones to move them."],
  ["Which organ pumps blood around the body?","heart",["brain","stomach","lungs"],"The heart is a muscle that pumps blood."],
  ["Which organs help us breathe?","lungs",["heart","stomach","kidneys"],"We breathe air into our lungs."],
  ["Which organ controls the whole body?","brain",["heart","stomach","liver"],"The brain controls thinking and movement."],
  ["Where does food go after we swallow it?","to the stomach",["to the lungs","to the brain","to the heart"],"Food goes down the food pipe to the stomach."],
  ["Which food helps build strong bones?","milk",["sweets","chips","fizzy drinks"],"Milk has calcium, which makes bones strong."],
  ["Which helps keep our body healthy?","exercise, sleep and healthy food",["only sweets","staying up late","no water"],"Exercise, sleep and good food keep us healthy."],
  ["What would happen to us without a skeleton?","we could not stand up",["we would grow faster","we would see better","nothing"],"Without bones our body would be floppy."]
 ],H['The human body']),
 'Light':bank('Light',[
  ["What is a light source?","something that makes its own light",["something that blocks light","something dark","something that reflects light only"],"The sun, a torch and a candle make their own light."],
  ["Which is a natural light source?","the sun",["a torch","a lamp","a candle"],"The sun gives light naturally. People make torches and lamps."],
  ["Which is a man-made light source?","a light bulb",["the sun","a star","lightning"],"People made light bulbs."],
  ["Which is NOT a light source?","a mirror",["the sun","a torch","a fire"],"A mirror only reflects light. It does not make light."],
  ["We need light to...","see things",["hear things","smell things","taste things"],"Light enters our eyes so we can see."],
  ["Light travels in...","straight lines",["circles","zigzags","curves only"],"Light goes in straight lines."],
  ["What is a shadow?","a dark shape made when something blocks light",["a light source","a reflection in water","a kind of mirror"],"Shadows form where light cannot reach."],
  ["A material that lets all light through is...","transparent",["opaque","translucent","shiny"],"Clear glass is transparent: you can see through it."],
  ["A material that lets no light through is...","opaque",["transparent","translucent","clear"],"Wood and cardboard are opaque. They make dark shadows."],
  ["A material that lets some light through is...","translucent",["opaque","transparent","dark"],"Tracing paper and frosted glass are translucent."],
  ["Which material is transparent?","clear glass",["wood","brick","cardboard"],"You can see clearly through clear glass."],
  ["What happens to light when it hits a mirror?","it bounces off (reflects)",["it stops","it goes through","it turns dark"],"Shiny smooth surfaces reflect light."],
  ["Why should we never look straight at the sun?","it can hurt our eyes",["it makes us sleepy","it is too far","it makes us cold"],"Sunlight is very strong and can damage eyes."]
 ],H['Light']),
 'Earth in space':bank('Earth in space',[
  ["What shape is the Earth?","round, like a ball (sphere)",["flat","square","like a triangle"],"The Earth is a sphere."],
  ["What is the sun?","a star",["a planet","a moon","a cloud"],"The sun is a star, a huge ball of hot gas."],
  ["What goes around the Earth?","the moon",["the sun","Mars","the stars"],"The moon moves around (orbits) the Earth."],
  ["What does the Earth go around?","the sun",["the moon","Mars","a cloud"],"The Earth orbits the sun."],
  ["How long does the Earth take to go around the sun?","one year (about 365 days)",["one day","one week","one month"],"One trip around the sun takes one year."],
  ["How long does the Earth take to spin around once?","one day (24 hours)",["one year","one month","one hour"],"One full spin takes 24 hours."],
  ["What causes day and night?","the Earth spinning",["the sun switching off","the moon covering the sun","clouds"],"The side facing the sun has day. The side facing away has night."],
  ["When it is day in Pakistan, the other side of the Earth has...","night",["day too","no time","winter only"],"The side turned away from the sun is in darkness."],
  ["Which planet do we live on?","Earth",["Mars","Jupiter","Venus"],"We live on planet Earth."],
  ["What is an orbit?","the path an object takes around another object",["a type of star","a space rocket","a cloud"],"The Earth's path around the sun is its orbit."],
  ["Which is the biggest of these?","the sun",["the Earth","the moon","a mountain"],"The sun is much bigger than the Earth."],
  ["In which direction does the sun set?","west",["east","north","south"],"The sun sets in the west."]
 ],H['Earth in space'])
};
const T={
 'Classifying animals':'Vertebrates have a backbone: mammals (fur, milk), birds (feathers, beak), fish (gills, fins), reptiles (dry scales), amphibians (moist skin, water and land). Invertebrates have no backbone: insects (6 legs), spiders (8 legs), worms, snails.',
 'The human body':'The skeleton supports, protects and helps us move. Skull protects the brain, ribs protect the heart and lungs. Muscles pull bones. Heart pumps blood, lungs breathe, brain controls the body.',
 'Light':'Light sources make light: sun, torch, candle. Light travels in straight lines. Shadows form when light is blocked. Transparent: all light through. Translucent: some. Opaque: none.',
 'Earth in space':'The sun is a star. The Earth spins once a day (day and night) and goes around the sun once a year. The moon goes around the Earth. The sun rises in the east and sets in the west.'
};
SUBJECTS.push({id:'science',name:'Science',icon:'🔬',topics:S,tips:T,note:'From the test syllabus: Classifying Animals, The Human Body, Light and Earth in Space. Tap a topic to leave it out.'});
})();
