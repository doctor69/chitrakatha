/* Exodus. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. */
people({
  jochebed: { like: 'woman2', name: ["The baby's mother", 'बालककी आमा'] }, amram: { like: 'man2' }, miriamg: { like: 'girl', name: ['His sister', 'उनकी दिदी'], s: .85 }, princess: { like: 'queen', name: ["Pharaoh's daughter", 'फारोकी छोरी'], cloth: '#FFF8E8', mantle: '#2E8A9A', hat: 'band', skin: '#B07850' },
  midwife: { like: 'woman4', name: ['The midwives', 'सुँडेनीहरू'] }, mosesy: { like: 'egyptian', name: ['Moses', 'मोशा'], skin: '#C08A5E', hat: 'none', spear: 0, short: 0 }, mosess: { like: 'shepherd', name: ['Moses', 'मोशा'], mantle: '#B84E2E' }, moses: { like: 'prophet', name: ['Moses', 'मोशा'], mantle: '#B84E2E', cloth: '#E8D8B0', beard: '#D8CEC0', hair: '#D8CEC0' }, mosesg: { like: 'moses', name: ['Moses', 'मोशा'], aura: 1 },
  aaron: { like: 'old', name: ['Aaron', 'हारून'], hat: 'cloth', hc: '#FFFFFF', mantle: '#4E6EB0' }, aaronp: { like: 'highpriest', name: ['Aaron', 'हारून'] }, zipporah: { like: 'woman1', name: ['Zipporah', 'सिप्पोरा'], skin: '#9A6440' }, jethro: { like: 'man4', name: ['Jethro', 'यित्रो'] }, miriam: { like: 'woman3', name: ['Miriam', 'मिरियम'] }, joshua: { like: 'israelite', name: ['Joshua', 'यहोशू'] }, hur: { like: 'man1', name: ['Hur', 'हूर'] },
  magician: { like: 'egyptian', name: ['The magicians', 'जादुगरहरू'], spear: 0, short: 0, mantle: '#6A3A8A', hat: 'none', stick: 1 }, hebrew: { like: 'servant', name: ['The people', 'मानिसहरू'], rough: 1 }, folk: { like: 'man2', name: ['The people', 'मानिसहरू'] }, bezalel: { like: 'man6', name: ['Bezalel', 'बजलेल'] }, slavemaster: { like: 'egyptian', name: ['The slave drivers', 'नाइकेहरू'] },
});

part('A basket on the river', 'नदीमा टोकरी', () => {
  scene('1:1-7', 'nile', { light: 'dawn>gold', props: 'sheep@-330,n=5', cast: 'man1@-120 man2@-50 man3@20 woman1@90 boy@140 girl@180' }, [
    ['Seventy of Jacob\'s family had come down to Egypt. Joseph died, and all his brothers, and all who had known them.', 'याकूबको परिवारका सत्तरी जना मिश्रमा आएका थिए। योसेफ मरे, र उनका सबै दाजुभाइ, र त्यो पुस्ताका सबै मरे।'],
    ['But the children of Israel grew and grew, until the land was full of them.', 'तर इस्राएलीहरू बढ्दै-बढ्दै गए, र त्यो देश तिनीहरूले भरियो।']]);
  scene('1:8-14', 'bricks', { light: 'day>noon', cast: 'pharaoh@130,out=2 hebrew@-60,lean=.15 slavemaster@60,in=1.9,mad hebrew@-140,id=h2,lean=.15', props: 'stones@-230' }, [
    ['Then a new king rose over Egypt, who did not know about Joseph.', 'त्यसपछि योसेफको बारेमा थाहा नभएको एक जना नयाँ राजाले मिश्रमा राज गर्न थाले।'],
    ['pharaoh', 'These people are too many and too strong for us. If war comes they may join our enemies.', 'यी मानिसहरू हाम्रो निम्ति धेरै र बलिया भए। युद्ध भयो भने तिनीहरू हाम्रा शत्रुसँग मिल्न सक्छन्।'],
    ['So they made slaves of them, to build the store cities of Pithom and Rameses with mud and bricks. But the more they were crushed, the more they grew.', 'त्यसैले तिनीहरूलाई दास बनाएर माटो र इँटाले पिताम र रामसेस भन्ने भण्डारका सहर बनाउन लगाइयो। तर जति थिचोमिचो गरियो, तिनीहरू त्यति नै बढे।']]);
  scene('1:15-22', 'pharaohs', { light: 'day>dusk', props: 'throne@200', cast: 'pharaoh@130,mad midwife@-50 woman4@-120,nod' }, [
    ['pharaoh', 'When you help the Hebrew women give birth, kill every boy. The girls may live.', 'हिब्रू स्त्रीहरूलाई सन्तान जन्माउन सहायता गर्दा हरेक छोरोलाई मार। छोरीहरू भने बाँचून्।'],
    ['But the midwives, Shiphrah and Puah, feared God, and let the boys live.', 'तर सुँडेनीहरू शिप्रा र पूआ परमेश्वरको भय मान्थे, र तिनीहरूले छोराहरूलाई बाँच्न दिए।'],
    ['midwife', 'The Hebrew women are strong. They have their babies before we can get there.', 'हिब्रू स्त्रीहरू बलिया छन्। हामी पुग्नुअगावै तिनीहरूले बालक जन्माइसक्छन्।'],
    ['God was good to the midwives. Then Pharaoh gave an order to all his people: throw every Hebrew boy into the river.', 'परमेश्वर ती सुँडेनीहरूप्रति दयालु हुनुभयो। तब फारोले आफ्ना सबै मानिसलाई आज्ञा दिए: हरेक हिब्रू छोरोलाई नदीमा फाल।']]);
  scene('2:1-4', 'nile', { light: 'night>dawn', props: 'reeds@90,s=1,f=1 basket@60,y=728,in=1.1,f=1,s=1.1 baby@60,y=714,in=1.1,f=1', cast: 'jochebed@-40,sad,holds=baby:1,out=1.1 jochebed@-60,id=j2,in=1.1,sad,out=2 miriamg@190,in=1.9' }, [
    ['A woman of the tribe of Levi had a son. She saw that he was beautiful, and she hid him for three months.', 'लेवी कुलकी एक जना स्त्रीले एउटा छोरो जन्माइन्। उनले त्यसलाई सुन्दर देखिन्, र तीन महिनासम्म लुकाइन्।'],
    ['When she could hide him no longer she took a basket, sealed it with tar, laid the child in it, and set it among the reeds by the river bank.', 'लुकाउन नसकेपछि उनले एउटा टोकरी लिइन्, त्यसमा अलकत्रा लगाइन्, बालकलाई त्यसमा राखिन्, र नदी किनारको निगालोको झाङमा राखिदिइन्।'],
    ['His sister stood a little way off, to see what would happen to him.', 'त्यसलाई के हुन्छ भनी हेर्न त्यसकी दिदी अलि पर उभिइन्।']]);
  scene('2:5-10', 'nile', { light: 'dawn>day', props: 'reeds@150,s=1,f=1 basket@60,y=728,f=1,s=1.1,out=1.2 baby@60,y=714,f=1,out=1.2', cast: 'princess@-40,out=1.1 princess@-40,id=pr,in=1.1,holds=baby:1,out=4 maid@-120 miriamg@150,in=1.8,out=3.6 jochebed@80,in=3,nod,out=4 princess@-20,id=p3,in=4 boy@50,in=4,s=.75' }, [
    ['Pharaoh\'s daughter came down to bathe, and saw the basket. She opened it, and the baby was crying.', 'फारोकी छोरी नुहाउन आइन्, र टोकरी देखिन्। उनले त्यो खोलिन्, र बालक रुँदै थियो।'],
    ['pr', 'This is one of the Hebrew children.', 'यो हिब्रूहरूको बालक हो।', "Pharaoh's daughter", 'फारोकी छोरी'],
    ['miriamg', 'Shall I go and find a Hebrew woman to nurse him for you?', 'तपाईंको निम्ति यसलाई दूध खुवाउन म एउटी हिब्रू स्त्री बोलाएर ल्याऊँ?'],
    ['She ran and brought the child\'s own mother. And the princess paid her to nurse her own son.', 'उनी दौडेर गइन्, र बालककै आमालाई ल्याइन्। अनि राजकुमारीले उनलाई आफ्नै छोरोलाई दूध खुवाउन ज्याला दिइन्।'],
    ['When he was older she brought him to Pharaoh\'s daughter, and he became her son. She named him Moses. "I drew him out of the water."', 'उनी हुर्केपछि आमाले उनलाई फारोकी छोरीकहाँ ल्याइन्, र उनी तिनको छोरो भए। तिनले उनको नाउँ मोशा राखिन्। "मैले यसलाई पानीबाट निकालेँ।"']]);
  scene('2:11-15', 'bricks', { light: 'noon>dusk', props: 'dust@130,in=1,out=2', cast: 'mosesy@-60,mad=0,mv=3.2>4:-420 slavemaster@130,mad,out=1.4 hebrew@200,sad,out=2 hebrew@90,id=q1,in=2,mad hebrew@160,id=q2,in=2,mad' }, [
    ['When Moses was grown he went out to his own people, and saw how hard they worked. He saw an Egyptian beating a Hebrew.', 'मोशा हुर्केपछि आफ्ना मानिसहरूकहाँ गए, र तिनीहरूको कठोर परिश्रम देखे। उनले एक जना मिश्रीले एक जना हिब्रूलाई पिटिरहेको देखे।'],
    ['He looked this way and that, and saw no one. He killed the Egyptian, and hid him in the sand.', 'उनले यताउता हेरे, र कसैलाई देखेनन्। उनले त्यस मिश्रीलाई मारे, र बालुवामा लुकाए।'],
    ['q1', 'Who made you a judge over us? Will you kill me, as you killed the Egyptian?', 'तिमीलाई हामीमाथि न्यायाधीश कसले बनायो? त्यस मिश्रीलाई मारेझैँ के मलाई पनि मार्छौ?', 'A Hebrew', 'एक जना हिब्रू'],
    ['So it was known. Pharaoh wanted to put Moses to death, and Moses fled to the land of Midian.', 'यसरी त्यो कुरा थाहा भयो। फारोले मोशालाई मार्न खोजे, र मोशा मिद्यान देशमा भागे।']]);
  scene('2:16-25', 'pasture', { light: 'gold>dusk', props: 'well@0,s=1.2 sheep@230,n=4,y=712', cast: 'mosesy@-90,out=2 zipporah@90,out=2 woman4@150,out=1.6 woman2@210,out=1.6 mosess@-60,in=2 zipporah@30,id=z2,in=2,holds=baby:1 jethro@120,in=1.1' }, [
    ['He sat down by a well. The seven daughters of the priest of Midian came to water their flock, and shepherds drove them away. Moses stood up and helped them.', 'उनी एउटा इनारको छेउमा बसे। मिद्यानका पुजारीका सात छोरी बगाललाई पानी खुवाउन आए, र गोठालाहरूले तिनीहरूलाई धपाए। मोशा उठेर तिनीहरूलाई सहायता गरे।'],
    ['Their father took him in, and gave him his daughter Zipporah. They had a son, Gershom. "I have been a stranger in a foreign land," said Moses.', 'तिनीहरूका बाबुले उनलाई घरमा राखे, र आफ्नी छोरी सिप्पोरासँग विवाह गराइदिए। तिनीहरूको गेर्शोम नाउँको छोरो भयो। "म विदेशी भूमिमा प्रवासी भएको छु," मोशाले भने।'],
    ['Years went by. In Egypt the people groaned under their slavery. God heard them, and remembered his covenant with Abraham, Isaac and Jacob.', 'धेरै वर्ष बिते। मिश्रमा मानिसहरू दासत्वमा सुस्केरा हाल्थे। परमेश्वरले तिनीहरूको पुकार सुन्नुभयो, र अब्राहाम, इसहाक र याकूबसँगको आफ्नो करार सम्झनुभयो।'], .6]);
});

