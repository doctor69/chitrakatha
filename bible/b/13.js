/* 1 Chronicles. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ amasai: { like: 'israelite', name: ['Amasai', 'अमासै'] }, jabez: { like: 'man2', name: ['Jabez', 'याबेस'] }, benaiah: { like: 'israelite', name: ['Benaiah', 'बनायाह'] }, asaph: { like: 'levite', name: ['Asaph', 'आसाप'] }, ornan: { like: 'man6', name: ['Ornan', 'अरौना'] }, youngsol: { like: 'man3', name: ['Solomon', 'सोलोमन'], beard: null, hat: 'none', mantle: '#6A3A8A' } });

part('From Adam to David', 'आदमदेखि दाऊदसम्म', () => {
  scene('1:1-54', 'heaven', { light: 'dawn>gold', props: 'tree@0,s=2.1', cast: 'adam@-260 eve@-210 old@-120,in=.95 abraham@60,in=1.95 jacob@130,in=2.95 esau@190,in=2.95' }, [
    ['After the exile someone gathered the old lists, so that the people would remember who they were. The book begins with one word: Adam.', 'निर्वासनपछि कसैले पुराना सूचीहरू जम्मा गर्यो, ताकि मानिसहरूले आफू को हुन् भनी सम्झून्। पुस्तक एउटै शब्दबाट सुरु हुन्छ: आदम।'],
    ['Adam, Seth, Enosh. Ten names to Noah, and not a word between them.', 'आदम, शेत, एनोश। नोआसम्म दश नाउँ, र तिनका बीचमा एक शब्द पनि छैन।'],
    ['Then the nations: Japheth\'s sons by the sea, Ham\'s sons in the south, with Nimrod the hunter, and Shem\'s sons, down to Abraham.', 'त्यसपछि जातिहरू: समुद्रको छेउमा येपेतका छोराहरू, दक्षिणमा हामका छोराहरू, सिकारी निम्रोदसँगै, र शेमका छोराहरू, अब्राहामसम्म।'],
    ['Abraham\'s sons, Isaac and Ishmael. Isaac\'s sons, Esau and Israel. Esau\'s people come first, with the kings of Edom who ruled before any king ruled in Israel.', 'अब्राहामका छोरा, इसहाक र इश्माएल। इसहाकका छोरा, एसाव र इस्राएल। पहिले एसावका मानिसहरू आउँछन्, इस्राएलमा कुनै राजा हुनुअगि राज्य गर्ने एदोमका राजाहरूसँगै।']]);

  scene('2:1-55', 'heaven', { light: 'gold>day', props: 'tree@0,s=2.1', cast: 'judah@-150 tamar@-210,in=1.95 boaz@60,in=2.95 ruth@10,in=2.95 jesse@130,in=2.95 davidb@185,in=3.95' }, [
    ['The twelve sons of Israel, and then one of them for a long time: Judah.', 'इस्राएलका बाह्र छोरा, र त्यसपछि धेरै बेर तिनीहरूमध्ये एक: यहूदा।'],
    ['The list hides nothing. Er was wicked, and died. Achan was the troubler of Israel.', 'सूचीले केही लुकाउँदैन। एर दुष्ट थिए, र मरे। आकान इस्राएललाई कष्ट दिने थिए।'],
    ['Tamar is there, who bore Judah twins.', 'यहूदाका जुम्ल्याहा जन्माउने तामार त्यहाँ छिन्।'],
    ['Then Ram, Nahshon, Salmon, Boaz, Obed and Jesse.', 'त्यसपछि आराम, नहशोन, सल्मोन, बोअज, ओबेद र यिशै।'],
    ['And Jesse\'s seventh son, David.', 'अनि यिशैका सातौँ छोरा, दाऊद।']]);

  scene('3:1-24', 'heaven', { light: 'day>dusk', props: 'tree@0,s=2.1', cast: 'david@-200 solomon@-140,in=.95 hezekiah@-40,in=1.95 josiah@20,in=1.95 zedekiah@90,in=2.95,sad old@170,in=3.95' }, [
    ['David\'s sons were six at Hebron, by six mothers, and thirteen more in Jerusalem.', 'दाऊदका छोरा हेब्रोनमा छ जना, छ आमाबाट, र यरूशलेममा अरू तेह्र।'],
    ['Solomon, Rehoboam, Abijah, Asa, Jehoshaphat.', 'सोलोमन, रहबाम, अबिया, आसा, यहोशापात।'],
    ['Father to son, good king and bad, past Hezekiah, past Josiah.', 'बुबाबाट छोरा, असल राजा र खराब, हिजकिया हुँदै, योशियाह हुँदै।'],
    ['Then one name has a new word beside it: Jeconiah, the captive.', 'त्यसपछि एउटा नाउँसँग नयाँ शब्द छ: यकोनियाह, कैदी।'],
    ['And still the line goes on, to Zerubbabel, who came home, and seven more brothers after him. Nobody was forgotten.', 'तैपनि वंश अगि बढ्छ, घर फर्केका यरुबाबेलसम्म, र त्यसपछि अरू सात दाजुभाइ। कोही बिर्सिएनन्।']]);

  scene('4:1-43', 'field', { light: 'dawn>gold', props: 'sheep@-300,n=6 jar@160,y=714,in=3.95', cast: 'jabez@0 man2@120,in=3.95 man6@210,in=4.95' }, [
    ['In the middle of the long lists one man stands out. His mother named him Jabez, because his birth had hurt her so much.', 'लामो सूचीको बीचमा एक जना मानिस अलग देखिन्छन्। उनको जन्मले धेरै पीडा दिएकाले उनकी आमाले उनको नाउँ याबेस राखिन्।'],
    ['jabez', 'God, bless me, and give me more land! Let your hand be with me, and keep me from harm.', 'हे परमेश्वर, मलाई आशिष दिनुहोस्, र मलाई धेरै भूमि दिनुहोस्! तपाईंको हात मसँग रहोस्, र मलाई हानिबाट बचाउनुहोस्।'],
    ['And God gave him what he asked.', 'अनि परमेश्वरले उनले मागेको कुरा दिनुभयो।'],
    ['There are craftsmen here, and weavers of fine linen, and potters who lived with the king, and worked for him.', 'यहाँ कारीगरहरू छन्, मलमल बुन्नेहरू, र राजासँग बसेर उनको काम गर्ने कुमालेहरू।'],
    ['Simeon\'s families were never many. They went looking for pasture, and found a land that was wide, quiet and peaceful.', 'शिमियोनका परिवार कहिल्यै धेरै भएनन्। तिनीहरू खर्क खोज्दै गए, र फराकिलो, शान्त र चैनको भूमि भेट्टाए।']]);

  scene('5:1-26', 'hills', { light: 'day>dusk', props: 'crowd@-330,kind=israel,n=14 tent@250,s=.9', cast: 'israelite@20,up,out=3 israelite@90,id=i2,out=3 assyrian@160,in=2.95 folk@60,in=2.95,sad' }, [
    ['Reuben was the firstborn, but he wronged his father, and the birthright went to Joseph.', 'रूबेन जेठा थिए, तर उनले आफ्ना बुबाको विरुद्ध खराबी गरे, र जेठो हक योसेफलाई गयो।'],
    ['Gad and half of Manasseh lived with Reuben across the Jordan, forty-four thousand men who could use sword and bow.', 'गाद र मनश्शेको आधा कुल रूबेनसँगै यर्दनपारि बसे, तरवार र धनु चलाउन सक्ने चवालीस हजार पुरुष।'],
    ['They cried to God in the battle, and he helped them, because they trusted him.', 'युद्धमा तिनीहरूले परमेश्वरलाई पुकारे, र उहाँमाथि भरोसा गरेकाले उहाँले तिनीहरूलाई सहायता गर्नुभयो।'],
    ['But then they went after the gods of the land, and the king of Assyria carried them away.', 'तर त्यसपछि तिनीहरू त्यस देशका देवताको पछि लागे, र अश्शूरका राजाले तिनीहरूलाई लगे।'], .6]);
});

part('The keepers of the song', 'गीतका रक्षकहरू', () => {
  scene('6:1-81', 'temple', { light: 'dusk>dawn', props: 'harp@-110,s=.9 altar@-240,s=.9,fire=1', cast: 'aaronp@-180 levite@-50 levite@20,id=l2 asaph@100,in=1.95,up man1@200,in=3.95' }, [
    ['Levi has the longest list of all. From Aaron, high priest follows high priest, until the last was carried to Babylon.', 'लेवीको सूची सबैभन्दा लामो छ। हारूनदेखि प्रधान पुजारीपछि प्रधान पुजारी, अन्तिमलाई बेबिलोन नलगुन्जेल।'],
    ['Gershon, Kohath and Merari. Among Kohath\'s children is the prophet Samuel.', 'गेर्शोन, कहात र मरारी। कहातका सन्तानमध्ये अगमवक्ता शमूएल छन्।'],
    ['David chose singers for the house of the LORD once the ark had come to rest: Heman, Asaph and Ethan.', 'सन्दुकले विश्राम पाएपछि, दाऊदले परमप्रभुको भवनका निम्ति गायकहरू छाने: हेमान, आसाप र एथान।'],
    ['They sang in front of the tent until Solomon built the temple.', 'सोलोमनले मन्दिर नबनाउन्जेल तिनीहरूले पालको सामु गाए।'],
    ['And their towns are named, one after another, scattered through every tribe.', 'अनि तिनीहरूका नगरहरूको नाउँ एकपछि अर्को आउँछ, हरेक कुलमा छरिएका।']]);

  scene('7:1-40', 'hills', { light: 'day>gold', props: 'house@-260,s=1,in=2.95 house@270,s=.9,in=2.95 sheaf@200,n=2,out=2.95', cast: 'man4@-40,sad man1@40,in=.95,out=2.95 woman3@60,in=2.95 elder@130,in=3.95' }, [
    ['Issachar, Benjamin, Naphtali, Manasseh, Ephraim, Asher: families, heads of families, and how many could go to war.', 'इस्साखार, बेन्यामीन, नप्ताली, मनश्शे, एफ्राइम, आशेर: परिवार, परिवारका मुखिया, र युद्धमा जान सक्ने कति।'],
    ['Ephraim lost sons, killed while stealing cattle. He mourned many days, and his brothers came to comfort him.', 'एफ्राइमले छोराहरू गुमाए, जो गाईवस्तु चोर्दा मारिए। उनले धेरै दिन विलाप गरे, र उनका दाजुभाइ सान्त्वना दिन आए।'],
    ['Then he had another son, and named him Beriah, for trouble had come to his house.', 'त्यसपछि उनको अर्को छोरा भयो, र घरमा विपत्ति आएकाले उसको नाउँ बरीआ राखे।'],
    ['And he had a daughter, Sheerah, who built towns. One of them carried her name.', 'अनि उनकी एउटी छोरी थिइन्, शेराह, जसले नगरहरू बनाइन्। तीमध्ये एउटाले उनको नाउँ बोक्यो।'],
    ['From Ephraim, ten names on, came Joshua, son of Nun.', 'एफ्राइमबाट दश नाउँपछि नूनका छोरा यहोशू आए।']]);

  scene('8:1-40', 'hills', { light: 'gold>dusk', props: 'crowd@320,kind=israel,n=12,in=2.95', cast: 'elder@-60 saul@40,in=.95 jonathan@100,in=.95 mephibosheth@170,in=1.95,stick=1' }, [
    ['Benjamin is counted twice, for the first king came from there.', 'बेन्यामीनको दुई पल्ट गन्ती छ, किनभने पहिलो राजा त्यहीँबाट आए।'],
    ['Ner, Kish, Saul. And Saul\'s son Jonathan.', 'नेर, कीश, शाऊल। अनि शाऊलका छोरा जोनाथन।'],
    ['Jonathan\'s lame son lived, and his children, and theirs, for twelve generations. The house of Saul did not end on the mountain.', 'जोनाथनका लङ्गडा छोरा बाँचे, र उनका सन्तान, र तिनका सन्तान, बाह्र पुस्तासम्म। शाऊलको घराना पहाडमै सकिएन।'],
    ['Ulam\'s sons were strong men who could draw the bow, a hundred and fifty grandsons and sons.', 'ऊलामका छोराहरू धनु तान्न सक्ने बलिया मानिस थिए, छोरा र नाति गरी एक सय पचास।']]);

  scene('9:1-44', 'temple', { light: 'night>dawn', props: 'bread@-180,y=650,s=.8,in=1.95 menorah@220,s=.9', cast: 'levite@-60 levite@10,id=l2 priest@80 woman1@150,in=.95 asaph@-130,in=2.95,up' }, [
    ['Judah was carried to Babylon because it had not been faithful. And these are the first who came home.', 'विश्वासी नभएकाले यहूदा बेबिलोनमा लगियो। अनि घर फर्कने पहिला मानिसहरू यिनै हुन्।'],
    ['Two hundred and twelve gatekeepers slept round the house of God, and opened it every morning with the key.', 'दुई सय बाह्र द्वारपाल परमेश्वरको भवनको वरिपरि सुत्थे, र हरेक बिहान साँचोले त्यो खोल्थे।'],
    ['Some counted the vessels out and counted them in. Some mixed the spices. One baked the flat bread.', 'कसैले भाँडा गनेर बाहिर निकाल्थे र गनेर भित्र राख्थे। कसैले मसला मिसाउँथे। एक जनाले पातलो रोटी पकाउँथे।'],
    ['And the singers had no other work, for they sang day and night.', 'अनि गायकहरूको अरू काम थिएन, किनभने तिनीहरू दिनरात गाउँथे।'], .6]);
});

part('All of one mind', 'सबै एउटै मनका', () => {
  scene('10:1-14', 'mountain', { light: 'dusk>dark', props: 'crowd@340,kind=philistine,n=10,out=1.95 fire@200,s=.7,in=2.95', cast: 'saul@-20,sad,out=1.95 man1@60,in=2.95,sad man4@120,in=2.95,sad' }, [
    ['Now the story begins, and it begins with an end. On Mount Gilboa Saul and his three sons died in one day.', 'अब कथा सुरु हुन्छ, र यो एउटा अन्त्यबाट सुरु हुन्छ। गिल्बो डाँडामा शाऊल र उनका तीन छोरा एकै दिन मरे।'],
    ['He died, the book says, because he had not kept the word of the LORD, and had asked a medium instead of him.', 'उनी मरे, पुस्तकले भन्छ, किनभने उनले परमप्रभुको वचन पालन गरेनन्, र उहाँको सट्टा मृतकसँग बोल्ने स्त्रीलाई सोधे।'],
    ['The Philistines hung his armour in the house of their gods.', 'पलिश्तीहरूले उनको हतियार आफ्ना देवताहरूको मन्दिरमा झुन्ड्याए।'],
    ['The men of Jabesh brought the bodies home, and buried them under an oak.', 'याबेशका मानिसहरूले लाशहरू घर ल्याए, र फलाँटको रूखमुनि गाडे।']]);

  scene('11:1-47', 'jerusalem', { light: 'dawn>gold', props: 'crowd@-340,kind=israel,n=14 lion@170,in=2.95,out=3.95,s=.9', cast: 'david@0 joab@-90,in=0.95 benaiah@90,in=2.95,out=3.95 israelite@90,id=i1,in=3.95 israelite@140,id=i2,in=3.95 israelite@190,id=i3,in=3.95' }, [
    ['All Israel came to David at Hebron and made him king.', 'सारा इस्राएल हेब्रोनमा दाऊदकहाँ आयो, र उनलाई राजा बनायो।'],
    ['"Whoever strikes the Jebusites first will be commander," said David. Joab went up first, and Jerusalem was theirs.', '"यबूसीहरूलाई पहिले प्रहार गर्ने सेनापति हुनेछ," दाऊदले भने। योआब पहिले उक्ले, र यरूशलेम तिनीहरूको भयो।'],
    ['David lived in the stronghold, and built up the city all around it. And he grew greater and greater, for the LORD of Armies was with him.', 'दाऊद किल्लामा बसे, र त्यसको चारैतिर सहर बनाए। र उनी झन् झन् महान् हुँदै गए, किनभने सेनाहरूका परमप्रभु उनीसँग हुनुहुन्थ्यो।'],
    ['Here are his mighty men. Jashobeam stood alone against three hundred. Benaiah went down into a pit on a snowy day, and killed a lion.', 'उनका वीर मानिसहरू यिनै हुन्। याशोबाम एक्लै तीन सयको विरुद्ध उभिए। बनायाह हिउँ परेको दिन खाडलमा ओर्लेर सिंह मारे।'],
    ['david', 'Oh, for a drink of water from the well at Bethlehem gate!', 'बेथलेहेमको ढोकाको इनारको पानी पिउन पाए!'],
    ['Three of them broke through the enemy and brought it. He would not drink it. He poured it out to the LORD.', 'तिनीहरूमध्ये तीन जनाले शत्रुलाई छिचोलेर त्यो ल्याए। उनले पिएनन्। उनले त्यो परमप्रभुलाई खन्याए।']]);

  scene('12:1-40', 'wild', { light: 'day>gold', props: 'crowd@330,kind=israel,n=18,in=3.95 table@-180,w=150,in=4.95', cast: 'david@0 israelite@80,in=1.95,out=3.95 amasai@130,in=2.95 man2@-110,in=4.95' }, [
    ['They had begun to come long before, while he was still hiding from Saul. Men of Saul\'s own tribe came, who could sling stones and shoot with either hand.', 'उनी शाऊलबाट लुक्दै गर्दा नै तिनीहरू आउन थालेका थिए। शाऊलकै कुलका मानिसहरू आए, जो दुवै हातले ढुङ्गा हान्न र काँड चलाउन सक्थे।'],
    ['david', 'If you come in peace to help me, my heart will be one with yours.', 'तिमीहरू शान्तिमा मलाई सहायता गर्न आएका हौ भने, मेरो मन तिमीहरूसँग एक हुनेछ।'],
    ['Men of Gad came, with faces like lions, and swift as gazelles. They crossed the Jordan in flood.', 'गादका मानिसहरू आए, सिंहजस्ता अनुहार भएका, र हरिणजस्ता छिटा। तिनीहरूले बाढी आएको यर्दन पार गरे।'],
    ['amasai', 'We are yours, David! Peace to you, and peace to those who help you, for your God helps you.', 'हामी तपाईंकै हौँ, दाऊद! तपाईंलाई शान्ति, र तपाईंलाई सहायता गर्नेहरूलाई शान्ति, किनभने तपाईंका परमेश्वरले तपाईंलाई सहायता गर्नुहुन्छ।'],
    ['From every tribe they came, and from Issachar men who understood the times, and knew what Israel should do.', 'हरेक कुलबाट तिनीहरू आए, र इस्साखारबाट समय बुझ्ने र इस्राएलले के गर्नुपर्छ जान्ने मानिसहरू।'],
    ['They ate and drank with David for three days. Flour, figs, raisins, wine, oxen: there was joy in Israel.', 'तिनीहरूले तीन दिन दाऊदसँग खाए र पिए। पिठो, अञ्जीर, किसमिस, दाखमद्य, गोरु: इस्राएलमा आनन्द थियो।'], .6]);
});

part('The ark comes home', 'सन्दुक घर आउँछ', () => {
  scene('13:1-14', 'hills', { light: 'dawn>dusk', props: 'cart@-60,mv=0.95>2:20,out=3.95 covenant@-60,y=668,s=.6,mv=0.95>2:20,out=3.95 ox@60,mv=0.95>2:140,out=3.95 house@200,s=1,in=3.95', cast: 'david@-170 folk@-250,up,out=3.95 man5@120,in=3.95' }, [
    ['"Let us bring the ark of our God back to us," said David. "We did not seek it in the days of Saul." And it seemed right to all the people.', '"हामी आफ्ना परमेश्वरको सन्दुक फर्काएर ल्याऔँ," दाऊदले भने। "शाऊलको समयमा हामीले त्यो खोजेनौँ।" अनि सबै मानिसलाई त्यो ठीक लाग्यो।'],
    ['They put it on a new cart, and played before God with all their might, with harps and cymbals and trumpets.', 'तिनीहरूले त्यो नयाँ गाडामा राखे, र वीणा, झ्याली र तुरहीसँग परमेश्वरको सामु सारा बलले बजाए।'],
    ['The oxen stumbled. Uzza put out his hand to hold the ark, and died there before God.', 'गोरु लडखडाए। उज्जाहले सन्दुक समाउन हात बढाए, र परमेश्वरको सामु त्यहीँ मरे।'],
    ['david', 'How can I bring the ark of God home to me?', 'म परमेश्वरको सन्दुक आफ्नो घरमा कसरी ल्याऊँ?'],
    ['David was afraid that day. He left the ark at the house of Obed-Edom, and for three months that house was blessed.', 'त्यस दिन दाऊद डराए। उनले सन्दुक ओबेद-एदोमको घरमा छोडे, र तीन महिनासम्म त्यो घर आशिषित भयो।']]);

  scene('14:1-17', 'jerusalem', { light: 'day>dusk', props: 'cedar@250,s=1', cast: 'david@0 man5@100,out=1.95 israelite@-100,in=1.95 israelite@-160,id=i2,in=1.95' }, [
    ['Hiram of Tyre sent cedar trees, and stone cutters, to build David a house.', 'टुरोसका हीरामले दाऊदको घर बनाउन देवदारुका रूख र ढुङ्गा काट्नेहरू पठाए।'],
    ['He knew then that God had made him king, for the sake of his people Israel.', 'तब परमेश्वरले आफ्ना मानिस इस्राएलका खातिर उनलाई राजा बनाउनुभएको उनले थाहा पाए।'],
    ['Twice the Philistines came up the valley. Each time David asked God what to do.', 'दुई पल्ट पलिश्तीहरू बेसीमा उक्ले। हरेक पल्ट दाऊदले के गर्ने भनी परमेश्वरलाई सोधे।'],
    ['The Philistines left their gods behind them when they ran, and David had them burned.', 'भाग्दा पलिश्तीहरूले आफ्ना देवताहरू त्यहीँ छोडे, र दाऊदले ती जलाउन लगाए।'],
    ['lord', 'Do not go straight at them. Circle behind. When you hear marching in the tops of the trees, go out, for I have gone ahead of you.', 'सिधै तिनीहरूतिर नजा। पछाडिबाट घुम्। रूखका टुप्पामा हिँडेको आवाज सुन्दा निस्की, किनभने म तँभन्दा अगि गइसकेको हुन्छु।']]);

  scene('15:1-29', 'jerusalem', { light: 'dawn>gold', props: 'covenant@-60,s=.9,mv=.95>3:40 harp@200,s=.9,in=1.95 trumpet@-230,y=560,s=1.2,in=1.95', cast: 'priest@-140,y=692,mv=.95>3:-40 priest@20,y=692,mv=.95>3:120 david@150,up asaph@250,in=1.95 michal@90,in=3.95,y=500,s=.62,mad' }, [
    ['david', 'No one but the Levites may carry the ark of God. We did not ask how to do it the first time.', 'लेवीहरूबाहेक कसैले परमेश्वरको सन्दुक बोक्नु हुँदैन। पहिलो पल्ट कसरी गर्ने भनी हामीले सोधेनौँ।'],
    ['So they lifted it on their shoulders with the poles, as Moses had commanded.', 'यसैले मोशाले आज्ञा दिएझैँ, तिनीहरूले त्यो डन्डासँगै काँधमा उठाए।'],
    ['Singers were appointed, with harps and lyres and bronze cymbals. Chenaniah led the song, because he was good at it.', 'गायकहरू नियुक्त भए, वीणा, सारङ्गी र काँसाका झ्यालीसँगै। कनन्याहले गीतको अगुवाइ गरे, किनभने उनी त्यसमा सिपालु थिए।'],
    ['David wore fine linen, and danced and made merry.', 'दाऊदले मलमलको लुगा लगाए, र नाचे र रमाए।'],
    ['And Michal, Saul\'s daughter, looked out of a window and despised him in her heart.', 'अनि शाऊलकी छोरी मीकलले झ्यालबाट हेरिन्, र मनमनै उनलाई तुच्छ ठानिन्।']]);

  scene('16:1-43', 'tabernacle', { light: 'gold>dusk', props: 'covenant@150,s=.9 harp@-150,s=.9 bread@40,y=712,out=1.95', cast: 'david@-40 asaph@-90,up folkw@-230 folk@-280' }, [
    ['They set the ark in the tent that David had pitched. He blessed the people, and gave every man and every woman a loaf, a date cake and a raisin cake.', 'तिनीहरूले दाऊदले टाँगेको पालमा सन्दुक राखे। उनले मानिसहरूलाई आशिष दिए, र हरेक पुरुष र हरेक स्त्रीलाई रोटी, खजुरको केक र किसमिसको केक दिए।'],
    ['And he gave Asaph a song to sing.', 'अनि उनले आसापलाई गाउन एउटा गीत दिए।'],
    ['asaph', 'Give thanks to the LORD, call on his name! Tell of all his wonders. Remember his covenant for ever, the word he gave to a thousand generations.', 'परमप्रभुलाई धन्यवाद देओ, उहाँको नाउँ पुकार! उहाँका सबै आश्चर्यकर्मका कुरा भन। उहाँको करार, हजार पुस्तालाई दिनुभएको वचन, सदा सम्झ।'],
    ['asaph', 'When they were few, and strangers in the land, he let no one harm them. "Do not touch my anointed ones!"', 'तिनीहरू थोरै र त्यस देशमा बिराना हुँदा, उहाँले कसैलाई तिनको हानि गर्न दिनुभएन। "मेरा अभिषिक्तहरूलाई नछोओ!"'],
    ['asaph', 'The gods of the peoples are idols, but the LORD made the heavens. Bring an offering, and come before him!', 'जातिहरूका देवता मूर्ति मात्र हुन्, तर परमप्रभुले आकाश बनाउनुभयो। भेटी ल्याओ, र उहाँको सामु आओ!'],
    ['asaph', 'Let the heavens be glad, let the sea roar, let the trees of the forest sing, for he is coming to judge the earth!', 'आकाश आनन्दित होस्, समुद्र गर्जोस्, वनका रूखहरूले गाऊन्, किनभने उहाँ पृथ्वीको न्याय गर्न आउँदै हुनुहुन्छ!'],
    ['And all the people said, "Amen!" Morning and evening from that day, there was music before the ark.', 'अनि सबै मानिसले भने, "आमेन!" त्यस दिनदेखि बिहान र साँझ सन्दुकको सामु सङ्गीत बज्थ्यो।'], .6]);
});

part('A house he would not build', 'उनले नबनाउने भवन', () => {
  scene('17:1-27', 'hall', { light: 'night>gold', props: 'throne@170 light@0,in=0.95,out=3.95,s=1.3', cast: 'david@80 nathan@-50' }, [
    ['david', 'I live in a house of cedar, and the ark of the covenant is under a curtain.', 'म देवदारुको घरमा बस्छु, र करारको सन्दुक पर्दामुनि छ।'],
    ['lord', 'Tell my servant: you will not build me a house. I will build one for you. Your son will build mine, and I will set him over my kingdom for ever.', 'मेरो दासलाई भन्: तैँले मेरो निम्ति भवन बनाउनेछैनस्। म तेरो निम्ति एउटा बनाउनेछु। तेरो छोराले मेरो भवन बनाउनेछ, र म उसलाई मेरो राज्यमाथि सदा राख्नेछु।'],
    ['Nathan told him every word. And the king went in, and sat down before the LORD.', 'नातानले उनलाई हरेक वचन भने। अनि राजा भित्र गए, र परमप्रभुको सामु बसे।'],
    ['david', 'You have made Israel your own people for ever, and you, LORD, have become their God.', 'तपाईंले इस्राएललाई सधैँका निम्ति आफ्नै जाति बनाउनुभयो, र हे परमप्रभु, तपाईं तिनीहरूका परमेश्वर हुनुभयो।'],
    ['david', 'Who am I, LORD God, and what is my family, that you have brought me this far?', 'हे परमप्रभु परमेश्वर, म को हुँ, र मेरो परिवार के हो, कि तपाईंले मलाई यहाँसम्म ल्याउनुभयो?'],
    ['david', 'LORD, there is no one like you. You have blessed this house, and it is blessed for ever.', 'हे परमप्रभु, तपाईंजस्तो कोही छैन। तपाईंले यस घरानालाई आशिष दिनुभएको छ, र यो सदा आशिषित छ।']]);

  scene('18:1-17', 'jerusalem', { light: 'dawn>day', props: 'gold@130,y=716,s=.9,in=.95 crowd@-340,kind=israel,n=14', cast: 'david@0 joab@-90 priest@90,in=2.95 scribe@150,in=2.95' }, [
    ['He beat the Philistines, and took Gath. He beat Moab, and Zobah, and Aram of Damascus.', 'उनले पलिश्तीहरूलाई हराए, र गात लिए। उनले मोआब, सोबा, र दमस्कसको अरामलाई हराए।'],
    ['He brought home gold shields and much bronze. Solomon would one day make the great Sea and the pillars out of it.', 'उनले सुनका ढाल र धेरै काँसा ल्याए। सोलोमनले पछि त्यसबाट विशाल सागर-भाँडो र खम्बाहरू बनाउनेथिए।'],
    ['In the Valley of Salt Abishai struck down eighteen thousand of Edom.', 'नूनको उपत्यकामा अबीशैले एदोमका अठार हजारलाई मारे।'],
    ['David ruled over all Israel, and did what was just and right for all his people.', 'दाऊदले सारा इस्राएलमाथि राज्य गरे, र आफ्ना सबै मानिसका निम्ति न्याय र ठीक काम गरे।']]);

  scene('19:1-19', 'battle', { light: 'day>dusk', props: 'chariot@330,s=.8,in=1.95', cast: 'messenger@-40,sad,out=1.95 messenger@20,id=m2,sad,out=1.95 joab@-20,in=1.95 abishai@50,in=1.95', enemy: 'folk', us: 'israel' }, [
    ['When the king of Ammon died, David sent men to comfort his son Hanun. "Do you think he honours your father?" said the princes. "They have come to spy."', 'अम्मोनका राजा मर्दा, दाऊदले उनका छोरा हानूनलाई सान्त्वना दिन मानिस पठाए। "के उनले तपाईंका बुबालाई आदर गर्छन् भन्ठान्नुहुन्छ?" शासकहरूले भने। "तिनीहरू जासुसी गर्न आएका हुन्।"'],
    ['Hanun shaved them, and cut their clothes in half, and sent them away ashamed.', 'हानूनले तिनीहरूलाई खौरिदिए, तिनका लुगा आधा काटिदिए, र लाजमा पारेर पठाए।'],
    ['joab', 'If Aram is too strong for me, you help me. If Ammon is too strong for you, I will help you.', 'अराम मेरा निम्ति बलियो भए, तिमीले मलाई सघाऊ। अम्मोन तिम्रा निम्ति बलियो भए, म तिमीलाई सघाउनेछु।'],
    ['joab', 'Be brave, for our people and the cities of our God. And may the LORD do what seems good to him.', 'हाम्रा मानिस र हाम्रा परमेश्वरका सहरहरूका निम्ति साहसी होऊ। र परमप्रभुले उहाँलाई जे असल लाग्छ त्यही गर्नुहोस्।'],
    ['Both of them fled. Then David crossed the Jordan himself, and seven thousand charioteers fell.', 'दुवै भागे। त्यसपछि दाऊद आफै यर्दन तरे, र सात हजार सारथी ढले।']]);

  scene('20:1-8', 'hills', { light: 'gold>dusk', props: 'crowd@-330,kind=israel,n=12', cast: 'david@-40,hat=crown goliath@170,in=1.95,out=2.95 israelite@60,in=1.95' }, [
    ['In spring Joab took Rabbah, and David set its king\'s crown on his own head. It weighed seventy-five pounds.', 'वसन्तमा योआबले रब्बा लिए, र दाऊदले त्यसका राजाको मुकुट आफ्नो शिरमा राखे। त्यसको तौल चौँतीस किलो थियो।'],
    ['This book says nothing of Bathsheba or of Absalom. Whoever wants that story must look in the other.', 'यस पुस्तकले बतशेबा वा अब्शालोमको विषयमा केही भन्दैन। त्यो कथा चाहनेले अर्को पुस्तकमा हेर्नुपर्छ।'],
    ['Three more giants of Gath fell. One had six fingers on each hand, and six toes on each foot.', 'गातका अरू तीन दैत्य ढले। एउटाको हरेक हातमा छ औँला, र हरेक खुट्टामा छ औँला थिए।'], .6]);
});

part('The last gift of David', 'दाऊदको अन्तिम उपहार', () => {
  scene('21:1-30', 'threshing', { light: 'dark>gold', props: 'altar@90,s=.9,fire=1,in=6.95', cast: 'davido@-30 joab@70,out=1.95 gad@70,in=1.95,out=3.95 angel@170,y=560,z=-20,holds=sword:1,in=3.95,out=6.95 ornan@180,in=5.95' }, [
    ['Satan stood up against Israel, and moved David to count the people. The older book says it was the LORD\'s anger that moved him. The two do not explain each other.', 'शैतान इस्राएलको विरुद्ध खडा भयो, र दाऊदलाई मानिसहरूको गन्ती गर्न उक्सायो। पुरानो पुस्तकले परमप्रभुको रिसले उनलाई उक्सायो भन्छ। दुई पुस्तकले एक-अर्कालाई बुझाउँदैनन्।'],
    ['joab', 'May the LORD make his people a hundred times as many! But why does my lord want this?', 'परमप्रभुले आफ्ना मानिसलाई सय गुणा बनाऊन्! तर मेरा मालिक यो किन चाहनुहुन्छ?'],
    ['"Choose," said the prophet Gad: "three years of hunger, three months of defeat, or three days of the sword of the LORD."', '"रोज्नुहोस्," अगमवक्ता गादले भने: "तीन वर्षको अनिकाल, तीन महिनाको हार, वा परमप्रभुको तरवारका तीन दिन।"'],
    ['davido', 'I am in great trouble. Let me fall into the hand of the LORD, for his mercy is very great.', 'म ठूलो सङ्कटमा छु। म परमप्रभुकै हातमा परूँ, किनभने उहाँको कृपा धेरै ठूलो छ।'],
    ['Seventy thousand fell. David looked up and saw the angel between earth and heaven, with his sword drawn over Jerusalem.', 'सत्तरी हजार ढले। दाऊदले माथि हेरे, र पृथ्वी र आकाशको बीचमा स्वर्गदूतलाई देखे, यरूशलेममाथि तरवार निकालेका।'],
    ['davido', 'It was I who gave the order. What have these sheep done?', 'आज्ञा दिने म नै हुँ। यी भेडाहरूले के गरेका छन्?'],
    ['ornan', 'Take it all! I give the oxen, the wood and the wheat.', 'सबै लिनुहोस्! म गोरु, दाउरा र गहुँ दिन्छु।'],
    ['"No," said David. "I will pay the full price." He built an altar, and fire came down on it from heaven, and the angel put back his sword.', '"होइन," दाऊदले भने। "म पूरा मोल तिर्नेछु।" उनले वेदी बनाए, र स्वर्गबाट त्यसमाथि आगो ओर्ल्यो, र स्वर्गदूतले आफ्नो तरवार फिर्ता राखे।']]);

  scene('22:1-19', 'threshing', { light: 'gold>day', props: 'altar@180,s=.8,fire=1 cedar@-280,s=.9 stones@-200,s=.8 gold@90,y=716,s=.8,in=.95', cast: 'davido@-30 youngsol@50,in=1.95' }, [
    ['"This," said David, "is where the house of the LORD will be."', '"परमप्रभुको भवन यहीँ हुनेछ," दाऊदले भने।'],
    ['He gathered stone, iron and bronze past weighing, and cedar logs past counting. "My son is young, and the house must be magnificent."', 'उनले तौलनै नसकिने ढुङ्गा, फलाम र काँसा, र गन्नै नसकिने देवदारुका मुढा जम्मा गरे। "मेरो छोरो कलिलै छ, र भवन भव्य हुनुपर्छ।"'],
    ['davido', 'My son, I have shed too much blood to build it. But you are a man of peace.', 'मेरो छोरा, यो बनाउन मैले धेरै रगत बगाएको छु। तर तँ शान्तिको मानिस होस्।'],
    ['davido', 'Be strong and brave. The workmen are here. Get up and do it, and the LORD be with you!', 'बलियो र साहसी हो। काम गर्नेहरू यहीँ छन्। उठ् र काम गर्, र परमप्रभु तँसँग रहून्!'],
    ['davido', 'Set your heart and your soul to look for the LORD your God.', 'आफ्ना परमप्रभु परमेश्वरलाई खोज्न आफ्नो मन र प्राण लगाऊ।']]);

  scene('23:1-32,24:1-31', 'temple', { light: 'gold>gold', props: 'altar@-230,s=.9,fire=1,in=1.95', cast: 'davido@-150,out=1.95 levite@-60 levite@0,id=l2 levite@60,id=l3 priest@130,in=2.95 priest@185,id=p2,in=2.95' }, [
    ['When David was old he put everything in order. Thirty-eight thousand Levites were counted.', 'वृद्ध भएपछि दाऊदले सबै कुरा मिलाए। अठतीस हजार लेवीको गन्ती भयो।'],
    ['"The LORD has given his people rest. You will not have to carry his tent any more."', '"परमप्रभुले आफ्ना मानिसलाई विश्राम दिनुभएको छ। तिमीहरूले अब उहाँको पाल बोक्नुपर्नेछैन।"'],
    ['Now their work was to stand every morning to thank and praise the LORD, and again every evening.', 'अब तिनीहरूको काम हरेक बिहान उभिएर परमप्रभुलाई धन्यवाद र प्रशंसा दिनु थियो, र हरेक साँझ फेरि।'],
    ['The priests were set in twenty-four groups, by lot, great and small alike, each to serve in its turn.', 'पुजारीहरूलाई चिट्ठा हालेर चौबीस समूहमा राखियो, ठूला र साना बराबर, हरेकले आफ्नो पालोमा सेवा गर्न।'],
    ['The eighth lot fell to Abijah. A thousand years later a priest of that group, Zechariah, would be standing there when an angel came.', 'आठौँ चिट्ठा अबियालाई पर्यो। हजार वर्षपछि त्यसै समूहका एक पुजारी, जकरिया, त्यहाँ उभिँदा स्वर्गदूत आउनेथिए।']]);

  scene('25:1-31', 'temple', { light: 'dusk>gold', props: 'harp@-200,s=1 harp@180,s=.9 trumpet@80,y=560,s=1,in=1.95', cast: 'asaph@-120,up levite@-40 boy@10 levite@70,id=l2 girl@120 old@240' }, [
    ['Asaph, Heman and Jeduthun were chosen to prophesy with harps, with lyres and with cymbals.', 'आसाप, हेमान र यदूतून वीणा, सारङ्गी र झ्यालीसँग अगमवाणी बोल्न छानिए।'],
    ['God gave Heman fourteen sons and three daughters, and all of them made music in the house of the LORD.', 'परमेश्वरले हेमानलाई चौध छोरा र तीन छोरी दिनुभयो, र तिनीहरू सबैले परमप्रभुको भवनमा सङ्गीत बजाए।'],
    ['There were two hundred and eighty-eight of them, and they too cast lots, the small and the great, the teacher beside the pupil.', 'तिनीहरू दुई सय अठासी जना थिए, र तिनीहरूले पनि चिट्ठा हाले, साना र ठूला, सिकाउने र सिक्ने सँगसँगै।']]);

  scene('26:1-32,27:1-34', 'gate', { light: 'day>dusk', props: 'camel@300,in=2.95 donkey@230,in=2.95,s=.9 vine@-280,s=.9,in=2.95 gold@150,y=716,s=.6,in=1.95,out=2.95', cast: 'soldier@-120 soldier@120,id=s2 levite@0,in=1.95,out=2.95 man2@40,in=2.95 elder@-30,in=3.95' }, [
    ['The gatekeepers were strong men. Obed-Edom had sixty-two of them in his family, for God had blessed him.', 'द्वारपालहरू बलिया मानिस थिए। ओबेद-एदोमको परिवारमा बासट्ठी जना थिए, किनभने परमेश्वरले उनलाई आशिष दिनुभएको थियो।'],
    ['They cast lots for the gates, east, north, south and west.', 'तिनीहरूले पूर्व, उत्तर, दक्षिण र पश्चिमका ढोकाका निम्ति चिट्ठा हाले।'],
    ['Others kept the treasure: all that Samuel, Saul, Abner and Joab had won and given.', 'अरूले खजाना राखे: शमूएल, शाऊल, अबनेर र योआबले जितेर दिएका सबै।'],
    ['Twenty-four thousand soldiers served each month in turn. And there is the man who looked after the vines, and the man for the olive trees, and for the camels, and for the donkeys.', 'हरेक महिना पालैपालो चौबीस हजार सिपाहीले सेवा गरे। अनि दाख हेर्ने मानिस, जैतुनका रूख हेर्ने, ऊँट हेर्ने, र गधा हेर्ने मानिस पनि त्यहाँ छन्।'],
    ['Ahithophel was the king\'s counsellor. And Hushai was the king\'s friend.', 'अहीतोपेल राजाका सल्लाहकार थिए। अनि हूशै राजाका मित्र थिए।']]);

  scene('28:1-21', 'jerusalem', { light: 'gold>gold', props: 'crowd@-340,kind=folk,n=16 crowd@340,kind=folk,n=16 scroll@20,y=620,in=2.95', cast: 'davido@-20 youngsol@80' }, [
    ['King David rose to his feet before all the leaders of Israel.', 'राजा दाऊद इस्राएलका सबै अगुवाको सामु उठे।'],
    ['davido', 'I had it in my heart to build a house for the ark. But God has chosen Solomon to build it.', 'सन्दुकका निम्ति भवन बनाउने कुरा मेरो मनमा थियो। तर त्यो बनाउन परमेश्वरले सोलोमनलाई छान्नुभएको छ।'],
    ['davido', 'Solomon, my son, know the God of your father, and serve him with a whole heart. If you look for him, you will find him.', 'सोलोमन, मेरो छोरा, आफ्ना बुबाका परमेश्वरलाई चिन्, र सारा हृदयले उहाँको सेवा गर्। उहाँलाई खोजिस् भने, भेट्टाउनेछस्।'],
    ['He gave him the plans of everything: the porch, the rooms, the courts, and the weight of gold for every lamp and every fork.', 'उनले तिनलाई सबै कुराको नक्सा दिए: दलान, कोठा, चोक, र हरेक बत्ती र हरेक काँटाका निम्ति सुनको तौल।'],
    ['davido', 'All of it is in writing, from the hand of the LORD. Do not be afraid. He will not leave you until the work is finished.', 'यो सबै परमप्रभुको हातबाट लेखिएको छ। नडरा। काम नसकिउन्जेल उहाँले तँलाई छोड्नुहुनेछैन।']]);

  scene('29:1-30', 'jerusalem', { light: 'gold>night', props: 'crowd@-340,kind=folk,n=16 crowd@340,kind=folk,n=16 gold@-110,y=716,s=.9,in=0.95', cast: 'davido@-20,up,out=6.5 youngsol@70,out=5.95 solomon@70,in=5.95' }, [
    ['davido', 'The work is great, for this house is not for man but for God. I give my own gold and silver. Who else will give gladly?', 'काम ठूलो छ, किनभने यो भवन मानिसका निम्ति होइन तर परमेश्वरका निम्ति हो। म आफ्नै सुन र चाँदी दिन्छु। अरू कसले खुसीसाथ दिन्छ?'],
    ['The leaders gave gold, silver, bronze and jewels. And the people were glad, for they gave freely, with their whole heart.', 'अगुवाहरूले सुन, चाँदी, काँसा र मणि दिए। अनि मानिसहरू आनन्दित भए, किनभने तिनीहरूले सारा हृदयले, स्वेच्छाले दिए।'],
    ['davido', 'Yours, LORD, is the greatness, and the power, and the glory.', 'हे परमप्रभु, महानता, शक्ति र महिमा तपाईंकै हुन्।'],
    ['davido', 'Who am I, and who are my people, that we should be able to give? Everything comes from you, and we have given you only what is yours.', 'म को हुँ, र मेरा मानिस को हुन्, कि हामीले दिन सकौँ? सबै कुरा तपाईंबाट आउँछ, र हामीले तपाईंकै कुरा मात्र तपाईंलाई दिएका छौँ।'],
    ['davido', 'We are strangers before you, as our fathers were. Our days on earth are like a shadow.', 'हाम्रा पिता-पुर्खाझैँ हामी तपाईंको सामु बिराना हौँ। पृथ्वीमा हाम्रा दिन छायाँजस्तै हुन्।'],
    ['davido', 'Give my son Solomon a whole heart, to keep your words and to build this house.', 'तपाईंका वचन पालन गर्न र यो भवन बनाउन मेरो छोरा सोलोमनलाई सम्पूर्ण मन दिनुहोस्।'],
    ['They made Solomon king a second time, and sat him on the throne of the LORD.', 'तिनीहरूले सोलोमनलाई दोस्रो पल्ट राजा बनाए, र परमप्रभुको सिंहासनमा बसाए।'],
    ['And David died at a good old age, full of days, riches and honour, and his son ruled after him.', 'अनि दाऊद असल वृद्ध उमेरमा, दिन, धन र आदरले भरिएर मरे, र उनका छोराले उनीपछि राज्य गरे।'], 1]);
});
