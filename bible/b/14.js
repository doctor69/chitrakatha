/* 2 Chronicles. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ rehoboam: { like: 'king', name: ['Rehoboam', 'रहबाम'], beard: null, mantle: '#7A3A5A' }, shemaiah: { like: 'prophet', name: ['Shemaiah', 'शमायाह'] }, abijah: { like: 'king', name: ['Abijah', 'अबिया'], mantle: '#4A5A8A' }, asa: { like: 'king', name: ['Asa', 'आसा'], mantle: '#3A6A4A' }, hanani: { like: 'prophet', name: ['Hanani', 'हनानी'] }, jehoshaphat: { like: 'king', name: ['Jehoshaphat', 'यहोशापात'], mantle: '#3A5AA8' }, jahaziel: { like: 'levite', name: ['Jahaziel', 'यहासेल'] }, joashk: { like: 'king', name: ['Joash', 'योआश'], beard: null, mantle: '#6A5A2E' }, zechariah: { like: 'priest', name: ['Zechariah', 'जकरिया'] }, uzziah: { like: 'king', name: ['Uzziah', 'उज्जियाह'], mantle: '#8A4A2E' }, oded: { like: 'prophet', name: ['Oded', 'ओदेद'] }, manasseh: { like: 'king', name: ['Manasseh', 'मनश्शे'], mantle: '#4A2E4A' } });

part('The cloud in the house', 'भवनमा बादल', () => {
  scene('1:1-17', 'tentin', { light: 'night>dawn', props: 'light@30,s=1.3,out=4 gold@-160,y=716,s=.8,in=4.95 horse@250,s=.9,in=4.95', cast: 'solomon@0' }, [
    ['Solomon went up to Gibeon, where the old tent of Moses still stood, and offered a thousand burnt offerings on the bronze altar.', 'सोलोमन गिबोनमा गए, जहाँ मोशाको पुरानो पाल अझै थियो, र काँसाको वेदीमा हजार होमबलि चढाए।'],
    ['god', 'Ask. What shall I give you?', 'माग्। म तँलाई के दिऊँ?'],
    ['solomon', 'You have made me king over a people as many as the dust of the earth. Give me wisdom and knowledge, for who can judge this great people of yours?', 'तपाईंले मलाई पृथ्वीको धूलोझैँ धेरै मानिसमाथि राजा बनाउनुभयो। मलाई बुद्धि र ज्ञान दिनुहोस्, किनभने तपाईंका यी महान् मानिसको न्याय कसले गर्न सक्छ?'],
    ['god', 'You did not ask for riches, or long life, or the death of those who hate you. Wisdom is yours, and riches too, such as no king had before you.', 'तैँले धन, लामो आयु, वा तँलाई घृणा गर्नेको मृत्यु मागिनस्। बुद्धि तेरो भयो, र तँभन्दा अघिका कुनै राजाले नपाएको धन पनि।'],
    ['God gave him that, and riches too. Chariots came from Egypt, and silver was as common in Jerusalem as stones.', 'परमेश्वरले उनलाई त्यो दिनुभयो, र धन पनि। मिश्रबाट रथहरू आए, र यरूशलेममा चाँदी ढुङ्गाझैँ साधारण भयो।']]);

  scene('2:1-18', 'hall', { light: 'day>gold', props: 'throne@190 cedar@-300,s=.9,in=2.95', cast: 'solomon@120 messenger@-20 hiram@-110,in=1.95' }, [
    ['solomon', 'I am about to build a house for the LORD. But who can build him a house, when the heavens cannot hold him?', 'म परमप्रभुका निम्ति भवन बनाउन लागेको छु। तर आकाशले त उहाँलाई अटाउँदैन भने, उहाँका निम्ति भवन कसले बनाउन सक्छ?'],
    ['solomon', 'Send me a man who can work in gold, in silver, in bronze, in purple and in blue.', 'मलाई सुन, चाँदी, काँसा, बैजनी र नीलोमा काम गर्न सक्ने मानिस पठाउनुहोस्।'],
    ['hiram', 'Because the LORD loves his people, he has made you their king. I am sending you Huram-Abi. His mother is from Dan, and his father is from Tyre.', 'परमप्रभुले आफ्ना मानिसलाई प्रेम गर्नुभएकाले तपाईंलाई तिनीहरूको राजा बनाउनुभयो। म हुराम-अबीलाई पठाउँदै छु। उनकी आमा दानकी र बुबा टुरोसका हुन्।'],
    ['The cedar came down by sea to Joppa, and up to Jerusalem by road. The strangers in the land were counted, and sent to carry and to cut.', 'देवदारु समुद्रबाट योप्पा आयो, र सडकबाट यरूशलेम। देशका बिरानाहरूको गन्ती भयो, र तिनीहरूलाई बोक्न र काट्न पठाइयो।']]);

  scene('3:1-17,4:1-22', 'temple', { light: 'dawn>gold', props: 'stones@-250,s=.8,out=1.95 cherubim@0,in=1.95,out=2.95,s=1 bronzealtar@-230,s=.9,in=2.95 menorah@200,s=1,in=3.95 table@280,s=.7,in=3.95', cast: 'solomon@-130 man4@-60' }, [
    ['He built it on Mount Moriah, where David had bought the threshing floor. Long before, Abraham had taken Isaac to a hill in the land of Moriah.', 'उनले त्यो मोरियाह पर्वतमा बनाए, जहाँ दाऊदले खला किनेका थिए। धेरै पहिले अब्राहामले इसहाकलाई मोरियाह देशको एउटा डाँडामा लगेका थिए।'],
    ['It was overlaid with gold of Parvaim, and set with jewels for beauty.', 'त्यो पर्वाइमको सुनले मोहोरियो, र सुन्दरताका निम्ति मणि जडियो।'],
    ['Inside were the two cherubim, facing the door, and a veil of blue, purple and scarlet.', 'भित्र ढोकातिर फर्केका दुई करूब थिए, र नीलो, बैजनी र रातो पर्दा।'],
    ['The bronze altar was thirty feet wide. The great Sea, for the priests to wash in, stood on twelve oxen, and its rim was like the petal of a lily.', 'काँसाको वेदी तीस फिट चौडा थियो। पुजारीहरूले धुने विशाल सागर-भाँडो बाह्र गोरुमाथि थियो, र त्यसको किनार लिली फूलको पत्रजस्तै थियो।'],
    ['Ten lampstands, ten tables, a hundred bowls of gold.', 'दश सामदान, दश टेबल, सुनका सय कचौरा।']]);

  scene('5:1-14', 'temple', { light: 'gold>heaven', props: 'covenant@0,s=.9,out=1.95 glory@0,h=420,in=3.95,s=1.3 trumpet@-120,y=560,s=1.2,in=1.95 harp@240,s=.9,in=1.95', cast: 'priest@-80,out=1.95,y=692 priest@80,out=1.95,y=692 levite@-180,in=1.95,up asaph@150,in=1.95,up levite@200,in=1.95,up' }, [
    ['The Levites lifted up the ark, and the priests carried it in, under the wings of the cherubim.', 'लेवीहरूले सन्दुक उठाए, र पुजारीहरूले त्यसलाई करूबहरूका पखेटामुनि भित्र लगे।'],
    ['There was nothing in it but the two stone tablets that Moses had put there.', 'त्यसभित्र मोशाले राखेका दुई शिला-पाटीबाहेक केही थिएन।'],
    ['A hundred and twenty priests blew trumpets, and the singers in white linen stood east of the altar, and they made one sound.', 'एक सय बीस पुजारीले तुरही फुके, र सेतो मलमल लगाएका गायकहरू वेदीको पूर्वमा उभिए, र तिनीहरूले एउटै आवाज निकाले।'],
    ['asaph', 'He is good, and his love lasts for ever!', 'उहाँ भलो हुनुहुन्छ, र उहाँको प्रेम सदासर्वदा रहन्छ!', 'The singers', 'गायकहरू'],
    ['And the house was filled with a cloud, so that the priests could not stand to serve.', 'अनि भवन बादलले भरियो, र पुजारीहरू सेवा गर्न उभिन सकेनन्।']]);

  scene('6:1-42', 'temple', { light: 'heaven>gold', props: 'altar@-230,s=1 crowd@340,kind=folk,n=16 crowd@-360,kind=folk,n=12', cast: 'solomon@0,pray' }, [
    ['He stood on a bronze platform, then knelt before all the people, and spread out his hands to heaven.', 'उनी काँसाको मञ्चमा उभिए, र सबै मानिसको सामु घुँडा टेके, र स्वर्गतिर आफ्ना हात पसारे।'],
    ['solomon', 'LORD, there is no God like you in heaven or on earth. You keep your promises to those who walk with you with all their heart.', 'हे परमप्रभु, स्वर्ग वा पृथ्वीमा तपाईंजस्तो परमेश्वर कोही छैन। सम्पूर्ण मनले तपाईंसँग हिँड्नेहरूसँग तपाईं आफ्ना वाचा पूरा गर्नुहुन्छ।'],
    ['solomon', 'Will God really live with people on earth? Hear from heaven when we pray toward this place, and forgive.', 'के परमेश्वर साँच्चै पृथ्वीमा मानिसहरूसँग बस्नुहुन्छ? हामीले यस ठाउँतिर प्रार्थना गर्दा स्वर्गबाट सुन्नुहोस्, र क्षमा गर्नुहोस्।'],
    ['solomon', 'When the heavens are shut and there is no rain, when there is hunger or sickness, hear anyone who knows the trouble of his own heart.', 'आकाश बन्द भई वर्षा नहुँदा, अनिकाल वा रोग हुँदा, आफ्नो मनको कष्ट जान्ने जोसुकैको प्रार्थना सुन्नुहोस्।'],
    ['solomon', 'Hear the stranger too, and hear us if we are carried away, for there is no one who does not sin.', 'बिरानालाई पनि सुन्नुहोस्, र हामी लगिए भने हामीलाई सुन्नुहोस्, किनभने पाप नगर्ने कोही छैन।'],
    ['solomon', 'Arise, LORD God, and come to your resting place!', 'उठ्नुहोस्, हे परमप्रभु परमेश्वर, र आफ्नो विश्राम-स्थानमा आउनुहोस्!']]);

  scene('7:1-22', 'temple', { light: 'gold>night', props: 'altar@-230,s=1,fire=1,in=.2 crowd@340,kind=folk,n=16,out=2.95 light@0,in=2.95,s=1.3', cast: 'solomon@0 folk@150,bow,out=2.95 folkw@210,bow,out=2.95' }, [
    ['When he finished, fire came down from heaven and burned the offerings, and the people bowed with their faces to the ground.', 'उनले सिध्याएपछि, स्वर्गबाट आगो ओर्ल्यो र बलिहरू भस्म पार्यो, र मानिसहरू भुइँसम्म निहुरे।'],
    ['They feasted for seven days, and then seven more, and went home glad.', 'तिनीहरूले सात दिन भोज गरे, र फेरि सात दिन, र आनन्दित भई घर गए।'],
    ['Then the LORD came to Solomon by night.', 'त्यसपछि परमप्रभु राति सोलोमनकहाँ आउनुभयो।'],
    ['lord', 'If my people, who are called by my name, humble themselves and pray, and turn from their wicked ways, I will hear from heaven, and forgive their sin, and heal their land.', 'मेरो नाउँले बोलाइएका मेरा मानिस नम्र भए, र प्रार्थना गरे, र आफ्ना खराब मार्गबाट फर्के भने, म स्वर्गबाट सुन्नेछु, तिनीहरूको पाप क्षमा गर्नेछु, र तिनीहरूको देश निको पार्नेछु।'],
    ['lord', 'My eyes and my heart will be here always. But if you turn away, I will pull you up by the roots.', 'मेरा आँखा र मेरो हृदय सधैँ यहीँ हुनेछन्। तर तर्कियौ भने, म तिमीहरूलाई जरैदेखि उखेल्नेछु।']]);

  scene('8:1-18,9:1-31', 'hall', { light: 'gold>dusk', props: 'throne@190 camel@-320,in=1.95,out=4.95 gold@-60,y=716,s=.9,in=1.95', cast: 'solomon@110 sheba@-20,in=1.95,out=4.95 maid@-110,in=1.95,out=4.95' }, [
    ['He built cities in the desert and storehouses in the north. He moved Pharaoh\'s daughter to her own house, for the places where the ark had been were holy.', 'उनले मरुभूमिमा सहर र उत्तरमा भण्डार बनाए। उनले फारोकी छोरीलाई छुट्टै घरमा सारे, किनभने सन्दुक रहेका ठाउँहरू पवित्र थिए।'],
    ['Every feast was kept, as Moses had said: the Sabbaths, the new moons, and three times in the year.', 'मोशाले भनेझैँ हरेक चाड मनाइयो: शबाथ, नयाँ चन्द्रमा, र वर्षमा तीन पल्ट।'],
    ['The queen of Sheba came with spices and hard questions, and what she saw left her breathless.', 'शेबाकी रानी मसला र कठिन प्रश्नहरू लिएर आइन्, र देखेका कुराले उनको सासै रोकियो।'],
    ['sheba', 'Not half of your wisdom was told to me. Happy are your people!', 'तपाईंको बुद्धिको आधा पनि मलाई भनिएको थिएन। तपाईंका मानिसहरू कति धन्य!'],
    ['He had a throne of ivory, and six gold steps, and lions beside them. And he gave the queen everything she asked.', 'उनको हस्तीहाडको सिंहासन थियो, सुनका छ खुड्किला, र तिनका छेउमा सिंहहरू। अनि उनले रानीलाई उनले मागेको सबै कुरा दिए।'],
    ['Solomon ruled for forty years, and was buried in the city of David. Of the wives who turned his heart, this book says nothing.', 'सोलोमनले चालीस वर्ष राज्य गरे, र दाऊदको सहरमा गाडिए। उनको हृदय तर्काउने पत्नीहरूको विषयमा यो पुस्तकले केही भन्दैन।'], .6]);
});

part('The eyes of the LORD', 'परमप्रभुका आँखा', () => {
  scene('10:1-19', 'gate', { light: 'day>dusk', cast: 'rehoboam@60 old@150,out=3.95 man3@150,in=2.95 jeroboam@-60 man5@-130,mad' }, [
    ['jeroboam', 'Your father made our yoke heavy. Make it lighter, and we will serve you.', 'तपाईंका बुबाले हाम्रो जुवा गह्रौँ बनाउनुभयो। त्यो हलुका बनाइदिनुहोस्, र हामी तपाईंको सेवा गर्नेछौँ।'],
    ['rehoboam', 'Come back to me in three days.', 'तीन दिनपछि मकहाँ फर्केर आओ।'],
    ['"If you are kind to these people," said the old men, "they will be yours for ever." He asked the young men he had grown up with.', '"तपाईं यी मानिसहरूप्रति दयालु हुनुभयो भने," वृद्धहरूले भने, "तिनीहरू सदा तपाईंका हुनेछन्।" उनले आफूसँगै हुर्केका जवानहरूलाई सोधे।'],
    ['rehoboam', 'My father beat you with whips. I will beat you with scorpions.', 'मेरा बुबाले तिमीहरूलाई कोर्राले पिट्नुभयो। म बिच्छीले पिट्नेछु।'],
    ['"What share have we in David? To your tents, Israel!" Ten tribes walked away. He sent the master of the forced labour after them, and they killed him.', '"दाऊदमा हाम्रो के भाग छ? हे इस्राएल, आ-आफ्ना पालमा!" दश कुल छोडेर गए। उनले बेगारका मुखियालाई तिनको पछि पठाए, र तिनीहरूले उनलाई मारे।']]);

  scene('11:1-23,12:1-16', 'jerusalem', { light: 'dawn>dusk', props: 'gold@150,y=716,s=.8,in=2.95,out=4.95 crowd@340,kind=egypt,n=14,in=2.95', cast: 'rehoboam@20 priest@-90,in=.95,out=2.95 levite@-150,in=.95,out=2.95 shemaiah@-90,in=3.95' }, [
    ['He gathered an army. "Do not fight your brothers," said the prophet Shemaiah, and they went home.', 'उनले सेना जम्मा गरे। "आफ्ना दाजुभाइसँग नलड," अगमवक्ता शमायाहले भने, र तिनीहरू घर गए।'],
    ['Priests and Levites left their lands in the north and came to Jerusalem, and so did everyone who had set his heart on God.', 'पुजारी र लेवीहरूले उत्तरका आफ्ना भूमि छोडेर यरूशलेम आए, र परमेश्वरमा मन लगाउने सबै पनि।'],
    ['He had eighteen wives and eighty-eight children. For three years all went well.', 'उनका अठार पत्नी र अठासी सन्तान थिए। तीन वर्षसम्म सबै राम्रो भयो।'],
    ['When he was strong he forgot the LORD. Then Shishak of Egypt came with twelve hundred chariots.', 'बलियो भएपछि उनले परमप्रभुलाई बिर्से। त्यसपछि मिश्रका शीशक बाह्र सय रथ लिएर आए।'],
    ['shemaiah', 'You have left me, so I have left you, says the LORD.', 'तिमीहरूले मलाई छोड्यौ, यसैले मैले तिमीहरूलाई छोडेको छु, परमप्रभु भन्नुहुन्छ।'],
    ['"The LORD is right," said the king, and humbled himself. The city was spared, but Shishak took the gold shields, and Rehoboam made bronze ones.', '"परमप्रभु ठीक हुनुहुन्छ," राजाले भने, र नम्र भए। सहर जोगियो, तर शीशकले सुनका ढाल लगे, र रहबामले काँसाका बनाए।'],
    ['He did wrong, the book says, because he never set his heart to look for the LORD.', 'उनले खराब गरे, पुस्तक भन्छ, किनभने परमप्रभुलाई खोज्न उनले कहिल्यै मन लगाएनन्।']]);

  scene('13:1-22', 'battle', { light: 'dawn>day', props: 'trumpet@-120,y=560,s=1.2,in=3.95', cast: 'abijah@-40,up priest@-110,in=3.95', enemy: 'folk', us: 'israel' }, [
    ['King Abijah climbed a hill with four hundred thousand men, and Jeroboam stood against him with eight hundred thousand.', 'राजा अबिया चार लाख मानिससँग डाँडामा उक्ले, र यारोबाम आठ लाखसँग उनको विरुद्ध उभिए।'],
    ['abijah', 'You have your golden calves. We have the LORD, and he has not left us. God himself is at our head.', 'तिमीहरूसँग तिमीहरूका सुनका बाछा छन्। हामीसँग परमप्रभु हुनुहुन्छ, र उहाँले हामीलाई छोड्नुभएको छैन। परमेश्वर आफै हाम्रो अगि हुनुहुन्छ।'],
    ['abijah', 'You drove out the priests of the LORD, and now anyone who comes with a young bull can be a priest of what is no god.', 'तिमीहरूले परमप्रभुका पुजारीहरूलाई धपायौ, र अहिले बाछो लिएर आउने जोसुकै ईश्वर नै नभएकाको पुजारी हुन सक्छ।'],
    ['abijah', 'People of Israel, do not fight the God of your fathers!', 'हे इस्राएलका मानिसहरू, आफ्ना पुर्खाका परमेश्वरसँग नलड!'],
    ['While he spoke, they laid an ambush behind him. The priests blew the trumpets, the men of Judah shouted, and the north was broken.', 'उनी बोल्दै गर्दा तिनीहरूले उनको पछाडि मानिस लुकाए। पुजारीहरूले तुरही फुके, यहूदाका मानिसहरू कराए, र उत्तर हार्यो।']]);

  scene('14:1-15,15:1-19', 'hills', { light: 'dawn>gold', props: 'idol@160,s=.9,in=4.95,out=5.95 fire@160,s=1,in=5.5 trumpet@220,y=560,s=1.1,in=5.95 crowd@340,kind=host,n=14,in=0.95,out=2.95', cast: 'asa@0 prophet@-100,in=2.95' }, [
    ['For ten years King Asa had peace. He built walls and towers, and told the people to seek the LORD.', 'राजा आसाले दश वर्ष शान्ति पाए। उनले पर्खाल र धरहरा बनाए, र मानिसहरूलाई परमप्रभुको खोजी गर्न भने।'],
    ['Then Zerah the Cushite came with a million men and three hundred chariots.', 'त्यसपछि कूशी जेरह दश लाख मानिस र तीन सय रथ लिएर आए।'],
    ['asa', 'LORD, there is no one like you to help the weak against the strong. Help us, for we lean on you!', 'हे परमप्रभु, बलियाको विरुद्ध कमजोरलाई सहायता गर्ने तपाईंजस्तो कोही छैन। हामीलाई सहायता गर्नुहोस्, किनभने हामी तपाईंमाथि भर पर्छौँ!'],
    ['"The LORD is with you while you are with him," said the prophet Azariah. "Be strong, for your work will be rewarded."', '"तिमीहरू उहाँसँग हुन्जेल परमप्रभु तिमीहरूसँग हुनुहुन्छ," अगमवक्ता अजर्याहले भने। "बलियो होओ, किनभने तिमीहरूको कामको इनाम हुनेछ।"'],
    ['People came to him from Ephraim and Manasseh too, when they saw that God was with him.', 'परमेश्वर आसासँग हुनुहुन्छ भन्ने देखेर एफ्राइम र मनश्शेबाट पनि मानिसहरू उनीकहाँ आए।'],
    ['Asa threw out the idols, even the one his own grandmother had made, and burned it by the brook.', 'आसाले मूर्तिहरू फाले, आफ्नै हजुरआमाले बनाएकी समेत, र खोलाको छेउमा त्यसलाई जलाए।'],
    ['All Judah swore with a shout to seek the LORD with all their heart. They found him, and he gave them rest.', 'सारा यहूदाले ठूलो सोरमा, सारा हृदयले परमप्रभुलाई खोज्ने शपथ खायो। तिनीहरूले उहाँलाई भेट्टाए, र उहाँले तिनीहरूलाई विश्राम दिनुभयो।']]);

  scene('16:1-14', 'hall', { light: 'dusk>dark', props: 'throne@160 gold@-60,y=716,s=.8,out=2.95', cast: 'asa@90,mad,hair=#C8C0B4,beard=#C8C0B4 hanani@-60,in=0.95,out=4.95 messenger@-120,out=0.95' }, [
    ['Near the end, when Israel built a wall against him, Asa sent the temple\'s silver to Aram to buy help.', 'अन्त्यतिर, इस्राएलले उनको विरुद्ध पर्खाल बनाउँदा, आसाले सहायता किन्न मन्दिरको चाँदी अराममा पठाए।'],
    ['hanani', 'The eyes of the LORD run over all the earth, to strengthen those whose hearts are his. You have been foolish.', 'आफ्नो हृदय उहाँमा लगाउनेहरूलाई बलियो बनाउन परमप्रभुका आँखा सारा पृथ्वीमा घुम्छन्। तपाईंले मूर्ख काम गर्नुभयो।'],
    ['hanani', 'Was not the army of Cush huge, with its chariots? You leaned on the LORD then, and he gave it into your hand.', 'रथहरूसहितको कूशको सेना के विशाल थिएन? त्यस बेला तपाईंले परमप्रभुमाथि भर पर्नुभयो, र उहाँले त्यो तपाईंको हातमा दिनुभयो।'],
    ['The king was furious, and put the seer in the stocks.', 'राजा साह्रै रिसाए, र दर्शीलाई ठिँगुरोमा हाले।'],
    ['His feet were diseased in his old age, and even then he asked only the doctors, and not the LORD. They laid him in a bed of spices, and lit a great fire for him.', 'वृद्ध उमेरमा उनका खुट्टामा रोग लाग्यो, र त्यस बेला पनि उनले वैद्यहरूलाई मात्र सोधे, परमप्रभुलाई होइन। तिनीहरूले उनलाई मसलाको ओछ्यानमा राखे, र उनका निम्ति ठूलो आगो बाले।'], .6]);
});

part('The army that sang', 'गाउने सेना', () => {
  scene('17:1-19', 'town', { light: 'dawn>gold', props: 'scroll@50,y=630,in=.95 sheep@-300,n=5,in=2.95', cast: 'jehoshaphat@-30 levite@90,in=.95 levite@150,in=.95 folk@210' }, [
    ['Jehoshaphat walked in the first ways of David, and his heart was glad in the LORD.', 'यहोशापात दाऊदका पहिलेका मार्गमा हिँडे, र उनको हृदय परमप्रभुमा रमायो।'],
    ['He sent teachers with the book of the law from town to town, through all Judah.', 'उनले व्यवस्थाको पुस्तकसँग शिक्षकहरूलाई सारा यहूदाका नगर-नगर पठाए।'],
    ['The kingdoms round about were afraid to fight him. Philistines brought him silver, and Arabs brought him seven thousand rams.', 'वरिपरिका राज्यहरू उनीसँग लड्न डराए। पलिश्तीहरूले उनलाई चाँदी ल्याए, र अरबीहरूले सात हजार भेडा।']]);

  scene('18:1-34', 'gate', { light: 'day>dusk', props: 'throne@110,s=.9,out=4.95 throne@190,s=.9,out=4.95 chariot@150,s=1,in=4.95', cast: 'ahab@110,sit,y=676,out=4.95 jehoshaphat@190,sit,y=676,out=4.95 prophet@-180,up,out=4.95 micaiah@-40,in=2.95,out=4.95 jehoshaphat@90,id=j2,in=4.95,up' }, [
    ['He made one friend he should not have made. His son married Ahab\'s daughter, and Ahab asked him to go to war.', 'उनले एउटा मित्र बनाए, जो बनाउनु हुँदैनथ्यो। उनका छोराले आहाबकी छोरीसँग विवाह गरे, र आहाबले उनलाई युद्धमा जान भने।'],
    ['Four hundred prophets said, "Go, and win." Jehoshaphat asked for one more.', 'चार सय अगमवक्ताले भने, "जानुहोस्, र जित्नुहोस्।" यहोशापातले अर्को एक जना मागे।'],
    ['ahab', 'There is one man left, but I hate him. He never says anything good about me. It is Micaiah.', 'एक जना बाँकी छ, तर म उसलाई घृणा गर्छु। उसले मेरो विषयमा कहिल्यै राम्रो भन्दैन। ऊ मीकाया हो।'],
    ['micaiah', 'I saw Israel scattered like sheep without a shepherd.', 'मैले इस्राएललाई गोठालो नभएका भेडाझैँ छरिएको देखेँ।'],
    ['Zedekiah struck him on the cheek, and Ahab had him locked away with bread and water.', 'सिदकियाहले उनको गालामा हिर्काए, र आहाबले उनलाई रोटी र पानीमा थुनाए।'],
    ['In the battle only Jehoshaphat wore his royal robes, and the whole army came at him. He cried out, and the LORD helped him. Ahab died at sunset.', 'युद्धमा यहोशापातले मात्र राजकीय पोशाक लगाएका थिए, र सारा सेना उनीमाथि आयो। उनले पुकारे, र परमप्रभुले उनलाई सहायता गर्नुभयो। आहाब घाम अस्ताउँदा मरे।']]);

  scene('19:1-11', 'gate', { light: 'dawn>day', cast: 'jehoshaphat@-30 prophet@80,out=.95 elder@80,in=.95 elder@140,id=e2,in=.95 levite@200,in=.95' }, [
    ['"Should you help the wicked?" asked the seer Jehu as he came home. "But there is good in you."', '"तपाईंले दुष्टलाई सहायता गर्नुहुने?" घर फर्कँदा दर्शी येहूले उनलाई सोधे। "तर तपाईंमा असल कुरा पनि छ।"'],
    ['He went out among his people, from Beersheba to the hills of Ephraim, and brought them back to God.', 'उनी बेर्शेबादेखि एफ्राइमका डाँडासम्म आफ्ना मानिसहरूका बीचमा गए, र तिनीहरूलाई परमेश्वरकहाँ फर्काए।'],
    ['jehoshaphat', 'Judges, take care what you do. You do not judge for people but for the LORD, and he takes no bribes.', 'हे न्यायाधीशहरू, के गर्दै छौ, होसियार होओ। तिमीहरू मानिसका निम्ति होइन, परमप्रभुका निम्ति न्याय गर्छौ, र उहाँले घूस लिनुहुन्न।']]);

  scene('20:1-37', 'hills', { light: 'dusk>gold', props: 'crowd@-330,kind=folk,n=14 harp@60,s=.9,in=6.95 gold@250,y=716,s=.9,in=8.95', cast: 'jehoshaphat@-60 jahaziel@40,in=3.95,up levite@110,in=6.95,up levite@170,in=6.95,up' }, [
    ['A vast army came from Moab and Ammon. Jehoshaphat was afraid, and called all Judah to fast. They stood before the temple with their little ones, their wives and their children.', 'मोआब र अम्मोनबाट ठूलो सेना आयो। यहोशापात डराए, र सारा यहूदालाई उपवास बस्न बोलाए। तिनीहरू आफ्ना साना बालबालिका, पत्नी र सन्तानसँग मन्दिरको सामु उभिए।'],
    ['jehoshaphat', 'If disaster comes on us, sword or sickness or hunger, we will stand before this house and cry to you, and you will hear us.', 'तरवार, रोग वा भोकमरी, जुनै विपत्ति हामीमाथि आए पनि, हामी यस भवनको सामु उभिएर तपाईंलाई पुकार्नेछौँ, र तपाईंले हाम्रो कुरा सुन्नुहुनेछ।'],
    ['jehoshaphat', 'Are you not God in heaven? No one can stand against you.', 'के तपाईं स्वर्गका परमेश्वर हुनुहुन्न? तपाईंको विरुद्ध कोही टिक्न सक्दैन।'],
    ['jehoshaphat', 'We have no power against this great crowd. We do not know what to do, but our eyes are on you.', 'यो ठूलो भीडको विरुद्ध हामीसँग बल छैन। के गर्ने हामीलाई थाहा छैन, तर हाम्रा आँखा तपाईंमाथि छन्।'],
    ['jahaziel', 'Do not be afraid. The battle is not yours, but God\'s. Stand still, and see.', 'नडराओ। युद्ध तिमीहरूको होइन, परमेश्वरको हो। चुपचाप उभिएर हेर।'],
    ['The king bowed with his face to the ground, and all Judah with him. And the Levites stood up to praise God with a very loud voice.', 'राजा भुइँसम्म निहुरे, र सारा यहूदा उनीसँगै। र लेवीहरू ठूलो स्वरले परमेश्वरको प्रशंसा गर्न उठे।'],
    ['jehoshaphat', 'Believe in the LORD your God, and you will stand firm.', 'परमप्रभु आफ्ना परमेश्वरमा विश्वास गर, र तिमीहरू दह्रो रहनेछौ।'],
    ['In the morning he put the singers in front of the army. "Give thanks to the LORD, for his love goes on for ever!"', 'बिहान उनले गायकहरूलाई सेनाको अगि राखे। "परमप्रभुलाई धन्यवाद देओ, किनभने उहाँको प्रेम सदासर्वदा रहन्छ!"'],
    ['As they began to sing the enemies turned on one another, until none was left.', 'तिनीहरूले गाउन थाल्दा शत्रुहरू एक-अर्कासँगै लडे, र कोही बाँकी रहेन।'],
    ['It took three days to carry home what they had left behind. The place was called the Valley of Blessing.', 'तिनीहरूले छोडेका कुरा घर बोक्न तीन दिन लाग्यो। त्यस ठाउँलाई आशिषको बेसी भनियो।'],
    ['At the end of his life he built ships with Ahab\'s son, and the ships were wrecked before they sailed.', 'जीवनको अन्त्यतिर उनले आहाबका छोरासँग जहाज बनाए, र ती यात्रामा निस्कनुअगि नै भाँचिए।'], .6]);
});

part('The boy in the temple', 'मन्दिरको बालक', () => {
  scene('21:1-20', 'hall', { light: 'dusk>dark', props: 'throne@160 scroll@-60,y=600,in=.95 bed@60,s=1,in=2.95', cast: 'king@90,mantle=#3A3A3A messenger@-120,in=.95,out=2.95' }, [
    ['Jehoram had six brothers, better men than he was. When he was king he killed them all.', 'यहोरामका छ जना भाइ थिए, उनीभन्दा असल। राजा भएपछि उनले तिनीहरू सबैलाई मारे।'],
    ['A letter came to him from Elijah. "You have not walked like your father. Your own house will be struck."', 'एलियाबाट उनलाई एउटा चिठी आयो। "तपाईं आफ्ना बुबाझैँ हिँड्नुभएन। तपाईंकै घरमाथि प्रहार हुनेछ।"'],
    ['Edom broke away, and raiders carried off his sons, all but the youngest.', 'एदोम अलग भयो, र लुटेराहरूले कान्छाबाहेक उनका सबै छोरालाई लगे।'],
    ['He died of a long and painful sickness, and no one was sorry.', 'उनी लामो र पीडादायी रोगले मरे, र कसैलाई दुःख लागेन।']]);

  scene('22:1-12', 'temple', { light: 'dark>dark', cast: 'king@60,out=1.95 athaliah@130,mad,out=3 woman2@-80,holds=baby:1,in=1.95 jehoiada@-140,in=2.95' }, [
    ['His son Ahaziah did as his mother told him, and she was Ahab\'s daughter. He ruled for one year.', 'उनका छोरा अहज्याहले आमाले भनेझैँ गरे, र उनकी आमा आहाबकी छोरी थिइन्। उनले एक वर्ष राज्य गरे।'],
    ['He went to visit the king of Israel, just when Jehu came to destroy Ahab\'s house, and was killed with them.', 'उनी इस्राएलका राजालाई भेट्न गए, ठीक त्यही बेला येहू आहाबको घरानालाई नाश गर्न आए, र उनी पनि तिनीहरूसँगै मारिए।'],
    ['Then his mother Athaliah rose up and killed the whole royal family. But Jehosheba stole the baby Joash from among them, and hid him in a bedroom.', 'त्यसपछि उनकी आमा अतल्याह उठिन्, र सारा राजपरिवारलाई मारिन्। तर यहोशेबाले तिनीहरूका बीचबाट शिशु योआशलाई चोरेर लगिन्, र सुत्ने कोठामा लुकाइन्।'],
    ['For six years he lived in the house of God, while Athaliah ruled.', 'अतल्याहले राज्य गर्दा, छ वर्ष उनी परमेश्वरको भवनमा बसे।']]);

  scene('23:1-21', 'temple', { light: 'dawn>gold', props: 'trumpet@-200,y=560,s=1.1,in=1.95', cast: 'jehoiada@-40 joashk@30 levite@100 soldier@-120 soldier@160,id=s2 athaliah@240,in=2.95,out=5,mad' }, [
    ['In the seventh year the priest Jehoiada took courage. He set the Levites in a ring around the boy, each with his weapon in his hand.', 'सातौँ वर्षमा पुजारी यहोयादाले साहस गरे। उनले लेवीहरूलाई बालकको वरिपरि घेरा लगाएर राखे, हरेकको हातमा हतियार।'],
    ['jehoiada', 'Look, the king\'s son! He shall reign, as the LORD promised David.', 'हेर, राजाका छोरा! परमप्रभुले दाऊदलाई प्रतिज्ञा गर्नुभएझैँ उनैले राज्य गर्नेछन्।'],
    ['They put the crown on him, and gave him the law to hold. "Long live the king!"', 'तिनीहरूले उनलाई मुकुट लगाइदिए, र व्यवस्था समाउन दिए। "राजा चिरञ्जीवी रहून्!"'],
    ['athaliah', 'Treason! Treason!', 'राजद्रोह! राजद्रोह!'],
    ['jehoiada', 'Bring her out between the ranks. Do not kill her in the house of the LORD.', 'उसलाई सिपाहीका पङ्क्तिबीचबाट बाहिर ल्याओ। परमप्रभुको भवनमा उसलाई नमार।'],
    ['She was killed at the horse gate, not in the house of God. And all the people of the land were glad, and the city was quiet.', 'उनी घोडा-ढोकामा मारिइन्, परमेश्वरको भवनमा होइन। अनि देशका सबै मानिस आनन्दित भए, र सहर शान्त भयो।']]);

  scene('24:1-27', 'temple', { light: 'gold>dark', props: 'chest@90,s=.9,in=.95,out=2.95 idol@200,s=.9,in=2.95 stones@-90,s=.4,in=4.5', cast: 'joashk@0,s=1.1,hat=crown jehoiada@-90,out=2.95 zechariah@-90,in=2.95,out=4.95,up man5@130,in=2.95,mad' }, [
    ['As long as the old priest lived, Joash did right.', 'वृद्ध पुजारी बाँचुन्जेल योआशले ठीक काम गरे।'],
    ['He set a chest outside the gate of the temple, and the people filled it gladly, day after day, and the house was made strong again.', 'उनले मन्दिरको ढोकाबाहिर एउटा बाकस राखे, र मानिसहरूले दिनदिनै खुसीसाथ भरे, र भवन फेरि बलियो बनाइयो।'],
    ['Jehoiada died at a hundred and thirty, and they buried him among the kings.', 'यहोयादा एक सय तीस वर्षमा मरे, र तिनीहरूले उनलाई राजाहरूका बीचमा गाडे।'],
    ['Then the princes came and bowed to the king, and he listened to them, and they went back to the idols.', 'त्यसपछि शासकहरू आएर राजालाई निहुरे, र उनले तिनीहरूको कुरा सुने, र तिनीहरू मूर्तिहरूतिर फर्के।'],
    ['zechariah', 'Why do you break the commands of the LORD? Because you have left him, he has left you.', 'तिमीहरू किन परमप्रभुका आज्ञा तोड्छौ? तिमीहरूले उहाँलाई छोडेकाले उहाँले तिमीहरूलाई छोड्नुभएको छ।'],
    ['He was Jehoiada\'s own son, and the king had him stoned in the court of the temple. "May the LORD see this," he said as he died. Jesus spoke of his blood.', 'उनी यहोयादाकै छोरा थिए, र राजाले उनलाई मन्दिरको चोकमा ढुङ्गाले हानेर मार्न लगाए। "परमप्रभुले यो देखून्," मर्दा उनले भने। येशूले उनको रगतको कुरा गर्नुभयो।'],
    ['Within the year a small army of Aram beat a great one of Judah, and his own servants killed the king in his bed.', 'एक वर्षभित्रै अरामको सानो सेनाले यहूदाको ठूलो सेनालाई हरायो, र उनकै सेवकहरूले राजालाई ओछ्यानमै मारे।'], .6]);
});

part('Proud hearts', 'घमण्डी हृदयहरू', () => {
  scene('25:1-28', 'hills', { light: 'day>dusk', props: 'gold@130,y=716,s=.7,out=1.95 idol@200,s=.9,in=2.95 idol@260,s=.7,in=2.95', cast: 'king@0 prophet@-100,in=0.95 israelite@90,out=1.95' }, [
    ['Amaziah did right, but not with his whole heart. He hired a hundred thousand men of Israel for his war.', 'अमस्याहले ठीक काम गरे, तर सारा हृदयले होइन। उनले आफ्नो युद्धका निम्ति इस्राएलका एक लाख मानिस भाडामा लिए।'],
    ['"Send them home," said a man of God. "But what about the silver I paid?" "The LORD can give you much more than that."', '"तिनीहरूलाई घर पठाउनुहोस्," परमेश्वरका जनले भने। "तर मैले तिरेको चाँदी?" "परमप्रभुले तपाईंलाई त्यसभन्दा धेरै दिन सक्नुहुन्छ।"'],
    ['He sent them home, and won without them. It was a cruel victory.', 'उनले तिनीहरूलाई घर पठाए, र तिनीहरूविना जिते। त्यो क्रूर विजय थियो।'],
    ['Then he brought home the gods of the people he had beaten, and bowed to them.', 'त्यसपछि उनले आफूले हराएका मानिसहरूका देवता घर ल्याए, र तिनलाई निहुरे।'],
    ['prophet', 'Why ask gods who could not save their own people?', 'आफ्नै मानिसलाई बचाउन नसक्ने देवताहरूलाई किन सोध्नुहुन्छ?'],
    ['He was warned, but he would not stop. So God left him to his own pride.', 'उनलाई चेतावनी दिइयो, तर उनी रोकिएनन्। त्यसैले परमेश्वरले उनलाई आफ्नै घमण्डमा छोडिदिनुभयो।'],
    ['"Who made you the king\'s adviser?" said Amaziah. He fought Israel, and lost, and fled, and was killed.', '"तिमीलाई कसले राजाको सल्लाहकार बनायो?" अमस्याहले भने। उनी इस्राएलसँग लडे, हारे, भागे, र मारिए।']]);

  scene('26:1-23,27:1-9', 'temple', { light: 'day>dusk', props: 'vine@-280,s=.9,out=2.95 goldaltar@130,s=.9,in=2.95 smoke@130,s=.5,in=2.95', cast: 'uzziah@40 priest@-80,in=3.95,mad priest@-130,id=p2,in=3.95,mad' }, [
    ['Uzziah was sixteen when he became king, and ruled for fifty-two years. As long as he sought the LORD, God made him prosper.', 'उज्जियाह सोह्र वर्षमा राजा भए, र बाउन्न वर्ष राज्य गरे। उनले परमप्रभुको खोजी गरुन्जेल परमेश्वरले उनलाई सफल बनाउनुभयो।'],
    ['He built towers in the desert and dug many wells. He had farmers and vine growers in the hills, for he loved the soil.', 'उनले मरुभूमिमा धरहरा बनाए, र धेरै इनार खने। डाँडामा उनका किसान र दाख लगाउनेहरू थिए, किनभने उनलाई माटो मन पर्थ्यो।'],
    ['In Jerusalem clever men made machines for him, to throw arrows and great stones from the corners of the wall.', 'यरूशलेममा सिपालु मानिसहरूले उनका निम्ति यन्त्र बनाए, पर्खालका कुनाबाट काँड र ठूला ढुङ्गा हान्न।'],
    ['But when he was strong, he grew proud. He went into the temple to burn incense himself.', 'तर बलियो भएपछि उनी घमण्डी भए। उनी आफै धूप बाल्न मन्दिरभित्र गए।'],
    ['priest', 'It is not for you, Uzziah, but for the priests. Leave the holy place!', 'यो तपाईंको काम होइन, उज्जियाह, तर पुजारीहरूको। पवित्र ठाउँ छोड्नुहोस्!'],
    ['He was furious, with the censer in his hand, and disease broke out on his forehead. He lived alone until the day he died.', 'धूपदानी हातमा लिएर उनी रिसाए, र उनको निधारमा रोग निस्क्यो। मृत्युको दिनसम्म उनी एक्लै बसे।'],
    ['His son Jotham did right, but did not go into the temple. He grew strong, because he walked steadily before the LORD his God.', 'उनका छोरा योतामले ठीक काम गरे, तर मन्दिरभित्र गएनन्। उनी बलिया भए, किनभने उनी परमप्रभु आफ्ना परमेश्वरको सामु स्थिर भई हिँडे।']]);

  scene('28:1-27', 'road', { light: 'dusk>gold', props: 'donkey@220,n=2,in=3.95 crowd@-300,kind=folk,n=14,in=.95,mv=3.95>5:-360', cast: 'king@0,mantle=#5A5A3A,sad,out=.95 oded@0,in=.95,up soldier@90,in=.95,bow soldier@140,id=s2,in=.95,bow' }, [
    ['Ahaz burned his sons in the fire. Aram beat him, and Israel beat him. A hundred and twenty thousand men of Judah fell in one day.', 'आहाजले आफ्ना छोराहरूलाई आगोमा जलाए। अरामले उनलाई हरायो, र इस्राएलले उनलाई हरायो। यहूदाका एक लाख बीस हजार पुरुष एकै दिन ढले।'],
    ['Israel led away two hundred thousand women and children. But a prophet named Oded went out to meet the army at Samaria.', 'इस्राएलले दुई लाख स्त्री र बालबालिकालाई लग्यो। तर ओदेद नाउँका अगमवक्ता सामरियामा सेनालाई भेट्न गए।'],
    ['oded', 'These are your own brothers and sisters. Have you no sins of your own? Send them back!', 'यी तिमीहरूकै दाजुभाइ र दिदीबहिनी हुन्। के तिमीहरूका आफ्नै पाप छैनन्? तिनीहरूलाई फर्काओ!'],
    ['And some of the leaders stood with him. "You shall not bring them in here."', 'अनि अगुवाहरूमध्ये कोही उनीसँग उभिए। "तिमीहरूले यिनीहरूलाई यहाँ ल्याउनु हुँदैन।"'],
    ['They clothed the naked from the plunder, gave them sandals, food and drink, put oil on their wounds, set the weak on donkeys, and took them home to Jericho.', 'तिनीहरूले लुटका कुराबाट नाङ्गाहरूलाई लुगा लगाइदिए, जुत्ता, खाना र पानी दिए, घाउमा तेल लगाए, कमजोरलाई गधामा चढाए, र यरीहोसम्म घर पुर्याए।'],
    ['It is the good deed of men whose names are almost forgotten. In Jerusalem, Ahaz shut the doors of the temple.', 'यो नाउँ झन्डै बिर्सिएका मानिसहरूको असल काम हो। यरूशलेममा आहाजले मन्दिरका ढोका बन्द गरे।'], .6]);
});

part('The doors opened again', 'ढोका फेरि खोलिए', () => {
  scene('29:1-36', 'temple', { light: 'dawn>gold', props: 'altar@-230,s=1,fire=1,in=3.95 crowd@340,kind=folk,n=18,in=3.95 harp@160,s=.9,in=3.95 trumpet@240,y=560,s=1.1,in=3.95', cast: 'hezekiah@0 priest@-90 levite@100' }, [
    ['In the first month of his first year Hezekiah opened the doors of the temple, and mended them.', 'आफ्नो पहिलो वर्षको पहिलो महिनामा हिजकियाले मन्दिरका ढोका खोले, र मर्मत गरे।'],
    ['hezekiah', 'Our fathers turned their faces away, and put out the lamps. My sons, do not be idle now.', 'हाम्रा पुर्खाले आफ्ना मुख फर्काए, र बत्तीहरू निभाए। मेरा छोराहरू, अब अल्छी नगर।'],
    ['hezekiah', 'I want to make a covenant with the LORD, the God of Israel, so that his anger may turn away from us.', 'म इस्राएलका परमप्रभु परमेश्वरसँग एउटा करार गर्न चाहन्छु, ताकि उहाँको रिस हामीबाट हटोस्।'],
    ['It took sixteen days to carry the rubbish down to the brook Kidron.', 'फोहोर किद्रोन खोलामा लैजान सोह्र दिन लाग्यो।'],
    ['Then the burnt offering began, and the song of the LORD began with it, with the trumpets and the harps of David, and everyone bowed until it was finished.', 'त्यसपछि होमबलि सुरु भयो, र त्यससँगै दाऊदका तुरही र वीणासहित परमप्रभुको गीत सुरु भयो, र त्यो नसकिउन्जेल सबै निहुरे।'],
    ['There were not enough priests for all that the people brought. It had all been done so suddenly, and they were glad.', 'मानिसहरूले ल्याएका सबैका निम्ति पुजारी पुगेनन्। सबै कुरा यति अचानक भएको थियो, र तिनीहरू आनन्दित थिए।']]);

  scene('30:1-27', 'temple', { light: 'day>gold', props: 'crowd@340,kind=folk,n=18,in=2.95 lamb@-180,n=2,y=712,in=2.95', cast: 'hezekiah@0 messenger@80,out=2.95 messenger@140,id=m2,out=2.95 man4@90,in=2.95 woman4@140,in=2.95' }, [
    ['He sent runners through the north too, as far as Zebulun. "Come home to the LORD, and keep the Passover. He will not turn his face from you."', 'उनले उत्तरमा पनि, जबूलूनसम्मै, दूत पठाए। "परमप्रभुकहाँ घर फर्क, र निस्तार-चाड मनाओ। उहाँले तिमीहरूबाट मुख फर्काउनुहुनेछैन।"'],
    ['Many laughed at them. But some were humble, and came.', 'धेरैले तिनीहरूको हाँसो गरे। तर कोही नम्र भए, र आए।'],
    ['hezekiah', 'Do not be stubborn like your fathers. If you come back, your children who were carried away will find mercy too.', 'आफ्ना पुर्खाझैँ हठी नहोओ। तिमीहरू फर्कियौ भने, कैद गरी लगिएका तिमीहरूका छोराछोरीले पनि दया पाउनेछन्।'],
    ['They ate the Passover without having made themselves clean, which was against the rule.', 'तिनीहरूले आफूलाई शुद्ध नपारी निस्तारको भोज खाए, जो नियमविरुद्ध थियो।'],
    ['hezekiah', 'May the LORD, who is good, forgive everyone who sets his heart to seek God, even if he is not clean by the rules.', 'परमेश्वरलाई खोज्न मन लगाउने हरेकलाई, ऊ नियमअनुसार शुद्ध नभए पनि, भलो परमप्रभुले क्षमा गरून्।'],
    ['And the LORD heard him, and healed the people. They kept seven days, and then seven more. There had been no such joy since Solomon.', 'अनि परमप्रभुले उनको कुरा सुन्नुभयो, र मानिसहरूलाई निको पार्नुभयो। तिनीहरूले सात दिन मनाए, र फेरि सात दिन। सोलोमनपछि यस्तो आनन्द भएको थिएन।']]);

  scene('31:1-21', 'temple', { light: 'gold>dusk', props: 'sheaf@-180,n=3,in=.95 jar@160,y=714,in=.95 basket@220,y=712,in=.95', cast: 'hezekiah@0 priest@-90 levite@80 man1@130,in=.95' }, [
    ['The people went out and broke the idols in every town. And they brought the first of their grain, wine, oil and honey.', 'मानिसहरू निस्के र हरेक नगरका मूर्ति फुटाए। अनि तिनीहरूले आफ्नो अन्न, दाखमद्य, तेल र महको पहिलो भाग ल्याए।'],
    ['It lay in heaps for four months. "We have eaten all we need," said the high priest, "and this is what is left."', 'त्यो चार महिनासम्म थुप्रो लाग्यो। "हामीले चाहिने जति खायौँ," प्रधान पुजारीले भने, "र यो उब्रेको हो।"'],
    ['It was shared fairly with every priest and Levite, old and young, and with their little ones.', 'त्यो हरेक पुजारी र लेवी, वृद्ध र जवान, र तिनका साना बालबालिकासँग बराबरी बाँडियो।'],
    ['Whatever he began, he did with all his heart.', 'उनले जे सुरु गरे, सारा हृदयले गरे।']]);

  scene('32:1-33', 'jerusalem', { light: 'dusk>dawn', props: 'well@220,s=1,out=2.95 crowd@340,kind=assyria,n=14,in=2.95,out=4.95', cast: 'hezekiah@-30 isaiah@70,in=3.95,pray man5@150,out=2.95 man2@-150' }, [
    ['When Assyria came he stopped the springs outside the city, and cut a tunnel through the rock to bring the water in. People can still walk in it today.', 'अश्शूर आउँदा उनले सहरबाहिरका मूल बन्द गरे, र पानी भित्र ल्याउन चट्टानमा सुरुङ खने। आज पनि मानिसहरू त्यसभित्र हिँड्न सक्छन्।'],
    ['hezekiah', 'Be strong and brave. With him is an arm of flesh, but with us is the LORD our God.', 'बलियो र साहसी होओ। उनीसँग मासुको हात छ, तर हामीसँग परमप्रभु हाम्रा परमेश्वर हुनुहुन्छ।'],
    ['sennacherib', 'What are you trusting in, that you sit there shut up in Jerusalem? No god of any nation could save his people from my hand!', 'यरूशलेममा थुनिएर बसिरहने तिमीहरू केमा भरोसा गर्छौ? कुनै जातिको देवताले आफ्ना मानिसलाई मेरो हातबाट बचाउन सकेन!', 'Sennacherib\'s men', 'सनहेरीबका मानिस'],
    ['The servants of Sennacherib shouted up at the wall in Hebrew, to frighten the people. They spoke of God as if he were one of the gods that hands have made.', 'सनहेरीबका सेवकहरूले मानिसहरूलाई डर देखाउन पर्खालतिर हिब्रूमा कराए। तिनीहरूले परमेश्वरको विषयमा हातले बनाएका देवताको झैँ कुरा गरे।'],
    ['The king and the prophet Isaiah prayed, and the LORD sent an angel, and the army was gone.', 'राजा र अगमवक्ता यशैयाले प्रार्थना गरे, र परमप्रभुले स्वर्गदूत पठाउनुभयो, र सेना सकियो।'],
    ['He was sick, and was healed, and then his heart grew proud, and he was sorry for it. He died with honour, and all Judah mourned.', 'उनी बिरामी भए, र निको भए, र त्यसपछि उनको हृदय घमण्डी भयो, र उनी त्यसमा पछुताए। उनी आदरसाथ मरे, र सारा यहूदाले शोक गर्यो।'], .6]);
});

part('The last kings', 'अन्तिम राजाहरू', () => {
  scene('33:1-25', 'prison', { light: 'dark>dawn', props: 'idol@180,s=.9,out=1.95 chains@40,s=1,in=1.95,out=4.95', cast: 'manasseh@0' }, [
    ['Manasseh did more evil than any king of Judah. He set an idol in the house of God, and burned his sons in the valley.', 'मनश्शेले यहूदाका कुनै पनि राजाभन्दा बढी खराबी गरे। उनले परमेश्वरको भवनमा मूर्ति राखे, र आफ्ना छोराहरूलाई उपत्यकामा जलाए।'],
    ['The LORD spoke to him, and he would not listen.', 'परमप्रभुले उनीसँग बोल्नुभयो, र उनले सुनेनन्।'],
    ['Then the Assyrians led him away with hooks and chains to Babylon. In his trouble he bowed very low before the God of his fathers, and prayed.', 'त्यसपछि अश्शूरीहरूले उनलाई बल्छी र साङ्लासहित बेबिलोन लगे। कष्टमा उनी आफ्ना पुर्खाका परमेश्वरको सामु साह्रै नम्र भए, र प्रार्थना गरे।'],
    ['The book does not give his words. Later someone wrote a prayer and gave it his name, but it is not in this Bible.', 'पुस्तकले उनका शब्द बताउँदैन। पछि कसैले एउटा प्रार्थना लेखेर उनको नाम दियो, तर त्यो यस बाइबलमा छैन।'],
    ['And God heard him. He brought him back to Jerusalem, and Manasseh knew then that the LORD is God.', 'अनि परमेश्वरले उनको सुन्नुभयो। उहाँले उनलाई यरूशलेम फर्काउनुभयो, र तब मनश्शेले परमप्रभु नै परमेश्वर हुनुहुन्छ भनी जाने।'],
    ['He threw out the idols he had made. His son Amon did not humble himself like his father, and his servants killed him.', 'उनले आफूले बनाएका मूर्तिहरू फाले। उनका छोरा आमोन बुबाझैँ नम्र भएनन्, र उनका सेवकहरूले उनलाई मारे।']]);

  scene('34:1-33', 'temple', { light: 'dawn>day', props: 'scroll@10,y=630,in=1.95 idol@200,s=.9,out=1.95', cast: 'josiah@-30 hilkiah@-110,in=1.95 scribe@60,in=1.95 huldah@150,in=3.95' }, [
    ['Josiah was eight when he became king. At sixteen he began to seek God, and at twenty he began to break the idols.', 'योशियाह आठ वर्षमा राजा भए। सोह्र वर्षमा उनले परमेश्वरको खोजी गर्न थाले, र बीस वर्षमा मूर्तिहरू फुटाउन थाले।'],
    ['At twenty-six he had the temple repaired, and Levites who knew music led the work.', 'छब्बीस वर्षमा उनले मन्दिर मर्मत गराए, र सङ्गीत जान्ने लेवीहरूले कामको अगुवाइ गरे।'],
    ['"I have found the book of the law," said the priest Hilkiah. It was read to the king, and he tore his clothes.', '"मैले व्यवस्थाको पुस्तक भेट्टाएँ," पुजारी हिल्कियाहले भने। त्यो राजालाई पढेर सुनाइयो, र उनले आफ्ना लुगा च्याते।'],
    ['josiah', 'Ask the LORD for me, and for those who are left in Israel and in Judah.', 'मेरो निम्ति, र इस्राएल र यहूदामा बाँकी रहेकाहरूका निम्ति, परमप्रभुलाई सोध।'],
    ['huldah', 'It will all come. But you wept, and I have heard you, says the LORD. Your eyes will not see it.', 'त्यो सबै आउनेछ। तर तिमी रोयौ, र मैले सुनेको छु, परमप्रभु भन्नुहुन्छ। तिम्रा आँखाले त्यो देख्नेछैनन्।'],
    ['He read the whole book aloud to the people, great and small, and they promised to keep it.', 'उनले पूरै पुस्तक ठूला र साना सबै मानिसलाई पढेर सुनाए, र तिनीहरूले त्यो पालन गर्ने वाचा गरे।']]);

  scene('35:1-27', 'temple', { light: 'gold>dark', props: 'covenant@200,s=.8,out=1.95 lamb@-180,n=3,y=712,out=1.95 chariot@150,s=.9,in=2.95', cast: 'josiah@-30,out=5 priest@80,out=2.95 levite@130,out=2.95 jeremiah@60,in=4.95,sad woman4@-90,in=4.95,sad' }, [
    ['Josiah kept a Passover such as had not been kept since the days of Samuel. He gave thirty thousand lambs from his own flocks.', 'योशियाहले यस्तो निस्तार-चाड मनाए, जस्तो शमूएलको समयदेखि मनाइएको थिएन। उनले आफ्नै बगालबाट तीस हजार थुमा दिए।'],
    ['"Put the holy ark in its place," he said. "You need carry it no more."', '"पवित्र सन्दुक आफ्नो ठाउँमा राख," उनले भने। "तिमीहरूले अब त्यो बोक्नुपर्दैन।"'],
    ['Then Neco of Egypt marched north. "What have I to do with you, king of Judah? God has told me to hurry. Do not stand in God\'s way."', 'त्यसपछि मिश्रका नेको उत्तरतिर हिँडे। "हे यहूदाका राजा, तपाईंसँग मेरो के काम? परमेश्वरले मलाई हतार गर्न भन्नुभएको छ। परमेश्वरको बाटो नरोक्नुहोस्।"'],
    ['Josiah would not turn back. He disguised himself and fought on the plain of Megiddo, and the archers shot him.', 'योशियाह फर्केनन्। उनले भेष बदले र मगिद्दोको मैदानमा लडे, र धनुर्धारीहरूले उनलाई हाने।'],
    ['"Take me away," he told his servants, "for I am badly hurt." They brought him to Jerusalem in another chariot, and he died there.', '"मलाई लैजाऊ," उनले सेवकहरूलाई भने, "म नराम्ररी घाइते भएको छु।" तिनीहरूले उनलाई अर्को रथमा यरूशलेम ल्याए, र त्यहीँ उनको मृत्यु भयो।'],
    ['All Judah and Jerusalem mourned him. Jeremiah wrote a lament for him, and the singers sang it for years.', 'सारा यहूदा र यरूशलेमले उनका निम्ति शोक गर्यो। यर्मियाले उनका निम्ति विलापको गीत लेखे, र गायकहरूले वर्षौँसम्म त्यो गाए।']]);

  scene('36:1-23', 'ruins', { light: 'night>dawn', props: 'fire@-240,s=1.4,in=2.95,out=4.95 smoke@260,s=1.4,in=2.95,out=4.95 crowd@300,kind=folk,n=14,in=3.95,mv=4>5.5:380,out=5.5 scroll@60,y=620,in=5.95', cast: 'king@0,out=2.95,sad babylonian@-60,in=2.95,out=4.95 babylonian@180,id=b2,in=2.95,out=4.95 cyrus@0,in=4.95,up' }, [
    ['Jehoahaz was king for three months, and Jehoiakim for eleven years. Jehoiachin was king for three months and ten days.', 'यहोआहाज तीन महिना, र यहोयाकीम एघार वर्ष राजा भए। यहोयाकीन तीन महिना दश दिन राजा भए।'],
    ['Zedekiah would not humble himself before Jeremiah, who spoke for the LORD.', 'परमप्रभुका निम्ति बोल्ने यर्मियाको सामु सिदकियाह नम्र भएनन्।'],
    ['God sent his messengers again and again, because he pitied his people. They laughed at them, until there was no remedy.', 'परमेश्वरले आफ्ना मानिसमाथि दया गर्नुभएकाले आफ्ना दूतहरू बारम्बार पठाउनुभयो। तिनीहरूले तिनको हाँसो गरे, कुनै उपाय नरहुन्जेल।'],
    ['Babylon came. They burned the house of God and broke the wall, and those the sword had left became servants far away.', 'बेबिलोन आयो। तिनीहरूले परमेश्वरको भवन जलाए र पर्खाल भत्काए, र तरवारबाट बाँचेकाहरू टाढाका सेवक भए।'],
    ['The land lay empty, and kept the Sabbaths it had missed, for seventy years.', 'भूमि खाली रह्यो, र छुटेका शबाथहरू मनायो, सत्तरी वर्षसम्म।'],
    ['Then the LORD stirred the spirit of Cyrus, king of Persia.', 'त्यसपछि परमप्रभुले फारसका राजा कोरेसको आत्मालाई जगाउनुभयो।'],
    ['cyrus', 'The LORD, the God of heaven, has told me to build him a house at Jerusalem. Whoever among you belongs to his people, let him go up!', 'परमप्रभु, स्वर्गका परमेश्वरले, यरूशलेममा उहाँको भवन बनाउन मलाई भन्नुभएको छ। तिमीहरूमध्ये जो उहाँका मानिस हुन्, तिनीहरू जाऊन्!'],
    ['In the Hebrew Bible this is the last book of all, and those are its last words: let him go up.', 'हिब्रू बाइबलमा यो सबैभन्दा अन्तिम पुस्तक हो, र यसका अन्तिम शब्द यिनै हुन्: तिनीहरू जाऊन्।'], 1]);
});