part('The burning bush', 'बलिरहेको पोथ्रा', () => {
  scene('3:1-6', 'sinai', { light: 'day>gold', props: 'burning@140,s=1.3 sheep@-330,n=5', cast: 'mosess@-200,mv=0>1.6:-20,out=3 mosess@-20,id=m2,in=3,kneel,nod' }, [
    ['Moses was keeping the flock of Jethro, his father-in-law, and he came to Horeb, the mountain of God.', 'मोशा आफ्ना ससुरा यित्रोका भेडाबाख्रा चराउँदै थिए, र परमेश्वरको पर्वत होरेबमा आइपुगे।'],
    ['He saw a bush that burned with fire, and yet it did not burn up. He turned aside to look.', 'उनले एउटा पोथ्रा आगोले बलिरहेको, तर भस्म नभएको देखे। उनी त्यो हेर्न गए।'],
    ['god', 'Moses, Moses! Do not come closer. Take off your sandals, for the place where you stand is holy ground.', 'मोशा, मोशा! नजिक नआइज। तेरो जुत्ता फुकाल्, किनकि तँ उभिएको ठाउँ पवित्र भूमि हो।'],
    ['god', 'I am the God of your father, the God of Abraham, the God of Isaac and the God of Jacob.', 'म तेरो पिताका परमेश्वर, अब्राहामका परमेश्वर, इसहाकका परमेश्वर र याकूबका परमेश्वर हुँ।'],
    ['Moses hid his face, for he was afraid to look at God.', 'मोशाले आफ्नो मुख छोपे, किनकि परमेश्वरलाई हेर्न उनी डराए।']]);
  scene('3:7-15', 'sinai', { light: 'gold>gold', props: 'burning@140,s=1.3', cast: 'mosess@-20,kneel' }, [
    ['lord', 'I have seen the pain of my people in Egypt. I have heard their cry. I have come down to save them, and to bring them to a good, wide land, a land flowing with milk and honey.', 'मिश्रमा मेरा मानिसहरूको कष्ट मैले देखेको छु। तिनीहरूको पुकार मैले सुनेको छु। तिनीहरूलाई छुटाउन, र दूध र मह बग्ने असल र फराकिलो देशमा ल्याउन म ओर्लेको छु।'],
    ['lord', 'Now go. I am sending you to Pharaoh, to bring my people out.', 'अब जा। मेरा मानिसहरूलाई बाहिर ल्याउन म तँलाई फारोकहाँ पठाउँछु।'],
    ['mosess', 'Who am I, that I should go to Pharaoh?', 'फारोकहाँ जाने म को हुँ र?'],
    ['lord', 'I will certainly be with you.', 'म निश्चय तँसँग हुनेछु।'],
    ['mosess', 'If they ask me your name, what shall I tell them?', 'तिनीहरूले तपाईंको नाउँ सोधे भने म के भनूँ?'],
    ['lord', 'I AM WHO I AM. Tell them: I AM has sent me to you. This is my name for ever.', 'म हुँ जो म हुँ। तिनीहरूलाई भन्: म हुँ भन्नेले मलाई तिमीहरूकहाँ पठाउनुभएको हो। यो सदासर्वदा मेरो नाउँ हो।']]);
  scene('3:16-22,4:1-9', 'sinai', { light: 'gold>dusk', props: 'burning@140,s=1.3 snake@40,y=716,in=2,out=2.9,s=.9', cast: 'mosess@-40,crook=0,out=3 mosess@-40,id=m3,in=3' }, [
    ['lord', 'Gather the elders of Israel. Pharaoh will not let you go, but I will strike Egypt with my wonders, and after that he will. You will not leave with empty hands.', 'इस्राएलका धर्मगुरुहरूलाई जम्मा गर्। फारोले तिमीहरूलाई जान दिनेछैन, तर म मेरा अचम्मका कामले मिश्रलाई प्रहार गर्नेछु, र त्यसपछि उसले जान दिनेछ। तिमीहरू रित्तो हात निस्कनेछैनौ।'],
    ['mosess', 'But they will not believe me.', 'तर तिनीहरूले मलाई विश्वास गर्नेछैनन्।'],
    ['What is that in your hand? the LORD asked. A staff. Throw it down. It became a snake, and Moses ran from it.', 'तेरो हातमा के छ? परमप्रभुले सोध्नुभयो। लट्ठी। त्यसलाई भुइँमा फाल्। त्यो सर्प बन्यो, र मोशा त्यसबाट भागे।'],
    ['He caught it by the tail, and it was a staff again. He put his hand inside his cloak and it came out white with disease, then whole again. And if they still did not believe, water from the Nile would turn to blood.', 'उनले त्यसको पुच्छर समाते, र त्यो फेरि लट्ठी भयो। उनले हात खास्टोभित्र हाले, र त्यो कुष्ठरोगले सेतो भएर निस्क्यो, फेरि हाल्दा निको भयो। अझै विश्वास गरेनन् भने नील नदीको पानी रगत हुनेछ।']]);
  scene('4:10-17', 'sinai', { light: 'dusk>dusk', props: 'burning@140,s=1.3', cast: 'mosess@-40,sad' }, [
    ['mosess', 'Lord, I am not a man of words. I am slow to speak. Please, send someone else.', 'हे प्रभु, म बोल्न सिपालु मानिस होइनँ। म ढिलो बोल्छु। कृपया, अरू कसैलाई पठाउनुहोस्।'],
    ['lord', 'Who made the mouth of man? Your brother Aaron speaks well. He is already on his way to meet you. He will be your mouth, and I will teach you both what to do.', 'मानिसको मुख कसले बनायो? तेरो दाजु हारून राम्ररी बोल्छ। ऊ तँलाई भेट्न आउँदै छ। ऊ तेरो मुख हुनेछ, र के गर्नुपर्छ, म तिमीहरू दुवैलाई सिकाउनेछु।']]);
  scene('4:18-26', 'camp', { light: 'day>night', props: 'donkey@60,out=1 fire@-250,s=.6', cast: 'mosess@-40 zipporah@100 boy@150,s=.7 jethro@220,out=1' }, [
    ['Moses took leave of Jethro, set his wife and sons on a donkey, and started back to Egypt with the staff of God in his hand.', 'मोशाले यित्रोसँग बिदा मागे, आफ्नी पत्नी र छोराहरूलाई गधामा चढाए, र हातमा परमेश्वरको लट्ठी लिएर मिश्रतिर फर्के।'],
    ['At a resting place on the way the LORD met him, and was about to kill him. Zipporah quickly circumcised their son, and the LORD let him go. The story does not say why.', 'बाटोमा बास बसेको ठाउँमा परमप्रभुले उनलाई भेट्नुभयो, र मार्न लाग्नुभयो। सिप्पोराले तुरुन्तै आफ्नो छोरोको खतना गरिन्, र परमप्रभुले उनलाई छोडिदिनुभयो। किन, कथाले भन्दैन।']]);
  scene('4:27-31', 'town', { light: 'dawn>day', props: 'crowd@-330,kind=slaves,n=10', cast: 'moses@-20 aaron@50 old@-120,in=1,nod hebrew@150,in=1,pray woman4@210,in=1,pray' }, [
    ['Aaron came to meet Moses at the mountain of God, and kissed him. Together they went to the elders of Israel.', 'हारून परमेश्वरको पर्वतमा मोशालाई भेट्न आए, र उनलाई चुम्बन गरे। तिनीहरू सँगै इस्राएलका धर्मगुरुहरूकहाँ गए।'],
    ['Aaron spoke, and Moses did the signs, and the people believed. They bowed their heads, for God had seen their suffering.', 'हारूनले बोले, मोशाले चिन्हहरू देखाए, र मानिसहरूले विश्वास गरे। परमेश्वरले तिनीहरूको कष्ट देख्नुभएकोले तिनीहरूले शिर निहुराए।'], .6]);
  scene('5:1-5', 'pharaohs', { light: 'day>day', props: 'throne@210', cast: 'pharaoh@150 moses@-30 aaron@-100 egyptian@310' }, [
    ['moses', 'This is what the LORD, the God of Israel, says: Let my people go.', 'इस्राएलका परमेश्वर परमप्रभु यसो भन्नुहुन्छ: मेरा मानिसहरूलाई जान दे।'],
    ['pharaoh', 'Who is the LORD, that I should listen to him? I do not know the LORD, and I will not let Israel go.', 'परमप्रभु को हो, र म किन त्यसको कुरा सुनूँ? म परमप्रभुलाई चिन्दिनँ, र म इस्राएललाई जान दिनेछैनँ।'],
    ['pharaoh', 'You are keeping the people from their work!', 'तिमीहरूले मानिसहरूलाई काम गर्न रोक्दै छौ!']]);
  scene('5:6-21', 'bricks', { light: 'noon>dusk', props: 'sheaf@-190,n=2', cast: 'slavemaster@110,mad hebrew@-20,sad hebrew@-90,id=h2,sad moses@220,in=2,sad,hide=0 aaron@290,in=2,sad' }, [
    ['That day Pharaoh gave an order. The slaves would get no more straw. They must find it themselves, and still make as many bricks as before.', 'त्यही दिन फारोले आज्ञा दिए। दासहरूलाई अब पराल दिइनेछैन। तिनीहरूले आफैँ खोज्नुपर्छ, तैपनि पहिले जति नै इँटा बनाउनुपर्छ।'],
    ['slavemaster', 'Lazy! Finish your work. You will be given no straw, but you must bring the full number of bricks.', 'अल्छी हो! काम सिध्याओ। तिमीहरूलाई पराल दिइनेछैन, तर इँटाको पूरै सङ्ख्या बुझाउनुपर्छ।'],
    ['When they fell short, their foremen were beaten. They turned on Moses and Aaron. "You have put a sword in their hands to kill us!"', 'पूरा गर्न नसक्दा तिनीहरूका नाइकेहरू पिटिए। तिनीहरूले मोशा र हारूनलाई दोष दिए। "तपाईंहरूले हामीलाई मार्न तिनीहरूको हातमा तरवार दिनुभयो!"']]);
  scene('5:22-23,6:1-13', 'egypt', { light: 'dusk>night', props: 'light@-250,in=1', cast: 'moses@0,sad hebrew@180,in=3,sad woman4@240,in=3,sad' }, [
    ['moses', 'Lord, why did you send me? Since I spoke to Pharaoh things are worse, and you have not saved your people at all.', 'हे प्रभु, तपाईंले मलाई किन पठाउनुभयो? मैले फारोसँग बोलेदेखि झन् खराब भएको छ, र तपाईंले आफ्ना मानिसहरूलाई छुटाउनुभएकै छैन।'],
    ['lord', 'Now you will see what I will do to Pharaoh. I am the LORD. I appeared to Abraham, Isaac and Jacob as God Almighty, but by my name, the LORD, I was not known to them.', 'अब म फारोलाई के गर्नेछु, तैँले देख्नेछस्। म परमप्रभु हुँ। म अब्राहाम, इसहाक र याकूबकहाँ सर्वशक्तिमान् परमेश्वरको रूपमा देखा परेँ, तर परमप्रभु भन्ने मेरो नाउँ तिनीहरूलाई चिनाएको थिइनँ।'],
    ['lord', 'Tell the children of Israel: I will free you from your slavery. I will take you as my people, and I will be your God.', 'इस्राएलीहरूलाई भन्: म तिमीहरूलाई दासत्वबाट छुटाउनेछु। म तिमीहरूलाई मेरा मानिसहरू बनाउनेछु, र म तिमीहरूका परमेश्वर हुनेछु।'],
    ['Moses told them, but they would not listen. Their hearts were broken by hard labour.', 'मोशाले तिनीहरूलाई भने, तर तिनीहरूले सुनेनन्। कठोर परिश्रमले तिनीहरूको मन भाँचिएको थियो।']]);
  scene('6:14-30', 'town', { light: 'dawn>day', cast: 'old@-140 man1@-70,in=.3 moses@20,in=.7 aaron@90,in=.7' }, [
    ['These are their families: Reuben, Simeon, and Levi, and from Levi\'s son Kohath came Amram. Amram married Jochebed, and their sons were Aaron and Moses.', 'तिनीहरूका परिवार यिनै हुन्: रूबेन, शिमियोन र लेवी। लेवीका छोरा कहातबाट अम्राम आए। अम्रामले योकेबेदसँग विवाह गरे, र तिनीहरूका छोराहरू हारून र मोशा थिए।'],
    ['These are the same Aaron and Moses who spoke to Pharaoh, king of Egypt, to bring Israel out.', 'इस्राएललाई बाहिर ल्याउन मिश्रका राजा फारोसँग बोल्ने यिनै हारून र मोशा हुन्।']]);
  scene('7:1-13', 'pharaohs', { light: 'day>day', props: 'throne@230 snake@20,y=716,s=1.1,in=1 snake@100,y=722,s=.7,in=1.9,out=2.8 snake@140,y=730,s=.7,in=1.9,out=2.8', cast: 'pharaoh@170,mad moses@-120 aaron@-50 magician@290,in=1.8 magician@340,id=mg,in=1.8' }, [
    ['Moses was eighty years old, and Aaron eighty-three. "I will harden Pharaoh\'s heart," the LORD had told them, "and then I will bring my people out."', 'मोशा असी वर्षका थिए, र हारून त्रियासी वर्षका। "म फारोको हृदय कठोर बनाउनेछु," परमप्रभुले तिनीहरूलाई भन्नुभएको थियो, "र त्यसपछि म मेरा मानिसहरूलाई बाहिर ल्याउनेछु।"'],
    ['Aaron threw down his staff before Pharaoh, and it became a snake.', 'हारूनले फारोको सामु आफ्नो लट्ठी फाले, र त्यो सर्प बन्यो।'],
    ['The magicians of Egypt did the same with their spells. But Aaron\'s staff swallowed theirs.', 'मिश्रका जादुगरहरूले पनि आफ्नो मन्त्रतन्त्रले त्यसै गरे। तर हारूनको लट्ठीले तिनीहरूका लट्ठी निल्यो।'],
    ['Still Pharaoh\'s heart was hard, and he would not listen.', 'तैपनि फारोको हृदय कठोर रह्यो, र उनले सुनेनन्।'], .6]);
});

