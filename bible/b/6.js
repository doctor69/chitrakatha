/* Joshua. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ rahab: { like: 'woman1', name: ['Rahab', 'राहाब'] }, spy: { like: 'israelite', name: ['The spies', 'जासुसहरू'], spear: 0 }, jking: { like: 'king', name: ['The king of Jericho', 'यरीहोका राजा'], mantle: '#5E3A2E' }, commander: { like: 'soldier', name: ['The commander of the LORD\'s army', 'परमप्रभुको सेनाका सेनापति'], cloth: '#FFF6DA', mantle: '#E8C860' }, achan: { like: 'man5', name: ['Achan', 'आकान'] }, gibeon: { like: 'old', name: ['The men of Gibeon', 'गिबोनका मानिसहरू'], rough: 1 }, gibeon2: { like: 'servant', name: ['The men of Gibeon', 'गिबोनका मानिसहरू'] }, oldjoshua: { like: 'old', name: ['Joshua', 'यहोशू'], mantle: '#3E5E8A' } });

part('The walls of Jericho', 'यरीहोका पर्खाल', () => {
  scene('1:1-18', 'israelcamp', { light: 'dawn>day', props: 'light@0,out=3,s=1.3 crowd@330,kind=israel,n=14,in=2.9', cast: 'joshua@0 caleb@110,in=2.9' }, [
    ['Moses was dead. The LORD spoke to Joshua, son of Nun.', 'मोशाको मृत्यु भइसकेको थियो। परमप्रभु नूनका छोरा यहोशूसँग बोल्नुभयो।'],
    ['lord', 'Get up, cross this Jordan. As I was with Moses, so I will be with you. I will not leave you.', 'उठ्, यो यर्दन तर्। म मोशासँग भएझैँ तँसँग हुनेछु। म तँलाई छोड्नेछैनँ।'],
    ['lord', 'Be strong and brave. Do not be afraid, for the LORD your God is with you wherever you go.', 'बलियो र साहसी हो। नडरा, किनकि तँ जहाँ गए पनि परमप्रभु तेरा परमेश्वर तँसँग हुनुहुन्छ।'],
    ['"Get ready," the officers told the people. "In three days we cross."', '"तयार होओ," अधिकारीहरूले मानिसहरूलाई भने। "तीन दिनमा हामी पारि तर्नेछौँ।"']]);
  scene('2:1-24', 'upper', { light: 'dusk>night', cast: 'rahab@20 spy@110,lie=0,out=4.4 spy@170,id=s2,out=4.4 messenger@-220,in=.9,out=1.9 messenger@-280,id=m2,in=.9,out=1.9', props: 'basket@-120,y=712' }, [
    ['Two spies came to Jericho, to the house of Rahab, a prostitute, whose house was built into the city wall.', 'दुई जासुस यरीहोमा, राहाब नाउँ गरेकी वेश्याको घरमा आए, जसको घर सहरको पर्खालमै बनेको थियो।'],
    ['The king\'s men came looking. She had hidden the spies on the roof, under stalks of flax.', 'राजाका मानिसहरू खोज्दै आए। उनले जासुसहरूलाई छानामा, सनपाटका डाँठमुनि लुकाएकी थिइन्।'],
    ['rahab', 'We heard how the LORD dried up the sea for you, and our hearts melted. Swear that you will save my family, as I have saved you.', 'परमप्रभुले तपाईंहरूको निम्ति समुद्र सुकाइदिनुभएको हामीले सुन्यौँ, र हाम्रो मन पग्लियो। मैले तपाईंहरूलाई बचाएझैँ मेरो परिवारलाई बचाउने शपथ खानुहोस्।'],
    ['spy', 'Our lives for yours! Tie this red cord in the window, and bring all your family inside.', 'हाम्रो प्राण तपाईंको प्राणको निम्ति! यो रातो डोरी झ्यालमा बाँध्नुहोस्, र आफ्नो सारा परिवारलाई भित्र ल्याउनुहोस्।'],
    ['She let them down through the window with a rope, and tied the red cord there.', 'उनले तिनीहरूलाई डोरीले झ्यालबाट तल झारिन्, र त्यहाँ रातो डोरी बाँधिन्।']]);
  scene('3:1-17,4:1-24', 'jordan', { light: 'dawn>gold', props: 'covenant@-40,s=.9,mv=0>1:60 stones@260,in=3,s=.9 crowd@-340,kind=folk,n=16,mv=1.5>3.4:120', cast: 'priest@-120,mv=0>1:-20,y=692 priest@40,mv=0>1:140,y=692 joshua@-210 boy@210,in=3' }, [
    ['The river was in flood. The priests went first, carrying the ark of the covenant.', 'नदीमा बाढी आएको थियो। पुजारीहरू करारको सन्दुक बोकेर अगिअगि गए।'],
    ['When their feet touched the water the Jordan stopped, and stood up in a heap far away.', 'तिनीहरूका पाउले पानी छुनेबित्तिकै यर्दन रोकियो, र टाढै थुप्रो लागेर उभियो।'],
    ['The priests stood still in the middle of the river bed, until all Israel had crossed on dry ground.', 'सारा इस्राएल सुक्खा भूमिमा नतरुन्जेल पुजारीहरू नदीको बीचमा स्थिर उभिए।'],
    ['They took twelve stones from the river and set them up at Gilgal. "When your children ask what these stones mean, tell them."', 'तिनीहरूले नदीबाट बाह्र ढुङ्गा लिए र गिलगालमा खडा गरे। "तिमीहरूका छोराछोरीले यी ढुङ्गाको अर्थ सोधे भने तिनीहरूलाई बताउनू।"']]);
  scene('5:1-15', 'hills', { light: 'gold>dusk', props: 'bread@-80,in=.9,out=2,y=712', cast: 'joshua@-50,kneel=0 commander@90,in=1.9,holds=sword:1' }, [
    ['The sons born in the desert were circumcised, and the people kept the Passover.', 'उजाड-स्थानमा जन्मेका छोराहरूको खतना गरियो, र मानिसहरूले निस्तार-चाड मनाए।'],
    ['They ate the grain of the land, and the next day the manna stopped.', 'तिनीहरूले त्यस देशको अन्न खाए, र भोलिपल्ट मन्न आउन छोड्यो।'],
    ['Near Jericho Joshua saw a man with a drawn sword. "Are you for us, or for our enemies?"', 'यरीहोको नजिकै यहोशूले नाङ्गो तरवार लिएको एक जना मानिसलाई देखे। "तपाईं हाम्रो पक्षमा हुनुहुन्छ, कि हाम्रा शत्रुको?"'],
    ['commander', 'Neither. I have come as the commander of the LORD\'s army. Take off your sandals, for this place is holy.', 'कुनै पक्षको होइन। म परमप्रभुको सेनाको सेनापति भएर आएको छु। आफ्ना जुत्ता फुकाल, किनकि यो ठाउँ पवित्र छ।']]);
  scene('6:1-27', 'gate', { light: 'dawn>dusk', props: 'covenant@60,s=.9,mv=0>2:-60,out=3.2 trumpet@-90,y=560,s=1.2,in=.5,out=3.2 stones@-200,s=1.6,in=3.2 stones@180,s=1.8,in=3.2 dust@0,s=1.8,in=3.1,out=4 smoke@240,s=1,in=3.6', cast: 'priest@-10,mv=0>2:-130,out=3.2 priest@130,mv=0>2:10,out=3.2 israelite@220,mv=0>2:100,out=3.2 israelite@290,id=i2,mv=0>2:170,out=3.2 joshua@-240 rahab@60,in=4 old@120,in=4' }, [
    ['Jericho was shut tight. Once a day for six days the army walked round the city, with seven priests blowing trumpets before the ark. No one said a word.', 'यरीहो कडासँग बन्द थियो। छ दिनसम्म दिनको एक पटक सेना सहरको वरिपरि हिँड्यो, सात पुजारी सन्दुकको अगि तुरही फुक्दै। कसैले एक शब्द पनि बोलेन।'],
    ['On the seventh day they walked round it seven times.', 'सातौँ दिनमा तिनीहरू सात पटक घुमे।'],
    ['joshua', 'Shout! For the LORD has given you the city!', 'कराओ! किनकि परमप्रभुले तिमीहरूलाई यो सहर दिनुभएको छ!'],
    ['The trumpets sounded, the people gave a great shout, and the wall fell down flat.', 'तुरही बजे, मानिसहरू चर्को स्वरले कराए, र पर्खाल गर्ल्यामगुर्लुम ढल्यो।'],
    ['They killed everyone in the city, men and women, young and old, and burned it. Only Rahab and her family were saved, and she lived in Israel ever after.', 'तिनीहरूले सहरका सबैलाई मारे, पुरुष र स्त्री, जवान र वृद्ध, र त्यो जलाए। राहाब र उनको परिवार मात्र बचाइए, र त्यसपछि उनी इस्राएलमै बसिन्।'], .6]);
});

part('The day the sun stood still', 'सूर्य रोकिएको दिन', () => {
  scene('7:1-26', 'israelcamp', { light: 'dusk>dark', props: 'gold@110,y=716,s=.6,in=2.9 stones@200,s=.9,in=3.9', cast: 'joshua@-30,kneel,out=1.9 joshua@-60,id=j2,in=1.9 achan@80,sad,in=1.9,out=3.9 folk@170,in=1.9 elder@-130,sad' }, [
    ['At the small town of Ai they were beaten, and thirty-six men were killed. Joshua tore his clothes, and lay before the ark until evening.', 'ऐ नाउँको सानो सहरमा तिनीहरू हारे, र छत्तीस जना मारिए। यहोशूले आफ्ना लुगा च्याते, र साँझसम्म सन्दुकको सामु घोप्टो परे।'],
    ['lord', 'Get up! Israel has sinned. Someone has taken what was set apart for me.', 'उठ्! इस्राएलले पाप गरेको छ। मेरो निम्ति अलग गरिएको कुरा कसैले लिएको छ।'],
    ['achan', 'It is true. I saw a beautiful robe, and silver, and a bar of gold. I wanted them, and I hid them in the ground under my tent.', 'साँचो हो। मैले एउटा राम्रो वस्त्र, चाँदी र सुनको डल्ला देखेँ। मलाई लोभ लाग्यो, र ती मेरो पालमुनि जमिनमा लुकाएँ।'],
    ['They took Achan and all that was his to the valley of Achor, and he was put to death there, and his children with him.', 'तिनीहरूले आकान र उसको सबै थोक आकोरको बेँसीमा लगे, र उसलाई त्यहाँ मारियो, र उसका छोराछोरीलाई पनि।']]);
  scene('8:1-35', 'battle', { light: 'dawn>gold', enemy: 'folk', us: 'israel', props: 'smoke@380,s=1.4,in=1.8 altar@-180,s=.9,fire=1,in=2.9', cast: 'joshua@0,up' }, [
    ['Then Joshua set an ambush behind Ai. He pretended to run away, and the men of Ai left their gates open and chased him.', 'त्यसपछि यहोशूले ऐको पछाडि ढुकेर बस्ने सेना राखे। उनी भागेजस्तो गरे, र ऐका मानिसहरूले ढोका खुल्लै छोडेर उनलाई लखेटे।'],
    ['Joshua held out his spear. The hidden men rushed in and burned the city, and all its people were killed.', 'यहोशूले आफ्नो भाला तेर्स्याए। लुकेका मानिसहरू भित्र पसे र सहर जलाए, र त्यहाँका सबै मानिस मारिए।'],
    ['On Mount Ebal he built an altar, and read out every word of the law to all the people, with the women, the children and the strangers.', 'एबाल डाँडामा उनले वेदी बनाए, र स्त्री, बालबालिका र परदेशीसहित सबै मानिसलाई व्यवस्थाका हरेक वचन पढेर सुनाए।']]);
  scene('9:1-27', 'israelcamp', { light: 'day>gold', props: 'donkey@240 bread@80,y=714 jar@130,y=712', cast: 'gibeon@90 gibeon2@160 joshua@-40 elder@-110' }, [
    ['The people of Gibeon were afraid, and played a trick. They came in patched sandals, with dry bread and torn wineskins.', 'गिबोनका मानिसहरू डराए, र एउटा चाल चले। तिनीहरू टालेका जुत्ता, सुकेको रोटी र च्यातिएका मशक लिएर आए।'],
    ['gibeon', 'We have come from a very far country. This bread was hot when we left home. Make peace with us!', 'हामी ज्यादै टाढाको देशबाट आएका हौँ। हामी घरबाट हिँड्दा यो रोटी तातै थियो। हामीसँग सन्धि गर्नुहोस्!'],
    ['The leaders did not ask the LORD. They swore peace, and three days later found that Gibeon was next door.', 'नाइकेहरूले परमप्रभुलाई सोधेनन्। तिनीहरूले शान्तिको शपथ खाए, र तीन दिनपछि गिबोन छिमेकमै रहेछ भन्ने थाहा पाए।'],
    ['They kept their oath. The Gibeonites lived, and cut wood and carried water for the house of God.', 'तिनीहरूले आफ्नो शपथ पालन गरे। गिबोनीहरू बाँचे, र परमेश्वरको भवनको निम्ति दाउरा काट्ने र पानी बोक्ने भए।']]);
  scene('10:1-15', 'battle', { light: 'day>noon', enemy: 'folk', us: 'israel', hail: 1, back: (k, t) => { PROPS.sun(150, 250, .9, t, {}); PROPS.moon(-250, 300, .55, t, {}); }, cast: 'joshua@0,up' }, [
    ['Five kings attacked Gibeon for making peace. Joshua marched all night to save it. Great hailstones fell from the sky, and killed more than the swords.', 'शान्ति गरेकोमा पाँच राजाले गिबोनमाथि हमला गरे। यहोशू त्यसलाई बचाउन रातभरि हिँडे। आकाशबाट ठूला-ठूला असिना बर्से, र तरवारले भन्दा बढी ती असिनाले मारे।'],
    ['joshua', 'Sun, stand still over Gibeon! And you, moon, over the valley of Aijalon!', 'हे सूर्य, गिबोनमाथि रोकी! र हे चन्द्र, अय्यालोनको बेँसीमाथि!'],
    ['And the sun stood still for about a whole day. There has been no day like it before or since.', 'अनि सूर्य झन्डै पूरा एक दिन रोकियो। त्यस्तो दिन न त्यसअगि थियो, न त्यसपछि।']]);
  scene('10:16-43', 'cave', { light: 'dusk>dusk', props: 'rock@180,s=.9', cast: 'joshua@-60 israelite@-140 israelite@40' }, [
    ['The five kings hid in a cave at Makkedah. Joshua had great stones rolled over its mouth, and a guard set, until the battle was done.', 'ती पाँच राजा मक्केदाको एउटा गुफामा लुके। युद्ध नसकिउन्जेल यहोशूले त्यसको मुखमा ठूला ढुङ्गा गुडाउन र पहरा राख्न लगाए।'],
    ['Then they were brought out. "Put your feet on their necks," he told his captains. "Do not be afraid." And the kings were put to death.', 'त्यसपछि तिनीहरूलाई बाहिर ल्याइयो। "तिनीहरूका गर्दनमा आफ्ना खुट्टा राख," उनले आफ्ना कप्तानहरूलाई भने। "नडराओ।" अनि राजाहरूलाई मारियो।'],
    ['Town after town he took the whole south, and left no one alive. That is how it is written.', 'एकपछि अर्को सहर गरी उनले सारा दक्षिण लिए, र कसैलाई जीवित छोडेनन्। यस्तै लेखिएको छ।']]);
  scene('11:1-23,12:1-24', 'battle', { light: 'noon>dusk', enemy: 'folk', us: 'israel', props: 'chariot@330,s=.8,out=1.5 horse@250,s=.8,out=1.5 fire@380,s=1.3,in=1.3', cast: 'joshua@-20' }, [
    ['Then the kings of the north came together, as many as the sand on the shore, with horses and chariots. Joshua fell on them by the waters of Merom.', 'त्यसपछि उत्तरका राजाहरू समुद्र किनारको बालुवाजत्तिकै असङ्ख्य भई घोडा र रथसहित भेला भए। यहोशू मेरोमको पानीछेउ तिनीहरूमाथि जाइलागे।'],
    ['He took Hazor and burned it. In all, thirty-one kings were beaten, and then the land had rest from war.', 'उनले हासोर लिए र जलाए। जम्मा एकतीस राजा हराइए, र त्यसपछि देशले युद्धबाट विश्राम पायो।']]);
});

part('A home for every tribe', 'हरेक कुललाई घर', () => {
  scene('13:1-33,14:1-15', 'hills', { light: 'dawn>day', props: 'scroll@20,y=620', cast: 'joshua@-50 caleb@80,hair=#E8E4DC,beard=#E8E4DC eleazar@-130' }, [
    ['Joshua was old, and there was still much land to take. But now it was time to share it out.', 'यहोशू वृद्ध भएका थिए, र अझै लिनुपर्ने धेरै भूमि बाँकी थियो। तर अब त्यो बाँड्ने बेला भयो।'],
    ['caleb', 'I was forty when Moses sent me to spy. I am eighty-five today, and as strong as I was then. Give me the hill country, where the giants live!', 'मोशाले मलाई जासुसी गर्न पठाउँदा म चालीस वर्षको थिएँ। आज म पचासी वर्षको भएँ, र त्यति बेलाजत्तिकै बलियो छु। दैत्यहरू बस्ने पहाडी देश मलाई दिनुहोस्!'],
    ['And Joshua blessed Caleb, and gave him Hebron.', 'अनि यहोशूले कालेबलाई आशिष् दिए, र उनलाई हेब्रोन दिए।']]);
  scene('15:1-63,16:1-10,17:1-18', 'field', { light: 'day>gold', props: 'donkey@180,s=.9,in=0 well@-220,s=.8,in=1', cast: 'caleb@-50,hair=#E8E4DC,beard=#E8E4DC woman2@70 man3@130,out=1.9 joshua@20,in=2 man1@130,in=2,mad' }, [
    ['Judah had the south. Caleb\'s daughter Achsah came on her donkey and asked for water with her dry land, and he gave her the upper and the lower springs.', 'यहूदाले दक्षिण पायो। कालेबकी छोरी अक्सा गधामा चढेर आइन् र आफ्नो सुक्खा जमिनसँगै पानी मागिन्, र उनले माथिल्लो र तल्लो मूल दिए।'],
    ['The people of Judah could not drive out the Jebusites from Jerusalem, and they lived there side by side.', 'यहूदाका मानिसहरूले यरूशलेमबाट यबूसीहरूलाई धपाउन सकेनन्, र तिनीहरू त्यहाँ सँगै बसे।'],
    ['The sons of Joseph said, "The hills are not enough for us, and the people of the plain have iron chariots." "Then clear the forest," said Joshua. "It is yours."', 'योसेफका सन्तानले भने, "यो पहाड हामीलाई पुग्दैन, र मैदानका मानिससँग फलामका रथ छन्।" "त्यसो भए जङ्गल फाँड," यहोशूले भने। "त्यो तिमीहरूकै हो।"']]);
  scene('18:1-28,19:1-51', 'tabernacle', { light: 'gold>gold', props: 'scroll@20,y=620 crowd@-340,kind=folk,n=12 crowd@340,kind=folk,n=12', cast: 'joshua@-50 eleazar@80 man2@150' }, [
    ['They set up the holy tent at Shiloh. Men walked through the rest of the land and wrote it down in a book, and Joshua cast lots for the seven tribes still waiting.', 'तिनीहरूले शीलोमा पवित्र पाल खडा गरे। मानिसहरूले बाँकी देश घुमेर त्यो एउटा पुस्तकमा लेखे, र यहोशूले बाँकी सात कुलको निम्ति चिट्ठा हाले।'],
    ['Benjamin, Simeon, Zebulun, Issachar, Asher, Naphtali, and last of all Dan. Town by town, it is all written down.', 'बेन्यामीन, शिमियोन, जबूलून, इस्साखार, आशेर, नप्ताली, र सबैभन्दा पछि दान। सहर-सहर गरी सबै लेखिएको छ।']]);
  scene('20:1-9,21:1-45', 'gate', { light: 'gold>dusk', cast: 'man5@-180,mv=0>.9:-30 elder@60 elder@120 levite@200,in=1 levite@255,in=1' }, [
    ['Six cities of refuge were chosen, and the Levites were given forty-eight towns.', 'छ वटा शरण-नगर चुनिए, र लेवीहरूलाई अठ्चालीस सहर दिइए।'],
    ['Not one of the good promises of the LORD had failed. All had come true.', 'परमप्रभुका असल प्रतिज्ञामध्ये एउटा पनि खेर गएन। सबै पूरा भए।']]);
  scene('22:1-34', 'jordan', { light: 'dawn>day', props: 'altar@180,s=1.3', cast: 'phinehas@-60,mad man5@60 man6@120' }, [
    ['The tribes from across the Jordan went home, and built a huge altar by the river. The others thought they had turned from God, and came ready for war.', 'यर्दनपारिका कुलहरू घर फर्के, र नदीको छेउमा एउटा विशाल वेदी बनाए। अरूहरूले तिनीहरू परमेश्वरबाट फर्के भन्ठाने, र युद्धको निम्ति तयार भई आए।'],
    ['man5', 'No! It is not for offerings. It is only a witness, so that one day your children will not say to ours, "The LORD is not your God."', 'होइन! यो बलिको निम्ति होइन। यो साक्षी मात्र हो, ताकि कुनै दिन तपाईंहरूका सन्तानले हाम्रा सन्तानलाई "परमप्रभु तिमीहरूका परमेश्वर हुनुहुन्न" नभनून्।', 'The eastern tribes', 'पूर्वी कुलहरू'],
    ['Phinehas was glad, and there was no war. They named the altar Witness.', 'पीनहास खुसी भए, र युद्ध भएन। तिनीहरूले त्यो वेदीको नाउँ साक्षी राखे।']]);
  scene('23:1-16', 'israelcamp', { light: 'day>gold', props: 'crowd@-330,kind=folk,n=14', cast: 'oldjoshua@20 elder@-90 elder@-150 phinehas@110' }, [
    ['Many years passed in peace. When Joshua was very old he called the leaders together.', 'शान्तिमा धेरै वर्ष बिते। यहोशू ज्यादै वृद्ध भएपछि उनले नाइकेहरूलाई भेला गरे।'],
    ['oldjoshua', 'Today I go the way of all the earth. You know in your hearts that not one good word of the LORD has failed. Hold fast to him, and love him.', 'आज म सारा पृथ्वी जाने बाटोमा जाँदै छु। परमप्रभुको एउटै असल वचन खेर गएको छैन भनी तिमीहरूका हृदयलाई थाहा छ। उहाँमा टाँसिरहो, र उहाँलाई प्रेम गर।']]);
  scene('24:1-33', 'hills', { light: 'gold>dusk', props: 'oak@220,s=1.3 rock@160,s=.6,in=2.9 crowd@-320,kind=folk,n=16', cast: 'oldjoshua@20 elder@-90,in=1' }, [
    ['Then he gathered all Israel at Shechem, and told them the whole story again, from Abraham to that day.', 'त्यसपछि उनले सारा इस्राएललाई शकेममा भेला गरे, र अब्राहामदेखि त्यस दिनसम्मको सारा कथा फेरि सुनाए।'],
    ['oldjoshua', 'Choose today whom you will serve. As for me and my house, we will serve the LORD.', 'कसको सेवा गर्ने, आजै रोज। तर म र मेरो घरानाले त परमप्रभुकै सेवा गर्नेछौँ।'],
    ['folk', 'We too will serve the LORD, for he is our God!', 'हामी पनि परमप्रभुकै सेवा गर्नेछौँ, किनकि उहाँ हाम्रा परमेश्वर हुनुहुन्छ!', 'The people', 'मानिसहरू'],
    ['He set up a great stone under the oak as a witness. Joshua died at a hundred and ten, and the bones of Joseph, carried all the way from Egypt, were buried at Shechem.', 'उनले साक्षीको रूपमा फलाँटको रूखमुनि एउटा ठूलो ढुङ्गा खडा गरे। यहोशू एक सय दश वर्षमा मरे, र मिश्रदेखि बोकेर ल्याइएका योसेफका हड्डी शकेममा गाडिए।'], 1]);
});
