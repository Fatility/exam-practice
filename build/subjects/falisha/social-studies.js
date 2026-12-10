// Falisha, Grade 5 Social Studies: test syllabus (Geography Booklet pp. 8-14; Climate of Pakistan Booklet pp. 25-31;
// The Fertile Crescent Booklet pp. 58-62).
// Each item: [question, answer, [wrong answers], explanation].
(()=>{
const H={
 'Globe and maps':[
  ["Why does a flat map of the whole world always stretch some places?","a round Earth cannot be laid flat without stretching",["map makers make mistakes","the Earth is flat","countries keep changing size"],"Only a globe shows sizes and shapes correctly, because the Earth is round."],
  ["A map has a scale of 1 cm = 10 km. Two towns are 4 cm apart on the map. How far apart are they really?","40 km",["4 km","14 km","400 km"],"4 × 10 km = 40 km."],
  ["You walk from home towards the sunrise. Which direction are you going?","east",["west","north","south"],"The sun rises in the east."],
  ["Which direction is exactly between south and west?","south-west",["north-west","south-east","north-east"],"Intermediate directions join the two cardinal directions next to them."]
 ],
 'Latitude and longitude':[
  ["Pakistan lies between about 24°N and 37°N. In which hemisphere is Pakistan?","Northern Hemisphere",["Southern Hemisphere","on the Equator","at the South Pole"],"N means north of the Equator."],
  ["Which line of latitude is at 23.5° north?","Tropic of Cancer",["Tropic of Capricorn","Arctic Circle","Equator"],"The Tropic of Cancer is 23.5°N. The Tropic of Capricorn is 23.5°S."],
  ["Why are lines of latitude also called parallels?","they never meet and stay the same distance apart",["they all meet at the poles","they run from pole to pole","they are all the same length"],"Parallel lines never meet."],
  ["Where do all lines of longitude meet?","at the North Pole and the South Pole",["at the Equator","in London","they never meet"],"Lines of longitude run from pole to pole and meet at both poles."]
 ],
 'Continents and oceans':[
  ["Which ocean lies to the south of Pakistan?","Indian Ocean (Arabian Sea)",["Pacific Ocean","Atlantic Ocean","Arctic Ocean"],"The Arabian Sea is part of the Indian Ocean."],
  ["Which continent is also a single country?","Australia",["Africa","Asia","Antarctica"],"Australia is both a continent and a country."],
  ["Which continent has no countries and no permanent towns?","Antarctica",["Europe","Australia","South America"],"Antarctica is covered with ice. Only scientists stay there for a while."]
 ],
 'Landforms':[
  ["Where a river meets the sea and drops its mud, it forms land shaped like a triangle. What is it called?","delta",["plateau","peninsula","valley"],"The Indus River forms a delta where it meets the Arabian Sea."],
  ["Land with water on three sides is called a ...","peninsula",["island","delta","plain"],"An island has water on all sides. A peninsula has water on three sides."],
  ["Why do most people in Pakistan live on the plains?","flat land and rivers make farming, building and travel easy",["plains are the coldest places","plains have the highest mountains","plains have no rivers"],"The Indus plain has fertile soil and water for crops."]
 ],
 'Weather and climate':[
  ["Which instrument measures how much rain has fallen?","rain gauge",["thermometer","barometer","wind vane"],"A rain gauge collects rain so it can be measured."],
  ["Which instrument shows the direction of the wind?","wind vane",["anemometer","rain gauge","thermometer"],"A wind vane points to where the wind is coming from. An anemometer measures wind speed."],
  ["Karachi is hot, but it is rarely as hot as Jacobabad. Why?","the sea keeps Karachi's temperature moderate",["Karachi is on a high mountain","Karachi gets snow","Karachi is further from the Equator"],"Sea breezes cool coastal places in summer and keep them milder in winter."]
 ],
 'Factors affecting climate':[
  ["Murree and Lahore are in the same part of Pakistan. Why is Murree much cooler?","Murree is much higher above sea level",["Murree is near the sea","Murree is nearer the Equator","Murree gets more sunshine"],"The higher you go, the cooler it gets. This is altitude."],
  ["Which pair are both factors that affect climate?","altitude and distance from the sea",["population and roads","language and food","schools and factories"],"Latitude, altitude, distance from the sea and winds all affect climate."]
 ],
 'Seasons and rainfall':[
  ["In which part of Pakistan does the summer monsoon bring the most rain?","the north and north-east (northern Punjab and Khyber Pakhtunkhwa)",["southern Balochistan","the Thar Desert","the Makran coast"],"Monsoon winds bring the most rain to the north-east, especially near the hills."],
  ["Heavy monsoon rain can cause which problem?","floods",["droughts","snowstorms","earthquakes"],"Too much rain makes rivers overflow."]
 ],
 'Climate regions of Pakistan':[
  ["Which region has a small difference between summer and winter temperatures?","the coastal region",["the northern mountains","the Thar Desert","the Indus plain"],"The sea keeps coastal temperatures even all year."],
  ["Why do houses in the very hot plains often have thick walls and high ceilings?","to keep the inside cooler",["to keep snow out","to stop floods","to look bigger"],"Thick walls and high ceilings keep out the summer heat."]
 ],
 'The Fertile Crescent':[
  ["Which modern country covers most of ancient Mesopotamia?","Iraq",["Pakistan","Egypt","Saudi Arabia"],"The Tigris and Euphrates flow through Iraq."],
  ["Why did the first farmers settle in the Fertile Crescent?","rivers gave water and rich soil for crops",["it had thick forests for hunting","it was very cold","it had no rivers"],"Flood water left fertile soil, so crops grew well."],
  ["Into which body of water do the Tigris and Euphrates flow?","the Persian Gulf",["the Arabian Sea","the Red Sea","the Caspian Sea"],"The two rivers join and flow into the Persian Gulf."]
 ],
 'Mesopotamian inventions':[
  ["Why was writing such an important invention?","people could keep records of trade, laws and history",["it made crops grow faster","it stopped floods","it made people taller"],"Written records helped traders, rulers and priests remember things exactly."],
  ["Why was having written laws, like Hammurabi's Code, useful?","everyone could know the rules and the punishments",["kings no longer needed to rule","there was no more trade","people stopped farming"],"Written laws were the same for everyone and could be checked."],
  ["How did the wheel help the people of Mesopotamia?","carts could carry heavy goods more easily",["it helped them write","it made rain fall","it kept their houses cool"],"Wheeled carts and the potter's wheel made work faster."]
 ]
};
const S={
 'Globe and maps':bank('Globe and maps',[
  ["What is a globe?","a round model of the Earth",["a flat drawing of a town","a book of maps","a picture of the sky"],"A globe is shaped like the Earth, so it shows its true shape."],
  ["What is a book of maps called?","an atlas",["a globe","a dictionary","a diary"],"An atlas is a collection of maps."],
  ["Which part of a map explains what the symbols and colours mean?","the key (legend)",["the scale","the title","the compass"],"The key tells you what each symbol stands for."],
  ["Which part of a map helps you find real distances?","the scale",["the key","the title","the border"],"The scale shows how distance on the map compares with distance on the ground."],
  ["Which part of a map shows directions?","the compass rose",["the key","the scale","the title"],"The compass rose shows north, south, east and west."],
  ["On most maps, which direction is at the top?","north",["south","east","west"],"Maps are usually drawn with north at the top."],
  ["What are the four cardinal directions?","north, south, east and west",["north-east, north-west, south-east and south-west","up, down, left and right","left, right, front and back"],"The four main directions are the cardinal directions."],
  ["Which of these is an intermediate direction?","north-east",["north","south","west"],"Intermediate directions lie between two cardinal directions."],
  ["On maps, which colour usually shows water?","blue",["green","brown","yellow"],"Seas, lakes and rivers are shown in blue."],
  ["On physical maps, which colour usually shows mountains and high land?","brown",["blue","green","white"],"Brown shows high land. Green usually shows low, flat land."],
  ["Why is a globe more accurate than a world map?","it has the same round shape as the Earth",["it is bigger","it has more colours","it shows the streets"],"A flat map has to stretch the round Earth."],
  ["Which is the best way to show the whole Earth on one page?","a world map",["a globe","a street plan","a house plan"],"A map is flat and fits on a page or in a book."]
 ],H['Globe and maps']),
 'Latitude and longitude':bank('Latitude and longitude',[
  ["What is the Equator?","an imaginary line around the middle of the Earth at 0° latitude",["a real wall around the Earth","the line through London at 0° longitude","the line at the North Pole"],"The Equator divides the Earth into northern and southern halves."],
  ["The Equator divides the Earth into which two hemispheres?","Northern and Southern",["Eastern and Western","Upper and Lower","Hot and Cold"],"North of the Equator is the Northern Hemisphere; south of it is the Southern Hemisphere."],
  ["What is the Prime Meridian?","the line of 0° longitude",["the line of 0° latitude","the Tropic of Cancer","the edge of a map"],"The Prime Meridian is where longitude starts."],
  ["The Prime Meridian passes through which place?","Greenwich, London",["Karachi","the North Pole only","New York"],"It is also called the Greenwich Meridian."],
  ["Lines of latitude run in which direction?","east to west",["north to south","from pole to pole","in circles around the poles only"],"Latitude lines go across the globe, like the rungs of a ladder."],
  ["Lines of longitude run in which direction?","north to south, from pole to pole",["east to west","along the Equator","around the middle"],"Longitude lines go from the North Pole to the South Pole."],
  ["What is another name for lines of longitude?","meridians",["parallels","tropics","borders"],"Lines of longitude are called meridians."],
  ["What is another name for lines of latitude?","parallels",["meridians","contours","borders"],"Lines of latitude are called parallels."],
  ["What is the latitude of the North Pole?","90°N",["0°","45°N","180°"],"The poles are at 90° north and 90° south."],
  ["The Prime Meridian divides the Earth into which two hemispheres?","Eastern and Western",["Northern and Southern","Top and Bottom","Day and Night"],"East of the Prime Meridian is the Eastern Hemisphere."],
  ["Why do we use latitude and longitude?","to find the exact location of any place on Earth",["to measure temperature","to count people","to find the time of sunrise only"],"Where a latitude line and a longitude line cross gives an exact position."],
  ["Which is the longest line of latitude?","the Equator",["the Tropic of Cancer","the Arctic Circle","the Prime Meridian"],"The Equator goes around the widest part of the Earth."]
 ],H['Latitude and longitude']),
 'Continents and oceans':bank('Continents and oceans',[
  ["How many continents are there?","7",["5","6","8"],"Asia, Africa, North America, South America, Antarctica, Europe and Australia."],
  ["Which is the largest continent?","Asia",["Africa","Europe","Australia"],"Asia is the biggest continent and has the most people."],
  ["Which is the smallest continent?","Australia",["Europe","Antarctica","South America"],"Australia (Oceania) is the smallest continent."],
  ["In which continent is Pakistan?","Asia",["Africa","Europe","Australia"],"Pakistan is in South Asia."],
  ["How many oceans are there?","5",["3","4","7"],"Pacific, Atlantic, Indian, Southern and Arctic."],
  ["Which is the largest ocean?","Pacific Ocean",["Atlantic Ocean","Indian Ocean","Arctic Ocean"],"The Pacific is the biggest and deepest ocean."],
  ["Which is the smallest ocean?","Arctic Ocean",["Indian Ocean","Pacific Ocean","Atlantic Ocean"],"The Arctic Ocean is around the North Pole."],
  ["What is a continent?","a very large area of land",["a large body of salt water","a small island","a city"],"The Earth's land is divided into seven continents."],
  ["What is an ocean?","a very large body of salt water",["a big lake of fresh water","a large area of land","a river"],"Oceans cover most of the Earth's surface."],
  ["Which continent is covered in ice around the South Pole?","Antarctica",["Asia","Europe","Africa"],"Antarctica is the coldest continent."],
  ["Which covers more of the Earth's surface?","water",["land","they are equal","ice"],"About seven tenths of the Earth is covered by water."],
  ["Which ocean lies between America and Europe and Africa?","Atlantic Ocean",["Pacific Ocean","Indian Ocean","Arctic Ocean"],"The Atlantic is the second largest ocean."]
 ],H['Continents and oceans']),
 'Landforms':bank('Landforms',[
  ["What is a plateau?","a raised area of flat land",["a deep low valley","land with water all around","a very small hill"],"A plateau is high, but flat on top, like a table."],
  ["Which is a plateau in Pakistan?","Potohar Plateau",["Thar Desert","Indus Plain","Arabian Sea"],"The Potohar and Balochistan plateaus are in Pakistan."],
  ["What is a plain?","a large area of flat, low land",["a high mountain","a sandy desert","a narrow strip of sea"],"The Indus Plain is the largest plain in Pakistan."],
  ["What is a valley?","low land between hills or mountains",["the top of a mountain","a flat area of high land","land in the sea"],"Rivers often flow through valleys."],
  ["What is an island?","land with water all around it",["land with water on three sides","a flat area of high land","a dry sandy area"],"An island is surrounded by water on all sides."],
  ["What is a desert?","a dry area with very little rain",["a wet forest","a frozen sea","a flat area near the sea"],"Thar and Cholistan are deserts in Pakistan."],
  ["Which is a desert in Pakistan?","Thar",["Potohar","Karakoram","Swat"],"The Thar Desert is in Sindh."],
  ["Which is a mountain range in northern Pakistan?","Karakoram",["Thar","Cholistan","Indus Plain"],"The Karakoram, Himalaya and Hindu Kush are in the north."],
  ["What is the highest mountain in Pakistan?","K2",["Mount Everest","Tirich Mir","Nanga Parbat"],"K2 is in the Karakoram. It is the second highest mountain in the world."],
  ["What is a mountain?","a very high landform with steep sides and a peak",["a large flat area","a body of water","a dry low area"],"Mountains are higher and steeper than hills."],
  ["What is a coast?","land next to the sea",["the top of a mountain","the middle of a desert","land between two rivers"],"Pakistan has a coast along the Arabian Sea."]
 ],H['Landforms']),
 'Weather and climate':bank('Weather and climate',[
  ["What is weather?","the condition of the air at a place for a short time, like today",["the average conditions over many years","the shape of the land","the number of people in a place"],"Weather can change from hour to hour and day to day."],
  ["What is climate?","the usual weather of a place over a long time",["the weather today","the weather in one hour","the temperature of the sea only"],"Climate is the average weather measured over many years."],
  ["'It is raining in Lahore today.' Is this weather or climate?","weather",["climate","both","neither"],"It describes one day, so it is weather."],
  ["'Jacobabad has very hot summers every year.' Is this weather or climate?","climate",["weather","both","neither"],"It describes the usual pattern over many years, so it is climate."],
  ["Which instrument measures temperature?","thermometer",["barometer","rain gauge","wind vane"],"A thermometer shows how hot or cold it is."],
  ["Which instrument measures air pressure?","barometer",["thermometer","rain gauge","anemometer"],"A barometer measures the pressure of the air."],
  ["Which instrument measures wind speed?","anemometer",["wind vane","barometer","thermometer"],"An anemometer has cups that spin in the wind."],
  ["What is humidity?","the amount of water vapour in the air",["the speed of the wind","the height of the land","the amount of sunshine"],"Coastal places like Karachi are humid."],
  ["Which of these is part of the weather?","temperature, rainfall and wind",["rivers, mountains and plains","roads, houses and schools","crops, animals and trees"],"Weather is about temperature, rain, wind, sunshine, cloud and humidity."],
  ["Which place in Pakistan is famous as one of the hottest places?","Jacobabad",["Murree","Karachi","Gilgit"],"Jacobabad in Sindh reaches very high temperatures in summer."],
  ["Overall, what kind of climate does most of Pakistan have?","dry, with hot summers and little rain",["wet all year","cold all year","rainy every day"],"Most of Pakistan gets little rain and has hot summers."]
 ],H['Weather and climate']),
 'Factors affecting climate':bank('Factors affecting climate',[
  ["What is altitude?","the height of a place above sea level",["the distance from the Equator","the amount of rain","the speed of the wind"],"Altitude is measured from sea level."],
  ["What happens to temperature as altitude increases?","it gets cooler",["it gets hotter","it stays the same","it rains more always"],"High places like Murree and Gilgit are cooler than the plains."],
  ["What is latitude's effect on climate?","places near the Equator are hotter",["places near the poles are hotter","it has no effect","it only changes the wind"],"The sun's rays are strongest near the Equator."],
  ["How does the sea affect the climate of coastal places?","it keeps them from getting very hot or very cold",["it makes them very hot","it makes them very cold","it brings snow"],"This is why Karachi has a moderate climate."],
  ["Why are places far from the sea, like Jacobabad, so hot in summer?","there is no cooling sea breeze",["they are high in the mountains","they get snow","they are near the poles"],"Inland places have extreme temperatures: very hot summers and cold winters."],
  ["Which factor makes Pakistan's northern areas cold with snow in winter?","high altitude",["being near the sea","being in a desert","being near the Equator"],"The northern mountains are very high."],
  ["What is a sea breeze?","a cool wind that blows from the sea to the land during the day",["a hot wind from the desert","a storm in the mountains","a wind from the land to the sea at night"],"Sea breezes cool coastal towns in the day."],
  ["How do winds affect climate?","they can bring rain or dry air to a place",["they change the height of mountains","they make the sea salty","they have no effect"],"Monsoon winds bring summer rain to Pakistan."],
  ["Which of these is NOT a factor that affects climate?","the number of schools",["altitude","latitude","distance from the sea"],"Climate depends on natural factors, not on buildings like schools."]
 ],H['Factors affecting climate']),
 'Seasons and rainfall':bank('Seasons and rainfall',[
  ["How many main seasons does Pakistan have?","4",["2","3","6"],"Winter, spring, summer and autumn."],
  ["Which months are the coldest in most of Pakistan?","December and January",["June and July","April and May","September and October"],"Winter is coldest in December and January."],
  ["Which months are the hottest in most of Pakistan?","May and June",["December and January","February and March","October and November"],"Summer heat is greatest in May and June, before the monsoon."],
  ["What is the monsoon?","a season of heavy rain brought by winds in summer",["a cold wind in winter","a dry season","a snowstorm"],"In Pakistan the monsoon comes from about July to September."],
  ["In which months does the monsoon usually reach Pakistan?","July to September",["December to February","March to April","October to November"],"The monsoon brings most of Pakistan's yearly rain."],
  ["From where do the monsoon winds bring moisture?","the sea (Bay of Bengal and Arabian Sea)",["the deserts","the snowy mountains","Afghanistan"],"Monsoon winds pick up moisture over the sea."],
  ["What brings winter rain to the north and west of Pakistan?","western disturbances (western depressions)",["the summer monsoon","sea breezes","dust storms"],"These winds come from the west in winter and bring rain and snow."],
  ["Which parts of Pakistan get the least rain?","the deserts and southern Balochistan",["the northern hills","Murree","Islamabad"],"Deserts are dry because rain-bearing winds rarely reach them."],
  ["Why is monsoon rain important for farmers?","it gives water to crops and fills the rivers",["it melts the snow","it makes the soil salty","it stops crops growing"],"Many crops and rivers depend on monsoon rain."],
  ["Which season comes after winter in Pakistan?","spring",["summer","autumn","monsoon"],"Spring comes in February and March, when flowers bloom."],
  ["In which season do trees lose their leaves?","autumn",["spring","summer","monsoon"],"Autumn comes after summer."]
 ],H['Seasons and rainfall']),
 'Climate regions of Pakistan':bank('Climate regions of Pakistan',[
  ["What is the climate of the northern mountains like?","cold winters with snow and mild summers",["hot all year","humid all year","no seasons"],"High altitude makes the north cold."],
  ["What is the climate of the plains like?","very hot summers and cool winters",["snow all year","mild all year","rain every day"],"The Indus plain has extreme temperatures."],
  ["What is the climate of the coastal areas like?","mild and humid",["very cold and dry","snowy","very hot and dry all year"],"The sea keeps Karachi and Gwadar mild and humid."],
  ["What is the climate of desert areas like?","very hot and dry, with little rain",["cold and wet","snowy","humid and mild"],"Thar and Cholistan get very little rain."],
  ["Which city has a coastal climate?","Karachi",["Quetta","Gilgit","Multan"],"Karachi is on the Arabian Sea."],
  ["Which place has a cold mountain climate?","Gilgit",["Karachi","Hyderabad","Sukkur"],"Gilgit is high in the northern mountains."],
  ["Which city is in the hot plains?","Multan",["Murree","Skardu","Gwadar"],"Multan has very hot summers."],
  ["Quetta is high up on a plateau. What are its winters like?","cold, sometimes with snow",["very hot","humid","rainy every day"],"Quetta's high altitude makes its winters cold."],
  ["In which region do people wear warm woollen clothes for most of the year?","the northern mountains",["the coast","the hot plains","the desert"],"The north is cold for most of the year."],
  ["Why do people in deserts often move from place to place with their animals?","they look for water and grass",["they like to travel","the desert is too cold","there are too many rivers"],"Water and grazing land are hard to find in deserts."]
 ],H['Climate regions of Pakistan']),
 'The Fertile Crescent':bank('The Fertile Crescent',[
  ["Why is it called the Fertile Crescent?","it has rich soil and is shaped like a crescent moon",["it is full of deserts","it is shaped like a circle","it is in the shape of a star"],"Fertile means good for growing crops. A crescent is a curved moon shape."],
  ["In which part of the world is the Fertile Crescent?","the Middle East (West Asia)",["South America","Australia","Northern Europe"],"It curves from the Persian Gulf to the Mediterranean Sea."],
  ["Which two rivers flow through Mesopotamia?","Tigris and Euphrates",["Indus and Ganges","Nile and Amazon","Ravi and Chenab"],"Mesopotamia lies between these two rivers."],
  ["What does 'Mesopotamia' mean?","the land between the rivers",["the land of mountains","the land of sand","the land of kings"],"It comes from Greek words: meso (between) and potamos (river)."],
  ["What made the soil of the Fertile Crescent rich?","silt left by river floods",["sand from the desert","snow from the mountains","salt from the sea"],"Floods spread rich mud (silt) over the land."],
  ["Which crops did early farmers grow in the Fertile Crescent?","wheat and barley",["rice and tea","cotton and sugar cane","maize and potatoes"],"Wheat and barley were among the first crops ever grown."],
  ["What is irrigation?","bringing water to fields through canals and ditches",["cutting down trees","keeping animals in pens","storing grain in jars"],"Farmers dug canals from the rivers to water their crops."],
  ["Which animals did early farmers keep?","sheep, goats and cattle",["lions and tigers","camels only","penguins"],"Taming animals gave people milk, meat, wool and leather."],
  ["Why is the Fertile Crescent called a 'cradle of civilisation'?","some of the first farms, cities and writing began there",["it has the biggest mountains","it is the coldest place","it has no rivers"],"Many important ideas started there thousands of years ago."],
  ["Which sea is at the western end of the Fertile Crescent?","the Mediterranean Sea",["the Arabian Sea","the Caspian Sea","the Black Sea"],"The crescent curves from the Persian Gulf up to the Mediterranean coast."],
  ["Once people could farm, what did they start to build?","villages and then cities",["ships to the moon","only tents","nothing at all"],"Farming meant people could stay in one place."]
 ],H['The Fertile Crescent']),
 'Mesopotamian inventions':bank('Mesopotamian inventions',[
  ["Who were the Sumerians?","the people who built the first cities in southern Mesopotamia",["the first people in Australia","a group of farmers in Pakistan","the rulers of Egypt"],"Sumer was in the south of Mesopotamia."],
  ["What was the writing of Mesopotamia called?","cuneiform",["hieroglyphics","Urdu","the alphabet"],"Cuneiform means wedge-shaped."],
  ["On what did the Sumerians write?","clay tablets",["paper","leaves","computers"],"They pressed marks into wet clay with a reed."],
  ["What tool did they use to write cuneiform?","a reed stylus",["a pencil","a paintbrush","a pen with ink"],"The pointed reed made wedge-shaped marks in clay."],
  ["Which important invention came from Mesopotamia?","the wheel",["the car","electricity","the telephone"],"The wheel was used for carts and for making pots."],
  ["What was a ziggurat?","a large stepped temple",["a type of boat","a farming tool","a clay tablet"],"Ziggurats were built of mud bricks, with steps up to a shrine at the top."],
  ["What were houses and temples in Mesopotamia mainly built from?","mud bricks",["stone and marble","wood and glass","steel"],"There was little stone or wood, but plenty of clay."],
  ["Who was Hammurabi?","a king of Babylon who wrote down a set of laws",["the inventor of the wheel","a Sumerian farmer","an Egyptian king"],"Hammurabi's Code is one of the oldest written sets of laws."],
  ["What was a city-state?","a city and the land around it, with its own ruler",["a whole country","a small village","a farm"],"Ur and Uruk were Sumerian city-states."],
  ["The Mesopotamians counted in 60s. What do we still use from this?","60 minutes in an hour and 60 seconds in a minute",["10 fingers","100 years in a century","12 months in a year"],"Their number system still shapes how we tell time."],
  ["Which invention helped farmers break up the soil?","the plough",["the wheel","cuneiform","the ziggurat"],"The plough made farming faster."],
  ["Which famous city was the capital of Babylonia?","Babylon",["Karachi","Cairo","Rome"],"Babylon was on the Euphrates River."]
 ],H['Mesopotamian inventions'])
};
const T={
 'Globe and maps':'A globe is a round model of the Earth; an atlas is a book of maps. Map parts: title, key (legend), scale, compass rose. Cardinal directions: N, S, E, W. Intermediate: NE, NW, SE, SW. Blue = water, green = low land, brown = high land.',
 'Latitude and longitude':'Latitude lines (parallels) run east-west; the Equator is 0°. Longitude lines (meridians) run pole to pole; the Prime Meridian (Greenwich, London) is 0°. Tropic of Cancer 23.5°N, Tropic of Capricorn 23.5°S. Poles are 90°.',
 'Continents and oceans':'7 continents: Asia (largest), Africa, North America, South America, Antarctica, Europe, Australia (smallest). 5 oceans: Pacific (largest), Atlantic, Indian, Southern, Arctic (smallest). Pakistan is in Asia.',
 'Landforms':'Mountain, hill, plateau (high flat land: Potohar, Balochistan), plain (low flat land: Indus Plain), valley, desert (Thar, Cholistan), island, peninsula, delta (Indus delta), coast. K2 is the highest peak in Pakistan.',
 'Weather and climate':'Weather: conditions today. Climate: usual weather over many years. Thermometer (temperature), rain gauge (rain), barometer (air pressure), wind vane (wind direction), anemometer (wind speed).',
 'Factors affecting climate':'Latitude (near the Equator = hotter), altitude (higher = cooler), distance from the sea (coast = mild, inland = extreme), winds (can bring rain or dry air).',
 'Seasons and rainfall':'Four seasons: winter, spring, summer, autumn. Summer monsoon (July to September) brings most rain, mainly to the north-east. Western disturbances bring winter rain and snow to the north and west. Deserts get least rain.',
 'Climate regions of Pakistan':'Northern mountains: cold, snowy winters. Plains: very hot summers, cool winters. Coast (Karachi, Gwadar): mild and humid. Deserts and Balochistan: hot and dry, little rain.',
 'The Fertile Crescent':'A crescent-shaped strip of rich land in the Middle East, from the Persian Gulf to the Mediterranean. Mesopotamia = land between the Tigris and Euphrates (mostly Iraq today). Floods left silt; farmers grew wheat and barley and used irrigation.',
 'Mesopotamian inventions':'Sumerians built the first cities (Ur, Uruk). Cuneiform writing on clay tablets with a reed stylus. Inventions: wheel, plough, sailboat, counting in 60s. Ziggurats were stepped temples of mud brick. Hammurabi of Babylon wrote a code of laws.'
};
SUBJECTS.push({id:'social-studies',name:'Social Studies',icon:'🌍',topics:S,tips:T,note:'From the test syllabus: Geography, Climate of Pakistan and The Fertile Crescent. Tap a topic to leave it out.'});
})();