part('The ten plagues', 'दस विपत्ति', () => {
  scene('7:14-25', 'nile', { light: 'dawn>dusk', front: (k, t) => { const a = seg(k, 1, 1.6); if(a > 0){ c.globalAlpha = a*.8; water(t, 704, { deep: '#8A1E2A', pale: '#D0505A' }); c.globalAlpha = 1; } }, props: 'fish@160,n=5,y=760,f=1,in=1.9', cast: 'moses@-90 aaron@-20,up pharaoh@140 egyptian@210' }, [
    ['lord', 'Go to Pharaoh in the morning, at the river. By this he will know that I am the LORD.', 'बिहान नदीमा फारोकहाँ जा। यसद्वारा म परमप्रभु हुँ भनी उसले थाहा पाउनेछ।'],
    ['Aaron lifted the staff and struck the water, and all the water of the Nile turned to blood.', 'हारूनले लट्ठी उठाएर पानीमा हिर्काए, र नील नदीको सारा पानी रगत भयो।'],
    ['The fish died, and the river stank. For seven days the Egyptians dug along the bank for water to drink. But the magicians could do it too, and Pharaoh went home.', 'माछा मरे, र नदी गनायो। सात दिनसम्म मिश्रीहरूले पिउने पानीको निम्ति किनारमा खने। तर जादुगरहरूले पनि त्यसै गरे, र फारो घर गए।']]);
  scene('8:1-15', 'pharaohs', { light: 'day>day', props: 'throne@230 bed@-250,s=.8 frogs@0,n=34,in=.3,y=706', cast: 'pharaoh@160,sad moses@-60 aaron@-120' }, [
    ['Then frogs came up out of the river and covered the land. They came into the houses, into the beds, the ovens and the bread bowls.', 'त्यसपछि नदीबाट भ्यागुताहरू निस्केर देश ढाके। तिनीहरू घर, ओछ्यान, चुल्हो र पिठो मुछ्ने भाँडामा पसे।'],
    ['pharaoh', 'Pray to the LORD to take the frogs away, and I will let the people go.', 'भ्यागुताहरू हटाउन परमप्रभुलाई बिन्ती गर, र म मानिसहरूलाई जान दिनेछु।'],
    ['Moses prayed, and the frogs died in heaps. But when Pharaoh saw that there was relief, he hardened his heart.', 'मोशाले प्रार्थना गरे, र भ्यागुताहरू थुप्रो-थुप्रो मरे। तर राहत भएको देखेर फारोले आफ्नो हृदय कठोर बनाए।']]);
  scene('8:16-19', 'egypt', { light: 'noon>noon', props: 'dust@-100 dust@150,in=.5 cow@330,n=2', cast: 'aaron@-40,up moses@-110 magician@130,sad' }, [
    ['Aaron struck the dust of the earth, and it became gnats, on people and on animals.', 'हारूनले भूमिको धूलोमा हिर्काए, र त्यो मानिस र पशुमा टाँसिने भुसुना भयो।'],
    ['magician', 'This is the finger of God.', 'यो परमेश्वरको औँला हो।']]);
  scene('8:20-32', 'pharaohs', { light: 'dawn>day', props: 'throne@230 locusts@0,s=.5,n=50,out=2', cast: 'pharaoh@160,mad moses@-60' }, [
    ['Next came swarms of flies, into Pharaoh\'s palace and every house in Egypt. But in Goshen, where Israel lived, there were none.', 'त्यसपछि फारोको दरबार र मिश्रका हरेक घरमा झिँगाका हूल आए। तर इस्राएलीहरू बस्ने गोशेनमा एउटै पनि थिएन।'],
    ['pharaoh', 'You may go and sacrifice to your God in the wilderness, only not too far. Now pray for me.', 'तिमीहरू उजाड-स्थानमा गएर आफ्ना परमेश्वरलाई बलि चढाउन सक्छौ, तर धेरै टाढा नजानू। अब मेरो निम्ति प्रार्थना गर।'],
    ['Moses prayed, and not one fly was left. And once more Pharaoh would not let them go.', 'मोशाले प्रार्थना गरे, र एउटै झिँगा बाँकी रहेन। अनि फेरि पनि फारोले तिनीहरूलाई जान दिएनन्।']]);
  scene('9:1-12', 'egypt', { light: 'day>dusk', props: 'cow@-330,n=2,out=1 dead@360 smoke@10,in=1.1,s=.5', cast: 'moses@-50,up=0 aaron@-120 magician@130,in=1,sad egyptian@200,in=1,sad,nod' }, [
    ['Then a sickness killed the cattle, horses, donkeys and camels of Egypt. But not one animal of Israel died.', 'त्यसपछि एउटा रोगले मिश्रका गाईबस्तु, घोडा, गधा र ऊँटहरू मारे। तर इस्राएलको एउटै पशु पनि मरेन।'],
    ['Moses threw ashes toward the sky, and boils broke out on people and animals. Even the magicians could not stand before him.', 'मोशाले आकाशतिर खरानी उडाए, र मानिस र पशुमा फोका निस्के। जादुगरहरू पनि उनको सामु उभिन सकेनन्।'],
    ['But the LORD hardened Pharaoh\'s heart, and he did not listen.', 'तर परमप्रभुले फारोको हृदय कठोर बनाउनुभयो, र उनले सुनेनन्।'], .6]);
  scene('9:13-35', 'farm', { light: 'storm>dark', hail: 1, props: 'lightning@-200 lightning@260 tree@330', cast: 'moses@-60,up egyptian@130,sad pharaoh@200,in=2.9,sad' }, [
    ['lord', 'I have let you live for this: to show you my power, so that my name may be told in all the earth.', 'मैले तँलाई यसैको निम्ति बाँच्न दिएको हुँ: तँलाई मेरो शक्ति देखाउन, र मेरो नाउँ सारा पृथ्वीमा घोषणा गरियोस्।'],
    ['Those of Pharaoh\'s men who feared the word of the LORD brought their servants and cattle inside. The rest left them in the field.', 'परमप्रभुको वचनको डर मान्ने फारोका अधिकारीहरूले आफ्ना सेवक र पशु भित्र ल्याए। अरूले भने खेतमै छोडे।'],
    ['Moses lifted his staff, and there was thunder, and hail, and fire running along the ground. It struck down everything in the open. Only in Goshen was there none.', 'मोशाले आफ्नो लट्ठी उठाए, र मेघ गर्ज्यो, असिना पर्यो, र भूमिमा बिजुली दौड्यो। त्यसले बाहिर भएको सबै कुरा नष्ट गर्यो। गोशेनमा मात्र परेन।'],
    ['pharaoh', 'This time I have sinned. The LORD is right, and I and my people are wrong. I will let you go.', 'यस पटक मैले पाप गरेँ। परमप्रभु ठिक हुनुहुन्छ, र म र मेरा मानिसहरू दोषी छौँ। म तिमीहरूलाई जान दिनेछु।'],
    ['But when the sky grew quiet, he changed his mind.', 'तर आकाश शान्त भएपछि उनले आफ्नो मन बदले।']]);
  scene('10:1-20', 'farm', { light: 'day>dusk', props: 'locusts@0,s=1.2,n=120,in=1.4,out=3.6', cast: 'pharaoh@140 moses@-50 aaron@-120 servant@240,sad' }, [
    ['servant', 'How long will this man be a snare to us? Let the people go. Do you not know that Egypt is ruined?', 'यो मानिस कहिलेसम्म हाम्रो निम्ति पासो हुनेछ? मानिसहरूलाई जान दिनुहोस्। मिश्र नष्ट भइसक्यो भन्ने के तपाईंलाई थाहा छैन?', "Pharaoh's men", 'फारोका अधिकारीहरू'],
    ['pharaoh', 'Let the men go, then. But not the children.', 'त्यसो भए पुरुषहरू जाऊन्। तर केटाकेटीहरू होइन।'],
    ['The east wind blew all day and all night, and in the morning it brought the locusts. They covered the ground until it was black, and ate every green thing the hail had left.', 'दिनभरि र रातभरि पूर्वीय बतास चल्यो, र बिहान त्यसले सलह ल्यायो। तिनीहरूले भूमि कालो हुने गरी ढाके, र असिनाले छोडेको हरेक हरियो कुरा खाए।'],
    ['Pharaoh begged for mercy, and a west wind carried the locusts into the sea. And still he would not let them go.', 'फारोले क्षमा मागे, र पश्चिमी बतासले सलहलाई समुद्रमा पुर्यायो। अझै पनि उनले तिनीहरूलाई जान दिएनन्।']]);
  scene('10:21-29', 'pharaohs', { light: 'void>void', props: 'lamp@-40,y=640', cast: 'pharaoh@130,mad moses@-50' }, [
    ['Then darkness fell on Egypt for three days, so thick that it could be felt. No one left his place. But Israel had light.', 'त्यसपछि मिश्रमा तीन दिनसम्म छाम्न सकिने गरी बाक्लो अन्धकार छायो। कोही पनि आफ्नो ठाउँबाट उठेन। तर इस्राएलसँग उज्यालो थियो।'],
    ['pharaoh', 'Get away from me! If you see my face again, you will die.', 'मेरो सामुबाट गइहाल! मेरो मुख फेरि देख्यौ भने तिमी मर्नेछौ।'],
    ['moses', 'You have spoken well. I will not see your face again.', 'तपाईंले ठिकै भन्नुभयो। म तपाईंको मुख फेरि देख्नेछैनँ।']]);
  scene('11:1-10', 'pharaohs', { light: 'dark>dark', props: 'throne@230 gold@-250,in=3,s=.7', cast: 'pharaoh@170,mad moses@-40,mad egyptian@310' }, [
    ['moses', 'This is what the LORD says: About midnight I will go through Egypt, and every firstborn in the land will die, from the son of Pharaoh on his throne to the son of the slave girl at the mill.', 'परमप्रभु यसो भन्नुहुन्छ: मध्यरातमा म मिश्रबीचबाट जानेछु, र सिंहासनमा बस्ने फारोको जेठो छोरोदेखि जाँतो पिँध्ने दासीको जेठो छोरोसम्म यस देशका सबै जेठा मर्नेछन्।'],
    ['Moses told him what was coming. It would be the last of the plagues.', 'मोशाले उनलाई आउने कुरा बताए। त्यो अन्तिम विपत्ति हुनेथियो।'],
    ['moses', 'There will be a great cry through all Egypt. But against Israel not even a dog will growl.', 'सारा मिश्रमा ठूलो रुवाबासी हुनेछ। तर इस्राएलको विरुद्धमा एउटा कुकुर पनि भुक्नेछैन।'],
    ['Moses went out, hot with anger. And the Egyptians gave the people of Israel silver and gold when they asked for it.', 'मोशा क्रोधले जल्दै बाहिर निस्के। अनि इस्राएलीहरूले माग्दा मिश्रीहरूले तिनीहरूलाई सुन र चाँदी दिए।'],
    ['moses', 'All these servants of yours will come and bow to me, and say, "Go, you and all your people." After that I will go.', 'तपाईंका यी सबै सेवक आएर मलाई दण्डवत् गर्नेछन्, र भन्नेछन्, "जानुहोस्, तपाईं र तपाईंका सबै मानिस।" त्यसपछि म जानेछु।'], .6]);
});

