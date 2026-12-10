// Azlan, Grade 3 Islamiyat: test syllabus (Patience and Forgiveness Booklet pp. 14-18; Surah Nasr pp. 27-28;
// Prophet Nuh (A.S) pp. 19-26; Respecting the Masjid pp. 65-69).
// Each item: [question, answer, [wrong answers], explanation].
(()=>{
const S={
 'Patience and Forgiveness':bank('Patience and Forgiveness',[
  ["What is the Arabic word for patience?","Sabr",["Shukr","Salah","Sawm"],"Sabr means staying calm and not giving up when things are hard."],
  ["What does forgiveness mean?","letting go of anger when someone hurts us",["getting angry","taking revenge","never talking again"],"When we forgive, we do not try to hurt the other person back."],
  ["Allah is with those who are ______.","patient",["angry","greedy","lazy"],"The Quran says: Allah is with the patient (Innallaha ma'as sabireen)."],
  ["Your friend breaks your pencil by mistake and says sorry. What should you do?","forgive him",["break his pencil","shout at him","tell everyone he is bad"],"Forgiving makes Allah happy with us."],
  ["The people of Taif threw stones at the Holy Prophet ﷺ. What did he do?","he prayed for them and did not curse them",["he threw stones back","he asked for them to be destroyed","he never prayed again"],"He hoped that their children would believe in Allah."],
  ["When the Holy Prophet ﷺ entered Makkah as a winner, what did he do with his old enemies?","he forgave them",["he punished all of them","he sent them away","he took their houses"],"He said there was no blame on them that day, and forgave them."],
  ["Which prophet is known for great patience during a long illness?","Prophet Ayyub (A.S)",["Prophet Nuh (A.S)","Prophet Musa (A.S)","Prophet Dawood (A.S)"],"Ayyub (A.S) lost his health, wealth and children, but kept thanking Allah."],
  ["You feel very angry. What is a good thing to do?","stay quiet, sit down and make wudu",["hit something","shout loudly","break your toys"],"The Holy Prophet ﷺ taught us to calm down when angry."],
  ["Who is the strong person, according to the Holy Prophet ﷺ?","the one who controls himself when angry",["the one who wins every fight","the one who lifts heavy things","the one who shouts loudest"],"Real strength is keeping control when we are angry."],
  ["If we forgive others, what can we hope for?","that Allah will forgive us",["that we get more toys","that others are punished","that we become famous"],"Allah loves those who forgive people."],
  ["You are waiting in a long line at the shop. What shows patience?","waiting calmly for your turn",["pushing to the front","crying loudly","leaving the line and taking things"],"Waiting calmly is patience."]
 ]),
 'Surah Nasr':bank('Surah Nasr',[
  ["What does Nasr mean?","help",["light","night","peace"],"An-Nasr means the help (of Allah)."],
  ["How many verses (ayaat) are there in Surah Nasr?","3",["5","4","7"],"Surah Nasr is a short Surah with three verses."],
  ["What is the number of Surah Nasr in the Quran?","110",["112","1","100"],"Surah Nasr is the 110th Surah."],
  ["Where was Surah Nasr revealed?","Madinah",["Makkah","Taif","Jerusalem"],"It is a Madani Surah."],
  ["What does Surah Nasr say people would do?","enter Allah's religion in crowds",["leave Makkah","stop praying","go to war"],"People came to Islam in large groups."],
  ["Surah Nasr tells us to praise Allah and ask for His ______.","forgiveness",["money","food","punishment"],"\"Glorify the praise of your Lord and ask His forgiveness.\""],
  ["Allah accepts our tauba (saying sorry). So Allah is:","Tawwab (the One who accepts repentance)",["Raheem only","Khaliq","Malik"],"The last word of the Surah is Tawwaba."],
  ["Which victory is Surah Nasr about?","the victory of Makkah",["the Battle of Badr","the Battle of Uhud","the Battle of the Trench"],"After Makkah was won, people entered Islam in crowds."],
  ["Fill in the blank: إِذَا جَاءَ نَصْرُ اللَّهِ وَ______","الْفَتْحُ",["الْقَمَرُ","النَّاسُ","الْعَصْرُ"],"Iza jaa'a nasrullahi wal fat-h: when the help of Allah and the victory come."],
  ["Fill in the blank: يَدْخُلُونَ فِي دِينِ اللَّهِ ______","أَفْوَاجًا",["تَوَّابًا","أَبَدًا","سَلَامًا"],"Yadkhuloona fee deenillahi afwaja: entering Allah's religion in crowds."],
  ["Fill in the blank: إِنَّهُ كَانَ ______","تَوَّابًا",["أَفْوَاجًا","رَحِيمًا","كَبِيرًا"],"Innahu kana tawwaba: He is the One who accepts repentance."],
  ["What does الْفَتْحُ (al-fat-h) mean?","the victory",["the help","the people","the religion"],"Al-fat-h means victory."]
 ]),
 'Prophet Nuh (A.S)':bank('Prophet Nuh (A.S)',[
  ["What did Prophet Nuh (A.S) ask his people to do?","worship only Allah",["worship idols","build tall houses","leave their homes"],"His people worshipped idols, so he invited them to worship one Allah."],
  ["For how many years did Prophet Nuh (A.S) invite his people to Allah?","950 years",["50 years","100 years","10 years"],"The Quran says he stayed with them for 950 years."],
  ["How did most of his people behave?","they made fun of him and did not believe",["they all believed at once","they helped him build","they thanked him"],"Only a few people believed in him."],
  ["What did Allah tell Prophet Nuh (A.S) to build?","a big ship (ark)",["a tall tower","a masjid","a wall"],"Allah taught him how to build the ark."],
  ["Why did the people laugh at Nuh (A.S) while he built the ark?","they saw no sea or river near them",["the ark was too small","he built it at night","it was made of gold"],"They thought it was silly, but Nuh (A.S) trusted Allah."],
  ["Who went on the ark with Nuh (A.S)?","the believers and a pair of each animal",["only his whole family","only the animals","all the people of the town"],"Allah told him to take the believers and a male and a female of every animal."],
  ["What did Allah send to punish the people who did not believe?","a great flood",["a strong wind","an earthquake","a fire"],"Water came from the sky and from the earth."],
  ["Which family member of Nuh (A.S) refused to come on the ark?","his son",["his father","his brother","his daughter"],"His son thought a mountain would save him, but he drowned."],
  ["Where did the ark stop after the flood?","on Mount Judi",["on Mount Uhud","on Mount Sinai","on K2"],"The Quran says the ark came to rest on Al-Judi."],
  ["What lesson do we learn from Prophet Nuh (A.S)?","be patient and keep calling to good",["give up quickly","laugh at others","never work hard"],"He kept inviting his people with great patience for many years."],
  ["Prophet Nuh (A.S) is called the second ______ of mankind.","father",["king","teacher","brother"],"All people after the flood came from those on the ark, so he is called Adam-e-Sani."]
 ]),
 'Respecting the Masjid':bank('Respecting the Masjid',[
  ["What is a masjid?","the House of Allah, where Muslims pray",["a market","a playground","a school canteen"],"We go to the masjid to pray and remember Allah."],
  ["With which foot should we enter the masjid?","the right foot",["the left foot","both feet together","any foot"],"We enter with the right foot and leave with the left."],
  ["With which foot should we leave the masjid?","the left foot",["the right foot","by jumping","any foot"],"We leave with the left foot."],
  ["What do we say when entering the masjid?","Allahummaf-tah li abwaba rahmatik",["Alhamdulillah after eating","Bismillah before sleeping","Jazakallah"],"It means: O Allah, open for me the doors of Your mercy."],
  ["How should we behave inside the masjid?","quietly and calmly",["running and shouting","playing games","eating snacks"],"People are praying, so we must not disturb them."],
  ["What should we do with our shoes at the masjid?","take them off and keep them neatly in the rack",["wear them inside","throw them anywhere","leave them on the prayer mat"],"Keeping shoes neat keeps the masjid clean."],
  ["What should we wear to the masjid?","clean and neat clothes",["dirty clothes","sleeping clothes","muddy shoes"],"Allah likes cleanliness."],
  ["Which smell should we avoid before going to the masjid?","raw onion or garlic",["perfume (attar)","soap","fresh air"],"The Holy Prophet ﷺ told us not to come with a bad smell that bothers others."],
  ["What prayer can we offer when we enter the masjid, before sitting?","two rakat Tahiyyat-ul-Masjid",["Eid prayer","Janazah prayer","Taraweeh"],"It means greeting the masjid."],
  ["Who calls the azan in the masjid?","the muazzin",["the imam","the teacher","the shopkeeper"],"The muazzin gives the call to prayer."],
  ["Who leads the prayer in the masjid?","the imam",["the muazzin","the youngest child","the guard"],"Everyone follows the imam in prayer."],
  ["What is the tall tower of a masjid called?","minaret",["dome","mihrab","mimbar"],"The azan used to be called from the minaret."],
  ["Which is the first masjid built by the Holy Prophet ﷺ?","Masjid Quba",["Masjid al-Haram","Masjid al-Aqsa","Badshahi Masjid"],"He built it on his way to Madinah."],
  ["Which masjid has the Kaaba in it?","Masjid al-Haram in Makkah",["Masjid an-Nabawi in Madinah","Masjid al-Aqsa in Jerusalem","Faisal Masjid in Islamabad"],"Muslims all over the world face the Kaaba when they pray."]
 ])
};
const T={
 'Patience and Forgiveness':'Sabr = patience. Allah is with the patient. Forgive others so Allah forgives us. The Holy Prophet ﷺ prayed for the people of Taif and forgave the people of Makkah. Prophet Ayyub (A.S) was very patient in illness. When angry: stay quiet, sit down, make wudu. The strong one controls his anger.',
 'Surah Nasr':'Surah 110, 3 verses, Madani. Nasr = help, Fat-h = victory (of Makkah). People entered Islam in crowds (afwaja). Glorify Allah and ask His forgiveness. Allah is Tawwab: accepts repentance.',
 'Prophet Nuh (A.S)':'Called his people to one Allah for 950 years; few believed. Allah told him to build an ark; people laughed. Believers and pairs of animals went aboard. A great flood came; his son refused and drowned. The ark rested on Mount Judi. Called the second father of mankind (Adam-e-Sani).',
 'Respecting the Masjid':'Masjid = House of Allah. Enter with the right foot (Allahummaf-tah li abwaba rahmatik), leave with the left. Clean clothes, no bad smell, shoes in the rack, stay quiet, pray two rakat Tahiyyat-ul-Masjid. Muazzin calls azan; imam leads. First masjid: Quba. Kaaba is in Masjid al-Haram, Makkah.'
};
SUBJECTS.push({id:'islamiyat',name:'Islamiyat',icon:'🕌',topics:S,tips:T,note:'From the test syllabus: Patience and Forgiveness, Surah Nasr, Prophet Nuh (A.S) and Respecting the Masjid. Tap a topic to leave it out.'});
})();
