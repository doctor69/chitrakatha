/* Leviticus. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ nadab: { like: 'priest', name: ['Nadab', 'नादाब'], beard: null }, abihu: { like: 'priest', name: ['Abihu', 'अबीहू'], beard: null }, leper: { like: 'servant', name: ['The sick man', 'बिरामी मानिस'], rough: 1, hat: 'cloth', hc: '#D8CCB8' } });

part('Gifts on the altar', 'वेदीमा भेटी', () => {
  scene('1:1-17', 'tabernacle', { light: 'dawn>day', props: 'altar@-220,s=1,fire=1 ox@250,out=1.8 sheep@250,in=1.8,n=2,out=3.9 dove@180,in=3.9,h=90', cast: 'moses@-40 aaronp@40 man1@150' }, [
    ['The LORD called to Moses from the tent, and told him how the people might come near to him, each with a gift.', 'परमप्रभुले पालबाट मोशालाई बोलाउनुभयो, र मानिसहरू कसरी आ-आफ्नो भेटी लिएर उहाँको नजिक आउन सक्छन् भनी बताउनुभयो।'],
    ['First, the burnt offering. A man brought a bull without any fault, laid his hand on its head, and all of it went up in smoke, as a sweet smell to the LORD.', 'पहिलो, होमबलि। मानिसले निष्खोट साँढे ल्याउँथ्यो, त्यसको शिरमा हात राख्थ्यो, र त्यो पूरै परमप्रभुको निम्ति मिठो बास्ना भई धूवाँमा माथि जान्थ्यो।'],
    ['The priests splashed the blood round the altar, washed the meat, and laid it on the burning wood. Nothing was kept back.', 'पुजारीहरूले वेदीको वरिपरि रगत छर्के, मासु धोए, र बलिरहेको दाउरामाथि राखे। केही बचाएर राखिएन।'],
    ['It could be a sheep or a goat.', 'त्यो भेडा वा बाख्रा पनि हुन सक्थ्यो।'],
    ['And those who had little could bring two doves. Every gift was welcome.', 'अनि थोरै हुनेहरूले दुई ढुकुर ल्याउन सक्थे। हरेक भेटी स्वीकार्य थियो।'],
    ['To us it is strange and hard to picture. To them it was the way to say with their own hands: I give this to God.', 'हामीलाई यो अनौठो र कल्पना गर्न गाह्रो लाग्छ। तिनीहरूका निम्ति चाहिँ यो आफ्नै हातले यसो भन्ने तरिका थियो: म यो परमेश्वरलाई दिन्छु।']]);
  scene('2:1-16', 'tabernacle', { light: 'day>day', props: 'altar@-220,s=1,fire=1 basket@90,y=712 jar@150,y=712 bread@60,y=716', cast: 'aaronp@-60 woman4@140 man2@210' }, [
    ['Second, the grain offering: fine flour with oil and incense, or flat bread baked without yeast.', 'दोस्रो, अन्नबलि: तेल र धूपसहितको मसिनो पिठो, वा खमिरविना पोलेको रोटी।'],
    ['The priest burned a handful on the altar, and the rest was food for Aaron and his sons.', 'पुजारीले एक मुट्ठी वेदीमा जलाए, र बाँकी हारून र तिनका छोराहरूको खानेकुरा भयो।'],
    ['No yeast and no honey might be burned. First fruits were brought as new ears of grain, roasted over the fire.', 'खमिर र मह जलाउनु हुँदैनथ्यो। पहिलो फल आगोमा भुटेका नयाँ बालाको रूपमा ल्याइन्थ्यो।'],
    ['lord', 'Put salt on every offering, for it is the salt of the covenant.', 'हरेक भेटीमा नुन राख्नू, किनकि यो करारको नुन हो।']]);
  scene('3:1-17', 'tabernacle', { light: 'day>gold', props: 'altar@-220,s=1,fire=1 cow@250 table@60,in=2,s=.8', cast: 'priest@-90 man1@140 woman1@200 boy@250,in=2' }, [
    ['Third, the peace offering. Part was burned for the LORD, and part was eaten together, like a family meal.', 'तेस्रो, मेलबलि। एक भाग परमप्रभुको निम्ति जलाइन्थ्यो, र एक भाग परिवारको भोजझैँ सँगै खाइन्थ्यो।'],
    ['It could be a bull or a cow, a lamb or a goat. The one who brought it laid his hand on its head.', 'यो साँढे वा गाई, थुमा वा बाख्रा हुन सक्थ्यो। ल्याउनेले त्यसको टाउकोमा आफ्नो हात राख्थ्यो।'],
    ['The fat belonged to the LORD, and no one was ever to eat blood.', 'बोसो परमप्रभुको थियो, र कसैले कहिल्यै रगत खानु हुँदैनथ्यो।']]);
  scene('4:1-35', 'tabernacle', { light: 'gold>gold', props: 'altar@-220,s=1,fire=1 goat@240,n=1', cast: 'aaronp@-80 man4@80,sad king@160,sad woman2@300,sad,in=1' }, [
    ['Fourth, the sin offering, for a wrong done without meaning to. It was for everyone: the high priest, the whole people, a ruler, or one ordinary person.', 'चौथो, पापबलि, अजानमा गरिएको गल्तीको निम्ति। यो सबैको निम्ति थियो: प्रधान पुजारी, सारा जाति, शासक वा एक जना साधारण मानिस।'],
    ['When the guilty one brought his animal, he laid his hand on its head. The blood was touched to the horns of the altar, and he was forgiven.', 'दोषीले आफ्नो पशु ल्याउँदा त्यसको टाउकोमा आफ्नो हात राख्थ्यो। वेदीका सिङमा रगत लगाइन्थ्यो, र उसलाई क्षमा हुन्थ्यो।'],
    ['The bigger a man\'s place among the people, the bigger the gift he had to bring.', 'मानिसहरूका बीचमा जसको स्थान जति ठूलो, उसले ल्याउनुपर्ने भेटी त्यति नै ठूलो।']]);
  scene('5:1-13', 'tabernacle', { light: 'gold>dusk', props: 'altar@-220,s=1,fire=1 dove@150,h=80,in=2.95,out=3.95 jar@150,s=.7,in=3.95', cast: 'aaronp@-80 man4@80,sad,out=1.95 woman2@130,sad,in=1.95 boy@185,in=1.95' }, [
    ['Someone had seen a wrong and kept silent when he should have spoken. Someone had made a careless promise.', 'कसैले खराबी देखेको थियो, र बोल्नुपर्दा चुप लागेको थियो। कसैले विचार नगरी वाचा गरेको थियो।'],
    ['Or had touched something unclean, and only later understood.', 'वा अशुद्ध कुरा छोएको थियो, र पछि मात्र थाहा पाएको थियो।'],
    ['When he knew his guilt, he said aloud what he had done.', 'आफ्नो दोष थाहा पाएपछि, आफूले गरेको कुरा उसले ठूलो सोरमा भन्थ्यो।'],
    ['If he was too poor for a lamb, he brought two birds.', 'थुमाका निम्ति साह्रै गरिब भए, उसले दुई चरा ल्याउँथ्यो।'],
    ['And if he was too poor for birds, a little flour was enough. The priest made things right for him, and he was forgiven.', 'अनि चराका निम्ति पनि गरिब भए, थोरै पिठो पुग्थ्यो। पुजारीले उसको निम्ति मिलाप गराउँथे, र उसलाई क्षमा हुन्थ्यो।']]);
  scene('5:14-19,6:1-7', 'gate', { light: 'gold>gold', props: 'gold@20,s=.4,y=716 ram@240,y=712', cast: 'man5@70,bow man1@-40 elder@-120' }, [
    ['Fifth, the guilt offering, for taking what was not yours. If a man had cheated his neighbour, or robbed him, or kept a lost thing and lied about it,', 'पाँचौँ, दोषबलि, आफ्नो नभएको कुरा लिएकोमा। कसैले छिमेकीलाई ठग्यो, लुट्यो, वा हराएको कुरा राखेर त्यसबारे ढाँट्यो भने,'],
    ['If he had kept back what belonged to God, he paid it, and added a fifth.', 'परमेश्वरको भाग रोकेको भए, उसले त्यो तिर्थ्यो, र पाँच भागको एक भाग थप्थ्यो।'],
    ['he had to give it all back first, and a fifth part more. Only then could he bring his ram to the altar.', 'पहिले उसले सबै फिर्ता गर्नुपर्थ्यो, र त्यसमाथि पाँचौँ भाग थप्नुपर्थ्यो। त्यसपछि मात्र उसले वेदीमा भेडा ल्याउन सक्थ्यो।'],
    ['Being sorry was not enough. What was taken had to go home.', 'पछुताउनु मात्र पुग्दैनथ्यो। लिएको कुरा घर फर्कनुपर्थ्यो।']]);
  scene('6:8-30', 'tabernacle', { light: 'dusk>night', props: 'altar@-60,s=1.2,fire=1', cast: 'aaronp@70 priest@140 priest@-180' }, [
    ['lord', 'The fire on the altar must be kept burning. It must never go out.', 'वेदीको आगो बलिरहनुपर्छ। त्यो कहिल्यै ननिभोस्।'],
    ['Every morning the priest put on his linen, carried out the ashes, and laid fresh wood.', 'हरेक बिहान पुजारीले आफ्नो मलमलको लुगा लगाउँथे, खरानी बाहिर लैजान्थे, र नयाँ दाउरा राख्थे।'],
    ['Each kind of offering had its rules: what was burned, what the priests might eat, and what belonged to the one who brought it.', 'हरेक किसिमको बलिका नियम थिए: के जलाउने, पुजारीहरूले के खान पाउने, र भेटी ल्याउनेको भाग के हुने।']]);
  scene('7:1-38', 'tabernacle', { light: 'night>dawn', props: 'altar@-220,s=1,fire=1 bread@90,y=640,s=.7 basket@150,s=.7', cast: 'priest@-90 man1@60 woman1@120 girl@170' }, [
    ['Bread was brought with a thank offering, and it had to be eaten the same day, so that it was shared.', 'धन्यवाद-बलिसँग रोटी ल्याइन्थ्यो, र त्यो त्यही दिन खानुपर्थ्यो, ताकि बाँडियोस्।'],
    ['The breast was lifted up before the LORD, and was the priests\' share, with the right thigh.', 'छाती परमप्रभुको सामु उचालिन्थ्यो, र दाहिने फिलासँगै पुजारीहरूको भाग हुन्थ्यो।'],
    ['No one who was unclean might eat of it, and no one, anywhere, might eat fat or blood.', 'अशुद्ध कसैले त्यो खानु हुँदैनथ्यो, र कसैले, कहीँ पनि, बोसो वा रगत खानु हुँदैनथ्यो।']]);
});

part('Fire before the LORD', 'परमप्रभुको सामु आगो', () => {
  scene('8:1-36', 'tabernacle', { light: 'dawn>night', props: 'altar@-220,s=1 jar@-130,s=.6,y=716 ram@250,y=712,in=2.95,out=4.95 crowd@330,kind=folk,n=12', cast: 'moses@-80 aaronp@10 priest@80 priest@130 priest@180 priest@230' }, [
    ['All the people gathered at the door of the tent, and Moses brought Aaron and his four sons forward.', 'सबै मानिस पालको ढोकामा भेला भए, र मोशाले हारून र तिनका चार छोरालाई अगि ल्याए।'],
    ['He washed them with water. He dressed Aaron in the robe and the breastpiece, and set the gold plate on his turban.', 'उनले तिनीहरूलाई पानीले धोए। उनले हारूनलाई अलखा र छातीपाता लगाइदिए, र फेटामा सुनको पाता राखे।'],
    ['He poured oil on the tent, on the altar, and on Aaron\'s head, to make them holy.', 'पवित्र पार्न उनले पालमा, वेदीमा, र हारूनको टाउकोमा तेल खन्याए।'],
    ['A ram was offered, and Moses touched its blood to the right ear, the right thumb and the right toe of each of them: to hear, to do, to walk.', 'एउटा भेडा चढाइयो, र मोशाले त्यसको रगत हरेकको दाहिने कान, दाहिने बूढी औँला र दाहिने खुट्टाको औँलामा लगाए: सुन्न, गर्न र हिँड्न।'],
    ['moses', 'Stay at the door of the tent day and night, for seven days.', 'सात दिनसम्म दिनरात पालको ढोकामा बस।'],
    ['And they did all that the LORD had said through Moses.', 'अनि परमप्रभुले मोशाद्वारा भन्नुभएको सबै तिनीहरूले गरे।']]);
  scene('9:1-24', 'tabernacle', { light: 'dawn>gold', props: 'altar@-220,s=1,out=5.4 altar@-220,s=1,fire=1,in=5.3,id=a2 glory@0,h=420,in=4.95 calf@200,s=.9,out=3.95 crowd@330,kind=folk,n=12', cast: 'aaronp@0,out=3.95 aaronp@0,id=a3,up,in=3.95 moses@-90 priest@90 priest@140' }, [
    ['On the eighth day Moses said, "Today the LORD will appear to you."', 'आठौँ दिनमा मोशाले भने, "आज परमप्रभु तिमीहरूकहाँ देखा पर्नुहुनेछ।"'],
    ['moses', 'Come near to the altar, Aaron.', 'वेदीको नजिक आउनुहोस्, हारून।'],
    ['Aaron offered first a calf for his own sins, and only then for the people.', 'हारूनले पहिले आफ्नै पापका निम्ति बाछो चढाए, र त्यसपछि मात्र मानिसहरूका निम्ति।'],
    ['He finished, and lifted his hands toward the people, and blessed them.', 'उनले सिध्याए, र मानिसहरूतिर आफ्ना हात उठाए, र तिनीहरूलाई आशिष दिए।'],
    ['He and Moses went into the tent, and came out, and the glory of the LORD appeared to everyone.', 'उनी र मोशा पालभित्र गए, र बाहिर आए, र परमप्रभुको महिमा सबैकहाँ देखा पर्यो।'],
    ['Fire came out from the LORD and burned what was on the altar. The people shouted, and fell on their faces.', 'परमप्रभुबाट आगो निस्क्यो, र वेदीमा भएको कुरा भस्म पार्यो। मानिसहरू कराए, र घोप्टो परे।']]);
  scene('10:1-20', 'tabernacle', { light: 'gold>dusk', props: 'fire@40,s=.9,in=0.9,out=1.7 smoke@40,s=.6,in=1', cast: 'nadab@0,out=1.3,holds=fire:.18 abihu@80,out=1.3,holds=fire:.18 moses@-120,sad aaronp@-40,in=1.8,sad,out=8 priest@180,sad priest@240,sad' }, [
    ['But Aaron\'s sons Nadab and Abihu put fire in their censers, strange fire, that the LORD had not asked for.', 'तर हारूनका छोरा नादाब र अबीहूले आफ्ना धुपौरोमा आगो राखे, परमप्रभुले आज्ञा नगर्नुभएको अर्कै आगो।'],
    ['Fire came out from the LORD, and they died before him.', 'परमप्रभुको सामुबाट आगो निस्क्यो, र तिनीहरू उहाँको सामु मरे।'],
    ['moses', 'This is what the LORD meant when he said, "By those who come near me I will be shown to be holy."', 'परमप्रभुले "मेरो नजिक आउनेहरूद्वारा म पवित्र देखाइनेछु," भन्नुभएको यही हो।'],
    ['Aaron said nothing. He was told not to leave the holy place, even to weep.', 'हारून चुप रहे। रुनलाई पनि पवित्रस्थान नछोड्नू भनी उनलाई भनियो।'],
    ['Two cousins carried the brothers out of the camp, still in their priestly coats.', 'दुई जना काकाका छोराले दाजुभाइलाई पुजारीकै लुगामा छाउनीबाहिर बोकेर लगे।'],
    ['lord', 'The priests must not drink wine when they go into the tent. They must know the holy from the common, and teach the people.', 'पालमा जाँदा पुजारीहरूले मद्य पिउनु हुँदैन। तिनीहरूले पवित्र र साधारण कुरा छुट्ट्याउन जान्नुपर्छ, र मानिसहरूलाई सिकाउनुपर्छ।'],
    ['Later Moses was angry that the offering had not been eaten. "After all that has happened to me today," said Aaron, "would it have pleased the LORD?" And Moses let it be.', 'पछि बलि नखाइएकोमा मोशा रिसाए। "आज मलाई यी सबै कुरा भएपछि," हारूनले भने, "के त्यसले परमप्रभुलाई खुसी पार्थ्यो र?" अनि मोशाले केही भनेनन्।'], .6]);
});

part('Clean and unclean', 'शुद्ध र अशुद्ध', () => {
  scene('11:1-47', 'pasture', { light: 'day>day', props: 'cow@-250 deer@-120,s=.9 camel@130,s=.9 pig@240,n=2 eagle@0,h=280,s=.7', cast: 'moses@0 aaron@60' }, [
    ['lord', 'You may eat animals that have a split hoof and chew the cud, and everything in the water that has fins and scales.', 'खुर चिरिएका र उग्राउने पशु, र पानीमा हुने पखेटा र कत्ला भएका सबै तिमीहरूले खान सक्छौ।'],
    ['Not the camel, the hare or the pig, not the eagle, the owl or the raven, and nothing that creeps. Of the insects, only locusts and crickets.', 'ऊँट, खरायो वा सुँगुर होइन, गरुड, लाटोकोसेरो वा काग होइन, र घस्रने कुनै पनि होइन। किरामध्ये सलह र फट्याङ्ग्रा मात्र।'],
    ['What lived in the water without fins or scales was not for them either.', 'पानीमा बस्ने तर पखेटा र कत्ला नभएका पनि तिनीहरूका निम्ति थिएनन्।'],
    ['If a dead mouse or lizard fell on a pot or a dress, it had to be washed, and a clay jar had to be broken.', 'मरेको मुसा वा छेपारो भाँडो वा लुगामा खस्यो भने, त्यो धुनुपर्थ्यो, र माटाको भाँडो फुटाउनुपर्थ्यो।'],
    ['lord', 'I am the LORD who brought you up out of Egypt to be your God. So be holy, for I am holy.', 'तिमीहरूका परमेश्वर हुनलाई तिमीहरूलाई मिश्रबाट ल्याउने परमप्रभु म नै हुँ। त्यसैले पवित्र होओ, किनकि म पवित्र छु।']]);
  scene('12:1-8,13:1-46', 'israelcamp', { light: 'day>dusk', cast: 'woman1@-120,holds=baby:1,out=2 priest@-30 leper@80,in=2,sad,mv=4>5.2:420 man2@-130,in=2,sad' }, [
    ['After a birth a mother rested apart for a time, and then brought a lamb, or if she was poor, two doves.', 'सन्तान जन्माएपछि आमाले केही समय अलग्गै विश्राम गर्थिन्, र त्यसपछि एउटा थुमा, वा गरिब भए दुई ढुकुर ल्याउँथिन्।'],
    ['Seven days for a son, and fourteen for a daughter, and then weeks more at home. The law does not say why they differ.', 'छोराका निम्ति सात दिन, छोरीका निम्ति चौध, र त्यसपछि अरू केही हप्ता घरमा। किन फरक छ, व्यवस्थाले भन्दैन।'],
    ['If a spot or a sore came on someone\'s skin, the priest looked at it, waited seven days, and looked again. He did the same with marks on cloth.', 'कसैको छालामा दाग वा घाउ देखिए पुजारीले त्यो हेर्थ्यो, सात दिन पर्खन्थ्यो, र फेरि हेर्थ्यो। लुगामा लागेको दागमा पनि त्यसै गर्थ्यो।'],
    ['A boil, a burn, a bald head: each had its own signs, and not every mark was the disease. The priest had to look with care.', 'खटिरा, पोलेको घाउ, तालु खुइलेको: हरेकका आ-आफ्ना चिन्ह थिए, र हरेक दाग रोग हुँदैनथ्यो। पुजारीले होसियारीसाथ हेर्नुपर्थ्यो।'],
    ['If it was the spreading disease, he had to live alone outside the camp, and cry out, "Unclean! Unclean!"', 'त्यो फैलिने रोग रहेछ भने उसले छाउनीबाहिर एक्लै बस्नुपर्थ्यो, र "अशुद्ध! अशुद्ध!" भनी कराउनुपर्थ्यो।'],
    ['His clothes were torn and his hair hung loose, like someone in mourning.', 'शोक गर्नेको झैँ उसका लुगा च्यातिएका हुन्थे, र कपाल फुक्का हुन्थ्यो।']]);
  scene('13:47-59', 'israelcamp', { light: 'dusk>dusk', props: 'loom@150,s=.8 fire@-180,s=.5,in=1.95', cast: 'priest@-30 woman3@70' }, [
    ['Cloth and leather could have it too, a green or reddish stain.', 'लुगा र छालामा पनि त्यो हुन सक्थ्यो, हरियो वा रातो दाग।'],
    ['The priest shut the piece away for seven days.', 'पुजारीले त्यो टुक्रालाई सात दिन अलग थुन्थे।'],
    ['If the stain had spread, it was burned. If it had faded, that part was torn out, and the rest was washed, and was clean.', 'दाग फैलिएको भए, त्यो जलाइन्थ्यो। हराएको भए, त्यो भाग च्यातेर निकालिन्थ्यो, बाँकी धोइन्थ्यो, र शुद्ध हुन्थ्यो।']]);
  scene('14:1-32', 'israelcamp', { light: 'dawn>day', props: 'dove@160,h=200,in=0.9 jar@60,y=712 house@300,s=.7,in=2.9', cast: 'priest@-50 leper@60,out=1 man1@60,in=1,up' }, [
    ['When he was healed the priest went out to him. Two birds were brought, and one was set free over the open field.', 'ऊ निको भएपछि पुजारी उसलाई भेट्न बाहिर जान्थ्यो। दुई चरा ल्याइन्थे, र एउटालाई खुला मैदानमाथि उडाइन्थ्यो।'],
    ['He washed, and shaved, and came home.', 'उसले नुहाउँथ्यो, कपाल खौरन्थ्यो, र घर आउँथ्यो।'],
    ['On the eighth day he brought his lambs, or what he could afford. The priest touched oil to his ear, his thumb and his toe, as he had done for the priests themselves.', 'आठौँ दिनमा उसले आफ्ना थुमा, वा सक्ने जति ल्यायो। पुजारीले स्वयं पुजारीहरूलाई झैँ उसको कान, बूढी औँला र खुट्टाको औँलामा तेल लगाए।'],
    ['Everyone who had been shut out had a road back in.', 'बाहिर राखिएको हरेकका निम्ति भित्र फर्कने बाटो थियो।']]);
  scene('14:33-57', 'street', { light: 'day>dusk', props: 'house@160,s=.9 stones@40,s=.5,in=1.95', cast: 'priest@-60 man1@-120 man6@90,in=1.95' }, [
    ['One day they would live in houses. If a wall showed green or red hollows, the owner was to call the priest.', 'एक दिन तिनीहरू घरमा बस्नेथिए। भित्तामा हरिया वा राता खाल्डा देखिए, घरधनीले पुजारीलाई बोलाउनुपर्थ्यो।'],
    ['Everything was carried out first, and the house was shut for seven days.', 'पहिले सबै कुरा बाहिर निकालिन्थ्यो, र घर सात दिन बन्द गरिन्थ्यो।'],
    ['Then the bad stones were pulled out, and the walls scraped and plastered new.', 'त्यसपछि बिग्रेका ढुङ्गा निकालिन्थे, र भित्ता ताछेर नयाँ लिपिन्थ्यो।'],
    ['If it came back, the whole house was broken down, its stones, its timber and its plaster.', 'फेरि आयो भने, पूरै घर भत्काइन्थ्यो, ढुङ्गा, काठ र लिउन सबै।']]);
  scene('15:1-33', 'israelcamp', { light: 'dusk>night', props: 'jar@80,s=.8,y=714 tent@220,s=.9', cast: 'woman1@20 man2@130 priest@-120' }, [
    ['The body\'s own flows, in sickness and in health, made a person unclean for a while, men and women alike.', 'रोगमा होस् वा स्वस्थ हुँदा, शरीरबाट बग्ने कुराले मानिसलाई केही समय अशुद्ध बनाउँथ्यो, पुरुष र स्त्री दुवैलाई।'],
    ['Unclean did not mean wicked. It meant: not today, not in the holy place.', 'अशुद्धको अर्थ दुष्ट थिएन। यसको अर्थ थियो: आज होइन, पवित्र ठाउँमा होइन।'],
    ['Wash, wait until evening, and be clean.', 'धोऊ, साँझसम्म पर्ख, र शुद्ध होऊ।']]);
});

part('Be holy, for I am holy', 'पवित्र होओ, किनभने म पवित्र छु', () => {
  scene('16:1-34', 'tabernacle', { light: 'day>dusk', props: 'goat@90,n=1,out=5.2 goat@170,n=1,mv=5.3>7:470 altar@-220,s=1,fire=1', cast: 'aaronp@20,cloth=#FFFFFF,plate=0,ephod=0 man5@240,in=5.2,mv=5.3>7:530 moses@-110' }, [
    ['Once a year, on the Day of Atonement, Aaron put off his gold and wore plain white linen. He went alone behind the veil, in a cloud of incense.', 'वर्षमा एक पटक, प्रायश्चित्तको दिनमा, हारूनले सुनका वस्त्र फुकालेर साधारण सेतो लुगा लगाउँथे। उनी एक्लै धूपको बादलमा पर्दाभित्र जान्थे।'],
    ['It was after the death of his two sons. "Tell Aaron not to come behind the veil whenever he likes, or he will die."', 'यो तिनका दुई छोराको मृत्युपछि थियो। "हारूनलाई चाहेको बेला पर्दाभित्र नआउनू भन्, नत्र ऊ मर्नेछ।"'],
    ['Two goats stood before him, and he cast lots. One was for the LORD.', 'उनको सामु दुई बोका हुन्थे, र उनले चिट्ठा हाल्थे। एउटा परमप्रभुको निम्ति हुन्थ्यो।'],
    ['First he offered a bull for himself and his own house. Even the high priest had to ask forgiveness.', 'पहिले उनले आफ्नो र आफ्नै घरानाको निम्ति एउटा साँढे चढाए। महापुजारीले पनि क्षमा माग्नुपर्थ्यो।'],
    ['Its blood was carried behind the veil, and sprinkled before the ark, because of all that the people had done.', 'मानिसहरूले गरेका सबै कुराको कारण त्यसको रगत पर्दाभित्र लगियो, र सन्दुकको सामु छर्कियो।'],
    ['He laid both his hands on the head of the other, and told over it all the wrongs of the people. Then it was led away into the desert.', 'उनले अर्कोको शिरमा दुवै हात राखेर मानिसहरूका सबै अपराध स्वीकार गर्थे। त्यसपछि त्यसलाई उजाड-स्थानमा लगिन्थ्यो।'],
    ['The goat carried all their sins to a lonely land, and was let go.', 'त्यो बोकाले तिनीहरूका सबै पाप बोकेर एकान्त ठाउँमा लग्थ्यो, र त्यसलाई छोडिन्थ्यो।'],
    ['lord', 'On this day you will be made clean. Do no work, and humble yourselves. It is a law for ever.', 'यस दिन तिमीहरू शुद्ध पारिनेछौ। कुनै काम नगर, र आफूलाई नम्र पार। यो सदाको व्यवस्था हो।']]);
  scene('17:1-16,18:1-30', 'israelcamp', { light: 'dusk>dusk', props: 'crowd@330,kind=folk,n=12 idol@-300,s=.8', cast: 'moses@-40 man1@80,nod woman1@140,nod boy@190' }, [
    ['lord', 'Do not do as they do in Egypt, where you lived, or in Canaan, where I am bringing you. Life is in the blood. Do not eat it.', 'तिमीहरू बसेको मिश्रमा वा मैले तिमीहरूलाई लैजाने कनानमा गरिनेजस्तो नगर्नू। जीवन रगतमा हुन्छ। त्यो नखानू।'],
    ['lord', 'Bring your offerings to the door of the tent, and no longer to the goat idols in the open field.', 'आफ्ना बलि पालको ढोकामा ल्याओ, अबदेखि खुला मैदानका बोका-मूर्तिहरूलाई होइन।'],
    ['There were strict laws about the family. No one might lie with close kin, or with another man\'s wife, and they list who and what is forbidden, with death as the punishment.', 'परिवारको विषयमा कडा नियम थिए। कोही पनि नजिकका नातेदारसँग वा अर्काकी पत्नीसँग सुत्न पाउँदैनथ्यो, र के-के मनाही छ भनी सूची दिइएको छ, जसको दण्ड मृत्यु थियो।'],
    ['Women were not to be used as wives by those who should protect them. A man lying with a man is forbidden in the same list. Jews and Christians read that line in different ways today.', 'आफूलाई रक्षा गर्नुपर्नेहरूबाट स्त्रीहरू पत्नीझैँ प्रयोग हुनु हुँदैनथ्यो। त्यही सूचीमा पुरुषसँग पुरुष सुत्न मनाही छ। आज यहूदी र ख्रीष्टियानहरू त्यो पङ्क्तिलाई फरक-फरक किसिमले बुझ्छन्।'],
    ['And no one might ever give a child to the fire for the god Molech.', 'अनि कसैले पनि आफ्नो बालक मोलोख देवताको निम्ति आगोमा दिन हुँदैनथ्यो।'],
    ['lord', 'The land itself grew sick of those who lived like this, and threw them out. Do not let it throw you out too.', 'यसरी जिउनेहरूसँग त्यो देश आफै वाक्क भयो, र तिनीहरूलाई फाल्यो। तिमीहरूलाई पनि नफालोस्।']]);
  scene('19:1-37', 'farm', { light: 'gold>gold', props: 'sheaf@-200,n=2', cast: 'man1@-90 woman2@60,kneel boy@110 old@190 man6@-160' }, [
    ['lord', 'When you harvest your land, do not cut the corners of your field, or pick up what falls. Leave it for the poor and the stranger.', 'आफ्नो जमिनको कटनी गर्दा खेतका कुनाहरू नकाट्नू, र झरेका बाला नबटुल्नू। गरिब र परदेशीको निम्ति छोडिदिनू।'],
    ['lord', 'Let every one of you respect his mother and his father.', 'तिमीहरू हरेकले आफ्नी आमा र आफ्ना बुबाको आदर गर।'],
    ['lord', 'Do not steal. Do not lie. Do not keep a worker\'s wages overnight. Do not mock the deaf, or put a stone in the way of the blind.', 'चोरी नगर्नू। नढाँट्नू। कामदारको ज्याला रातभरि नराख्नू। बहिरोलाई नसराप्नू, र अन्धोको बाटोमा ठेस लाग्ने कुरा नराख्नू।'],
    ['lord', 'In court do not favour the poor, and do not bow to the great. Do not carry tales. Do not stand by while your neighbour\'s life is in danger.', 'अदालतमा गरिबको पक्ष नलेऊ, र ठूलाको सामु ननिहुर। कुरा नलगाऊ। छिमेकीको ज्यान जोखिममा हुँदा हेरेर नबस।'],
    ['lord', 'Stand up before the grey head. Use honest scales. Hold no grudge. Love your neighbour as yourself. I am the LORD.', 'फुलेको कपाल भएका मानिसको सामु खडा हुनू। ठिक तराजु प्रयोग गर्नू। इख नराख्नू। आफ्नो छिमेकीलाई आफैलाई झैँ प्रेम गर्नू। म परमप्रभु हुँ।'],
    ['Then smaller things: do not mix two kinds of seed in one field. Leave a young fruit tree alone for three years. Make no cuts in your skin for the dead, and ask nothing of ghosts.', 'त्यसपछि साना कुरा: एउटै खेतमा दुई थरी बीउ नमिसाओ। सानो फलको रूखलाई तीन वर्ष छोडिदेओ। मरेकाहरूका निम्ति आफ्नो छाला नकाट, र भूतहरूलाई केही नसोध।'],
    ['lord', 'And love the stranger who lives with you as yourself, for you were strangers in the land of Egypt.', 'अनि तिमीहरूसँग बस्ने परदेशीलाई पनि आफैलाई झैँ प्रेम गर्नू, किनकि तिमीहरू मिश्र देशमा परदेशी थियौ।']]);
  scene('20:1-27', 'gate', { light: 'dusk>night', props: 'idol@200,s=.9 fire@130,s=.6', cast: 'moses@-90 elder@-150 man5@60,sad' }, [
    ['Anyone who gave a child to Molech was to die, and the people might not look away.', 'बालकलाई मोलोखलाई दिने मानिस मर्नुपर्थ्यो, र मानिसहरूले नदेखेझैँ गर्नु हुँदैनथ्यो।'],
    ['For the worst of these wrongs, against parents and within the family, the penalty was death. These are heavy pages.', 'बाबुआमाविरुद्ध र परिवारभित्रका यी सबैभन्दा खराब कामको दण्ड मृत्यु थियो। यी गह्रौँ पाना हुन्।'],
    ['lord', 'I have set you apart from the nations, to be mine.', 'मेरा होओ भनी मैले तिमीहरूलाई जातिहरूबाट अलग गरेको छु।']]);
  scene('21:1-24', 'tabernacle', { light: 'gold>day', props: 'altar@-220,s=1,fire=1 lamb@200,y=712', cast: 'aaronp@-40 priest@50 priest@110' }, [
    ['The priests had to live with special care, in whom they married, whom they mourned, and what they ate. And only a whole and healthy animal might be offered.', 'पुजारीहरूले कसलाई विवाह गर्ने, कसको शोक गर्ने र के खाने भन्नेमा विशेष होसियारी अपनाउनुपर्थ्यो। अनि निष्खोट र स्वस्थ पशु मात्र चढाउन सकिन्थ्यो।'],
    ['A priest with a damaged body might not serve at the altar, but he ate the holy bread with the others. It is a hard rule to read, and the prophets would later see it opened.', 'शरीरमा खोट भएको पुजारीले वेदीमा सेवा गर्नु हुँदैनथ्यो, तर उसले अरूसँगै पवित्र रोटी खान्थ्यो। यो पढ्न गाह्रो नियम हो, र पछि अगमवक्ताहरूले त्यो ढोका खुलेको देखे।']]);
  scene('22:1-33', 'pasture', { light: 'day>gold', props: 'cow@150,s=1 calf@70,s=.8 lamb@230,y=712', cast: 'priest@-60 man1@-120' }, [
    ['The holy food was for the priest\'s household, even for a slave in his house, but not for a guest.', 'पवित्र खाना पुजारीको घरका निम्ति थियो, उसको घरको दासका निम्ति पनि, तर पाहुनाका निम्ति होइन।'],
    ['Bring nothing blind or broken or sick to the altar. Would you give that to your governor?', 'वेदीमा अन्धो, भाँचिएको वा रोगी केही नल्याऊ। के तिमी त्यो आफ्नो हाकिमलाई दिन्छौ?'],
    ['A newborn calf or lamb stays seven days with its mother. And never kill a cow and her calf on the same day.', 'भर्खर जन्मेको बाछो वा पाठो सात दिन आफ्नी आमासँगै रहन्छ। अनि गाई र त्यसको बाछालाई एकै दिन कहिल्यै नमार।']]);
});

part('Liberty through all the land', 'सारा देशमा स्वतन्त्रता', () => {
  scene('23:1-44', 'field', { light: 'day>gold', props: 'sheaf@-200,n=3,out=4 trumpet@-60,y=560,in=4,out=4.9,s=1.2 hut@-280,in=5,s=1 hut@280,in=5,s=1 bread@40,y=712,in=0,out=4', cast: 'man1@-60 woman1@20 boy@80 girl@120 old@180' }, [
    ['The LORD gave them days to keep together. Every seventh day, the Sabbath.', 'परमप्रभुले तिनीहरूलाई सँगै मनाउने दिनहरू दिनुभयो। हरेक सातौँ दिन, शबाथ।'],
    ['In spring, the Passover, the unleavened bread, and the first sheaf of the harvest. Fifty days later, two loaves of new bread.', 'वसन्तमा निस्तार-चाड, अखमिरी रोटी, र कटनीको पहिलो बिटा। पचास दिनपछि नयाँ अन्नका दुई रोटी।'],
    ['Until the first sheaf was waved before the LORD, no one ate of the new grain.', 'पहिलो बिटो परमप्रभुको सामु नहल्लाएसम्म कसैले नयाँ अन्न खाँदैनथ्यो।'],
    ['And when you reap, leave the edges for the poor and the stranger. It is said here a second time.', 'अनि कटनी गर्दा किनार गरिब र बिरानाका निम्ति छोड। यहाँ यो दोस्रो पल्ट भनिएको छ।'],
    ['In the seventh month, the day of trumpets, and the Day of Atonement, a day of fasting and rest.', 'सातौँ महिनामा तुरहीको दिन, र प्रायश्चित्तको दिन, उपवास र विश्रामको दिन।'],
    ['And then seven days of joy, living in huts made of branches, to remember the tents of the desert.', 'अनि त्यसपछि सात दिनको आनन्द, हाँगाका छाप्रोमा बसेर, उजाड-स्थानका पाल सम्झन।'],
    ['lord', 'Take branches of palm and willow and leafy trees, and be glad before the LORD your God for seven days.', 'खजुर, लहरेपीपल र पातैपात भएका रूखका हाँगा लेओ, र सात दिन परमप्रभु आफ्ना परमेश्वरको सामु आनन्द गर।']]);
  scene('24:1-23', 'israelcamp', { light: 'dusk>dark', props: 'lamp@-280,y=640,out=4 stones@200,in=4.5,s=.6', cast: 'aaronp@-200,out=4 moses@-60,in=4 man5@70,in=4,mad folk@150,in=4,mad' }, [
    ['Aaron tended the lamps from evening to morning, and set out twelve fresh loaves each Sabbath.', 'हारूनले साँझदेखि बिहानसम्म बत्तीको हेरचाह गर्थे, र हरेक शबाथमा बाह्र ताजा रोटी मिलाएर राख्थे।'],
    ['In the night, in the dark of the desert, there was always one light burning.', 'रातमा, मरुभूमिको अन्धकारमा, सधैँ एउटा बत्ती बलिरहन्थ्यो।'],
    ['His mother was Shelomith, of the tribe of Dan, and his father was an Egyptian.', 'उसकी आमा दान कुलकी शलोमीत थिइन्, र उसको बुबा मिश्री थियो।'],
    ['Two men began to fight.', 'दुई जना मानिस लड्न थाले।'],
    ['In a fight in the camp a man cursed the name of God. They asked the LORD what to do, and he was put to death with stones. There was one law for the stranger and for the one born there.', 'छाउनीमा झगडा हुँदा एक जना मानिसले परमेश्वरको नाउँलाई सराप्यो। तिनीहरूले के गर्ने भनी परमप्रभुलाई सोधे, र उसलाई ढुङ्गाले हानेर मारियो। परदेशी र त्यहीँ जन्मेको दुवैको निम्ति एउटै नियम थियो।'],
    ['"A break for a break, an eye for an eye." And whoever kills an animal must replace it.', '"भाँचेको बदला भाँच्ने, आँखाको बदला आँखा।" अनि पशु मार्नेले त्यसको सट्टा भर्नुपर्छ।']]);
  scene('25:1-55', 'hills', { light: 'dawn>gold', props: 'trumpet@-180,y=560,s=1.3,in=0.8 wheat@-330,n=14 house@320,s=.8', cast: 'priest@-120,in=0.8 servant@20,up=0,mv=4.9>6:160 woman1@200,in=3,up boy@250,in=3,up old@-40' }, [
    ['lord', 'Every seventh year the land shall rest. And after seven times seven years, blow the trumpet through all the land, and call out liberty to everyone who lives in it.', 'हरेक सातौँ वर्ष भूमिले विश्राम पाओस्। अनि सात पटक सात वर्षपछि सारा देशमा तुरही फुक्नू, र त्यहाँ बस्ने सबैलाई स्वतन्त्रताको घोषणा गर्नू।'],
    ['What grows by itself that year is for everyone, for you and your servants, the stranger, the cattle and the wild beasts.', 'त्यस वर्ष आफै उम्रेको कुरा सबैका निम्ति हो, तिमीहरू र तिमीहरूका सेवक, बिराना, गाईवस्तु र जङ्गली पशुका निम्ति।'],
    ['lord', 'Do not cheat one another. Count the years until the Jubilee, and ask a fair price, for it is only the harvests that you are selling.', 'एक अर्कालाई नठग। योबेलसम्मका वर्ष गनेर उचित मूल्य माग, किनभने तिमीहरूले बेच्ने भनेको बाली मात्र हो।'],
    ['In that fiftieth year, the Jubilee, sold land went back to its family, and those who had sold themselves went home free.', 'त्यो पचासौँ वर्ष, जुबिलीमा, बेचिएको जमिन आफ्नै परिवारकहाँ फर्कन्थ्यो, र आफूलाई बेचेकाहरू स्वतन्त्र भई घर जान्थे।'],
    ['"What will we eat?" people would ask. The sixth year would bring enough for three.', '"हामी के खाने?" मानिसहरूले सोध्नेथिए। छैटौँ वर्षले तीन वर्षलाई पुग्ने दिनेथियो।'],
    ['lord', 'The land is mine. You are strangers and guests with me. If your brother becomes poor, help him, and take no interest from him.', 'भूमि मेरो हो। तिमीहरू मेरो सामु परदेशी र पाहुना हौ। तिमीहरूको भाइ गरिब भयो भने उसलाई सहायता गर्नू, र उसबाट ब्याज नलिनू।'],
    ['Yet slaves bought from other nations could be kept for life. That too is written here.', 'तैपनि अरू जातिबाट किनिएका दासलाई जीवनभर राख्न सकिन्थ्यो। त्यो पनि यहाँ लेखिएको छ।'],
    ['A relative could always buy a man back. He was called a redeemer.', 'आफन्तले मानिसलाई सधैँ किनेर छुटाउन सक्थ्यो। उसलाई छुटकारा दिने भनिन्थ्यो।']]);
  scene('26:1-46', 'sinai', { light: 'gold>dusk', props: 'crowd@-300,kind=folk,n=14', cast: 'moses@40,up aaron@110' }, [
    ['lord', 'If you walk in my ways I will give you rain in its season, and peace in the land. I will walk among you. I will be your God, and you will be my people.', 'तिमीहरू मेरा मार्गमा हिँड्यौ भने म तिमीहरूलाई समयमा पानी र देशमा शान्ति दिनेछु। म तिमीहरूका बीचमा हिँड्नेछु। म तिमीहरूका परमेश्वर हुनेछु, र तिमीहरू मेरा मानिस हुनेछौ।'],
    ['lord', 'Five of you will chase a hundred, and you will lie down with no one to make you afraid. I broke the bars of your yoke, and made you walk upright.', 'तिमीहरूका पाँच जनाले सय जनालाई खेद्नेछन्, र तिमीहरूलाई डराउने कोही नभई तिमीहरू सुत्नेछौ। मैले तिमीहरूको जुवाका बार भाँचेँ, र तिमीहरूलाई ठाडो भई हिँड्ने बनाएँ।'],
    ['lord', 'If you will not listen, your strength will be spent for nothing. The sky will be like iron, and the earth like bronze. The sound of a blown leaf will make you run.', 'तिमीहरूले सुनेनौ भने, तिमीहरूको बल व्यर्थै खर्च हुनेछ। आकाश फलामझैँ, र पृथ्वी काँसाझैँ हुनेछ। उडेको पातको आवाजले पनि तिमीहरूलाई भगाउनेछ।'],
    ['lord', 'You will sow your seed, and your enemies will eat it. Ten women will bake bread in one oven, and weigh it out to you.', 'तिमीहरूले बीउ छर्नेछौ, र शत्रुले खानेछन्। दस जना स्त्रीले एउटै चुल्हामा रोटी पकाउनेछन्, र तौलेर तिमीहरूलाई दिनेछन्।'],
    ['lord', 'Then the land will have the rest that you never gave it.', 'अनि तिमीहरूले कहिल्यै नदिएको विश्राम भूमिले पाउनेछ।'],
    ['lord', 'I will scatter you among the nations, and your land will lie empty. But even then, if you turn back, I will remember my covenant.', 'तिमीहरूले सुनेनौ भने म तिमीहरूलाई जातिहरूका बीचमा तितरबितर पार्नेछु, र तिमीहरूको देश उजाड हुनेछ। तर त्यस बेला पनि तिमीहरू फर्क्यौ भने म मेरो करार सम्झनेछु।']]);
  scene('27:1-34', 'tabernacle', { light: 'dusk>night', props: 'scales@90,s=.8 sheep@230,n=3', cast: 'moses@-60 priest@20 man4@150' }, [
    ['Last came the rules for vows. A person, a house or a field promised to God could be valued in silver and bought back.', 'अन्त्यमा भाकलका नियम आए। परमेश्वरलाई भाकल गरिएको मानिस, घर वा खेतको मोल चाँदीमा तोकेर किनेर फर्काउन सकिन्थ्यो।'],
    ['If someone was too poor for the price, the priest set one he could pay.', 'कोही त्यो मोल तिर्न नसक्ने गरिब भए, पुजारीले उसले तिर्न सक्ने मोल तोक्थे।'],
    ['Every tenth of the harvest, and every tenth animal that passed under the staff, was the LORD\'s.', 'फसलको दशौँ भाग, र लट्ठीमुनिबाट जाने हरेक दशौँ पशु परमप्रभुको थियो।'],
    ['These are the commands the LORD gave Moses for Israel on Mount Sinai.', 'परमप्रभुले सीनै पर्वतमा इस्राएलका निम्ति मोशालाई दिनुभएका आज्ञा यिनै हुन्।'], 1]);
});