part('The Passover and the sea', 'निस्तार र समुद्र', () => {
  scene('12:1-13', 'town', { light: 'dusk>dusk', props: 'lamb@60,s=1.2,y=712', cast: 'moses@-60 man1@130 woman1@190 boy@240' }, [
    ['lord', 'Let this month be the first of the months for you. Each family is to take a lamb, a year old and without any fault.', 'यो महिना तिमीहरूको निम्ति पहिलो महिना होस्। हरेक परिवारले एक वर्षको, कुनै खोट नभएको एउटा थुमा लिनू।'],
    ['If a family is too small for a whole lamb, let it share with the neighbours.', 'एउटा परिवार पूरा थुमाका निम्ति सानो छ भने, छिमेकीहरूसँग बाँडोस्।'],
    ['lord', 'Kill it at twilight on the fourteenth day, and put some of its blood on the two doorposts and the beam above.', 'चौधौँ दिनको साँझमा त्यसलाई मार्नू, र त्यसको केही रगत ढोकाका दुवै चौकोस र माथिल्लो भागमा लगाउनू।'],
    ['lord', 'Roast it over the fire, and eat it with bitter herbs and bread without yeast. Leave none of it until the morning.', 'त्यसलाई आगोमा पोलेर तीतो सागपात र अखमिरी रोटीसँग खाओ। बिहानसम्म केही बाँकी नराख।'],
    ['lord', 'Eat it that night, in haste, with your sandals on your feet and your staff in your hand. It is the LORD\'s Passover. When I see the blood, I will pass over you.', 'त्यही रात, खुट्टामा जुत्ता लगाएर र हातमा लट्ठी लिएर हतारसँग त्यो खानू। यो परमप्रभुको निस्तार हो। रगत देखेर म तिमीहरूलाई छोडेर जानेछु।']]);
  scene('12:14-28', 'room', { light: 'night>night', props: 'table@40 lamp@-180,y=560 bread@20,y=632', cast: 'old@-90 man1@-20,nod woman1@130 boy@190 girl@240 moses@-170' }, [
    ['lord', 'Keep this day for ever. For seven days eat bread without yeast, for on this day I brought you out of Egypt.', 'यो दिन सदासर्वदा मनाउनू। सात दिन खमिर नभएको रोटी खानू, किनकि यही दिन मैले तिमीहरूलाई मिश्रबाट बाहिर ल्याएँ।'],
    ['Moses called the elders. "Take a bunch of hyssop, dip it in the blood, and touch it to the doorposts. And let no one go out of the door until morning."', 'मोशाले धर्मगुरुहरूलाई बोलाए। "हिसपको मुट्ठो लेओ, रगतमा चोप, र ढोकाका चौकोसमा लगाओ। अनि बिहानसम्म कोही ढोकाबाहिर नजाओस्।"'],
    ['moses', 'When your children ask you, "What does this mean?", tell them: It is the sacrifice of the LORD\'s Passover, who passed over our houses in Egypt.', 'तिमीहरूका सन्तानले "यसको अर्थ के हो?" भनी सोध्दा यसो भन्नू: यो परमप्रभुको निस्तारको बलि हो, जसले मिश्रमा हाम्रा घरहरूलाई छोडेर जानुभयो।'],
    ['The people bowed down, and went, and did as the LORD had said.', 'मानिसहरूले दण्डवत् गरे, र गएर परमप्रभुले भन्नुभएझैँ गरे।']]);
  scene('12:29-36', 'pharaohs', { light: 'void>dark', props: 'throne@240 lamp@-160,y=560', cast: 'pharaoh@130,sad moses@-60,in=2 aaron@-130,in=2 queen@210,sad' }, [
    ['At midnight the LORD struck every firstborn in Egypt. There was a great cry, for there was not one house without its dead.', 'मध्यरातमा परमप्रभुले मिश्रका सबै जेठालाई प्रहार गर्नुभयो। ठूलो रुवाबासी भयो, किनकि कोही नमरेको एउटै घर थिएन।'],
    ['From Pharaoh\'s firstborn to the firstborn of the prisoner in the dungeon, and of the cattle too.', 'फारोको जेठो छोरादेखि झ्यालखानाको कैदीको जेठो छोरासम्म, र गाईवस्तुका पनि।'],
    ['pharaoh', 'Get up! Leave my people, you and all Israel. Take your flocks and your herds, and go. And bless me also.', 'उठ! तिमीहरू र सबै इस्राएलीहरू मेरा मानिसहरूलाई छोडेर जाओ। आफ्ना भेडाबाख्रा र गाईबस्तु पनि लैजाओ। अनि मलाई पनि आशिष् देओ।'],
    ['The Egyptians hurried them out of the land. "Go, or we will all be dead."', 'मिश्रीहरूले तिनीहरूलाई हतारिएर देशबाट पठाए। "जाओ, नत्र हामी सबै मर्नेछौँ।"']]);
  scene('12:37-51', 'egypt', { light: 'dark>dawn', props: 'cart@60,mv=0>3:-260 donkey@320,n=2,mv=0>3:0 sheep@-330,n=6,mv=0>3:-620', cast: 'moses@-180,mv=0>3:-420 man1@-60,mv=0>3:-330 woman1@130,mv=0>3:-130 boy@180,mv=0>3:-80 woman2@240,holds=baby:1,mv=0>3:-20 man2@400,mv=0>3:140 old@460,mv=0>3:200' }, [
    ['So Israel set out, about six hundred thousand men on foot, besides women and children, and many others with them.', 'यसरी इस्राएल हिँड्यो: स्त्री र केटाकेटीबाहेक पैदल हिँड्ने करिब छ लाख पुरुष, र तिनीहरूसँग अरू धेरै मानिस।'],
    ['They had been in Egypt four hundred and thirty years, and they left in a single night, with their dough not yet risen.', 'तिनीहरू चार सय तीस वर्ष मिश्रमा बसेका थिए, र एकै रातमा निस्के, पिठो फुल्न पनि नपाउँदै।'],
    ['It is a night to be kept, by all Israel, for all time. And any stranger who joins them may keep it too, under the same law.', 'यो रात सबै इस्राएलले पुस्तौँपुस्तासम्म मनाउने रात हो। तिनीहरूसँग मिल्ने परदेशीले पनि एउटै नियमअनुसार यो मनाउन सक्छ।']]);
  scene('13:1-16', 'road', { light: 'dawn>day', props: 'lamb@150,n=2,y=712', cast: 'moses@-60 man1@70,nod boy@20,nod woman1@210,holds=baby:1' }, [
    ['lord', 'Every firstborn belongs to me.', 'हरेक जेठो मेरो हो।'],
    ['Tell your son on that day: I do this because of what the LORD did for me when I came out of Egypt.', 'त्यस दिन आफ्नो छोरालाई भन: म मिश्रबाट निस्कँदा परमप्रभुले मेरो निम्ति गर्नुभएको कामको कारण म यो गर्छु।'],
    ['Let it be like a sign on your hand, and a reminder between your eyes.', 'यो तिमीहरूको हातमा चिन्हझैँ, र आँखाको बीचमा सम्झनाझैँ होस्।'],
    ['moses', 'Remember this day. When your son asks why, say: With a strong hand the LORD brought us out of Egypt, out of the house of slavery.', 'यो दिन सम्झनू। तिम्रो छोरोले किन भनी सोध्दा यसो भन्नू: परमप्रभुले बलियो हातले हामीलाई मिश्रबाट, दासत्वको घरबाट बाहिर ल्याउनुभयो।']]);
  scene('13:17-22', 'wild', { light: 'day>night', props: 'cloudpillar@220,out=2.3,s=.9 firepillar@220,in=2.3,s=.9 chest@-60,s=.7 crowd@-320,kind=folk,n=16', cast: 'moses@60 man1@-110 man2@-10' }, [
    ['God did not lead them by the short road. They carried the bones of Joseph with them, as his brothers had sworn.', 'परमेश्वरले तिनीहरूलाई छोटो बाटोबाट लैजानुभएन। योसेफका दाजुभाइले शपथ खाएझैँ तिनीहरूले योसेफका हड्डी साथै लगे।'],
    ['"If they meet war, they may change their minds and turn back to Egypt." So he led them round by the desert, toward the sea.', '"युद्ध आइपर्यो भने तिनीहरूले मन बदलेर मिश्रतिर फर्कन सक्छन्।" त्यसैले उहाँले तिनीहरूलाई मरुभूमिको बाटो घुमाएर समुद्रतिर लैजानुभयो।'],
    ['The LORD went ahead of them, in a pillar of cloud by day and a pillar of fire by night, to show them the way.', 'बाटो देखाउन परमप्रभु दिनमा बादलको खामो र रातमा आगोको खामोमा तिनीहरूको अघि-अघि जानुभयो।'], .7]);
  const walls = (k, t, a = 1) => { const u = a; if(u <= 0) return; for(const d of [-1, 1]){ const x0 = d*lerp(20, 250, u), x1 = d*900; c.fillStyle = vgrad([[0, '#8FD4E8'], [1, '#2E7EAC']], 380, 740); c.beginPath(); c.moveTo(x1, 760); c.lineTo(x1, 420); for(let i=0;i<=10;i++) c.lineTo(lerp(x1, x0, i/10), 420 + Math.sin(t*1.6 + i*1.3)*10 - Math.sin(i/10*Math.PI)*24); c.quadraticCurveTo(x0 - d*26, 560, x0 + d*44, 760); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; for(let i=0;i<7;i++){ const x = lerp(x0 + d*40, x1, i/7); c.beginPath(); c.moveTo(x, 440); c.quadraticCurveTo(x + d*20 + Math.sin(t + i)*8, 580, x + d*6, 740); c.stroke(); } } };
  scene('14:1-14', 'shore', { light: 'gold>dusk', props: 'crowd@-200,kind=folk,n=18,y=690 dust@-420,in=1', cast: ' moses@100,up=0 man1@-40,sad woman1@-100,sad boy@20,sad' }, [
    ['They camped beside the sea. And Pharaoh said, What have we done? He took six hundred of his best chariots, and all his army, and went after them.', 'तिनीहरूले समुद्रको छेउमा पाल टाँगे। अनि फारोले भने, हामीले यो के गर्यौँ? उनले छ सय असल रथ र सारा सेना लिएर तिनीहरूलाई पछ्याए।'],
    ['folk', 'Were there no graves in Egypt, that you brought us out here to die?', 'मिश्रमा चिहान थिएनन्, र हामीलाई यहाँ मर्न ल्याउनुभयो?'],
    ['They lifted their eyes, and there were the Egyptians, marching after them. They were terrified.', 'तिनीहरूले आँखा उठाए, र मिश्रीहरू आफ्नो पछि-पछि आइरहेका थिए। तिनीहरू साह्रै डराए।'],
    ['folk', 'We told you to leave us alone! It is better to be slaves than to die in the desert.', 'हामीलाई छोडिदिनुहोस् भनी हामीले भनेका थियौँ! मरुभूमिमा मर्नुभन्दा दास हुनु नै असल हो।'],
    ['moses', 'Do not be afraid. Stand still, and see how the LORD saves you today. The LORD will fight for you, and you have only to be quiet.', 'नडराओ। स्थिर रहो, र आज परमप्रभुले तिमीहरूलाई कसरी बचाउनुहुन्छ, हेर। परमप्रभु तिमीहरूको निम्ति लड्नुहुनेछ, र तिमीहरू चुपचाप मात्र बस।']]);
  scene('14:15-22', 'shore', { light: 'dusk>night', props: 'cloudpillar@-430,s=.9 glory@0,in=1,h=300', back: (k, t) => walls(k, t, seg(k, 1, 2)), cast: 'moses@-60,up' }, [
    ['lord', 'Why do you cry to me? Tell the people to go forward. Lift up your staff, and stretch out your hand over the sea.', 'तँ मसँग किन पुकार्छस्? मानिसहरूलाई अगाडि बढ्न भन्। तेरो लट्ठी उठा, र समुद्रमाथि आफ्नो हात पसार्।'],
    ['The pillar of cloud moved behind them, and stood between the two camps all night. And the LORD drove the sea back with a strong east wind.', 'बादलको खामो तिनीहरूको पछाडि सर्यो, र रातभरि दुई छाउनीको बीचमा रह्यो। अनि परमप्रभुले बलियो पूर्वीय बतासले समुद्रलाई पछि हटाउनुभयो।'],
    ['The waters were divided, and the children of Israel went into the sea on dry ground, with a wall of water on their right and on their left.', 'पानी दुई भाग भयो, र इस्राएलीहरू दाहिने र देब्रे पानीको पर्खाल भई ओभानो भूमिमा समुद्रभित्र पसे।']]);
  scene('14:22-25', 'shore', { light: 'night>dusk', back: (k, t) => { c.fillStyle = '#E8CE96'; c.fillRect(-900, 620, 1800, 300); walls(k, t, 1); }, props: 'chariot@-420,mv=1>3.6:-120,s=.8,in=1 firepillar@0,in=1.6,s=.7,y=640', cast: 'moses@160,mv=0>1:330,out=1.2 man1@60,mv=0>1:260,out=1.2 woman1@0,mv=0>1:200,out=1.2 boy@-50,mv=0>1:150,out=1.2 old@-110,mv=0>1:100,out=1.2 egyptian@-330,in=1,mv=1>3.6:-30,mad egyptian@-270,id=e2,in=1,mv=1>3.6:40,mad' }, [
    ['All night long they walked through the middle of the sea.', 'रातभरि तिनीहरू समुद्रको बीचबाट हिँडे।'],
    ['The Egyptians followed them in. Toward morning the LORD looked down from the pillar of fire, and threw them into confusion. Their chariot wheels stuck fast.', 'मिश्रीहरूले तिनीहरूलाई पछ्याए। बिहानीपख परमप्रभुले आगोको खामोबाट हेर्नुभयो, र तिनीहरूलाई गडबडीमा पार्नुभयो। तिनीहरूका रथका पाङ्ग्रा अड्किए।'],
    ['"Let us run from Israel!" they cried. "The LORD is fighting for them."', '"इस्राएलबाट भागौँ!" तिनीहरू कराए। "परमप्रभु तिनीहरूका निम्ति लड्दै हुनुहुन्छ।"']]);
  scene('14:26-31', 'shore', { light: 'dusk>dawn', back: (k, t) => walls(k, t, 1 - seg(k, 0.3, 2.2)), props: '', cast: 'moses@60,y=690,up' }, [
    ['Moses stretched out his hand again, and at daybreak the sea came back. The water covered the chariots and the horsemen, and not one of them was left.', 'मोशाले फेरि आफ्नो हात पसारे, र उज्यालो हुँदा समुद्र फर्केर आयो। पानीले रथ र घोडचढीहरूलाई ढाक्यो, र तिनीहरूमध्ये एक जना पनि बाँकी रहेन।'],
    ['But Israel had walked through the sea on dry ground.', 'तर इस्राएल समुद्रको बीचबाट सुक्खा भूमिमा हिँडेका थिए।'],
    ['That day the LORD saved Israel. The people saw it, and they believed in the LORD, and in his servant Moses.', 'त्यस दिन परमप्रभुले इस्राएललाई बचाउनुभयो। मानिसहरूले त्यो देखे, र परमप्रभु र उहाँका सेवक मोशामाथि विश्वास गरे।']]);
  scene('15:1-21', 'shore', { light: 'dawn>gold', props: 'crowd@-330,kind=folk,n=12', cast: 'moses@-120,up miriam@30,up woman1@100,up woman4@160,up girl@210,up man1@-190,up' }, [
    ['Then Moses and the children of Israel sang.', 'तब मोशा र इस्राएलीहरूले गीत गाए।'],
    ['moses', 'The LORD is my strength and my song. He has become my salvation. Who is like you among the gods, glorious in holiness, doing wonders?', 'परमप्रभु मेरो बल र मेरो गीत हुनुहुन्छ। उहाँ मेरो मुक्ति हुनुभएको छ। पवित्रतामा महिमित, अचम्मका काम गर्ने तपाईंजस्तो को छ र?'],
    ['moses', 'The enemy said, "I will chase, I will catch them, I will share out the spoil." You blew with your breath, and the sea covered them.', 'शत्रुले भन्यो, "म खेद्नेछु, म पक्रनेछु, म लूटको माल बाँड्नेछु।" तपाईंले सास फुक्नुभयो, र समुद्रले तिनीहरूलाई ढाक्यो।'],
    ['moses', 'In your love you lead the people you have saved. The LORD will reign for ever and ever.', 'तपाईंले छुटाउनुभएको जातिलाई तपाईं आफ्नो करुणामा डोर्याउनुहुन्छ। परमप्रभुले सदासर्वदा राज गर्नुहुनेछ।'],
    ['Miriam the prophetess, Aaron\'s sister, took a tambourine, and all the women went out after her, dancing.', 'हारूनकी दिदी अगमवादिनी मिरियमले खैँजडी लिइन्, र सबै स्त्री नाच्दै उनको पछि लागे।'],
    ['miriam', 'Sing to the LORD, for he has triumphed gloriously!', 'परमप्रभुको निम्ति गाओ, किनकि उहाँ गौरवसाथ विजयी हुनुभएको छ!'], .7]);
});

