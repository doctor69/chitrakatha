/* Joshua. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ rahab: { like: 'woman1', name: ['Rahab', 'राहाब'] }, spy: { like: 'israelite', name: ['The spies', 'जासुसहरू'], spear: 0 }, jking: { like: 'king', name: ['The king of Jericho', 'यरीहोका राजा'], mantle: '#5E3A2E' }, commander: { like: 'soldier', name: ['The commander of the LORD\'s army', 'परमप्रभुको सेनाका सेनापति'], cloth: '#FFF6DA', mantle: '#E8C860' }, achan: { like: 'man5', name: ['Achan', 'आकान'] }, gibeon: { like: 'old', name: ['The men of Gibeon', 'गिबोनका मानिसहरू'], rough: 1 }, gibeon2: { like: 'servant', name: ['The men of Gibeon', 'गिबोनका मानिसहरू'] }, oldjoshua: { like: 'old', name: ['Joshua', 'यहोशू'], mantle: '#3E5E8A' } });

part('The walls of Jericho', 'यरीहोका पर्खाल', () => {
  scene('1:1-18', 'israelcamp', { light: 'dawn>day', props: 'light@0,out=5,s=1.3 crowd@330,kind=israel,n=14,in=4.9', cast: 'joshua@0 caleb@110,in=4.9' }, [
    ['Moses was dead. The LORD spoke to Joshua, son of Nun.', 'मोशाको मृत्यु भइसकेको थियो। परमप्रभु नूनका छोरा यहोशूसँग बोल्नुभयो।'],
    ['lord', 'Get up, cross this Jordan. As I was with Moses, so I will be with you. I will not leave you.', 'उठ्, यो यर्दन तर्। म मोशासँग भएझैँ तँसँग हुनेछु। म तँलाई छोड्नेछैनँ।'],
    ['lord', 'Every place where you set your foot I have given you, from the desert to Lebanon, from the great river to the western sea.', 'तिमीहरूले पाइला टेक्ने हरेक ठाउँ मैले तिमीहरूलाई दिएको छु, मरुभूमिदेखि लेबनानसम्म, महानदीदेखि पश्चिमको समुद्रसम्म।'],
    ['lord', 'Keep the words of this law on your lips. Think about them day and night.', 'यस व्यवस्थाका वचन आफ्नो मुखमा राख्। दिनरात तिनका विषयमा ध्यान गर्।'],
    ['lord', 'Be strong and brave. Do not be afraid, for the LORD your God is with you wherever you go.', 'बलियो र साहसी हो। नडरा, किनकि तँ जहाँ गए पनि परमप्रभु तेरा परमेश्वर तँसँग हुनुहुन्छ।'],
    ['"Get ready," the officers told the people. "In three days we cross."', '"तयार होओ," अधिकारीहरूले मानिसहरूलाई भने। "तीन दिनमा हामी पारि तर्नेछौँ।"'],
    ['Reuben, Gad and half of Manasseh remembered their promise, and sent their fighting men ahead of the others.', 'रूबेन, गाद र मनश्शेको आधा कुलले आफ्नो प्रतिज्ञा सम्झे, र आफ्ना योद्धाहरूलाई अरूभन्दा अगि पठाए।'],
    ['folk', 'All you have told us we will do. Only be strong and brave!', 'तपाईंले भन्नुभएको सबै हामी गर्नेछौँ। केवल बलियो र साहसी हुनुहोस्!']]);
  scene('2:1-24', 'upper', { light: 'dusk>night', cast: 'rahab@20 spy@110,lie=0,out=6.4 spy@170,id=s2,out=6.4 messenger@-220,in=0.9,out=3.9 messenger@-280,id=m2,in=0.9,out=3.9', props: 'basket@-120,y=712' }, [
    ['Two spies came to Jericho, to the house of Rahab, a prostitute, whose house was built into the city wall.', 'दुई जासुस यरीहोमा, राहाब नाउँ गरेकी वेश्याको घरमा आए, जसको घर सहरको पर्खालमै बनेको थियो।'],
    ['The king\'s men came looking. She had hidden the spies on the roof, under stalks of flax.', 'राजाका मानिसहरू खोज्दै आए। उनले जासुसहरूलाई छानामा, सनपाटका डाँठमुनि लुकाएकी थिइन्।'],
    ['rahab', 'Yes, the men came to me. They left at dark, when the gate was closing. Go quickly, and you will catch them!', 'हो, ती मानिसहरू मकहाँ आएका थिए। अँध्यारो हुँदा, ढोका बन्द हुने बेला, तिनीहरू गए। छिटो जानुहोस्, भेट्टाउनुहुनेछ!'],
    ['rahab', 'The LORD your God is God in heaven above and on the earth below.', 'परमप्रभु तपाईंहरूका परमेश्वर माथि स्वर्गमा र तल पृथ्वीमा परमेश्वर हुनुहुन्छ।'],
    ['rahab', 'We heard how the LORD dried up the sea for you, and our hearts melted. Swear that you will save my family, as I have saved you.', 'परमप्रभुले तपाईंहरूको निम्ति समुद्र सुकाइदिनुभएको हामीले सुन्यौँ, र हाम्रो मन पग्लियो। मैले तपाईंहरूलाई बचाएझैँ मेरो परिवारलाई बचाउने शपथ खानुहोस्।'],
    ['spy', 'Our lives for yours! Tie this red cord in the window, and bring all your family inside.', 'हाम्रो प्राण तपाईंको प्राणको निम्ति! यो रातो डोरी झ्यालमा बाँध्नुहोस्, र आफ्नो सारा परिवारलाई भित्र ल्याउनुहोस्।'],
    ['She let them down through the window with a rope, and tied the red cord there.', 'उनले तिनीहरूलाई डोरीले झ्यालबाट तल झारिन्, र त्यहाँ रातो डोरी बाँधिन्।'],
    ['They hid in the hills for three days, and then came back to Joshua. "The whole land is melting with fear of us," they said.', 'तिनीहरू तीन दिन डाँडामा लुके, र त्यसपछि यहोशूकहाँ फर्के। "सारा देश हाम्रो डरले पग्लिँदैछ," तिनीहरूले भने।']]);
  scene('3:1-17', 'jordan', { light: 'dawn>gold', props: 'covenant@-40,s=.9,mv=1.95>3:60 crowd@-340,kind=folk,n=16,mv=3.5>5.3:120', cast: 'priest@-120,mv=1.95>3:-20,y=692 priest@40,mv=1.95>3:140,y=692 joshua@-165' }, [
    ['joshua', 'Make yourselves holy, for tomorrow the LORD will do wonders among you. Keep far behind the ark, and follow it, for you have never been this way before.', 'आफूलाई पवित्र पार, किनभने भोलि परमप्रभुले तिमीहरूका बीचमा आश्चर्यकर्म गर्नुहुनेछ। सन्दुकभन्दा धेरै पछि रहेर त्यसको पछि लाग, किनभने तिमीहरू यो बाटो पहिले कहिल्यै हिँडेका छैनौ।'],
    ['The river was in flood. The priests went first, carrying the ark of the covenant.', 'नदीमा बाढी आएको थियो। पुजारीहरू करारको सन्दुक बोकेर अगिअगि गए।'],
    ['When their feet touched the water the Jordan stopped, and stood up in a heap far away.', 'तिनीहरूका पाउले पानी छुनेबित्तिकै यर्दन रोकियो, र टाढै थुप्रो लागेर उभियो।'],
    ['The priests stood still in the middle of the river bed, until all Israel had crossed on dry ground.', 'सारा इस्राएल सुक्खा भूमिमा नतरुन्जेल पुजारीहरू नदीको बीचमा स्थिर उभिए।']]);
  scene('4:1-24', 'jordan', { light: 'day>gold', props: 'stones@150,in=.95,s=1 covenant@-240,s=.9,out=2.95', cast: 'joshua@20 man1@90,mv=0>1:110 man4@220 priest@-310,out=2.95 priest@-170,out=2.95 boy@-40,in=3.95 girl@-90,in=3.95' }, [
    ['lord', 'Choose twelve men, one from each tribe. Let each take up a stone from the middle of the Jordan, where the priests are standing.', 'बाह्र जना छान्, हरेक कुलबाट एक जना। पुजारीहरू उभिएको ठाउँबाट, यर्दनको बीचबाट, हरेकले एउटा ढुङ्गा उठाओस्।'],
    ['They carried them over on their shoulders. And Joshua set up twelve more in the river bed itself.', 'तिनीहरूले ती काँधमा बोकेर पारि लगे। अनि यहोशूले नदीको बीचमै अरू बाह्र वटा खडा गरे।'],
    ['When the priests came up out of the Jordan, the water came back, and ran over its banks as before.', 'पुजारीहरू यर्दनबाट माथि आएपछि, पानी फर्क्यो, र पहिलेझैँ किनार नाघेर बग्यो।'],
    ['That day the people honoured Joshua, as they had honoured Moses.', 'त्यस दिन मानिसहरूले यहोशूलाई आदर गरे, जसरी मोशालाई आदर गरेका थिए।'],
    ['joshua', 'When your children ask what these stones mean, tell them: here Israel crossed the Jordan on dry ground.', 'तिमीहरूका छोराछोरीले यी ढुङ्गाको अर्थ के हो भनी सोध्दा, तिनीहरूलाई भन: इस्राएलले यहीँ ओबानो भूमिमा यर्दन पार गर्यो।']]);
  scene('5:1-15', 'hills', { light: 'gold>dusk', props: 'bread@-80,in=2.9,out=4,y=712', cast: 'joshua@-50,kneel=0 commander@90,in=3.9,holds=sword:1' }, [
    ['The kings beyond the river heard how the Jordan had dried up, and their courage left them.', 'यर्दन कसरी सुक्यो भनी नदीपारिका राजाहरूले सुने, र तिनीहरूको साहस हरायो।'],
    ['The sons born in the desert were circumcised, and the people kept the Passover.', 'उजाड-स्थानमा जन्मेका छोराहरूको खतना गरियो, र मानिसहरूले निस्तार-चाड मनाए।'],
    ['lord', 'Today I have rolled the shame of Egypt away from you.', 'आज मैले मिश्रको अपमान तिमीहरूबाट गुडाएर हटाइदिएको छु।'],
    ['They ate the grain of the land, and the next day the manna stopped.', 'तिनीहरूले त्यस देशको अन्न खाए, र भोलिपल्ट मन्न आउन छोड्यो।'],
    ['Near Jericho Joshua saw a man with a drawn sword. "Are you for us, or for our enemies?"', 'यरीहोको नजिकै यहोशूले नाङ्गो तरवार लिएको एक जना मानिसलाई देखे। "तपाईं हाम्रो पक्षमा हुनुहुन्छ, कि हाम्रा शत्रुको?"'],
    ['commander', 'Neither. I have come as the commander of the LORD\'s army. Take off your sandals, for this place is holy.', 'कुनै पक्षको होइन। म परमप्रभुको सेनाको सेनापति भएर आएको छु। आफ्ना जुत्ता फुकाल, किनकि यो ठाउँ पवित्र छ।']]);
  scene('6:1-7', 'hills', { light: 'dawn>day', props: 'covenant@60,s=.8,in=1.95', cast: 'joshua@-60 priest@130,in=1.95 priest@180,in=1.95 israelite@-150' }, [
    ['Jericho was shut tight. No one went out, and no one came in.', 'यरीहो बलियोसँग बन्द थियो। कोही बाहिर निस्कँदैनथ्यो, र कोही भित्र आउँदैनथ्यो।'],
    ['lord', 'See, I have given Jericho into your hand. March round the city once a day for six days.', 'हेर्, मैले यरीहो तेरो हातमा दिएको छु। छ दिनसम्म दिनको एक पल्ट सहरको वरिपरि हिँड।'],
    ['lord', 'On the seventh day march round it seven times. Then let the priests blow the horns and all the people shout, and the wall will fall down flat.', 'सातौँ दिन सात पल्ट वरिपरि हिँड। त्यसपछि पुजारीहरूले तुरही फुकून् र सबै मानिस कराऊन्, र पर्खाल भत्केर सम्म हुनेछ।']]);
  scene('6:8-25', 'gate', { light: 'dawn>dusk', fall: k => seg(k, 3.1, 3.7), props: 'covenant@60,s=.9,mv=0>2:-60,out=3.2 trumpet@-90,y=560,s=1.2,in=.5,out=3.2 stones@-200,s=1.6,in=3.2 stones@180,s=1.8,in=3.2 dust@0,s=1.8,in=3.1,out=4 smoke@240,s=1,in=3.6', cast: 'priest@-10,mv=0>2:-130,out=3.2 priest@130,mv=0>2:10,out=3.2 israelite@220,mv=0>2:100,out=3.2 israelite@290,id=i2,mv=0>2:170,out=3.2 joshua@-240 rahab@60,in=4 old@120,in=4' }, [
    ['Once a day for six days the army walked round the city, with seven priests blowing trumpets before the ark. No one said a word.', 'छ दिनसम्म दिनको एक पल्ट सेना सहरको वरिपरि हिँड्यो, र सन्दुकको अगि सात जना पुजारीले तुरही फुके। कसैले एक शब्द बोलेन।'],
    ['On the seventh day they walked round it seven times.', 'सातौँ दिनमा तिनीहरू सात पटक घुमे।'],
    ['joshua', 'Shout! For the LORD has given you the city!', 'कराओ! किनकि परमप्रभुले तिमीहरूलाई यो सहर दिनुभएको छ!'],
    ['The trumpets sounded, the people gave a great shout, and the wall fell down flat.', 'तुरही बजे, मानिसहरू चर्को स्वरले कराए, र पर्खाल गर्ल्यामगुर्लुम ढल्यो।'],
    ['They killed everyone in the city, men and women, young and old, and burned it. Only Rahab and her family were saved, and she lived in Israel ever after.', 'तिनीहरूले सहरका सबैलाई मारे, पुरुष र स्त्री, जवान र वृद्ध, र त्यो जलाए। राहाब र उनको परिवार मात्र बचाइए, र त्यसपछि उनी इस्राएलमै बसिन्।'], .6]);

  scene('6:26-27', 'ruins', { light: 'dusk>night', props: 'smoke@200,s=1', cast: 'rahab@-60 man1@-110 woman1@-160 joshua@60' }, [
    ['Rahab\'s father and mother and brothers were brought out with her, as the spies had sworn.', 'जासुसहरूले शपथ खाएझैँ, राहाबका बुबा, आमा र दाजुभाइ उनीसँगै बाहिर ल्याइए।'],
    ['joshua', 'Cursed is the man who builds this city again.', 'यो सहर फेरि बनाउने मानिस श्रापित होस्।'],
    ['And the LORD was with Joshua, and his name was known in all the land.', 'अनि परमप्रभु यहोशूसँग हुनुहुन्थ्यो, र उनको नाउँ सारा देशमा फैलियो।']]);
});

part('What Achan hid', 'आकानले लुकाएको कुरा', () => {
  scene('7:1-26', 'israelcamp', { light: 'dusk>dark', props: 'gold@110,y=716,s=.6,in=4.95 stones@200,s=.9,in=6.9', cast: 'joshua@-30,kneel,out=2.95 joshua@-60,id=j2,in=2.95 achan@80,sad,in=2.95,out=6.5 folk@170,in=2.95 elder@-130,sad' }, [
    ['At the small town of Ai they were beaten, and thirty-six men were killed. Joshua tore his clothes, and lay before the ark until evening.', 'ऐ नाउँको सानो सहरमा तिनीहरू हारे, र छत्तीस जना मारिए। यहोशूले आफ्ना लुगा च्याते, र साँझसम्म सन्दुकको सामु घोप्टो परे।'],
    ['joshua', 'Lord, why did you bring us across the Jordan at all? What will you do now for your own great name?', 'हे प्रभु, तपाईंले हामीलाई यर्दनपारि किन ल्याउनुभयो? अब आफ्नो महान् नाउँका निम्ति के गर्नुहुनेछ?'],
    ['lord', 'Get up! Israel has sinned. Someone has taken what was set apart for me.', 'उठ्! इस्राएलले पाप गरेको छ। मेरो निम्ति अलग गरिएको कुरा कसैले लिएको छ।'],
    ['In the morning they came forward, tribe by tribe, family by family, house by house, until one man was left: Achan, of Judah.', 'बिहान तिनीहरू कुल-कुल, वंश-वंश, घर-घर गरी अगि आए, र अन्त्यमा एक जना बाँकी रह्यो: यहूदा कुलको आकान।'],
    ['joshua', 'My son, give glory to God, and tell me what you have done.', 'मेरो छोरा, परमेश्वरलाई महिमा दे, र तैँले के गरिस्, मलाई भन्।'],
    ['achan', 'It is true. I saw a beautiful robe, and silver, and a bar of gold. I wanted them, and I hid them in the ground under my tent.', 'साँचो हो। मैले एउटा राम्रो वस्त्र, चाँदी र सुनको डल्ला देखेँ। मलाई लोभ लाग्यो, र ती मेरो पालमुनि जमिनमा लुकाएँ।'],
    ['They took Achan and all that was his to the valley of Achor, and he was put to death there, and his children with him.', 'तिनीहरूले आकान र उसको सबै थोक आकोरको बेँसीमा लगे, र उसलाई त्यहाँ मारियो, र उसका छोराछोरीलाई पनि।'],
    ['They raised a great heap of stones over him. Achor means trouble.', 'तिनीहरूले उसमाथि ढुङ्गाको ठूलो थुप्रो लगाए। आकोरको अर्थ कष्ट हो।']]);
  scene('8:1-29', 'battle', { light: 'dawn>gold', enemy: 'folk', us: 'israel', props: 'smoke@380,s=1.4,in=1.95', cast: 'joshua@0,up' }, [
    ['lord', 'Do not be afraid. Go up to Ai again. This time you may keep the cattle and the goods.', 'नडरा। फेरि ऐमा जा। यस पल्ट गाईवस्तु र सामान तिमीहरूले राख्न सक्छौ।'],
    ['Then Joshua set an ambush behind Ai. He pretended to run away, and the men of Ai left their gates open and chased him.', 'त्यसपछि यहोशूले ऐको पछाडि ढुकेर बस्ने सेना राखे। उनी भागेजस्तो गरे, र ऐका मानिसहरूले ढोका खुल्लै छोडेर उनलाई लखेटे।'],
    ['Joshua held out his spear. The hidden men rushed in and burned the city, and all its people were killed.', 'यहोशूले आफ्नो भाला तेर्स्याए। लुकेका मानिसहरू भित्र पसे र सहर जलाए, र त्यहाँका सबै मानिस मारिए।'],
    ['Twelve thousand fell that day. The king was hanged, and at sunset his body was laid in the gate under a heap of stones.', 'त्यस दिन बाह्र हजार मारिए। राजालाई झुण्ड्याइयो, र घाम अस्ताउँदा उनको लाश ढोकामा ढुङ्गाको थुप्रोमुनि राखियो।']]);
  scene('8:30-35', 'hills', { light: 'dawn>gold', props: 'altar@-180,s=.9,fire=1 stones@160,s=.8 crowd@-340,kind=folk,n=14 crowd@350,kind=folk,n=14', cast: 'joshua@0,up levite@70' }, [
    ['On Mount Ebal Joshua built an altar of whole stones, which no iron tool had touched.', 'एबाल डाँडामा यहोशूले फलामको औजारले नछोएका सिङ्गा ढुङ्गाको वेदी बनाए।'],
    ['Half the people stood before Mount Gerizim and half before Mount Ebal, with the ark between them, as Moses had said.', 'मोशाले भनेझैँ, आधा मानिस गीरीज्जीम डाँडाको सामु र आधा एबाल डाँडाको सामु उभिए, र सन्दुक बीचमा थियो।'],
    ['He read out every word of the law to all the people, the blessing and the curse, with the women, the children and the strangers.', 'उनले व्यवस्थाको हरेक वचन, आशिष र श्राप, सबै मानिसलाई पढेर सुनाए, स्त्री, बालबालिका र बिरानासहित।']]);
});

part('The day the sun stood still', 'घाम रोकिएको दिन', () => {
  scene('9:1-27', 'israelcamp', { light: 'day>gold', props: 'donkey@240 bread@80,y=714 jar@130,y=712', cast: 'gibeon@90 gibeon2@160 joshua@-40 elder@-110' }, [
    ['The people of Gibeon were afraid, and played a trick. They came in patched sandals, with dry bread and torn wineskins.', 'गिबोनका मानिसहरू डराए, र एउटा चाल चले। तिनीहरू टालेका जुत्ता, सुकेको रोटी र च्यातिएका मशक लिएर आए।'],
    ['gibeon', 'We have come from a very far country. This bread was hot when we left home. Make peace with us!', 'हामी ज्यादै टाढाको देशबाट आएका हौँ। हामी घरबाट हिँड्दा यो रोटी तातै थियो। हामीसँग सन्धि गर्नुहोस्!'],
    ['joshua', 'Who are you, and where do you come from?', 'तिमीहरू को हौ, र कहाँबाट आएका हौ?'],
    ['The leaders did not ask the LORD. They swore peace, and three days later found that Gibeon was next door.', 'नाइकेहरूले परमप्रभुलाई सोधेनन्। तिनीहरूले शान्तिको शपथ खाए, र तीन दिनपछि गिबोन छिमेकमै रहेछ भन्ने थाहा पाए।'],
    ['They kept their oath. The Gibeonites lived, and cut wood and carried water for the house of God.', 'तिनीहरूले आफ्नो शपथ पालन गरे। गिबोनीहरू बाँचे, र परमेश्वरको भवनको निम्ति दाउरा काट्ने र पानी बोक्ने भए।'],
    ['gibeon', 'We were afraid for our lives. We are in your hand now. Do what seems right to you.', 'हामीलाई ज्यानको डर थियो। अब हामी तपाईंकै हातमा छौँ। तपाईंलाई जे ठीक लाग्छ, गर्नुहोस्।']]);
  scene('10:1-15', 'battle', { light: 'day>noon', enemy: 'folk', us: 'israel', hail: 1, back: (k, t) => { PROPS.sun(150, 250, .9, t, {}); PROPS.moon(-250, 300, .55, t, {}); }, cast: 'joshua@0,up' }, [
    ['Adoni-Zedek, king of Jerusalem, sent to Hebron, Jarmuth, Lachish and Eglon. "Come and help me strike Gibeon."', 'यरूशलेमका राजा अदोनिसेदेकले हेब्रोन, यर्मूत, लाकीश र एग्लोनमा खबर पठाए। "गिबोनलाई प्रहार गर्न आएर मलाई सघाउनुहोस्।"'],
    ['gibeon', 'Do not abandon your servants! Come quickly, and save us!', 'आफ्ना दासहरूलाई नत्याग्नुहोस्! छिटो आएर हामीलाई बचाउनुहोस्!'],
    ['Five kings attacked Gibeon for making peace. Joshua marched all night to save it. Great hailstones fell from the sky, and killed more than the swords.', 'शान्ति गरेकोमा पाँच राजाले गिबोनमाथि हमला गरे। यहोशू त्यसलाई बचाउन रातभरि हिँडे। आकाशबाट ठूला-ठूला असिना बर्से, र तरवारले भन्दा बढी ती असिनाले मारे।'],
    ['joshua', 'Sun, stand still over Gibeon! And you, moon, over the valley of Aijalon!', 'हे सूर्य, गिबोनमाथि रोकी! र हे चन्द्र, अय्यालोनको बेँसीमाथि!'],
    ['And the sun stood still for about a whole day. There has been no day like it before or since.', 'अनि सूर्य झन्डै पूरा एक दिन रोकियो। त्यस्तो दिन न त्यसअगि थियो, न त्यसपछि।']]);
  scene('10:16-43', 'cave', { light: 'dusk>dusk', props: 'rock@180,s=.9', cast: 'joshua@-60 israelite@-140 israelite@40' }, [
    ['The five kings hid in a cave at Makkedah. Joshua had great stones rolled over its mouth, and a guard set, until the battle was done.', 'ती पाँच राजा मक्केदाको एउटा गुफामा लुके। युद्ध नसकिउन्जेल यहोशूले त्यसको मुखमा ठूला ढुङ्गा गुडाउन र पहरा राख्न लगाए।'],
    ['Then they were brought out. "Put your feet on their necks," he told his captains. "Do not be afraid." And the kings were put to death.', 'त्यसपछि तिनीहरूलाई बाहिर ल्याइयो। "तिनीहरूका गर्दनमा आफ्ना खुट्टा राख," उनले आफ्ना कप्तानहरूलाई भने। "नडराओ।" अनि राजाहरूलाई मारियो।'],
    ['Town after town he took the whole south, and left no one alive. That is how it is written.', 'एकपछि अर्को सहर गरी उनले सारा दक्षिण लिए, र कसैलाई जीवित छोडेनन्। यस्तै लेखिएको छ।'],
    ['Makkedah, Libnah, Lachish, Eglon, Hebron, Debir: each name is written, and each ends the same way.', 'मक्केदा, लिब्ना, लाकीश, एग्लोन, हेब्रोन, दबीर: हरेकको नाउँ लेखिएको छ, र हरेकको अन्त्य एउटै छ।'],
    ['Pages like these trouble many who love this book. Some read them as God\'s judgment on that time and place, some as the way ancient people told of war.', 'यस्ता पानाले यो पुस्तकलाई प्रेम गर्ने धेरैलाई दुःखित पार्छन्। कोही यिनलाई त्यस समय र ठाउँमाथि परमेश्वरको न्याय मान्छन्, कोही पुराना मानिसहरूले युद्धको कथा भन्ने तरिका।']]);
  scene('11:1-23', 'battle', { light: 'noon>dusk', enemy: 'folk', us: 'israel', props: 'chariot@330,s=.8,in=.95,out=2.95 horse@250,s=.8,in=.95,out=2.95 fire@380,s=1.3,in=2.95', cast: 'joshua@-20' }, [
    ['Jabin, king of Hazor, sent word to all the kings of the north.', 'हासोरका राजा याबीनले उत्तरका सबै राजालाई खबर पठाए।'],
    ['Then the kings of the north came together, as many as the sand on the shore, with horses and chariots. Joshua fell on them by the waters of Merom.', 'त्यसपछि उत्तरका राजाहरू समुद्र किनारको बालुवाजत्तिकै असङ्ख्य भई घोडा र रथसहित भेला भए। यहोशू मेरोमको पानीछेउ तिनीहरूमाथि जाइलागे।'],
    ['lord', 'Do not be afraid of them. By this time tomorrow they will be finished.', 'तिनीहरूसँग नडरा। भोलि यतिखेरसम्म तिनीहरू सकिनेछन्।'],
    ['He burned the chariots, and burned Hazor, the head of all those kingdoms. The other towns on their hills he left standing.', 'उनले रथहरू जलाए, र ती सबै राज्यको शिर हासोरलाई जलाए। डाँडामा भएका अरू नगर चाहिँ उनले छोडिदिए।'],
    ['The giants, the sons of Anak, were driven from the hills, and only a few were left, in Gaza, Gath and Ashdod.', 'अनाकका सन्तान, ती अग्ला मानिसहरू, डाँडाबाट धपाइए, र गाजा, गात र अश्दोदमा थोरै मात्र बाँकी रहे।'],
    ['It was a long war. Then the land had rest.', 'त्यो लामो युद्ध थियो। त्यसपछि देशले विश्राम पायो।']]);
  scene('12:1-24', 'camp', { light: 'night>dawn', props: 'scroll@10,y=620 fire@150,s=.5', cast: 'joshua@-50,sit eleazar@80' }, [
    ['The names of the beaten kings were written down. Two on the far side of the Jordan, in the days of Moses: Sihon and Og.', 'हारेका राजाहरूका नाउँ लेखिए। मोशाको समयमा यर्दनपारि दुई: सीहोन र ओग।'],
    ['And on this side: the king of Jericho, one. The king of Ai, one. The king of Jerusalem, one. Thirty-one kings in all.', 'अनि यस पट्टि: यरीहोका राजा, एक। ऐका राजा, एक। यरूशलेमका राजा, एक। जम्मा एकतीस राजा।']]);
});

part('A home for every tribe', 'हरेक कुललाई घर', () => {
  scene('13:1-33', 'hills', { light: 'dawn>day', props: 'scroll@20,y=620', cast: 'joshua@-50 caleb@80,hair=#E8E4DC,beard=#E8E4DC eleazar@-130' }, [
    ['lord', 'You are old now, and there is very much land still to be taken.', 'तँ अब वृद्ध भइस्, र लिनुपर्ने भूमि अझै धेरै बाँकी छ।'],
    ['Joshua was old, and there was still much land to take. But now it was time to share it out.', 'यहोशू वृद्ध भएका थिए, र अझै लिनुपर्ने धेरै भूमि बाँकी थियो। तर अब त्यो बाँड्ने बेला भयो।'],
    ['The Philistines still held their five towns by the sea: Gaza, Ashdod, Ashkelon, Gath and Ekron.', 'पलिश्तीहरूसँग समुद्र किनारका पाँच नगर अझै थिए: गाजा, अश्दोद, अश्कलोन, गात र एक्रोन।'],
    ['East of the Jordan, Reuben had the south, Gad the middle, and half of Manasseh the north, as Moses had promised.', 'यर्दनको पूर्वमा, मोशाले प्रतिज्ञा गरेझैँ, रूबेनले दक्षिण, गादले बीच, र मनश्शेको आधा कुलले उत्तर पाए।'],
    ['But to Levi no land was given. The LORD himself was their share.', 'लेवीलाई चाहिँ भूमि दिइएन। परमप्रभु आफै तिनीहरूको भाग हुनुहुन्थ्यो।']]);
  scene('14:1-15', 'hills', { light: 'day>gold', cast: 'joshua@-50 caleb@80,hair=#E8E4DC,beard=#E8E4DC eleazar@-130 man3@150' }, [
    ['West of the Jordan the land was shared by lot. And Caleb came to Joshua at Gilgal.', 'यर्दनको पश्चिममा भूमि चिट्ठा हालेर बाँडियो। अनि कालेब गिलगालमा यहोशूकहाँ आए।'],
    ['caleb', 'I was forty when Moses sent me to spy. My brothers made the people\'s hearts melt, but I followed the LORD with all my heart.', 'मोशाले मलाई जासुसी गर्न पठाउँदा म चालीस वर्षको थिएँ। मेरा दाजुभाइले मानिसहरूको मन पगाले, तर मैले सारा हृदयले परमप्रभुलाई पछ्याएँ।'],
    ['caleb', 'I am eighty-five today, and as strong as I was then. Give me the hill country, where the giants live!', 'आज म पचासी वर्षको भएँ, र त्यस बेला जत्तिकै बलियो छु। अग्ला मानिसहरू बस्ने त्यो पहाडी देश मलाई दिनुहोस्!'],
    ['Joshua blessed him, and gave him Hebron, where Abraham and Sarah lay buried.', 'यहोशूले उनलाई आशिष दिए, र अब्राहाम र सारा गाडिएको हेब्रोन उनलाई दिए।']]);
  scene('15:1-63', 'field', { light: 'day>gold', props: 'donkey@200,s=.9 well@-220,s=.8,in=3.95', cast: 'caleb@-50,hair=#E8E4DC,beard=#E8E4DC woman2@70 othniel@130' }, [
    ['Judah had the south. Caleb\'s daughter Achsah came on her donkey and asked for water with her dry land, and he gave her the upper and the lower springs.', 'यहूदाले दक्षिण पायो। कालेबकी छोरी अक्सा गधामा चढेर आइन् र आफ्नो सुक्खा जमिनसँगै पानी मागिन्, र उनले माथिल्लो र तल्लो मूल दिए।'],
    ['Caleb drove the three sons of Anak out of Hebron. "Whoever takes Kiriath-Sepher may marry my daughter," he said, and his nephew Othniel took it.', 'कालेबले अनाकका तीन छोरालाई हेब्रोनबाट धपाए। "किर्यत-सेपेर कब्जा गर्नेले मेरी छोरीसँग विवाह गर्न सक्छ," उनले भने, र उनका भतिजा ओत्निएलले त्यो लिए।'],
    ['woman2', 'Give me a blessing. You have given me dry land. Give me springs of water too.', 'मलाई आशिष दिनुहोस्। तपाईंले मलाई सुक्खा भूमि दिनुभयो। पानीका मूल पनि दिनुहोस्।', 'Achsah', 'अक्सा'],
    ['The people of Judah could not drive out the Jebusites from Jerusalem, and they lived there side by side.', 'यहूदाका मानिसहरूले यरूशलेमबाट यबूसीहरूलाई धपाउन सकेनन्, र तिनीहरू त्यहाँ सँगै बसे।']]);
  scene('16:1-10,17:1-18', 'mountain', { light: 'gold>dusk', props: 'oak@260,s=1 oak@-260,s=.9', cast: 'joshua@0 daughters@-110,out=3.95 woman1@-160,out=3.95 man1@120,mad,in=3.95 man5@180,mad,in=3.95' }, [
    ['Ephraim\'s land ran from the Jordan by Jericho to the sea. They did not drive out the Canaanites of Gezer, but made them work.', 'एफ्राइमको भूमि यरीहोनजिकको यर्दनदेखि समुद्रसम्म थियो। तिनीहरूले गेजेरका कनानीहरूलाई धपाएनन्, तर काममा लगाए।'],
    ['Then came Manasseh, and with them the five daughters of Zelophehad.', 'त्यसपछि मनश्शे आए, र तिनीहरूसँगै सलोफादका पाँच छोरी।'],
    ['daughters', 'The LORD told Moses to give us land among our brothers.', 'परमप्रभुले मोशालाई हाम्रा दाजुभाइहरूका बीचमा हामीलाई भूमि दिन भन्नुभएको थियो।'],
    ['So they had their fields, ten shares for Manasseh, and the sisters\' among them.', 'यसरी तिनीहरूले आफ्नो खेत पाए, मनश्शेका दश भाग, र दिदीबहिनीका भाग तीमध्ये थिए।'],
    ['man1', 'We are many, and you gave us only one share! The hills are not enough, and the people of the plain have iron chariots.', 'हामी धेरै छौँ, र तपाईंले हामीलाई एक भाग मात्र दिनुभयो! पहाड पुग्दैन, र मैदानका मानिसहरूसँग फलामका रथ छन्।', 'Sons of Joseph', 'योसेफका सन्तान'],
    ['joshua', 'If you are so many, go up and clear the forest. It is yours, and you can drive them out, though they are strong.', 'तिमीहरू त्यति धेरै छौ भने, गएर जङ्गल फाँड। त्यो तिमीहरूकै हो, र तिनीहरू बलिया भए पनि तिमीहरूले धपाउन सक्छौ।']]);
});

part('Lots at Shiloh', 'शीलोको चिट्ठा', () => {
  scene('18:1-28', 'tabernacle', { light: 'gold>gold', props: 'scroll@20,y=620 crowd@-340,kind=folk,n=12 crowd@340,kind=folk,n=12', cast: 'joshua@-50 eleazar@80 man2@150' }, [
    ['They set up the holy tent at Shiloh. Men walked through the rest of the land and wrote it down in a book, and Joshua cast lots for the seven tribes still waiting.', 'तिनीहरूले शीलोमा पवित्र पाल खडा गरे। मानिसहरूले बाँकी देश घुमेर त्यो एउटा पुस्तकमा लेखे, र यहोशूले बाँकी सात कुलको निम्ति चिट्ठा हाले।'],
    ['joshua', 'How long will you wait to take the land that God has given you? Choose three men from each tribe.', 'परमेश्वरले दिनुभएको भूमि लिन तिमीहरू कहिलेसम्म पर्खन्छौ? हरेक कुलबाट तीन जना छान।'],
    ['The first lot was Benjamin\'s, between Judah and Joseph, with Jerusalem on its edge.', 'पहिलो चिट्ठा बेन्यामीनको पर्यो, यहूदा र योसेफको बीचमा, र यरूशलेम त्यसको किनारमा।']]);
  scene('19:1-51', 'tabernacle', { light: 'day>dusk', props: 'scroll@20,y=620', cast: 'joshua@-50 eleazar@80 man2@150 man6@200 man3@-130' }, [
    ['Simeon was given towns inside the land of Judah. Zebulun had the hills of the north, Issachar the plain of Jezreel.', 'शिमियोनले यहूदाको भूमिभित्रै नगर पायो। जबूलूनले उत्तरका डाँडा, इस्साखारले यिजरेलको मैदान।'],
    ['Asher had the coast up to Tyre, and Naphtali the shores of the lake of Galilee.', 'आशेरले टुरोससम्मको समुद्र किनार, र नप्तालीले गालीलको तालको किनार पाए।'],
    ['Dan could not hold its land by the sea, and went far to the north, and took a town there, and called it Dan.', 'दानले समुद्र किनारको आफ्नो भूमि राख्न सकेन, र टाढा उत्तरमा गएर एउटा नगर लियो, र त्यसको नाउँ दान राख्यो।'],
    ['When everyone else had a home, they gave Joshua the town he asked for, Timnath-Serah, in the hills of Ephraim.', 'अरू सबैले घर पाएपछि, तिनीहरूले यहोशूलाई उनले मागेको नगर दिए, एफ्राइमको पहाडमा तिम्नथ-सेरह।']]);
  scene('20:1-9', 'gate', { light: 'gold>dusk', cast: 'man5@-180,mv=0>.9:-30 elder@60 elder@120 levite@200' }, [
    ['Six cities of refuge were chosen: Kedesh, Shechem and Hebron on this side of the Jordan, and Bezer, Ramoth and Golan on the other.', 'छ वटा शरण-नगर छानिए: यर्दनको यस पट्टि केदेश, शकेम र हेब्रोन, र पारि बेसेर, रामोत र गोलान।'],
    ['Whoever ran there told his story to the elders at the gate, and they took him in, whether he was of Israel or a stranger.', 'त्यहाँ भागेर आउनेले ढोकामा धर्मगुरुहरूलाई आफ्नो कुरा भन्थ्यो, र ऊ इस्राएली होस् वा बिराना, तिनीहरूले उसलाई भित्र लिन्थे।']]);
  scene('21:1-45', 'town', { light: 'gold>dusk', props: 'sheep@220,n=3', cast: 'levite@-60 levite@0 eleazar@80 woman1@130 boy@175' }, [
    ['The Levites asked for what Moses had promised them, and each tribe gave from its own: forty-eight towns, with pasture for their flocks.', 'लेवीहरूले मोशाले प्रतिज्ञा गरेको कुरा मागे, र हरेक कुलले आफ्नैबाट दियो: अठचालीस नगर, तिनीहरूका बगालका निम्ति खर्कसहित।'],
    ['So the teachers of the law lived in every part of the land.', 'यसरी व्यवस्था सिकाउनेहरू देशको हरेक भागमा बसे।'],
    ['Not one of the good promises of the LORD had failed. All had come true.', 'परमप्रभुका असल प्रतिज्ञाहरूमध्ये एउटा पनि खेर गएन। सबै पूरा भए।']]);
  scene('22:1-34', 'jordan', { light: 'dawn>day', props: 'altar@180,s=1.3', cast: 'phinehas@-60,mad man5@60 man6@120' }, [
    ['joshua', 'You have kept your word and not left your brothers. Go home now, with my blessing. Only love the LORD, and hold fast to him.', 'तिमीहरूले आफ्नो वचन राख्यौ, र आफ्ना दाजुभाइलाई छोडेनौ। अब मेरो आशिषसँगै घर जाओ। केवल परमप्रभुलाई प्रेम गर, र उहाँसँग टाँसिरहो।'],
    ['On the way they built a huge altar by the river. The others thought they had turned from God, and came together ready for war.', 'बाटोमा तिनीहरूले नदीको छेउमा विशाल वेदी बनाए। अरूहरूले तिनीहरू परमेश्वरबाट तर्किएछन् भन्ठाने, र युद्धका निम्ति भेला भए।'],
    ['phinehas', 'What is this you have done? Was the sin of Peor not enough? If your land is unclean, come and live with us.', 'तिमीहरूले यो के गर्यौ? पोरको पाप पुगेन? तिमीहरूको भूमि अशुद्ध छ भने, आएर हामीसँगै बस।'],
    ['man5', 'No! It is not for offerings. It is only a witness, so that one day your children will not say to ours, "The LORD is not your God."', 'होइन! यो बलिको निम्ति होइन। यो साक्षी मात्र हो, ताकि कुनै दिन तपाईंहरूका सन्तानले हाम्रा सन्तानलाई "परमप्रभु तिमीहरूका परमेश्वर हुनुहुन्न" नभनून्।', 'The eastern tribes', 'पूर्वी कुलहरू'],
    ['Phinehas was glad, and there was no war. They named the altar Witness.', 'पीनहास खुसी भए, र युद्ध भएन। तिनीहरूले त्यो वेदीको नाउँ साक्षी राखे।']]);
  scene('23:1-16', 'israelcamp', { light: 'day>gold', props: 'crowd@-330,kind=folk,n=14', cast: 'oldjoshua@20 elder@-90 elder@-150 phinehas@110' }, [
    ['Many years passed in peace. When Joshua was very old he called the leaders together.', 'शान्तिमा धेरै वर्ष बिते। यहोशू ज्यादै वृद्ध भएपछि उनले नाइकेहरूलाई भेला गरे।'],
    ['oldjoshua', 'Today I go the way of all the earth. You know in your hearts that not one good word of the LORD has failed. Hold fast to him, and love him.', 'आज म सारा पृथ्वी जाने बाटोमा जाँदै छु। परमप्रभुको एउटै असल वचन खेर गएको छैन भनी तिमीहरूका हृदयलाई थाहा छ। उहाँमा टाँसिरहो, र उहाँलाई प्रेम गर।'],
    ['oldjoshua', 'One of you can chase a thousand, for God fights for you. But if you join the nations round you and bow to their gods, they will become a trap for you.', 'तिमीहरूमध्ये एक जनाले हजारलाई खेद्न सक्छ, किनभने परमेश्वर तिमीहरूका निम्ति लड्नुहुन्छ। तर वरिपरिका जातिहरूसँग मिल्यौ र तिनका देवतालाई निहुर्यौ भने, तिनीहरू तिमीहरूका निम्ति पासो हुनेछन्।'],
    ['oldjoshua', 'As the good words have come true, so will the warnings.', 'असल वचनहरू पूरा भएझैँ, चेतावनीहरू पनि पूरा हुनेछन्।']]);
  scene('24:1-33', 'hills', { light: 'gold>dusk', props: 'oak@220,s=1.3 rock@160,s=.6,in=6.9 crowd@-320,kind=folk,n=16', cast: 'oldjoshua@20 elder@-90,in=2' }, [
    ['Then he gathered all Israel at Shechem, and told them the whole story again, from Abraham to that day.', 'त्यसपछि उनले सारा इस्राएललाई शकेममा भेला गरे, र अब्राहामदेखि त्यस दिनसम्मको सारा कथा फेरि सुनाए।'],
    ['lord', 'I took your father Abraham from beyond the river. I sent Moses. I brought you through the sea. I gave you vineyards you did not plant.', 'मैले तिमीहरूका पिता अब्राहामलाई नदीपारिबाट ल्याएँ। मैले मोशालाई पठाएँ। मैले तिमीहरूलाई समुद्रबाट ल्याएँ। मैले तिमीहरूलाई आफूले नलगाएका दाखबारी दिएँ।'],
    ['oldjoshua', 'Choose today whom you will serve. As for me and my house, we will serve the LORD.', 'कसको सेवा गर्ने, आजै रोज। तर म र मेरो घरानाले त परमप्रभुकै सेवा गर्नेछौँ।'],
    ['folk', 'We too will serve the LORD, for he is our God!', 'हामी पनि परमप्रभुकै सेवा गर्नेछौँ, किनकि उहाँ हाम्रा परमेश्वर हुनुहुन्छ!', 'The people', 'मानिसहरू'],
    ['oldjoshua', 'You cannot serve him, for he is a holy God. You will turn away.', 'तिमीहरूले उहाँको सेवा गर्न सक्दैनौ, किनभने उहाँ पवित्र परमेश्वर हुनुहुन्छ। तिमीहरू तर्कनेछौ।'],
    ['folk', 'No! We will serve the LORD!', 'होइन! हामी परमप्रभुकै सेवा गर्नेछौँ!'],
    ['oldjoshua', 'Then you are witnesses against yourselves. Throw away the foreign gods you have with you.', 'त्यसो भए तिमीहरू आफ्नै विरुद्ध साक्षी छौ। आफूसँग भएका विदेशी देवताहरूलाई फाल।'],
    ['He set up a great stone under the oak as a witness. Joshua died at a hundred and ten, and the bones of Joseph, carried all the way from Egypt, were buried at Shechem.', 'उनले साक्षीको रूपमा फलाँटको रूखमुनि एउटा ठूलो ढुङ्गा खडा गरे। यहोशू एक सय दश वर्षमा मरे, र मिश्रदेखि बोकेर ल्याइएका योसेफका हड्डी शकेममा गाडिए।'], 1]);
});
