// Falisha, Grade 5 Science: midterm syllabus headings (States of Matter; Systems and Diseases).
// Each item: [question, answer, [wrong answers], explanation].
(()=>{
const H={
 'Solids, liquids and gases':[
  ["Which state of matter can be squashed (compressed) the most?","gas",["solid","liquid","none of them"],"Gas particles have big gaps between them, so they can be pushed closer together."],
  ["Sand pours like a liquid. Why is sand still a solid?","each grain keeps its own shape and size",["it is wet","it is heavy","it is made of rock"],"Every single grain is hard and keeps its shape. Only the pile changes shape."],
  ["Which statement about liquids is TRUE?","they have a fixed volume but no fixed shape",["they have a fixed shape","they fill the whole container like a gas","they cannot flow"],"A liquid keeps the same amount (volume) but takes the shape of its container."],
  ["Honey and water are both liquids. What is different about honey?","it is more viscous (it flows more slowly)",["it is a solid","it is a gas","it has no volume"],"Viscous liquids are thick and flow slowly."]
 ],
 'Particles':[
  ["What happens to particles when a substance is heated?","they move faster",["they stop moving","they get smaller","they disappear"],"Heat gives particles more energy, so they move faster."],
  ["Why can you smell perfume from across a room?","gas particles spread out through the air",["the perfume turns into a solid","the air pushes it into your nose only","liquid particles jump into your nose"],"Perfume evaporates. Its gas particles move and spread into all the space around them."],
  ["In which state are the particles furthest apart?","gas",["solid","liquid","they are all the same"],"Gas particles are far apart and move freely in all directions."]
 ],
 'Changes of state':[
  ["Puddles dry up faster on a hot, windy day. Why?","heat and wind make water evaporate faster",["the water freezes","the water sinks into clouds","wind makes the water heavier"],"Warmth and moving air both speed up evaporation."],
  ["What is the boiling point of water?","100°C",["0°C","50°C","37°C"],"Pure water boils at 100°C."],
  ["Steam touches a cold window and forms drops. What is this change called?","condensation",["evaporation","melting","freezing"],"Gas cooling into liquid is condensation."],
  ["Which change is NOT reversible?","burning paper",["melting ice","freezing water","melting chocolate"],"Burning makes new substances (ash and smoke). You cannot get the paper back."],
  ["Which is the same temperature for water?","the melting point and the freezing point (0°C)",["the boiling point and the freezing point","the melting point and the boiling point","none of them"],"Ice melts at 0°C and water freezes at 0°C."]
 ],
 'Digestive system':[
  ["Where is most digested food absorbed into the blood?","small intestine",["stomach","large intestine","mouth"],"The small intestine is long and its walls let food pass into the blood."],
  ["What does the large intestine mainly take back from food waste?","water",["sugar","blood","air"],"The large intestine soaks up water, leaving solid waste."],
  ["What is the correct order of the digestive system?","mouth, food pipe, stomach, small intestine, large intestine",["mouth, stomach, food pipe, large intestine, small intestine","stomach, mouth, food pipe, small intestine, large intestine","mouth, food pipe, large intestine, stomach, small intestine"],"Food goes mouth → food pipe → stomach → small intestine → large intestine."]
 ],
 'Respiratory system':[
  ["What happens to your diaphragm when you breathe in?","it moves down and flattens",["it moves up","it stops working","it fills with blood"],"The diaphragm moves down, making room in the chest, and air rushes into the lungs."],
  ["Why does your breathing get faster when you run?","your muscles need more oxygen",["your lungs get smaller","you need less air","your heart stops"],"Working muscles need more oxygen, so you breathe faster and deeper."],
  ["What do the tiny hairs and mucus in your nose do?","trap dust and germs",["make blood","digest food","pump air"],"They clean the air before it reaches the lungs."]
 ],
 'Circulatory system':[
  ["Which blood vessels carry blood back to the heart?","veins",["arteries","capillaries","nerves"],"Veins carry blood back to the heart. Arteries carry it away."],
  ["What are capillaries?","very thin blood vessels",["heart chambers","bones","parts of the lungs"],"Capillaries are tiny vessels where oxygen and food pass into the body."],
  ["Why does your pulse rate go up when you exercise?","the heart beats faster to send more oxygen to muscles",["the blood gets thinner","the lungs stop","the heart gets smaller"],"More exercise means the muscles need more oxygen, so the heart pumps faster."]
 ],
 'Diseases and germs':[
  ["Which disease is caused by a deficiency (lack) of vitamin C?","scurvy",["rickets","flu","malaria"],"Not enough vitamin C causes scurvy: bleeding gums and tiredness."],
  ["Which disease is caused by a lack of vitamin D or calcium?","rickets",["scurvy","cholera","chickenpox"],"Rickets makes bones soft and weak."],
  ["Which disease spreads through dirty water?","cholera",["malaria","rickets","diabetes"],"Cholera germs live in dirty water and food."],
  ["Antibiotics are medicines that kill which germs?","bacteria",["viruses","all germs","fungi only"],"Antibiotics work on bacteria. They do not cure colds or flu, which are caused by viruses."]
 ],
 'Staying healthy':[
  ["How does a vaccine protect you?","it trains your body to fight a germ before you catch it",["it kills every germ in your house","it makes you grow taller","it cleans your blood"],"A vaccine teaches your body's defences to recognise a germ, so you do not get ill."],
  ["Why should you finish a course of medicine the doctor gives you?","so all the germs are killed",["so the bottle is empty","so you can grow","so you never get ill again"],"Stopping early can leave some germs alive."]
 ]
};
const S={
 'Solids, liquids and gases':bank('Solids, liquids and gases',[
  ["What are the three states of matter?","solid, liquid and gas",["hot, warm and cold","hard, soft and smooth","ice, water and wood"],"All matter is a solid, a liquid or a gas."],
  ["Which state of matter has a fixed shape?","solid",["liquid","gas","all of them"],"Solids keep their own shape."],
  ["Which state of matter takes the shape of its container but keeps the same volume?","liquid",["solid","gas","none of them"],"A liquid flows into the shape of its container, but the amount stays the same."],
  ["Which state of matter spreads out to fill the whole container?","gas",["solid","liquid","none of them"],"Gases spread out to fill any space."],
  ["Which of these is a solid?","stone",["milk","air","steam"],"A stone keeps its shape: it is a solid."],
  ["Which of these is a liquid?","juice",["ice","oxygen","wood"],"Juice flows and takes the shape of its glass: it is a liquid."],
  ["Which of these is a gas?","oxygen",["oil","sugar","salt"],"Oxygen spreads out to fill the space: it is a gas."],
  ["Which of these can flow?","water",["a brick","a pencil","a coin"],"Liquids and gases can flow. Solids cannot."],
  ["What is matter?","anything that has mass and takes up space",["only things you can see","only solids","only living things"],"Air, water and rocks are all matter."],
  ["Which state of matter can you usually NOT see?","many gases, like air",["solids","liquids","all of them"],"Most gases, like air, are invisible."],
  ["Which word describes a solid?","hard",["runny","spreads out","pours"],"Most solids are hard and keep their shape."],
  ["Is smoke from a fire mainly a solid, a liquid or a gas?","a gas carrying tiny bits of solid",["a liquid","only a solid","matter that is none of these"],"Smoke is hot gases carrying tiny solid bits (soot)."]
 ],H['Solids, liquids and gases']),
 'Particles':bank('Particles',[
  ["What is all matter made of?","tiny particles",["water","air","cells"],"All matter is made of particles too small to see."],
  ["How are particles arranged in a solid?","tightly packed in a fixed pattern",["far apart and moving fast","close together but sliding past each other","in no pattern at all, very far apart"],"Solid particles are packed tightly and only vibrate in place."],
  ["How are particles arranged in a liquid?","close together but able to slide past each other",["far apart","fixed in rows","not moving at all"],"Liquid particles touch but can move around each other, so liquids flow."],
  ["How do particles move in a gas?","quickly in all directions",["they only vibrate","they do not move","slowly in one line"],"Gas particles are far apart and move fast in every direction."],
  ["Why does a solid keep its shape?","its particles are held tightly in place",["its particles are far apart","it has no particles","its particles move fast"],"Strong forces hold solid particles in place."],
  ["Why can a liquid be poured?","its particles can slide past each other",["its particles are fixed","it has no particles","its particles are frozen"],"Sliding particles let a liquid flow."],
  ["In which state do particles only vibrate (shake) on the spot?","solid",["liquid","gas","all of them"],"Solid particles cannot move around; they just vibrate."],
  ["Which state has particles that are close together and moving?","liquid",["gas","solid","none"],"Liquid particles are close but move past each other."],
  ["Can we see particles with our eyes?","no, they are far too small",["yes, always","only in solids","only in gases"],"Particles are much too tiny to see."]
 ],H['Particles']),
 'Changes of state':bank('Changes of state',[
  ["What is it called when a solid turns into a liquid?","melting",["freezing","boiling","condensing"],"Heating a solid can melt it: ice → water."],
  ["What is it called when a liquid turns into a solid?","freezing",["melting","evaporating","condensing"],"Cooling a liquid can freeze it: water → ice."],
  ["What is it called when a liquid turns into a gas?","evaporation",["condensation","freezing","melting"],"A liquid evaporates into a gas: water → water vapour."],
  ["What is it called when a gas turns into a liquid?","condensation",["evaporation","melting","boiling"],"A gas cools and condenses into a liquid: steam → water drops."],
  ["At what temperature does water freeze?","0°C",["100°C","10°C","37°C"],"Water freezes (and ice melts) at 0°C."],
  ["What do we need to add to melt ice?","heat",["cold","salt water only","air"],"Heating gives particles energy to break free."],
  ["Which change happens when you leave butter in the sun?","melting",["freezing","condensing","boiling"],"The heat melts solid butter into a liquid."],
  ["Wet clothes dry on a washing line. Where does the water go?","it evaporates into the air",["it melts","it freezes","it turns into cloth"],"The water turns into water vapour and goes into the air."],
  ["Drops form on the outside of a cold glass of water. Why?","water vapour in the air condenses on the cold glass",["water leaks through the glass","the glass is melting","the water is boiling"],"Water vapour cools on the cold glass and turns into liquid drops."],
  ["Melting ice is a reversible change. What does that mean?","it can be changed back",["it can never change back","it makes a new substance","it only happens once"],"Water can be frozen back into ice."],
  ["What is boiling?","a liquid heated until it turns into gas very quickly with bubbles",["a gas turning into liquid","a solid turning into liquid","a liquid turning into solid"],"At the boiling point, bubbles of gas form all through the liquid."],
  ["In the water cycle, how do clouds form?","water vapour cools and condenses into tiny drops",["ice melts in the sky","rain evaporates","the sun makes water"],"Rising water vapour cools high up and condenses into clouds."],
  ["In the water cycle, what makes water from seas go up into the air?","evaporation by the sun's heat",["condensation","freezing","rain"],"The sun heats water so it evaporates."]
 ],H['Changes of state']),
 'Digestive system':bank('Digestive system',[
  ["What is the job of the digestive system?","to break down food so the body can use it",["to pump blood","to take in oxygen","to hold up the body"],"Digestion breaks food into tiny pieces that can pass into the blood."],
  ["Where does digestion start?","the mouth",["the stomach","the small intestine","the heart"],"Teeth chew food and saliva starts to break it down."],
  ["What do teeth do in digestion?","cut, tear and grind food",["make saliva","absorb food","store food"],"Teeth break food into small pieces."],
  ["What is saliva?","the liquid in your mouth that softens food",["a part of the stomach","a type of tooth","blood in the mouth"],"Saliva wets food and starts to digest it."],
  ["Which tube carries food from the mouth to the stomach?","food pipe (oesophagus)",["windpipe","artery","large intestine"],"The food pipe, or oesophagus, pushes food down to the stomach."],
  ["What does the stomach do?","churns food and mixes it with digestive juices",["pumps blood","takes in air","makes bones"],"The stomach's muscles mix food with acid and juices."],
  ["Which organ comes right after the stomach?","small intestine",["large intestine","food pipe","mouth"],"Food moves from the stomach into the small intestine."],
  ["What leaves the body as solid waste?","undigested food",["oxygen","blood","saliva"],"Food the body cannot use leaves as waste."],
  ["Which food helps food move through the intestines?","fibre, from fruit and vegetables",["sweets","fizzy drinks","oil"],"Fibre keeps the digestive system working well."],
  ["Which organ is NOT part of the digestive system?","lungs",["stomach","small intestine","food pipe"],"The lungs belong to the respiratory system."]
 ],H['Digestive system']),
 'Respiratory system':bank('Respiratory system',[
  ["What is the job of the respiratory system?","to take in oxygen and remove carbon dioxide",["to digest food","to pump blood","to move bones"],"We breathe in oxygen and breathe out carbon dioxide."],
  ["Which gas do we need to breathe in?","oxygen",["carbon dioxide","nitrogen only","steam"],"Our bodies need oxygen to live."],
  ["Which gas do we breathe out as waste?","carbon dioxide",["oxygen","hydrogen","helium"],"Carbon dioxide is the waste gas we breathe out."],
  ["Which are the main organs of breathing?","lungs",["kidneys","stomach","liver"],"The two lungs are in the chest."],
  ["Which tube carries air to the lungs?","windpipe (trachea)",["food pipe","vein","small intestine"],"Air goes down the windpipe into the lungs."],
  ["What protects the lungs?","the ribs (rib cage)",["the skull","the stomach","the spine only"],"The rib cage is a bony cage around the lungs and heart."],
  ["Where does oxygen pass into the blood?","the tiny air sacs in the lungs",["the stomach","the mouth","the heart"],"Tiny air sacs in the lungs let oxygen pass into the blood."],
  ["Which muscle under the lungs helps us breathe?","diaphragm",["biceps","heart","tongue"],"The diaphragm moves down and up to help us breathe in and out."],
  ["Which habit harms the lungs?","smoking",["exercise","breathing fresh air","sleeping"],"Smoke damages the lungs and causes disease."]
 ],H['Respiratory system']),
 'Circulatory system':bank('Circulatory system',[
  ["What is the job of the circulatory system?","to carry blood around the body",["to digest food","to breathe","to think"],"Blood carries oxygen and food to every part of the body."],
  ["Which organ pumps blood?","heart",["lungs","brain","stomach"],"The heart is a strong muscle that pumps blood."],
  ["What are the tubes that carry blood called?","blood vessels",["nerves","bones","muscles"],"Arteries, veins and capillaries are blood vessels."],
  ["Which blood vessels carry blood away from the heart?","arteries",["veins","nerves","windpipes"],"Arteries carry blood away from the heart."],
  ["What does blood carry to the body?","oxygen and food",["air bubbles only","bones","saliva"],"Blood delivers oxygen and digested food to cells."],
  ["What is your pulse?","the beat of blood pushed by your heart",["your breathing","your temperature","your height"],"You can feel the pulse at your wrist or neck."],
  ["Where can you feel your pulse easily?","on your wrist",["on your hair","on your nails","on your teeth"],"Press two fingers on the inside of your wrist."],
  ["How many times does an adult's heart beat in a minute at rest, roughly?","about 70",["about 7","about 700","about 7000"],"A resting adult heart beats about 60 to 100 times a minute."],
  ["Which helps keep the heart healthy?","regular exercise",["eating lots of fried food","sitting all day","smoking"],"Exercise makes the heart muscle stronger."]
 ],H['Circulatory system']),
 'Body systems':bank('Body systems',[
  ["What is a system in the body?","a group of organs working together",["one single cell","one bone","a type of food"],"For example, the mouth, stomach and intestines form the digestive system."],
  ["What is the job of the skeletal system?","to support, protect and help the body move",["to pump blood","to digest food","to breathe"],"Bones hold us up, protect organs and let us move."],
  ["Which bone protects the brain?","skull",["rib cage","spine","thigh bone"],"The skull is a hard case around the brain."],
  ["What do muscles do?","pull on bones to move them",["make blood","digest food","store air"],"Muscles contract (get shorter) to pull bones."],
  ["What is the control centre of the body?","brain",["heart","stomach","lungs"],"The brain controls the body through the nervous system."],
  ["What carries messages between the brain and the body?","nerves",["veins","bones","intestines"],"Nerves carry messages to and from the brain."],
  ["Which system does the heart belong to?","circulatory system",["digestive system","respiratory system","skeletal system"],"The heart and blood vessels make up the circulatory system."],
  ["Which system do the lungs belong to?","respiratory system",["circulatory system","digestive system","nervous system"],"Lungs are the main organs of the respiratory system."],
  ["Which system does the stomach belong to?","digestive system",["skeletal system","respiratory system","nervous system"],"The stomach breaks down food."],
  ["Which system does the spinal cord belong to?","nervous system",["digestive system","circulatory system","respiratory system"],"The brain, spinal cord and nerves make the nervous system."]
 ]),
 'Diseases and germs':bank('Diseases and germs',[
  ["What is a disease?","an illness that stops the body working properly",["a type of food","a healthy habit","a body system"],"Diseases make us unwell."],
  ["What are germs?","tiny living things that can cause disease",["vitamins","bones","particles of water"],"Germs such as bacteria and viruses are too small to see."],
  ["Which of these are germs?","bacteria and viruses",["vitamins and minerals","bones and muscles","proteins and fats"],"Bacteria and viruses are germs."],
  ["What is an infectious (communicable) disease?","a disease that can spread from person to person",["a disease you are born with only","a disease caused by not eating vitamins","a broken bone"],"Flu, colds and chickenpox spread from one person to another."],
  ["Which disease is NOT infectious?","diabetes",["flu","common cold","chickenpox"],"Diabetes cannot be caught from another person."],
  ["How does the common cold spread?","through coughs, sneezes and touching",["by eating vegetables","by exercising","by sleeping"],"Germs travel in droplets from coughs and sneezes."],
  ["Which insect spreads malaria?","mosquito",["butterfly","bee","ant"],"A mosquito bite can pass malaria germs into the blood."],
  ["Which insect can carry germs onto our food?","housefly",["ladybird","bee","butterfly"],"Flies land on dirt and then on food, carrying germs."],
  ["What is a deficiency disease?","a disease caused by not getting enough of a nutrient",["a disease caught from others","a disease from insects","an injury"],"Lack of a vitamin or mineral causes deficiency diseases."],
  ["Which is a sign of an infection?","fever (high temperature)",["growing taller","feeling hungry after play","sleeping well"],"Fever is the body fighting germs."]
 ],H['Diseases and germs']),
 'Staying healthy':bank('Staying healthy',[
  ["What is the best way to stop germs spreading from your hands?","wash hands with soap and water",["rinse with cold water only","wipe on your clothes","blow on them"],"Soap and water wash germs away."],
  ["When should you wash your hands?","before eating and after using the toilet",["only once a week","only after sleeping","never"],"Washing at these times stops germs reaching your mouth."],
  ["What should you do when you sneeze?","cover your nose and mouth with a tissue or elbow",["sneeze on your hands and touch others","sneeze into the air","hold your breath for a minute"],"Covering stops droplets carrying germs."],
  ["Why should we cover food?","to keep flies and germs off it",["to make it colder","to make it taste sweeter","to make it grow"],"Covered food stays clean."],
  ["Which helps stop mosquitoes breeding?","removing standing water",["leaving water in old tyres","opening windows at night","keeping pots full of water"],"Mosquitoes lay eggs in still water."],
  ["What does a balanced diet give your body?","all the nutrients it needs to stay healthy",["only sugar","only fat","only water"],"A balanced diet has carbohydrates, proteins, fats, vitamins, minerals, fibre and water."],
  ["Why is drinking clean water important?","dirty water can carry germs",["clean water has no taste","dirty water is colder","clean water makes you taller"],"Boiled or filtered water is safer to drink."],
  ["What is a vaccine?","a medicine that protects you from a disease",["a type of food","a germ that makes you ill","a bone"],"Vaccines, like the polio drops, help protect the body."],
  ["Which habit keeps your body healthy?","exercise and enough sleep",["eating sweets all day","staying up very late","never washing"],"Exercise and sleep help the body grow and fight illness."]
 ],H['Staying healthy'])
};
const T={
 'Solids, liquids and gases':'Solid: fixed shape and volume. Liquid: fixed volume, takes the shape of its container, flows. Gas: no fixed shape or volume, spreads out to fill any space.',
 'Particles':'Solid: packed tightly, only vibrate. Liquid: close together, slide past each other. Gas: far apart, move fast in all directions. Heating makes particles move faster.',
 'Changes of state':'Melting: solid → liquid. Freezing: liquid → solid. Evaporation: liquid → gas. Condensation: gas → liquid. Water freezes and melts at 0°C and boils at 100°C.',
 'Digestive system':'Mouth (teeth and saliva) → food pipe → stomach → small intestine (food goes into the blood) → large intestine (water taken back) → waste leaves the body.',
 'Respiratory system':'Nose → windpipe → lungs. Oxygen goes into the blood in tiny air sacs; carbon dioxide is breathed out. The diaphragm and ribs help us breathe.',
 'Circulatory system':'The heart pumps blood. Arteries carry blood away from the heart, veins carry it back, capillaries are tiny vessels in between. Blood carries oxygen and food.',
 'Body systems':'Digestive: food. Respiratory: breathing. Circulatory: heart and blood. Skeletal: bones. Muscular: movement. Nervous: brain, spinal cord and nerves.',
 'Diseases and germs':'Germs (bacteria, viruses) cause infectious diseases that spread: flu, cold, cholera, malaria. Lack of a nutrient causes deficiency diseases: scurvy (vitamin C), rickets (vitamin D or calcium).',
 'Staying healthy':'Wash hands with soap, cover coughs and sneezes, cover food, drink clean water, get vaccines, eat a balanced diet, exercise and sleep well.'
};
SUBJECTS.push({id:'science',name:'Science',icon:'🔬',topics:S,tips:T,note:'From the midterm syllabus: States of Matter, and Systems and Diseases. Tap a topic to leave it out.'});
})();