part('Bread from the sky', 'आकाशबाट रोटी', () => {
  scene('15:22-27', 'wild', { light: 'noon>gold', props: 'well@60,out=2.9 palm@-300,in=2.9 palm@-200,in=3,s=1.1 palm@260,in=3 palm@340,in=3.1,s=1.1', cast: 'moses@-40 man1@130,sad,out=2.9 woman1@190,sad,out=2.9 folk@130,id=f2,in=3 boy@60,in=3' }, [
    ['They walked three days in the desert without water. At Marah the water was too bitter to drink.', 'तिनीहरू उजाड-स्थानमा पानीविना तीन दिन हिँडे। मारामा पानी यति तितो थियो कि पिउनै सकेनन्।'],
    ['The LORD showed Moses a piece of wood. He threw it into the water, and the water became sweet.', 'परमप्रभुले मोशालाई एउटा काठ देखाउनुभयो। उनले त्यो पानीमा फाले, र पानी मिठो भयो।'],
    ['"If you listen to my voice," said the LORD, "I will put none of the diseases of Egypt on you. I am the LORD who heals you."', '"तिमीहरूले मेरो सोर सुन्यौ भने," परमप्रभुले भन्नुभयो, "मिश्रका कुनै रोग म तिमीहरूमाथि ल्याउनेछैनँ। तिमीहरूलाई निको पार्ने परमप्रभु म हुँ।"'],
    ['Then they came to Elim, where there were twelve springs and seventy palm trees.', 'त्यसपछि तिनीहरू एलीममा आइपुगे, जहाँ बाह्र पानीका मूल र सत्तरी खजुरका रुख थिए।']]);
  scene('16:1-12', 'israelcamp', { light: 'day>dusk', props: 'quail@0,n=14,in=3.9,y=706 glory@0,h=300,in=1.6', cast: 'moses@-40 aaron@-110 folk@100,sad woman1@160,sad man1@230,mad' }, [
    ['folk', 'In Egypt we sat by pots of meat and ate all the bread we wanted. You have brought us out here to starve.', 'मिश्रमा हामी मासुका भाँडाको छेउमा बस्थ्यौँ, र अघाउन्जेल रोटी खान्थ्यौँ। तपाईंहरूले हामीलाई भोकले मर्न यहाँ ल्याउनुभयो।'],
    ['lord', 'I will rain bread from heaven for you.', 'म तिमीहरूको निम्ति स्वर्गबाट रोटी बर्साउनेछु।'],
    ['moses', 'In the evening you will know that it was the LORD who brought you out. Your grumbling is not against us. It is against him.', 'साँझमा तिमीहरूले थाहा पाउनेछौ, कि तिमीहरूलाई बाहिर ल्याउनुहुने परमप्रभु नै हुनुहुन्छ। तिमीहरूको गनगन हाम्रो विरुद्धमा होइन, उहाँको विरुद्धमा हो।'],
    ['And as Aaron spoke they looked toward the desert, and the glory of the LORD appeared in the cloud.', 'अनि हारून बोल्दै गर्दा तिनीहरूले मरुभूमितिर हेरे, र बादलमा परमप्रभुको महिमा देखियो।'],
    ['That evening quails came up and covered the camp.', 'त्यस साँझ बट्टाईहरू आएर छाउनी ढाके।']]);
  scene('16:13-36', 'israelcamp', { light: 'dawn>gold', front: (k, t) => { const R = rng(6); c.fillStyle = 'rgba(255,253,244,.95)'; for(let i=0;i<150;i++){ c.beginPath(); c.ellipse((R() - .5)*1100, 690 + R()*110, 4, 2.4, 0, 0, TAU); c.fill(); } }, props: 'basket@20,y=716 jar@-180,in=4.9,y=712', cast: 'moses@-60 folk@80,nod woman1@140,kneel boy@190 girl@240,kneel' }, [
    ['In the morning, when the dew was gone, there lay on the ground something thin and white, like frost.', 'बिहान शीत सुकेपछि भूमिमा तुसारोजस्तो पातलो र सेतो कुरा थियो।'],
    ['folk', 'What is it?', 'यो के हो?'],
    ['moses', 'It is the bread the LORD has given you. Gather only what you need for today.', 'यो परमप्रभुले तिमीहरूलाई दिनुभएको रोटी हो। आजको निम्ति चाहिने जति मात्र बटुल।'],
    ['They measured it out. Whoever had gathered much had nothing over, and whoever had gathered little had enough.', 'तिनीहरूले नापे। धेरै बटुल्नेको बढी भएन, र थोरै बटुल्नेलाई पुग्यो।'],
    ['Some kept it overnight, and it was full of worms. But on the sixth day they gathered twice as much, and it stayed good, so that they could rest on the seventh.', 'कसैले राति राखे, र त्यसमा कीरा परे। तर छैटौँ दिनमा तिनीहरूले दोब्बर बटुले, र त्यो बिग्रिएन, ताकि सातौँ दिनमा विश्राम गर्न सकून्।'],
    ['They called it manna. It tasted like wafers with honey. They ate it for forty years, until they came to the land of Canaan.', 'तिनीहरूले त्यसलाई मन्न भने। त्यसको स्वाद महमा बनाइएको बाबरजस्तो थियो। कनान देशमा नआइपुगेसम्म चालीस वर्ष तिनीहरूले त्यही खाए।'],
    ['A jar of it was kept, so that their children\'s children could see the bread they ate in the desert.', 'नाति-पनातिहरूले मरुभूमिमा खाएको रोटी देखून् भनी एउटा भाँडोमा त्यो राखियो।']]);
  scene('17:1-7', 'rocks', { light: 'noon>day', props: 'rock@90,s=1.4,out=2.7 rock@90,s=1.4,water=1,in=2.7', cast: 'moses@-40,up=0 folk@-180,mad,out=3 man1@-240,mad woman1@220,in=3,kneel old@-110' }, [
    ['folk', 'Give us water to drink!', 'हामीलाई पिउने पानी दिनुहोस्!'],
    ['moses', 'What am I to do with these people? They are almost ready to stone me.', 'यी मानिसहरूलाई म के गरूँ? तिनीहरू मलाई ढुङ्गाले हान्न लागेका छन्।'],
    ['lord', 'Strike the rock with your staff, and water will come out of it.', 'आफ्नो लट्ठीले चट्टानमा हिर्का, र त्यसबाट पानी निस्कनेछ।'],
    ['Moses struck it before the elders, and the people drank. He called the place Massah and Meribah, testing and quarrel, for they had asked, "Is the LORD among us, or not?"', 'मोशाले धर्मगुरुहरूको सामु त्यसलाई हिर्काए, र मानिसहरूले पिए। उनले त्यस ठाउँको नाउँ मस्सा र मेरीबा, अर्थात् जाँच र झगडा, राखे, किनकि तिनीहरूले "परमप्रभु हाम्रा बीचमा हुनुहुन्छ कि हुनुहुन्न?" भनी सोधेका थिए।']]);
  scene('17:8-16', 'battle', { light: 'day>dusk', enemy: 'host', us: 'israel', props: ' rock@0,s=1.6,y=690 altar@300,in=4,s=.7,fire=1', cast: 'moses@0,y=500,z=250,up aaron@-52,y=530,z=250,in=2.2 hur@52,y=530,z=250,in=2.2 joshua@-250' }, [
    ['Then Amalek came and attacked them. Joshua fought in the valley, and Moses stood on the hill with the staff of God.', 'त्यसपछि अमालेकीहरूले आएर तिनीहरूलाई आक्रमण गरे। यहोशू बेसीमा लडे, र मोशा परमेश्वरको लट्ठी लिएर पहाडमा उभिए।'],
    ['It was Joshua\'s first battle. Moses had chosen him to lead the men.', 'यो यहोशूको पहिलो लडाइँ थियो। मोशाले उनलाई मानिसहरूको अगुवाइ गर्न चुनेका थिए।'],
    ['While he held up his hands, Israel was winning. When he let them fall, Amalek was winning. So Aaron and Hur held up his hands, one on each side, until the sun went down.', 'उनले हात उठाउन्जेल इस्राएल जित्थ्यो। हात तल झर्दा अमालेक जित्थ्यो। त्यसैले हारून र हूरले दुवैतिरबाट उनका हात थामिरहे, घाम नअस्ताएसम्म।'],
    ['Joshua won the battle. Moses built an altar, and named it The LORD Is My Banner.', 'यहोशूले युद्ध जिते। मोशाले एउटा वेदी बनाए, र त्यसको नाउँ "परमप्रभु मेरो झण्डा हुनुहुन्छ" राखे।'], .6]);
  scene('18:1-12', 'israelcamp', { light: 'day>gold', props: 'tent@-330,s=1', cast: 'moses@-60,bow=0 jethro@30 zipporah@110 boy@160 boy@200,id=b2,s=.58' }, [
    ['Jethro came to Moses in the desert, and brought him his wife Zipporah and his two sons.', 'यित्रो मोशाकी पत्नी सिप्पोरा र उनका दुई छोरालाई लिएर उजाड-स्थानमा मोशाकहाँ आए।'],
    ['Moses went out to meet him, bowed and kissed him. In the tent he told him everything: Pharaoh, and the sea, and the hard road.', 'मोशा उनलाई भेट्न निस्के, दण्डवत् गरे र चुम्बन गरे। पालमा उनले सबै कुरा सुनाए: फारो, समुद्र र कठिन बाटो।'],
    ['jethro', 'Now I know that the LORD is greater than all gods.', 'अब म जान्दछु, परमप्रभु सबै देवताभन्दा महान् हुनुहुन्छ।'],
    ['Jethro offered a sacrifice, and Aaron and all the elders ate bread with him before God.', 'यित्रोले बलि चढाए, र हारून र सबै धर्मगुरुले परमेश्वरको सामु उनीसँग रोटी खाए।']]);
  scene('18:13-27', 'israelcamp', { light: 'noon>dusk', props: 'crowd@330,kind=folk,n=16', cast: 'moses@-20,sit,sad jethro@-110 folk@80 woman1@140' }, [
    ['The next day Moses sat as judge, and the people stood around him from morning until evening.', 'भोलिपल्ट मोशा न्याय गर्न बसे, र मानिसहरू बिहानदेखि साँझसम्म उनको वरिपरि उभिए।'],
    ['jethro', 'Why do you sit here alone, with all these people standing round you?', 'तिमी यहाँ एक्लै किन बस्छौ, यी सबै मानिस वरिपरि उभिएका छन्?'],
    ['jethro', 'What you are doing is not good. You will wear yourself out. Choose able, honest men to judge the small matters, and let them bring you only the hard ones.', 'तिमीले गरिरहेको काम ठिक छैन। तिमी आफैँ थाक्नेछौ। साना कुराको न्याय गर्न योग्य र इमानदार मानिसहरू छान, र कठिन मुद्दा मात्र तिमीकहाँ ल्याऊन्।'],
    ['Moses listened to his father-in-law, and did all that he said.', 'मोशाले आफ्ना ससुराको कुरा माने, र उनले भनेझैँ सबै गरे।']]);
});

part('The mountain on fire', 'आगोको पर्वत', () => {
  scene('19:1-15', 'sinai', { light: 'dawn>gold', props: 'tent@-420,s=.8 tent@430,s=.8 crowd@-260,kind=folk,n=14', cast: 'moses@40,up' }, [
    ['In the third month they came to the desert of Sinai, and camped before the mountain. Moses went up to God.', 'तेस्रो महिनामा तिनीहरू सीनैको उजाड-स्थानमा आइपुगे, र पर्वतको सामु पाल टाँगे। मोशा परमेश्वरकहाँ उक्ले।'],
    ['lord', 'You have seen how I carried you on eagles\' wings, and brought you to myself. If you keep my covenant, you will be my own treasure, a kingdom of priests and a holy nation.', 'मैले तिमीहरूलाई गरुडका पखेटामा बोकेर मकहाँ ल्याएको तिमीहरूले देखेका छौ। तिमीहरूले मेरो करार पालन गर्यौ भने तिमीहरू मेरो निज धन, पुजारीहरूको राज्य र पवित्र जाति हुनेछौ।'],
    ['He was to tell them to wash their clothes and be ready for the third day. No one might touch the mountain, man or beast.', 'उनले तिनीहरूलाई लुगा धुन र तेस्रो दिनका निम्ति तयार हुन भन्नुपर्ने थियो। मानिस होस् वा पशु, कसैले पर्वतलाई छुनु हुँदैनथ्यो।'],
    ['The people answered with one voice: "All that the LORD has said we will do."', 'मानिसहरूले एकै स्वरमा जवाफ दिए: "परमप्रभुले भन्नुभएको सबै कुरा हामी गर्नेछौँ।"']]);
  scene('19:16-25', 'sinai', { light: 'dark>dark', mfire: 1, mcloud: 1, props: 'lightning@-200 lightning@220 crowd@-300,kind=folk,n=16', cast: 'moses@60,up aaron@-10,sad' }, [
    ['On the third day there was thunder and lightning, and a thick cloud on the mountain, and the sound of a trumpet, very loud. All the people trembled.', 'तेस्रो दिनमा मेघ गर्ज्यो, बिजुली चम्क्यो, पर्वतमाथि बाक्लो बादल लाग्यो, र तुरहीको ठूलो आवाज आयो। सबै मानिस थरथर काँपे।'],
    ['The mountain smoked like a furnace, for the LORD had come down on it in fire. Moses spoke, and God answered him.', 'पर्वत भट्टीझैँ धुवाँयो, किनकि परमप्रभु आगोमा त्यसमाथि ओर्लनुभएको थियो। मोशाले बोले, र परमेश्वरले उनलाई जवाफ दिनुभयो।'],
    ['lord', 'Go down and warn the people not to push through to look, or many of them will fall.', 'तल गएर मानिसहरूलाई चेतावनी दे, तिनीहरू हेर्न घचेटेर नआऊन्, नत्र तिनीहरूमध्ये धेरै ढल्नेछन्।']]);
  scene('20:1-17', 'sinai', { light: 'dark>gold', mfire: 1, mcloud: 1, props: 'tablets@0,y=560,s=2.2,in=0.8', cast: [] }, [
    ['lord', 'I am the LORD your God, who brought you out of the house of slavery. You shall have no other gods before me.', 'म परमप्रभु तिमीहरूका परमेश्वर हुँ, जसले तिमीहरूलाई दासत्वको घरबाट निकालेर ल्यायो। मेरो अघि अरू कुनै देवी-देवता नमान्नू।'],
    ['lord', 'You shall not make an idol, or bow down to one. You shall not misuse the name of the LORD your God.', 'आफ्नो निम्ति कुनै मूर्ति नबनाउनू, र त्यसको अघि ननिहुरनू। परमप्रभु तिमीहरूका परमेश्वरको नाउँ व्यर्थमा नलिनू।'],
    ['lord', 'I show love to thousands of generations of those who love me and keep my commands.', 'मलाई प्रेम गर्ने र मेरा आज्ञा पालन गर्नेहरूका हजारौँ पुस्तालाई म प्रेम देखाउँछु।'],
    ['lord', 'Remember the Sabbath day, to keep it holy. Six days you will work, but the seventh is a day of rest, for you, your servants and your animals.', 'शबाथ दिनलाई पवित्र राख्न सम्झनू। छ दिन काम गर्नू, तर सातौँ दिन तिमीहरू, तिमीहरूका सेवक र तिमीहरूका पशुको विश्रामको दिन हो।'],
    ['lord', 'For in six days the LORD made heaven and earth and the sea, and rested on the seventh.', 'किनभने छ दिनमा परमप्रभुले आकाश, पृथ्वी र समुद्र बनाउनुभयो, र सातौँ दिनमा विश्राम गर्नुभयो।'],
    ['lord', 'Honour your father and your mother, so that your days may be long in the land.', 'आफ्ना बुबा र आमालाई आदर गर्नू, ताकि देशमा तिमीहरूको आयु लामो होस्।'],
    ['lord', 'You shall not murder. You shall not commit adultery. You shall not steal.', 'हत्या नगर्नू। व्यभिचार नगर्नू। चोरी नगर्नू।'],
    ['lord', 'You shall not lie about your neighbour. You shall not long for your neighbour\'s house, or wife, or anything that is his.', 'आफ्नो छिमेकीको विरुद्धमा झुटो साक्षी नदिनू। आफ्नो छिमेकीको घर, पत्नी वा उसको कुनै पनि कुराको लोभ नगर्नू।']]);
  scene('20:18-26', 'sinai', { light: 'dark>dusk', mfire: 1, mcloud: 1, props: 'crowd@-300,kind=folk,n=14 altar@250,in=1.9,s=.7', cast: 'folk@-80,sad woman1@-140,sad moses@40,mv=1.4>2.8:220' }, [
    ['folk', 'You speak to us, and we will listen. Do not let God speak to us, or we will die.', 'तपाईं नै हामीसँग बोल्नुहोस्, र हामी सुन्नेछौँ। परमेश्वर हामीसँग नबोलून्, नत्र हामी मर्नेछौँ।'],
    ['moses', 'Do not be afraid. God has come to test you, so that you may not sin.', 'नडराओ। तिमीहरूले पाप नगर भनेर परमेश्वर तिमीहरूलाई जाँच्न आउनुभएको हो।'],
    ['The people stood far off, and Moses went up to the thick darkness where God was.', 'मानिसहरू टाढै उभिए, र मोशा परमेश्वर हुनुभएको घोर अन्धकारको नजिक गए।'],
    ['lord', 'Make me an altar of earth. If you build it of stone, use no cut stones, for if you lift a tool on them you spoil them.', 'मेरो निम्ति माटोको वेदी बना। ढुङ्गाको बनाइस् भने काटेका ढुङ्गा नचला, किनभने त्यसमाथि औजार उठाइस् भने तैँले त्यसलाई बिगार्छस्।'], .6]);
});

