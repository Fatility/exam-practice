// Azlan, Grade 3 Social Studies: test syllabus (Conservation of Natural Resources; Safety; Quaid-e-Azam Muhammad Ali Jinnah;
// Booklet pp. 22-39; Pakistan Book Atlas pp. 24-39).
// Each item: [question, answer, [wrong answers], explanation].
(()=>{
const H={
 'Natural resources':[
  ["Which resource will run out one day if we keep using it?","coal",["sunlight","wind","air"],"Coal, oil and gas take millions of years to form, so they can run out."],
  ["Which resource can be used again and again?","sunlight",["coal","oil","natural gas"],"The sun shines every day. It is a renewable resource."],
  ["Why should we plant a new tree when one is cut down?","so that we do not run out of trees",["to make the air dirty","to stop the rain","to make roads"],"Trees give us wood, fruit, shade and clean air."]
 ],
 'Saving resources':[
  ["Old newspapers are made into new paper. Which R is this?","recycle",["reduce","reuse","repair"],"Recycling turns used things into new things."],
  ["You use an empty jam jar to keep pencils. Which R is this?","reuse",["reduce","recycle","remove"],"Reuse means using something again instead of throwing it away."],
  ["Which helps keep rivers clean?","not throwing rubbish into them",["washing cars in them","throwing plastic bags in them","pouring oil in them"],"Rubbish and oil make water dirty for fish, animals and people."]
 ],
 'Road safety':[
  ["In Pakistan, cars drive on the left. Which way should you look first before crossing?","right",["left","up","behind"],"Look right, then left, then right again."],
  ["The traffic light is yellow. What should drivers do?","get ready to stop",["drive faster","stop and get out","turn around"],"Yellow means the light is about to turn red."]
 ],
 'Safety at home and school':[
  ["Your clothes catch fire. What should you do?","stop, drop and roll",["run fast","jump up and down","open a window"],"Running makes the fire bigger. Rolling puts it out."],
  ["A stranger offers you sweets and asks you to come with him. What should you do?","say no, move away and tell a grown-up you trust",["go with him","take the sweets and stay","tell him your address"],"Never go anywhere with a stranger."]
 ],
 'Quaid-e-Azam':[
  ["Why do we call Muhammad Ali Jinnah the Founder of Pakistan?","he led the Muslims to get a separate country, Pakistan",["he built Karachi","he wrote the national anthem","he was the first cricket captain"],"He worked hard so that Muslims could have their own homeland."],
  ["Quaid-e-Azam's birthday is a holiday in Pakistan. On which date is it?","25 December",["14 August","23 March","11 September"],"He was born on 25 December 1876."],
  ["How old was Pakistan when the Quaid died in 1948?","about 1 year",["about 10 years","about 50 years","100 years"],"Pakistan was made in August 1947 and he died in September 1948."]
 ],
 'Pakistan on the map':[
  ["Which country is to the east of Pakistan?","India",["China","Iran","Afghanistan"],"India shares a long border with Pakistan on the east."],
  ["Which province is the largest by area?","Balochistan",["Punjab","Sindh","Khyber Pakhtunkhwa"],"Balochistan is the biggest province but has fewer people."],
  ["Which province has the most people?","Punjab",["Balochistan","Sindh","Khyber Pakhtunkhwa"],"More people live in Punjab than in any other province."]
 ]
};
const S={
 'Natural resources':bank('Natural resources',[
  ["What are natural resources?","useful things that come from nature",["things made in factories","toys and games","buildings and roads"],"Air, water, soil, sunlight, plants, animals and minerals are natural resources."],
  ["Which of these is a natural resource?","water",["plastic","a car","a computer"],"Water comes from nature. Plastic and cars are made by people."],
  ["Which natural resource do we need to breathe?","air",["soil","coal","gold"],"We breathe in air to stay alive."],
  ["Which natural resource do plants grow in?","soil",["air only","coal","salt"],"Plants take water and food from the soil."],
  ["Which of these do we get from trees?","wood, fruit and shade",["coal and gas","salt and oil","iron and gold"],"Forests give us wood, fruit, shade and clean air."],
  ["Which of these is a mineral?","salt",["wood","milk","cotton"],"Minerals like salt, coal and gas are found in the ground."],
  ["Which is a renewable resource?","wind",["coal","oil","natural gas"],"Renewable resources do not run out."],
  ["Which is a non-renewable resource?","oil",["sunlight","wind","water"],"Oil, coal and gas will run out one day."],
  ["What do we get from animals?","milk, meat, wool and leather",["coal and oil","sand and stones","paper and glass"],"Animals are a natural resource too."],
  ["Why is water an important natural resource?","we need it to drink, cook, wash and grow crops",["it makes toys","it gives us electricity only","we do not need it"],"No living thing can live without water."],
  ["Which famous salt mine is in Pakistan?","Khewra Salt Mine",["Thar Salt Mine","Karachi Salt Mine","Murree Salt Mine"],"Pink rock salt comes from the Khewra Salt Mine in Punjab."],
  ["What gives us light and heat every day?","the sun",["the moon","coal","the stars"],"The sun is our most important source of light and heat."]
 ],H['Natural resources']),
 'Saving resources':bank('Saving resources',[
  ["What does conservation mean?","using natural resources carefully and not wasting them",["using as much as we want","throwing things away","cutting down all the trees"],"Conservation keeps resources safe for the future."],
  ["What are the 3 Rs?","Reduce, Reuse, Recycle",["Read, Write, Repeat","Run, Rest, Relax","Rain, River, Rock"],"The 3 Rs help us waste less."],
  ["What does reduce mean?","use less",["use again","make into something new","throw away"],"Reduce means using fewer things so there is less waste."],
  ["How can you save water while brushing your teeth?","turn off the tap",["leave the tap running","use a hose pipe","fill the bath"],"Turning off the tap saves many litres of water."],
  ["How can you save electricity?","switch off lights and fans when you leave a room",["leave the TV on all night","keep the fridge door open","switch on all the lights"],"Saving electricity also saves fuel like gas and oil."],
  ["What is it called when many trees are cut down?","deforestation",["recycling","conservation","irrigation"],"Deforestation harms animals and makes the air less clean."],
  ["Which is a good way to look after trees?","plant more trees",["cut them all down","burn the forests","break their branches"],"Planting trees keeps the Earth green and the air clean."],
  ["What is pollution?","making air, water or land dirty",["cleaning the river","planting trees","saving water"],"Smoke, rubbish and oil cause pollution."],
  ["Which causes air pollution?","smoke from cars and factories",["planting trees","flowers","clean wind"],"Smoke puts harmful gases into the air."],
  ["Where should we put rubbish?","in a dustbin",["on the road","in a river","in the park"],"Using a dustbin keeps our surroundings clean."],
  ["Why should we use cloth bags instead of plastic bags?","plastic bags pollute land and water for a long time",["cloth bags are heavier","plastic bags are better for animals","cloth bags pollute rivers"],"Plastic takes hundreds of years to break down."],
  ["Who should look after natural resources?","everyone",["only the government","only farmers","nobody"],"We all share the Earth, so we all must save its resources."]
 ],H['Saving resources']),
 'Road safety':bank('Road safety',[
  ["What does a red traffic light mean?","stop",["go","get ready","drive fast"],"Red means stop."],
  ["What does a green traffic light mean?","go",["stop","wait","turn back"],"Green means it is safe to go."],
  ["What does a yellow traffic light mean?","get ready",["go fast","park","sound the horn"],"Yellow comes between green and red."],
  ["Where should you cross the road?","at a zebra crossing",["between parked cars","on a bend","anywhere you like"],"A zebra crossing has black and white stripes."],
  ["Where should you walk when there is no footpath?","on the side of the road, facing the traffic",["in the middle of the road","on the wrong side with your back to cars","on the railway line"],"Facing the traffic lets you see cars coming."],
  ["Where should you walk on a busy road?","on the footpath",["in the middle of the road","between cars","on the road edge with your eyes closed"],"The footpath is made for people walking."],
  ["What should you wear in a car?","a seat belt",["a helmet","a raincoat","sunglasses"],"A seat belt keeps you safe if the car stops suddenly."],
  ["What should you wear on a motorbike?","a helmet",["a seat belt","a cap","a scarf"],"A helmet protects your head."],
  ["Who helps children cross the road near schools?","a traffic warden or crossing guard",["a shopkeeper","a doctor","a pilot"],"Traffic wardens control traffic and keep people safe."],
  ["Why should you not play on the road?","cars may hit you",["roads are too clean","it is too quiet","the road is soft"],"Play in a park or playground instead."],
  ["What is an overhead bridge for?","crossing a busy road safely",["parking cars","watching trains","selling things"],"An overhead (pedestrian) bridge takes you over the traffic."],
  ["How should you get out of a car or bus?","after it stops, from the side next to the footpath",["while it is moving","from the side with traffic","through the window"],"Wait for it to stop and step out away from traffic."]
 ],H['Road safety']),
 'Safety at home and school':bank('Safety at home and school',[
  ["Why should you never touch a switch with wet hands?","you could get an electric shock",["the switch will break","the light will go off","the water will dry"],"Water and electricity are very dangerous together."],
  ["What should you do if you see a fire?","move away and tell a grown-up at once",["try to touch it","hide under the bed","throw paper on it"],"Grown-ups can call the fire brigade."],
  ["What should you never play with?","matches and lighters",["building blocks","a ball","crayons"],"Matches and lighters can start fires."],
  ["Who should give you medicine?","a parent or a doctor",["a friend","a stranger","yourself"],"Medicines can make you ill if you take the wrong ones."],
  ["Someone you do not know knocks at the door when you are alone. What should you do?","not open the door",["open it at once","invite them in","tell them you are alone"],"Only a grown-up should open the door to strangers."],
  ["Why should you not run near a swimming pool?","you could slip and fall",["the water will get dirty","it is too slow","the pool will close"],"Wet floors are slippery."],
  ["Where should sharp knives be kept?","out of reach of small children",["on the floor","in your school bag","under your pillow"],"Sharp things can cause cuts."],
  ["What should you do in a fire drill at school?","walk quietly in a line to the safe place",["run and push","hide in the classroom","take your books first"],"Stay calm and follow your teacher."],
  ["Which number do you call in Pakistan for the police?","15",["1122","16","115"],"The police helpline is 15."],
  ["Which number do you call for Rescue (emergency help)?","1122",["15","10","999"],"Rescue 1122 sends help in an emergency."],
  ["What should you do if you get lost in a market?","stay where you are and ask a shopkeeper or police officer for help",["walk home alone","go with a stranger","cry and run around"],"Staying in one place makes it easier for your family to find you."],
  ["Why should you not put things into electric sockets?","you could get an electric shock",["the socket will get dirty","it is too boring","the fan will stop"],"Only plugs go in sockets, put in by grown-ups."]
 ],H['Safety at home and school']),
 'Quaid-e-Azam':bank('Quaid-e-Azam',[
  ["What was the Quaid-e-Azam's real name?","Muhammad Ali Jinnah",["Allama Muhammad Iqbal","Liaquat Ali Khan","Sir Syed Ahmad Khan"],"Quaid-e-Azam is a title. His name was Muhammad Ali Jinnah."],
  ["What does 'Quaid-e-Azam' mean?","Great Leader",["Great Poet","Great King","Great Teacher"],"People gave him this title because he led them to freedom."],
  ["When was the Quaid-e-Azam born?","25 December 1876",["14 August 1947","23 March 1940","11 September 1948"],"He was born on 25 December 1876."],
  ["In which city was he born?","Karachi",["Lahore","Islamabad","Quetta"],"He was born in Karachi."],
  ["Where did he go to study law?","England",["America","China","Saudi Arabia"],"He studied law in London and became a barrister."],
  ["What was his job before he became a leader?","lawyer (barrister)",["doctor","farmer","soldier"],"He was a famous lawyer."],
  ["Which party did he lead?","the All-India Muslim League",["the Congress","the Labour Party","the Cricket Board"],"The Muslim League worked for a separate homeland for Muslims."],
  ["When did Pakistan come into being?","14 August 1947",["25 December 1876","23 March 1940","11 September 1948"],"We celebrate Independence Day on 14 August."],
  ["What did the Quaid-e-Azam become when Pakistan was made?","the first Governor-General of Pakistan",["the first cricket captain","the first doctor","the first poet"],"He was Pakistan's first Governor-General."],
  ["When did the Quaid-e-Azam die?","11 September 1948",["25 December 1876","14 August 1947","23 March 1956"],"He died one year after Pakistan was made."],
  ["Where is the Quaid-e-Azam buried?","Mazar-e-Quaid, Karachi",["Badshahi Mosque, Lahore","Faisal Mosque, Islamabad","Minar-e-Pakistan, Lahore"],"His tomb, the Mazar-e-Quaid, is in Karachi."],
  ["What was the Quaid's motto?","Unity, Faith, Discipline",["Work, Work and Work only","Read, Write, Learn","Peace, Love, Joy"],"Unity, Faith and Discipline was his famous motto."],
  ["What was the name of his sister who helped him?","Fatima Jinnah",["Mithi Bai","Ruttie Jinnah","Benazir Bhutto"],"Fatima Jinnah is called Madar-e-Millat, Mother of the Nation."],
  ["What is the Quaid-e-Azam also called?","Founder of Pakistan",["Poet of the East","Father of Cricket","King of Pakistan"],"He founded Pakistan. Allama Iqbal is called the Poet of the East."]
 ],H['Quaid-e-Azam']),
 'Pakistan on the map':bank('Pakistan on the map',[
  ["What is the capital of Pakistan?","Islamabad",["Karachi","Lahore","Peshawar"],"Islamabad is the federal capital."],
  ["How many provinces does Pakistan have?","4",["3","5","6"],"Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan."],
  ["What is the capital of Punjab?","Lahore",["Karachi","Quetta","Peshawar"],"Lahore is the capital of Punjab."],
  ["What is the capital of Sindh?","Karachi",["Lahore","Hyderabad","Quetta"],"Karachi is the capital of Sindh and the biggest city in Pakistan."],
  ["What is the capital of Khyber Pakhtunkhwa?","Peshawar",["Quetta","Lahore","Islamabad"],"Peshawar is the capital of Khyber Pakhtunkhwa."],
  ["What is the capital of Balochistan?","Quetta",["Peshawar","Karachi","Gwadar"],"Quetta is the capital of Balochistan."],
  ["Which country is to the north-east of Pakistan?","China",["India","Iran","Afghanistan"],"China is in the north-east, across the high mountains."],
  ["Which country is to the west of Pakistan?","Iran",["India","China","Bangladesh"],"Iran is in the west. Afghanistan is in the north-west."],
  ["Which sea is to the south of Pakistan?","the Arabian Sea",["the Red Sea","the Black Sea","the Dead Sea"],"Karachi and Gwadar are on the Arabian Sea."],
  ["What is the longest river in Pakistan?","the Indus",["the Ravi","the Jhelum","the Chenab"],"The Indus flows from the north all the way to the Arabian Sea."],
  ["What is the highest mountain in Pakistan?","K2",["Mount Everest","Margalla Hills","Tirich Mir"],"K2 is the second highest mountain in the world."],
  ["Which is the biggest city in Pakistan?","Karachi",["Islamabad","Quetta","Multan"],"Karachi has the most people."],
  ["What does an atlas have in it?","maps",["stories","songs","recipes"],"An atlas is a book of maps."],
  ["On a map, which colour shows water?","blue",["green","brown","red"],"Rivers, lakes and seas are blue on maps."],
  ["On most maps, which direction is at the top?","north",["south","east","west"],"North is usually at the top of a map."],
  ["What does the key on a map tell us?","what the symbols mean",["how far apart places are","the name of the map maker","the time"],"The key explains the symbols and colours."]
 ],H['Pakistan on the map'])
};
const T={
 'Natural resources':'Natural resources come from nature: air, water, soil, sunlight, plants, animals and minerals. Renewable (do not run out): sun, wind, water. Non-renewable (can run out): coal, oil, gas. Khewra Salt Mine is in Punjab.',
 'Saving resources':'Conservation means using resources carefully. 3 Rs: Reduce (use less), Reuse (use again), Recycle (make into something new). Turn off taps and lights, plant trees, do not litter, use cloth bags. Pollution makes air, water and land dirty.',
 'Road safety':'Red = stop, yellow = get ready, green = go. Cross at a zebra crossing or overhead bridge. Look right, left, right again. Walk on the footpath. Seat belt in a car, helmet on a motorbike. Never play on the road.',
 'Safety at home and school':'Never touch switches with wet hands or play with matches. Stop, drop and roll if clothes catch fire. Do not open the door to strangers. Medicine only from a parent or doctor. Police 15, Rescue 1122.',
 'Quaid-e-Azam':'Muhammad Ali Jinnah, Quaid-e-Azam (Great Leader), Founder of Pakistan. Born 25 December 1876 in Karachi. Lawyer, studied in England. Led the Muslim League. Pakistan made 14 August 1947; first Governor-General. Died 11 September 1948; buried at Mazar-e-Quaid, Karachi. Motto: Unity, Faith, Discipline.',
 'Pakistan on the map':'Capital: Islamabad. Provinces and capitals: Punjab (Lahore), Sindh (Karachi), Khyber Pakhtunkhwa (Peshawar), Balochistan (Quetta). Neighbours: China (north-east), India (east), Afghanistan (north-west), Iran (west). Arabian Sea in the south. Longest river: Indus. Highest mountain: K2.'
};
SUBJECTS.push({id:'social-studies',name:'Social Studies',icon:'🗺️',topics:S,tips:T,note:'From the test syllabus: Natural Resources, Safety, Quaid-e-Azam and the Pakistan atlas. Tap a topic to leave it out.'});
})();