part('Laws for a free people', 'स्वतन्त्र जातिका नियम', () => {
  scene('21:1-11', 'israelcamp', { light: 'day>day', cast: 'moses@-60 servant@60 man4@140 maid@210' }, [
    ['These are the laws that God gave Moses for daily life. A Hebrew slave shall serve six years, and in the seventh he goes free, without paying anything.', 'दैनिक जीवनको निम्ति परमेश्वरले मोशालाई दिनुभएका नियम यिनै हुन्। हिब्रू दासले छ वर्ष सेवा गर्नू, र सातौँ वर्षमा केही नतिरी स्वतन्त्र हुनू।'],
    ['If he loved his master and would not leave, he could stay for life. The law took slavery as it found it, and set limits on it. Today no one should own another person, and many readers find the road to that here: a God who sets slaves free.', 'उसले मालिकलाई प्रेम गरेर छोड्न चाहेन भने, ऊ जीवनभरि बस्न सक्थ्यो। व्यवस्थाले त्यस समयको दासत्वलाई मान्यो, र त्यसमा सीमा राख्यो। आज कोही कसैको मालिक हुनु हुँदैन, र धेरै पाठकले त्यसको बाटो यहीँ भेट्छन्: दासहरूलाई छुटाउनुहुने परमेश्वर।'],
    ['A daughter sold as a servant had rights too. If she was not given food, clothing and a wife\'s place, she went free.', 'कमारी हुन बेचिएकी छोरीको पनि हक थियो। उसलाई खाना, लुगा र पत्नीको स्थान दिइएन भने ऊ स्वतन्त्र हुन्थी।']]);
  scene('21:12-36', 'gate', { light: 'day>dusk', props: 'ox@250 pit@-230,s=.7', cast: 'elder@-60 man1@40,mad man2@110,sad' }, [
    ['Whoever murders, or steals a man to sell him, must die. Whoever strikes or curses his father or mother must die.', 'हत्या गर्ने, वा मानिसलाई बेच्न अपहरण गर्ने मारिनुपर्छ। बाबु वा आमालाई पिट्ने वा सराप्ने मारिनुपर्छ।'],
    ['But someone who killed by accident could run to a place that God would choose, and be safe there.', 'तर नजानी मार्नेचाहिँ परमेश्वरले छान्नुहुने ठाउँमा भागेर सुरक्षित रहन सक्थ्यो।'],
    ['If two men fight, and one is hurt, the other must pay for the days he cannot work, and see that he is healed.', 'दुई जना लडेर एक जनालाई चोट लाग्यो भने, अर्कोले उसले काम गर्न नसकेका दिनको ज्याला तिर्नुपर्छ, र उसलाई निको पार्नुपर्छ।'],
    ['If there is harm, the payment is life for life, eye for eye, tooth for tooth, and no more.', 'हानि भयो भने बदला ज्यानको सट्टा ज्यान, आँखाको सट्टा आँखा, दाँतको सट्टा दाँत हो, त्योभन्दा बढी होइन।'],
    ['If a master knocks out a slave\'s eye, or even a tooth, the slave goes free because of it.', 'मालिकले दासको आँखा, वा दाँत मात्रै फुटाल्यो भने पनि, त्यसको बदला दास स्वतन्त्र हुन्छ।'],
    ['If a man\'s ox gores someone, or someone falls into a pit he left open, the owner must answer for it.', 'कसैको गोरुले अरूलाई हान्यो, वा उसले खुला छोडेको खाडलमा कोही पर्यो भने त्यसको मालिक जिम्मेवार हुन्छ।'],
    ['If the ox was known to gore, and the owner did not shut it in, he is to blame for the death.', 'गोरुले हान्छ भनी थाहा हुँदाहुँदै मालिकले थुनेन भने, मृत्युको दोषी ऊ नै हो।']]);
  scene('22:1-20', 'farm', { light: 'day>gold', props: 'sheep@180,n=3 fire@-330,s=.6', cast: 'man5@90,nod man1@-20 elder@-100' }, [
    ['A thief must pay back two, four or five times what he took. If a fire or an animal spoils another man\'s field, he must make it good.', 'चोरले आफूले लिएको दोब्बर, चार गुणा वा पाँच गुणा तिर्नुपर्छ। कसैको आगो वा पशुले अर्काको खेत बिगार्यो भने उसले क्षतिपूर्ति दिनुपर्छ।'],
    ['If a thief is killed breaking in at night, no one is guilty. But if the sun has risen, it is murder. Even a thief\'s life counts.', 'राति घर फोर्दा चोर मारियो भने, कोही दोषी हुँदैन। तर घाम झुल्किसकेको छ भने, त्यो हत्या हो। चोरको जीवनको पनि मोल छ।'],
    ['If you look after a neighbour\'s donkey or ox, and it dies and no one saw it, an oath before the LORD will settle it between you.', 'छिमेकीको गधा वा गोरु तिम्रो जिम्मामा हुँदा मर्यो, र कसैले देखेन भने, परमप्रभुको सामु शपथले तिमीहरूको कुरा मिलाउनेछ।'],
    ['There are laws for things lent and things lost, for a man who seduces a girl, and against sorcery and the worship of other gods.', 'सापटी दिएका र हराएका कुरा, केटीलाई फकाउने पुरुष, र टुनामुना र अरू देवताको पूजाको विरुद्धमा पनि नियम छन्।']]);
  scene('22:21-31,23:1-9', 'gate', { light: 'gold>gold', props: 'donkey@260,n=1 basket@-40,y=714', cast: 'woman2@20,sad boy@70,sad man4@-90 elder@150' }, [
    ['lord', 'Do not wrong a stranger, for you were strangers in Egypt. Do not hurt any widow or orphan. If they cry to me, I will hear.', 'परदेशीलाई अन्याय नगर्नू, किनकि तिमीहरू मिश्रमा परदेशी थियौ। कुनै विधवा वा टुहुरोलाई दुःख नदिनू। तिनीहरूले मलाई पुकारे भने म सुन्नेछु।'],
    ['lord', 'If you take a poor man\'s cloak as a pledge, give it back before the sun goes down. It is all he has to sleep in.', 'गरिबको खास्टो बन्धक लियौ भने घाम अस्ताउनुअघि फर्काइदिनू। सुत्दा ओढ्ने उसको त्यही मात्र हो।'],
    ['lord', 'If you lend money to the poor among my people, do not be like a moneylender. Take no interest.', 'मेरा मानिसमध्येका गरिबलाई पैसा सापट दियौ भने, साहुजस्तो नहोओ। ब्याज नलेओ।'],
    ['lord', 'Do not spread a false story, and do not follow a crowd to do wrong. If you meet your enemy\'s ox or donkey going astray, take it back to him. Take no bribe.', 'झुटो हल्ला नफैलाउनू, र भिडको पछि लागेर खराबी नगर्नू। आफ्नो शत्रुको गोरु वा गधा हराएको भेट्यौ भने उसलाई फर्काइदिनू। घूस नलिनू।'],
    ['Do not favour a poor man in court just because he is poor, and do not turn his case aside either. Keep away from every false charge.', 'गरिब भएकै कारण अदालतमा गरिबको पक्ष नलेओ, र उसको मुद्दा बिगार्ने पनि नगर। हरेक झूटा दोषबाट टाढा बस।'],
    ['You know how it feels to be a stranger. You were strangers in Egypt.', 'बिराना हुँदा कस्तो लाग्छ तिमीहरूलाई थाहा छ। तिमीहरू मिश्रमा बिराना थियौ।']]);
  scene('23:10-19', 'farm', { light: 'gold>gold', props: 'sheaf@180,n=3 vine@-320 goat@300,n=2', cast: 'man1@-60 woman4@20 boy@80' }, [
    ['Let the land rest every seventh year, and let the poor eat what grows. Rest on the seventh day.', 'हरेक सातौँ वर्षमा भूमिलाई विश्राम देओ, र त्यसमा जे उम्रिन्छ गरिबले खाऊन्। सातौँ दिनमा विश्राम गर।'],
    ['Let your ox and your donkey rest too, and the slave and the stranger, so that they may get their breath back.', 'तिमीहरूका गोरु र गधाले पनि विश्राम पाऊन्, र दास र बिरानाले पनि, ताकि तिनीहरूले सास फेर्न पाऊन्।'],
    ['Three times a year keep a feast to the LORD: the feast of unleavened bread, the feast of harvest, and the feast at the year\'s end.', 'वर्षमा तीन पटक परमप्रभुको निम्ति चाड मनाओ: अखमिरी रोटीको चाड, कटनीको चाड, र वर्षको अन्त्यमा फसल भित्र्याउने चाड।'],
    ['Bring the best of the first fruits to the house of the LORD. Do not boil a young goat in its mother\'s milk.', 'पहिलो फलको सबैभन्दा राम्रो भाग परमप्रभुको भवनमा ल्याओ। पाठोलाई त्यसकै आमाको दूधमा नपकाओ।']]);
  scene('23:20-33', 'mountain', { light: 'gold>day', props: 'light@160,s=1.3', cast: 'angel@160,fly,y=640 moses@-80,up' }, [
    ['lord', 'I send my angel ahead of you, to guard you on the way. Little by little I will drive out the nations before you. Do not bow to their gods.', 'बाटोमा तिमीहरूको रक्षा गर्न म तिमीहरूको अघि मेरा दूत पठाउँछु। म तिमीहरूको सामुबाट जातिहरूलाई अलि-अलि गरी धपाउनेछु। तिनीहरूका देवतालाई नढोग्नू।'],
    ['lord', 'If you listen to him, I will be an enemy to your enemies. I will bless your bread and your water, and take sickness away from you.', 'तिमीहरूले उनको कुरा सुन्यौ भने, म तिमीहरूका शत्रुको शत्रु हुनेछु। म तिमीहरूको रोटी र पानीमा आशिष दिनेछु, र तिमीहरूबाट रोग हटाउनेछु।'],
    ['lord', 'I will set your borders from the Red Sea to the sea of the Philistines, and from the desert to the great river.', 'म तिमीहरूको सिमाना लाल समुद्रदेखि पलिश्तीहरूको समुद्रसम्म, र मरुभूमिदेखि महानदीसम्म ठहराउनेछु।']]);
  scene('24:1-18', 'sinai', { light: 'dawn>dusk', mfire: 1, mcloud: 1, props: 'altar@-120,s=.8,fire=1,out=4 stones@-250,s=.6', cast: 'moses@0,mv=4.2>5.8:130 joshua@90,in=4,mv=4.2>5.8:200 folk@-200,out=4 old@-60,in=3.1,out=5 aaron@-130,in=3.1,out=5' }, [
    ['Moses wrote down all the words of the LORD. He built an altar with twelve pillars, and sprinkled the blood of the covenant on the people.', 'मोशाले परमप्रभुका सबै वचन लेखे। उनले बाह्र खामोसहित एउटा वेदी बनाए, र मानिसहरूमाथि करारको रगत छर्के।'],
    ['moses', 'This is the blood of the covenant that the LORD has made with you.', 'परमप्रभुले तिमीहरूसँग बाँध्नुभएको करारको रगत यही हो।'],
    ['And they said, "All that the LORD has spoken we will do."', 'अनि तिनीहरूले भने, "परमप्रभुले भन्नुभएको सबै हामी गर्नेछौँ।"'],
    ['Then seventy elders went up, and saw the God of Israel. Under his feet was something like a pavement of sapphire, clear as the sky. They ate and drank, and he did them no harm.', 'त्यसपछि सत्तरी धर्मगुरु उक्ले, र इस्राएलका परमेश्वरलाई देखे। उहाँका पाउमुनि आकाशझैँ सफा नीर पत्थरको छपनीजस्तो थियो। तिनीहरूले खाए र पिए, र उहाँले तिनीहरूलाई हानि गर्नुभएन।'],
    ['Moses went up into the cloud, and was on the mountain forty days and forty nights.', 'मोशा बादलभित्र उक्ले, र चालीस दिन र चालीस रातसम्म पर्वतमा रहे।'],
    ['To the people below, the glory on the mountain top looked like a fire that burns everything.', 'तलका मानिसहरूलाई पर्वतको टुप्पाको महिमा सबै भस्म पार्ने आगोझैँ देखिन्थ्यो।'], .6]);
});

part('A tent for God', 'परमेश्वरका निम्ति पाल', () => {
  scene('25:1-9', 'sinai', { light: 'gold>gold', mcloud: 1, props: 'gold@-160,s=.8 loom@180,s=.9', cast: 'moses@0,up' }, [
    ['lord', 'Let everyone whose heart is willing bring me a gift: gold, silver and bronze, blue and purple and scarlet wool, fine linen, oil, spices and precious stones.', 'राजीखुसीले दिन चाहनेहरू सबैले मलाई भेटी ल्याऊन्: सुन, चाँदी र काँसा, नीलो, बैजनी र रातो ऊन, मसिनो सुती कपडा, तेल, मसला र बहुमूल्य पत्थर।'],
    ['lord', 'Let them make me a holy place, so that I may live among them.', 'तिनीहरूका बीचमा म बसूँ भनेर तिनीहरूले मेरो निम्ति एउटा पवित्रस्थान बनाऊन्।'],
    ['lord', 'Make everything just as I show you on this mountain.', 'यस पर्वतमा मैले तँलाई देखाएझैँ सबै कुरा बना।']]);
  scene('25:10-40', 'holy', { light: 'gold>gold', near: 720, props: 'covenant@0,out=2.8,s=1.1 table@0,in=2.8,out=3.8,s=.7 bread@-20,y=645,in=2.8,out=3.8 menorah@0,in=3.8,s=1.4', cast: [] }, [
    ['lord', 'Make an ark, a chest of acacia wood covered with gold. Inside it you will put the words of the covenant.', 'बबुल काठको एउटा सन्दुक बना, र सुनले मोहोर्। त्यसभित्र करारका वचन राख्नू।'],
    ['lord', 'Put rings of gold on its corners and poles through the rings, and never take the poles out. It must always be ready to move.', 'त्यसका कुनामा सुनका मुन्द्री लगा, र तीबाट डण्डा छिरा, र डण्डा कहिल्यै ननिकाल्। यो सधैँ हिँड्न तयार हुनुपर्छ।'],
    ['lord', 'On its lid make two cherubim of gold, with their wings spread out. There I will meet with you, and speak with you.', 'त्यसको ढकनीमा पखेटा फिँजाएका सुनका दुई करूब बनाउनू। त्यहाँ म तँलाई भेट्नेछु, र तँसँग बोल्नेछु।'],
    ['lord', 'Make a table, and keep holy bread on it always.', 'एउटा टेबुल बनाउनू, र त्यसमा सधैँ पवित्र रोटी राख्नू।'],
    ['lord', 'Make a lampstand of pure gold, with seven lamps, and flowers like almond blossoms.', 'निखुर सुनको एउटा सामदान बनाउनू, जसमा सात दियो र हाडे-बदामका फूलजस्ता फूल होऊन्।']]);
  scene('26:1-37,27:1-21', 'tabernacle', { light: 'day>gold', props: 'altar@-230,s=.9,fire=1', cast: 'moses@60 levite@150' }, [
    ['The tent would have curtains of blue, purple and scarlet, with cherubim woven in, over a frame of golden boards, and coverings of goat hair and skins.', 'पालमा करूबहरू बुनेका नीलो, बैजनी र रातो पर्दा हुनेथिए, सुनका फल्याकको संरचनामाथि, र बाख्राको रौँ र छालाका छाना।'],
    ['Ten curtains, each twenty-eight cubits long, were joined with blue loops and clasps of gold, so that the tent would be one.', 'अट्ठाइस-अट्ठाइस हात लामा दस पर्दा नीला फुर्का र सुनका कुण्डाले जोडिए, ताकि पाल एउटै होस्।'],
    ['Its boards stood in sockets of silver, held by bars of wood covered with gold. It could all be taken down and carried.', 'त्यसका फल्याक चाँदीका आधारमा उभिन्थे, र सुनले मोडेका काठका बारले अडिन्थे। यो सबै भत्काएर बोक्न सकिन्थ्यो।'],
    ['A veil would divide the holy place from the most holy place, where the ark would stand.', 'एउटा पर्दाले पवित्रस्थानलाई महा-पवित्रस्थानबाट छुट्ट्याउनेथियो, जहाँ सन्दुक रहनेथियो।'],
    ['Outside, an altar of bronze and a courtyard with linen walls. And a lamp of pure olive oil, burning from evening to morning.', 'बाहिर काँसाको वेदी र सुती कपडाका भित्ता भएको चोक। अनि साँझदेखि बिहानसम्म बल्ने शुद्ध जैतुनको तेलको बत्ती।'],
    ['The courtyard was a hundred cubits long and fifty wide, with pillars of bronze and hooks of silver, and one wide gate toward the sunrise.', 'चोक सय हात लामो र पचास हात चौडा थियो, काँसाका खम्बा र चाँदीका अङ्कुशे भएको, र घाम झुल्कनेतिर एउटा चौडा ढोका।'],
    ['And the lamp was to be kept burning for all their generations.', 'अनि त्यो बत्ती तिनीहरूका सबै पुस्तासम्म बलिरहनुपर्थ्यो।']]);
  scene('28:1-43,29:1-46', 'tabernacle', { light: 'gold>gold', props: 'altar@-230,s=.9,fire=1 ram@230,y=712', cast: 'aaronp@0 priest@90 priest@150 moses@-90' }, [
    ['Aaron and his sons would be priests. On his breastpiece were twelve stones, with the names of the twelve tribes, so that he would carry them on his heart.', 'हारून र उनका छोराहरू पुजारी हुनेथिए। उनको छाती-पातामा बाह्र कुलका नाउँ भएका बाह्र पत्थर थिए, ताकि उनले तिनीहरूलाई आफ्नो हृदयमा बोकून्।'],
    ['On his shoulders were two onyx stones, six names on one and six on the other.', 'उनका काँधमा दुई गोमेद पत्थर थिए, एउटामा छ नाउँ र अर्कोमा छ।'],
    ['In the breastpiece were the Urim and the Thummim, by which the priests asked God what to do. No one now knows what they looked like.', 'छातीपाताभित्र उरीम र तुम्मीम थिए, जसद्वारा पुजारीहरूले के गर्ने भनी परमेश्वरलाई सोध्थे। ती कस्ता थिए, अहिले कसैलाई थाहा छैन।'],
    ['Little gold bells rang at the hem of his robe, and on his forehead a gold plate said: Holy to the LORD.', 'उनको अलखाको फेरमा सुनका स-साना घण्टी बज्थे, र निधारमा सुनको पाता थियो, जसमा लेखिएको थियो: परमप्रभुको निम्ति पवित्र।'],
    ['For seven days they would be washed, dressed, anointed with oil and made holy. Every morning and every evening a lamb would be offered.', 'सात दिनसम्म तिनीहरूलाई नुहाइ, वस्त्र लगाइ, तेलले अभिषेक गरी पवित्र बनाइनेथियो। हरेक बिहान र हरेक साँझ एउटा थुमा चढाइनेथियो।']]);
  scene('30:1-38', 'holy', { light: 'gold>gold', props: 'goldaltar@-90,s=1.2 menorah@230 jar@80,in=2,y=706', cast: 'aaronp@0,pray' }, [
    ['lord', 'Make a small altar of gold, and let Aaron burn sweet incense on it every morning and every evening.', 'सुनको एउटा सानो वेदी बना, र हारूनले हरेक बिहान र साँझ त्यसमा सुगन्धित धूप बालोस्।'],
    ['No one but the priests might burn it. Once a year Aaron would touch its horns with blood, to make it clean.', 'पुजारीबाहेक कसैले त्यो बाल्नु हुँदैनथ्यो। वर्षमा एक पल्ट हारूनले त्यसका सिङमा रगत लगाएर त्यसलाई शुद्ध पार्थे।'],
    ['Each person gave half a shekel, the rich no more and the poor no less. There was a bronze basin for washing, and a holy oil and incense that no one might copy.', 'हरेक व्यक्तिले आधा शेकेल दिन्थ्यो, धनीले बढी होइन र गरिबले कम होइन। धुनको निम्ति काँसाको बाटा थियो, र कसैले नक्कल गर्न नहुने पवित्र तेल र धूप थिए।'],
    ['The priests must wash their hands and feet in the basin before they came near, or they would die.', 'नजिक आउनुअगि पुजारीहरूले बाटामा आफ्ना हात र खुट्टा धुनैपर्थ्यो, नत्र तिनीहरू मर्थे।'],
    ['The oil was made of myrrh and cinnamon, cane and cassia and olive oil. Whatever it touched was holy.', 'तेल मूर्र, दालचिनी, सुगन्धित बोझो, तेजपात र जैतूनको तेलबाट बनाइन्थ्यो। त्यसले छोएको सबै कुरा पवित्र हुन्थ्यो।']]);
  scene('31:1-18', 'sinai', { light: 'gold>dusk', mcloud: 1, mfire: 1, props: 'tablets@60,in=2,s=1.3,y=640 loom@-230,s=.9,out=1.9 gold@-120,s=.6,out=1.9', cast: 'bezalel@-60,out=1.9 man3@10,out=1.9 moses@0,in=2,up' }, [
    ['lord', 'I have called Bezalel by name, and filled him with the Spirit of God, with skill in gold, silver and bronze, stone and wood. And with him Oholiab.', 'मैले बजलेललाई नाउँ लिएर बोलाएको छु, र सुन, चाँदी र काँसा, पत्थर र काठको सीपमा उसलाई परमेश्वरका आत्माले भरिपूर्ण गरेको छु। उसँग ओहोलीआब पनि।'],
    ['lord', 'But above all, keep my Sabbaths. It is a sign between me and you for ever.', 'तर सबैभन्दा बढी मेरा शबाथहरू पालन गर्नू। यो सदासर्वदा म र तिमीहरूबीचको चिन्ह हो।'],
    ['When he had finished speaking he gave Moses two tablets of stone, written by the finger of God.', 'बोलिसकेपछि उहाँले मोशालाई परमेश्वरको औँलाले लेखिएका ढुङ्गाका दुई पाटी दिनुभयो।'], .6]);
});

part('The golden calf, and the glory', 'सुनको बाछो, र महिमा', () => {
  scene('32:1-6', 'israelcamp', { light: 'day>dusk', props: 'fire@160,s=.7,out=2 goldcalf@160,in=2,s=1.2 crowd@-320,kind=folk,n=14', cast: 'aaron@60 folk@-60,mad,out=2 woman1@-120 folk@-60,id=f2,in=2,up woman3@240,in=2,up man1@300,in=2,up' }, [
    ['folk', 'Make us gods to go before us! As for this Moses, we do not know what has become of him.', 'हाम्रो अघि-अघि जाने देवताहरू हाम्रो निम्ति बनाइदिनुहोस्! त्यस मोशालाई के भयो, हामीलाई थाहा छैन।'],
    ['aaron', 'Take off your gold earrings, and bring them to me.', 'आफ्ना सुनका कुण्डल फुकालेर मकहाँ ल्याओ।'],
    ['He melted the gold and made a calf. And they said, "This is your god, Israel, who brought you out of Egypt!" They ate and drank, and rose up to play.', 'उनले सुन पगालेर एउटा बाछो बनाए। अनि तिनीहरूले भने, "हे इस्राएल, तिमीहरूलाई मिश्रबाट ल्याउने देवता यही हो!" तिनीहरूले खाए, पिए, र मोजमज्जा गर्न उठे।'],
    ['aaron', 'Tomorrow there will be a feast to the LORD.', 'भोलि परमप्रभुको निम्ति चाड हुनेछ।']]);
  scene('32:7-14', 'top', { light: 'dusk>dusk', props: 'light@180,s=1.4', cast: 'moses@-20,pray' }, [
    ['lord', 'Go down, for your people have done a great wrong. Leave me alone, so that my anger may burn against them. I will make a great nation of you instead.', 'तल जा, किनकि तेरा मानिसहरूले ठूलो खराबी गरेका छन्। मलाई नरोक्, र मेरो क्रोध तिनीहरूमाथि दन्कियोस्। बरु म तँलाई एउटा ठूलो जाति बनाउनेछु।'],
    ['moses', 'Why should the Egyptians say that you brought them out to kill them? Remember Abraham, Isaac and Israel, and what you swore to them.', 'तपाईंले तिनीहरूलाई मार्न बाहिर ल्याउनुभयो भनी मिश्रीहरूले किन भनून्? अब्राहाम, इसहाक र इस्राएललाई, र तपाईंले तिनीहरूसँग खानुभएको शपथ सम्झनुहोस्।'],
    ['And the LORD turned from the harm he had said he would do.', 'अनि परमप्रभुले गर्नेछु भन्नुभएको हानि गर्नुभएन।']]);
  scene('32:15-35', 'sinai', { light: 'dusk>dark', props: 'goldcalf@200,out=2.6,s=1.1 tablets@-60,y=640,out=0.8,s=1 stones@-40,in=2,s=.5 fire@200,in=2.5,out=4 dust@200,in=2.6,out=4', cast: 'moses@-120,mad joshua@-200,out=3 aaron@80,in=2.9,sad levite@-210,in=3.9 levite@-260,id=l2,in=3.9' }, [
    ['Moses came down with the two tablets in his hands. He saw the calf and the dancing, and his anger burned. He threw down the tablets, and broke them at the foot of the mountain.', 'मोशा हातमा दुई पाटी लिएर ओर्ले। उनले बाछो र नाच देखे, र उनको क्रोध दन्क्यो। उनले पाटीहरू फाले, र पर्वतको फेदीमा फुटाए।'],
    ['Joshua heard the noise. "There is a sound of war in the camp." "No," said Moses. "It is the sound of singing."', 'यहोशूले होहल्ला सुने। "छाउनीमा युद्धको आवाज छ।" "होइन," मोशाले भने। "यो गाएको आवाज हो।"'],
    ['He burned the calf, ground it to dust, scattered it on the water, and made the people drink it.', 'उनले बाछोलाई जलाए, पिसेर धूलो बनाए, पानीमा छरे, र मानिसहरूलाई त्यो पिउन लगाए।'],
    ['aaron', 'They gave me gold, I threw it into the fire, and out came this calf.', 'तिनीहरूले मलाई सुन दिए, मैले आगोमा फालेँ, र यो बाछो निस्क्यो।'],
    ['"Whoever is on the LORD\'s side, come to me!" cried Moses. The Levites came, and at his word they went through the camp with swords, and about three thousand died that day.', '"परमप्रभुको पक्षमा हुनेहरू मकहाँ आओ!" मोशाले कराए। लेवीहरू आए, र उनको आज्ञामा तरवार लिएर छाउनीभरि गए, र त्यस दिन करिब तीन हजार मानिस मरे।'],
    ['moses', 'Lord, forgive their sin. And if not, blot me out of the book that you have written.', 'हे परमप्रभु, तिनीहरूको पाप क्षमा गर्नुहोस्। होइन भने तपाईंले लेख्नुभएको पुस्तकबाट मेरो नाउँ मेटाइदिनुहोस्।'],
    ['lord', 'Whoever has sinned against me, I will blot out of my book. Now go, lead the people. My angel will go before you.', 'मेरो विरुद्धमा पाप गर्नेलाई म मेरो पुस्तकबाट मेटाउनेछु। अब जा, मानिसहरूलाई डोर्या। मेरा दूत तेरो अगि-अगि जानेछन्।']]);
  scene('33:1-11', 'tabernacle', { light: 'dawn>day', props: 'cloudpillar@60,s=.9,in=3 crowd@-330,kind=folk,n=12', cast: 'moses@0 joshua@150' }, [
    ['The people mourned, and took off their ornaments. Moses used to pitch a tent outside the camp, and when he went in, the pillar of cloud came down and stood at the door.', 'मानिसहरूले शोक गरे, र आफ्ना गहना फुकाले। मोशाले छाउनीबाहिर एउटा पाल टाँग्थे, र उनी भित्र पस्दा बादलको खामो ओर्लेर ढोकामा उभिन्थ्यो।'],
    ['lord', 'Go up to the land of milk and honey. But I will not go with you, for you are a stubborn people, and I might destroy you on the way.', 'दूध र मह बग्ने देशमा जाओ। तर म तिमीहरूसँग जानेछैनँ, किनभने तिमीहरू हठी मानिस हौ, र बाटोमा म तिमीहरूलाई नाश गर्न सक्छु।'],
    ['When the people saw the cloud, each stood up and bowed at the door of his own tent. Joshua, the young helper, never left the place.', 'बादल देखेर हरेक आ-आफ्नो पालको ढोकामा उठेर निहुरिन्थ्यो। जवान सहायक यहोशूले त्यो ठाउँ कहिल्यै छोडेनन्।'],
    ['The LORD spoke with Moses face to face, as a man speaks with his friend.', 'मानिस आफ्नो मित्रसँग बोलेझैँ परमप्रभु मोशासँग आमने-सामने बोल्नुहुन्थ्यो।']]);
  scene('33:12-23', 'rocks', { light: 'gold>heaven', props: 'rock@130,s=1.6 glory@0,h=420,in=3,out=4', cast: 'moses@30,pray' }, [
    ['moses', 'If you do not go with us, do not send us from here. Please, show me your glory.', 'तपाईं हामीसँग जानुहुन्न भने हामीलाई यहाँबाट नपठाउनुहोस्। कृपया मलाई तपाईंको महिमा देखाउनुहोस्।'],
    ['lord', 'My presence will go with you, and I will give you rest.', 'मेरो उपस्थिति तँसँग जानेछ, र म तँलाई विश्राम दिनेछु।'],
    ['lord', 'You cannot see my face, for no one can see me and live. But I will put you in a cleft of the rock, and cover you with my hand until I have passed by.', 'तैँले मेरो मुख देख्न सक्दैनस्, किनकि मलाई देखेर कोही जीवित रहन सक्दैन। तर म तँलाई चट्टानको चिरामा राख्नेछु, र म नजाउन्जेल मेरो हातले तँलाई ढाक्नेछु।'],
    ['lord', 'Then you will see my back, but my face will not be seen.', 'त्यसपछि तैँले मेरो पिठ्यूँ देख्नेछस्, तर मेरो मुख देखिनेछैन।']]);
  scene('34:1-28', 'top', { light: 'heaven>gold', props: 'tablets@100,y=670,s=1.3 glory@0,h=420', cast: 'moses@-20,kneel,pray' }, [
    ['Moses cut two new tablets of stone, and went up again. And the LORD passed before him.', 'मोशाले ढुङ्गाका दुई नयाँ पाटी काटे, र फेरि उक्ले। अनि परमप्रभु उनको सामु भएर जानुभयो।'],
    ['lord', 'The LORD, the LORD, a God of mercy and grace, slow to anger, full of love and truth, who forgives sin, but does not leave the guilty unpunished.', 'परमप्रभु, परमप्रभु, करुणामय र अनुग्रही परमेश्वर, रिसाउनमा ढिलो, प्रेम र सत्यमा भरपूर, जसले पाप क्षमा गर्नुहुन्छ, तर दोषीलाई दण्ड नदिई छोड्नुहुन्न।'],
    ['moses', 'If I have found favour with you, Lord, go with us. Forgive our sin, and take us as your own.', 'हे प्रभु, मैले तपाईंको निगाह पाएको छु भने, हामीसँग जानुहोस्। हाम्रो पाप क्षमा गर्नुहोस्, र हामीलाई आफ्नै बनाउनुहोस्।'],
    ['lord', 'Make no treaty with the people of the land. Break down their altars. Keep my feasts and my Sabbaths, even at ploughing time and harvest.', 'त्यस देशका मानिससँग सन्धि नगर। तिनीहरूका वेदी भत्का। जोत्ने र कटनी गर्ने समयमा पनि मेरा चाड र विश्राम-दिन मान।'],
    ['He made his covenant again. For forty days Moses ate no bread and drank no water, and the ten words were written on the stone.', 'उहाँले आफ्नो करार फेरि बाँध्नुभयो। चालीस दिनसम्म मोशाले रोटी खाएनन् र पानी पिएनन्, र ढुङ्गामा दस आज्ञा लेखिए।']]);
  scene('34:29-35', 'sinai', { light: 'gold>day', props: 'crowd@-330,kind=folk,n=12', cast: 'mosesg@0,holds=tablets:.5 aaron@-120,sad folk@-180,sad' }, [
    ['When he came down his face was shining, because he had spoken with God. They were afraid to come near him, and he wore a veil.', 'उनी ओर्लँदा उनको मुख चम्किरहेको थियो, किनकि उनले परमेश्वरसँग कुरा गरेका थिए। तिनीहरू उनको नजिक आउन डराए, र उनले मुखमा घुम्टो हाले।'],
    ['Moses did not know that it was shining. He called them, and they came back, and he told them all that the LORD had said.', 'त्यो चम्किरहेको मोशालाई थाहा थिएन। उनले तिनीहरूलाई बोलाए, र तिनीहरू फर्के, र परमप्रभुले भन्नुभएको सबै कुरा उनले तिनीहरूलाई भने।'],
    ['Whenever he went in to speak with God he took the veil off, and when he came out he put it on again.', 'परमेश्वरसँग बोल्न भित्र जाँदा उनले घुम्टो हटाउँथे, र बाहिर आउँदा फेरि लगाउँथे।'], .7]);
});

part('Willing hands', 'इच्छुक हातहरू', () => {
  scene('35:1-29', 'israelcamp', { light: 'day>gold', props: 'gold@20,s=1 loom@230,s=.9 basket@-60,y=714,n=2', cast: 'moses@-110 woman1@90 woman4@150 man1@-200 servant@-260 girl@200,hide=0' }, [
    ['Moses told the people what God wanted, and everyone whose heart was stirred came and brought a gift.', 'परमेश्वरले के चाहनुहुन्छ, मोशाले मानिसहरूलाई बताए, र हृदय उत्तेजित भएका सबैले आएर भेटी ल्याए।'],
    ['First of all: "Six days work shall be done, but the seventh is holy. Do not even light a fire on the Sabbath."', 'सबैभन्दा पहिले: "छ दिन काम गरियोस्, तर सातौँ दिन पवित्र हो। विश्राम-दिनमा आगोसमेत नबाल।"'],
    ['Men and women gave brooches, earrings, rings and bracelets, all of gold. The women spun blue, purple and scarlet thread. The leaders brought stones, spices and oil.', 'पुरुष र स्त्रीहरूले सुनका ब्रूच, कुण्डल, औँठी र बाला दिए। स्त्रीहरूले नीलो, बैजनी र रातो धागो काते। नाइकेहरूले पत्थर, मसला र तेल ल्याए।'],
    ['No one was made to give. Only those who were willing came.', 'कसैलाई दिन कर गरिएन। इच्छुकहरू मात्र आए।']]);
  scene('35:30-35,36:1-38', 'israelcamp', { light: 'gold>gold', props: 'loom@-210,s=1 pillar@220,h=130 pillar@270,h=130 gold@60,s=.7', cast: 'bezalel@0 man3@120 woman3@-130 moses@-300' }, [
    ['Bezalel and Oholiab set to work, with every skilled man and woman whose heart moved them.', 'बजलेल र ओहोलीआबले हृदयले उत्साहित गरेका हरेक सिपालु पुरुष र स्त्रीसँग काम सुरु गरे।'],
    ['God had filled them with skill, and had given them the gift of teaching others.', 'परमेश्वरले तिनीहरूलाई सीपले भर्नुभएको थियो, र अरूलाई सिकाउने वरदान पनि दिनुभएको थियो।'],
    ['bezalel', 'The people are bringing much more than we need!', 'मानिसहरूले चाहिनेभन्दा धेरै बढी ल्याइरहेका छन्!'],
    ['So Moses told them to bring no more. They made the curtains and the boards, the veil and the door.', 'त्यसैले मोशाले अब नल्याउनू भनी आज्ञा दिए। तिनीहरूले पर्दा र फल्याक, घुम्टो-पर्दा र ढोका बनाए।'],
    ['Ten curtains of fine linen, eleven of goat hair, and a covering of ram skins dyed red. Forty-eight boards stood on sockets of silver.', 'मसिनो मलमलका दस पर्दा, बाख्राको रौँका एघार, र रातो रङाइएको भेडाको छालाको छाना। अठचालीस फल्याक चाँदीका आधारमा उभिए।']]);
  scene('37:1-29,38:1-20', 'holy', { light: 'gold>gold', props: 'covenant@0,s=1 menorah@-210,s=1.1 goldaltar@200,s=1.1', cast: 'bezalel@-90 man3@100' }, [
    ['They made the ark of gold, the table, the lampstand with its seven lamps, and the altar of incense.', 'तिनीहरूले सुनको सन्दुक, टेबुल, सात दियो भएको सामदान, र धूप-वेदी बनाए।'],
    ['They made the bronze altar, and a basin from the bronze mirrors of the women who served at the door. And every weight of gold, silver and bronze was counted and written down.', 'तिनीहरूले काँसाको वेदी बनाए, र ढोकामा सेवा गर्ने स्त्रीहरूका काँसाका ऐनाबाट बाटा बनाए। अनि सुन, चाँदी र काँसाको हरेक तौल गनियो र लेखियो।']]);
  scene('38:21-31', 'israelcamp', { light: 'gold>dusk', props: 'gold@40,s=1 scales@150,s=.8 mirror@-200,y=640,in=.95,out=1.95', cast: 'bezalel@-40 scribe@90 woman1@-140,in=.95,out=1.95 levite@220' }, [
    ['Ithamar, the youngest son of Aaron, had it all written down by the Levites.', 'हारूनका कान्छा छोरा ईतामारले यो सबै लेवीहरूलाई लेख्न लगाए।'],
    ['The women who served at the door had given their own mirrors.', 'ढोकामा सेवा गर्ने स्त्रीहरूले आफ्नै ऐना दिएका थिए।'],
    ['More than twenty-nine talents of gold, a hundred of silver, seventy of bronze. Nothing was kept back, and nothing was lost.', 'उनन्तीस तोडाभन्दा बढी सुन, सय तोडा चाँदी, सत्तरी तोडा काँसा। केही लुकाइएन, र केही हराएन।'],
    ['The silver came from the half shekels: one from every man of twenty years and more, six hundred and three thousand, five hundred and fifty.', 'चाँदी आधा-आधा शेकेलबाट आयो: बीस वर्ष र त्योभन्दा माथिका हरेक पुरुषबाट, छ लाख तीन हजार पाँच सय पचास।']]);
  scene('39:1-43', 'israelcamp', { light: 'gold>gold', cast: 'aaronp@-20 priest@60 priest@120 moses@-110,up bezalel@200', props: 'gold@-250,s=.7' }, [
    ['They wove the holy clothes, and hammered gold into threads to work into the blue and the scarlet. They set the twelve stones.', 'तिनीहरूले पवित्र वस्त्रहरू बुने, र सुनलाई पिटेर धागो बनाई नीलो र रातोमा भरे। तिनीहरूले बाह्र पत्थर जडे।'],
    ['Moses looked over all the work, and it was just as the LORD had said. And he blessed them.', 'मोशाले सबै काम हेरे, र त्यो परमप्रभुले भन्नुभएझैँ थियो। अनि उनले तिनीहरूलाई आशिष् दिए।'],
    ['They brought it all to Moses: the tent and its hooks, its boards and bars, the ark, the table, the lamps in their row, and the clothes for the priests.', 'तिनीहरूले सबै मोशाकहाँ ल्याए: पाल र त्यसका अङ्कुशे, फल्याक र बार, सन्दुक, टेबुल, लहरै राखिएका बत्ती, र पुजारीहरूका लुगा।']]);
  scene('40:1-33', 'tabernacle', { light: 'dawn>day', props: 'altar@-230,s=.9,fire=1 bronzealtar@250,s=.8', cast: 'moses@0 aaronp@90 priest@150' }, [
    ['On the first day of the first month of the second year the tent was raised. Moses put the tablets in the ark, and hung the veil.', 'दोस्रो वर्षको पहिलो महिनाको पहिलो दिनमा पाल खडा गरियो। मोशाले सन्दुकमा पाटीहरू राखे, र पर्दा टाँगे।'],
    ['It was almost a year since the night they left Egypt.', 'तिनीहरूले मिश्र छोडेको रातदेखि झन्डै एक वर्ष भएको थियो।'],
    ['He set the bread on the table, lit the lamps, burned the incense, and washed Aaron and his sons. So Moses finished the work.', 'उनले टेबुलमा रोटी राखे, दियोहरू बाले, धूप बाले, र हारून र उनका छोराहरूलाई नुहाए। यसरी मोशाले काम पूरा गरे।']]);
  scene('40:34-38', 'tabernacle', { light: 'gold>night', cloud: 1, props: 'cloudpillar@40,s=1,out=1.5 firepillar@40,in=1.4,s=1 glory@0,h=460,in=.2', cast: 'moses@-160,sad=0 man1@-230 woman1@-290' }, [
    ['Then the cloud covered the tent, and the glory of the LORD filled it. Even Moses could not go in.', 'तब बादलले पाल ढाक्यो, र परमप्रभुको महिमाले त्यो भरियो। मोशासमेत भित्र पस्न सकेनन्।'],
    ['When the cloud rose, they set out. When it stayed, they stayed. It was over the tent by day, and there was fire in it by night, through all their journeys.', 'बादल उठ्दा तिनीहरू हिँड्थे। त्यो रहँदा तिनीहरू रहन्थे। तिनीहरूका सारा यात्रामा दिनमा त्यो पालमाथि हुन्थ्यो, र रातमा त्यसमा आगो हुन्थ्यो।'],
    ['It had begun with slaves making bricks for a king. It ends with a free people, and God living in the middle of their camp.', 'यो एक राजाका निम्ति इँटा बनाउने दासहरूबाट सुरु भयो। यो स्वतन्त्र जातिमा, र तिनीहरूको छाउनीको बीचमा बस्नुहुने परमेश्वरमा सकिन्छ।'], 1]);
});
