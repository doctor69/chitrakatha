/* Jeremiah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ jeremiahy: { like: 'boy', name: ['Jeremiah', 'यर्मिया'] }, baruch: { like: 'scribe', name: ['Baruch', 'बारूक'] }, jehoiakim: { like: 'king', name: ['King Jehoiakim', 'राजा यहोयाकीम'], mantle: '#6A3A4A' }, zedekiah: { like: 'king', name: ['King Zedekiah', 'राजा सिदकियाह'], mantle: '#4A5A6A' }, hananiah: { like: 'man2', name: ['Hananiah', 'हनन्याह'] }, pashhur: { like: 'priest', name: ['Pashhur', 'पशहूर'] }, ebed: { like: 'egyptian', name: ['Ebed-Melech', 'एबेद-मेलेक'] }, gedaliah: { like: 'man3', name: ['Gedaliah', 'गदल्याह'] }, hanamel: { like: 'man4', name: ['Hanamel', 'हनमेल'] }, potter: { like: 'man6', name: ['The potter', 'कुमाले'] } });

part('The boy who was sent', 'पठाइएको केटो', () => {
  scene('1:1-19', 'hills', { light: 'dawn>day', props: 'tree@190,s=.9 jar@-170,y=700,s=1.3,in=4.95', cast: 'jeremiahy@0' }, [
    ['Jeremiah was a priest\'s son from the village of Anathoth. He was still young when the word of the LORD came to him.', 'यर्मिया अनातोत गाउँका एक पुजारीका छोरा थिए। परमप्रभुको वचन उनीकहाँ आउँदा उनी अझै जवान थिए।'],
    ['lord', 'Before I formed you in the womb I knew you. I have made you a prophet to the nations.', 'मैले तँलाई गर्भमा रच्नुभन्दा पहिले नै म तँलाई चिन्थेँ। मैले तँलाई जातिहरूका निम्ति अगमवक्ता बनाएको छु।'],
    ['jeremiahy', 'Ah, Lord! I do not know how to speak. I am only a boy.', 'हाय प्रभु! म बोल्न जान्दिनँ। म त केटो मात्र हुँ।'],
    ['lord', 'Do not say, "I am only a boy." You will go to everyone I send you to. See, I have put my words in your mouth.', '"म केटो मात्र हुँ" नभन्। मैले पठाएका सबैकहाँ तँ जानेछस्। हेर्, मैले मेरा वचन तेरो मुखमा हालेको छु।'],
    ['lord', 'Today I set you over nations and kingdoms, to pull up and to break down, to build and to plant.', 'आज म तँलाई जातिहरू र राज्यहरूमाथि खटाउँछु, उखेल्न र भत्काउन, बनाउन र रोप्न।'],
    ['He saw an almond branch, which wakes first in spring: God was watching over his word. Then he saw a pot boiling over from the north. From there the trouble would come.', 'उनले वसन्तमा सबैभन्दा पहिले ब्युँझने हाडे-बदामको हाँगा देखे: परमेश्वरले आफ्नो वचनको हेरचाह गर्दै हुनुहुन्थ्यो। त्यसपछि उनले उत्तरबाट उम्लेर पोखिँदै गरेको भाँडो देखे। विपत्ति त्यतैबाट आउनेथियो।'],
    ['lord', 'Do not be afraid of them. I am with you, to save you.', 'तिनीहरूदेखि नडरा। तँलाई बचाउन म तँसँग छु।'],
    ['lord', 'I have made you today a fortified city, an iron pillar, a wall of bronze. They will fight you, and they will not win.', 'आज मैले तँलाई किल्लाबन्दी गरिएको सहर, फलामको खाँबो, काँसाको पर्खाल बनाएको छु। तिनीहरू तँसँग लड्नेछन्, तर जित्नेछैनन्।']]);

  scene('2:1-37', 'wild', { light: 'day>gold', props: 'well@-180,s=.9,in=1.95 stones@-130,y=720,s=.4,in=1.95 camel@230,in=3.95', cast: 'jeremiah@0' }, [
    ['lord', 'I remember how you loved me when you were young, like a bride, and followed me through the desert.', 'तँ जवान हुँदा दुलहीझैँ मलाई कसरी प्रेम गरिस्, र उजाड-स्थानमा मेरो पछि लागिस्, म सम्झन्छु।'],
    ['lord', 'What wrong did your fathers find in me, that they went so far away?', 'तिमीहरूका पुर्खाले ममा के दोष भेट्टाए, कि तिनीहरू यति टाढा गए?'],
    ['lord', 'My people have done two wrongs. They have left me, the spring of living water, and dug themselves cracked wells that hold no water.', 'मेरा मानिसले दुई खराबी गरेका छन्। तिनीहरूले जिउँदो पानीको मूल, मलाई, त्यागेका छन्, र आफ्नो निम्ति पानी नअडिने चर्केका इनार खनेका छन्।'],
    ['jeremiah', 'Has any nation ever changed its gods, which are not even gods? But my people have changed their glory for something useless.', 'के कुनै जातिले कहिल्यै आफ्ना देवता साटेको छ, जो देवता पनि होइनन्? तर मेरा मानिसले आफ्नो महिमा बेकामको कुरासँग साटेका छन्।'],
    ['jeremiah', 'You run after other gods like a camel in the desert, crossing her own tracks. Can a girl forget her jewels, or a bride her dress? But my people have forgotten me, he says.', 'तिमीहरू अरू देवताहरूको पछि मरुभूमिको ऊँटझैँ दगुर्छौ, आफ्नै बाटो काट्दै। के केटीले आफ्ना गहना, वा दुलहीले आफ्नो पोशाक बिर्सन सक्छे? तर मेरा मानिसले मलाई बिर्सेका छन्, उहाँ भन्नुहुन्छ।'],
    ['jeremiah', 'You say to a tree, "You are my father," and to a stone, "You gave me birth." But in trouble you call to him, "Get up and save us!"', 'तिमीहरू रूखलाई भन्छौ, "तपाईं मेरो बुबा हुनुहुन्छ," र ढुङ्गालाई, "तपाईंले मलाई जन्म दिनुभयो।" तर कष्टमा उहाँलाई पुकार्छौ, "उठेर हामीलाई बचाउनुहोस्!"']]);

  scene('3:1-25,4:1-31', 'hills', { light: 'day>storm', props: 'dust@0,in=5.95 crowd@340,kind=babylon,n=14,in=5.95', cast: 'jeremiah@0' }, [
    ['jeremiah', 'Israel was like an unfaithful wife, and he sent her away. Her sister Judah saw it, and was not afraid.', 'इस्राएल विश्वासघाती पत्नीजस्तै थिइन्, र उहाँले उनलाई पठाइदिनुभयो। उनकी बहिनी यहूदाले त्यो देखिन्, तर डराइनन्।'],
    ['lord', 'Come back, my faithless children, and I will heal you.', 'फर्केर आओ, मेरा अविश्वासी छोराछोरीहरू, र म तिमीहरूलाई निको पार्नेछु।'],
    ['lord', 'I will give you shepherds after my own heart, who will feed you with knowledge.', 'म तिमीहरूलाई मेरो मनपर्ने गोठाला दिनेछु, जसले तिमीहरूलाई ज्ञान खुवाउनेछन्।'],
    ['jeremiah', 'Break up the hard ground of your hearts. Do not sow among thorns.', 'आफ्ना हृदयको कडा भूमि जोत। काँढाका बीचमा नछर।'],
    ['jeremiah', 'A lion has come up from his thicket, a destroyer of nations. His chariots are like a whirlwind, and his horses are faster than eagles.', 'सिंह आफ्नो झाडीबाट निस्केको छ, जातिहरूको नाश गर्ने। उसका रथ भुमरीजस्ता छन्, र उसका घोडा गरुडभन्दा छिटा।'],
    ['jeremiah', 'My pain, my pain! I cannot be silent, for I hear the trumpet, and the noise of war.', 'मेरो पीडा, मेरो पीडा! म चुप रहन सक्दिनँ, किनभने म तुरही र युद्धको आवाज सुन्छु।'],
    ['jeremiah', 'I looked at the earth, and it was empty. I looked at the sky, and there was no light. There was no one, and all the birds had flown.', 'मैले पृथ्वीलाई हेरेँ, र त्यो रित्तो थियो। मैले आकाशलाई हेरेँ, र त्यहाँ ज्योति थिएन। कोही थिएन, र सबै चरा उडिसकेका थिए।'],
    ['jeremiah', 'The whole land will be a desert. Yet he says he will not make a full end of it.', 'सारा देश उजाड हुनेछ। तैपनि उहाँ त्यसको पूरै अन्त गर्नेछैनँ भन्नुहुन्छ।'], .6]);
});

part('Ask for the old paths', 'पुराना बाटाहरू सोध', () => {
  scene('5:1-31,6:1-30', 'street', { light: 'dusk>dark', props: 'lamp@220,y=560', cast: 'jeremiah@0 merchant@130 priest@-150 man4@180' }, [
    ['lord', 'Run through the streets of Jerusalem. Find me one person who does what is fair, and I will forgive the whole city.', 'यरूशलेमका सडकहरूमा दगुर्। न्याय गर्ने एक जना मानिस भेट्टा, र म सारा सहरलाई क्षमा गर्नेछु।'],
    ['jeremiah', 'I went to the poor, and then to the great. All of them had broken the yoke.', 'म गरिबहरूकहाँ गएँ, र त्यसपछि ठूलाहरूकहाँ। ती सबैले जुवा भाँचेका थिए।'],
    ['jeremiah', 'A people from far away is coming, an old nation. You will not understand what they say. They will eat your harvest and your bread.', 'टाढाबाट एउटा जाति आउँदै छ, पुरानो जाति। तिनीहरूले भनेको तिमीहरूले बुझ्नेछैनौ। तिनीहरूले तिमीहरूको बाली र रोटी खानेछन्।'],
    ['jeremiah', 'He set the sand as the edge of the sea. The waves roar, but they cannot cross it. But this people crosses every line.', 'उहाँले बालुवालाई समुद्रको सिमाना राख्नुभयो। छालहरू गर्जन्छन्, तर त्यो नाघ्न सक्दैनन्। तर यी मानिसले हरेक सिमाना नाघ्छन्।'],
    ['jeremiah', 'Their houses are full of stolen things, as a cage is full of birds. They do not defend the orphan.', 'पिँजडा चराले भरिएझैँ, तिनीहरूका घर चोरीका मालले भरिएका छन्। तिनीहरू अनाथको पक्ष लिँदैनन्।'],
    ['jeremiah', 'They cry, "Peace, peace!" when there is no peace. Stand at the crossroads and look. Ask for the old paths, and you will find rest.', 'तिनीहरू "शान्ति, शान्ति!" भन्छन्, जब शान्ति छैन। दोबाटोमा उभिएर हेर। पुराना बाटाहरू सोध, र तिमीहरूले विश्राम पाउनेछौ।'],
    ['"We will not walk in it," they said.', '"हामी त्यसमा हिँड्दैनौँ," तिनीहरूले भने।'],
    ['Call them rejected silver, he said. The fire was blown hot, and still the bad would not come out of it.', 'तिनीहरूलाई फालिएको चाँदी भन, उनले भने। आगो चर्को पारियो, तैपनि खराबी निस्केन।']]);

  scene('7:1-34', 'temple', { light: 'day>dusk', props: 'altar@250,s=.8,fire=1', cast: 'jeremiah@0,up priest@-150 merchant@150 folk@-220' }, [
    ['God sent him to stand at the gate of the temple.', 'परमेश्वरले उनलाई मन्दिरको ढोकामा उभिन पठाउनुभयो।'],
    ['jeremiah', 'You steal, you kill, you lie, and then you come here and say, "We are safe! This is the temple of the LORD!" Has this house become a den of robbers?', 'तिमीहरू चोर्छौ, मार्छौ, झूट बोल्छौ, र त्यसपछि यहाँ आएर भन्छौ, "हामी सुरक्षित छौँ! यो परमप्रभुको मन्दिर हो!" के यो घर डाँकुहरूको ओडार भएको छ?'],
    ['jeremiah', 'If you truly change your ways, and do not crush the stranger, the orphan and the widow, then he will let you live here. Go and look at Shiloh, and see what became of his first house.', 'तिमीहरूले साँच्चै आफ्ना चाल बदल्यौ, र परदेशी, अनाथ र विधवालाई थिचोमिचो गरेनौ भने, उहाँले तिमीहरूलाई यहाँ बस्न दिनुहुनेछ। गएर शिलोह हेर, र उहाँको पहिलो भवनलाई के भयो, देख।'],
    ['lord', 'I did not speak to your fathers about burned offerings. I told them this: "Listen to my voice, and I will be your God."', 'मैले तिमीहरूका पुर्खासँग होमबलिको कुरा गरेको थिइनँ। मैले तिनीहरूलाई यो भनेँ: "मेरो कुरा सुन, र म तिमीहरूको परमेश्वर हुनेछु।"'],
    ['The children gather wood, the fathers light the fire, and the mothers make cakes for the Queen of Heaven.', 'छोराछोरीले दाउरा बटुल्छन्, बुबाहरूले आगो बाल्छन्, र आमाहरूले स्वर्गकी रानीका निम्ति रोटी बनाउँछन्।'],
    ['lord', 'Do not pray for this people. I will not hear you.', 'यी मानिसका निम्ति प्रार्थना नगर। म तेरो कुरा सुन्नेछैनँ।'],
    ['jeremiah', 'In the valley they even burned their own children for an idol. He never asked it. It never came into his mind!', 'बेँसीमा तिनीहरूले मूर्तिको निम्ति आफ्नै छोराछोरीलाई समेत जलाए। उहाँले यो कहिल्यै भन्नुभएन। यो उहाँको मनमा पनि कहिल्यै आएन!']]);

  scene('8:1-22,9:1-26', 'hills', { light: 'dusk>night', props: 'birds@160,y=300,n=5,out=3.95', cast: 'jeremiah@0,sad woman3@130,sad,in=5.95' }, [
    ['jeremiah', 'When people fall, do they not get up again? When someone takes the wrong road, does he not turn back?', 'मानिसहरू लड्दा के फेरि उठ्दैनन्? कसैले गलत बाटो लिँदा के ऊ फर्कँदैन?'],
    ['jeremiah', 'The stork in the sky knows her time to come home. But my people do not know the way of the LORD.', 'आकाशको सारसले घर फर्कने आफ्नो समय जान्दछ। तर मेरा मानिसहरूले परमप्रभुको मार्ग जान्दैनन्।'],
    ['jeremiah', 'From the smallest to the greatest, all of them want more. They treat the deep wound of my people as if it were a scratch.', 'सानादेखि ठूलासम्म सबै अझ धेरै चाहन्छन्। तिनीहरू मेरा मानिसको गहिरो घाउलाई कोतरिएको मात्र झैँ ठान्छन्।'],
    ['jeremiah', 'The harvest is past, the summer is over, and we are not saved. Is there no balm in Gilead? Is there no doctor there?', 'कटनी बित्यो, गर्मी सकियो, र हामी बचाइएका छैनौँ। के गिलादमा मलम छैन? के त्यहाँ वैद्य छैन?'],
    ['jeremiah', 'Oh, that my head were a spring, and my eyes a fountain of tears!', 'मेरो शिर पानीको मूल, र मेरा आँखा आँसुका फोहरा भए हुन्थ्यो!'],
    ['jeremiah', 'Everyone must watch his own friend. Their tongue is like an arrow. With his mouth a man says "Peace", and in his heart he sets a trap.', 'हरेकले आफ्नै साथीदेखि होसियार हुनुपर्छ। तिनीहरूको जिब्रो काँडजस्तै छ। मुखले "शान्ति" भन्छ, र मनमा पासो थाप्छ।'],
    ['jeremiah', 'Call for the women who mourn. Death has climbed in at our windows.', 'विलाप गर्ने स्त्रीहरूलाई बोलाओ। मृत्यु हाम्रा झ्यालबाट भित्र पसेको छ।'],
    ['jeremiah', 'Let no one boast of wisdom, or strength, or riches, but only of this, that he knows the LORD, who loves kindness and what is right.', 'कसैले बुद्धि, वा बल, वा धनको घमण्ड नगरोस्, तर दया र धार्मिकतालाई प्रेम गर्नुहुने परमप्रभुलाई चिनेको छु भन्ने कुराको मात्र घमण्ड गरोस्।']]);

  scene('10:1-25', 'field', { light: 'day>gold', props: 'idol@180,s=.9 tree@-240', cast: 'jeremiah@0 man5@270' }, [
    ['jeremiah', 'They cut down a tree, and cover it with silver, and fasten it with nails so that it will not fall.', 'तिनीहरू रूख काट्छन्, त्यसलाई चाँदीले मोर्छन्, र नलडोस् भनी काँटीले ठोक्छन्।'],
    ['jeremiah', 'It is like a scarecrow in a field of cucumbers. It cannot speak, and it has to be carried. Do not be afraid of it.', 'त्यो काँक्रोबारीको तर्सारुझैँ हो। त्यो बोल्न सक्दैन, र त्यसलाई बोक्नुपर्छ। त्यससँग नडराओ।'],
    ['jeremiah', 'But the LORD is the true God. He made the earth by his power. When he speaks, the waters roar in the sky.', 'तर परमप्रभु साँचो परमेश्वर हुनुहुन्छ। उहाँले आफ्नो शक्तिले पृथ्वी बनाउनुभयो। उहाँ बोल्नुहुँदा आकाशमा पानी गर्जन्छ।'],
    ['jeremiah', 'My tent is destroyed, and its ropes are broken. My children have gone from me. There is no one to put up my tent again.', 'मेरो पाल नाश भएको छ, र त्यसका डोरी चुँडिएका छन्। मेरा छोराछोरी मबाट गएका छन्। मेरो पाल फेरि टाँग्ने कोही छैन।'],
    ['jeremiah', 'LORD, I know that a man\'s way is not his own. Correct me, but gently, or I will come to nothing.', 'हे परमप्रभु, मानिसको बाटो उसको आफ्नै हातमा छैन भनी म जान्दछु। मलाई सुधार्नुहोस्, तर बिस्तारै, नत्र म केही पनि रहनेछैनँ।'], .6]);
});

part('A fire shut up in my bones', 'मेरा हाडभित्र थुनिएको आगो', () => {
  scene('11:1-23,12:1-17', 'vineyard', { light: 'dusk>night', props: 'lamb@-110,y=712,in=2.95', cast: 'jeremiah@0,sad man1@190,out=4.95 man2@240,out=4.95' }, [
    ['lord', 'Say to them: I told your fathers, on the day I brought them out of Egypt, "Listen to me." They did not listen. And you have gone back to their ways.', 'तिनीहरूलाई भन: तिमीहरूका पुर्खालाई मिश्रबाट ल्याएको दिन मैले भनेँ, "मेरो कुरा सुन।" तिनीहरूले सुनेनन्। र तिमीहरू तिनीहरूकै चालमा फर्किएका छौ।'],
    ['Even the men of his own village planned to kill him.', 'उनकै गाउँका मानिसहरूले समेत उनलाई मार्ने योजना बनाए।'],
    ['"Do not speak in the name of the LORD," they told him, "or we will kill you."', '"परमप्रभुको नाममा नबोल," तिनीहरूले उनलाई भने, "नत्र हामी तँलाई मार्नेछौँ।"'],
    ['jeremiah', 'I was like a gentle lamb led to be killed. I did not know it was against me that they made their plans.', 'म मार्न लगिने सोझो पाठोझैँ थिएँ। तिनीहरूका योजना मेरै विरुद्ध हुन् भनी मलाई थाहा थिएन।'],
    ['jeremiah', 'LORD, why do the wicked do well? Why do all who cheat live at peace?', 'हे परमप्रभु, दुष्टहरू किन सप्रन्छन्? धोका दिने सबै किन शान्तिमा बस्छन्?'],
    ['lord', 'If you have run with men on foot, and they have tired you, how will you race against horses?', 'तँ पैदल हिँड्नेहरूसँग दगुर्दा थाकिस् भने, घोडाहरूसँग कसरी दौडनेछस्?'],
    ['lord', 'I have left my house. I have given what I love into the hands of her enemies. But after that I will have pity again, even on the neighbours who did this, if they will learn.', 'मैले आफ्नो घर छोडेको छु। मैले प्रेम गरेकी उनलाई शत्रुको हातमा दिएको छु। तर त्यसपछि म फेरि दया गर्नेछु, यसो गर्ने छिमेकीहरूमाथि पनि, यदि तिनीहरूले सिके भने।']]);

  scene('13:1-27', 'river', { light: 'day>dusk', props: 'rock@160,s=.8 jar@220,y=712,in=2.95', cast: 'jeremiah@0' }, [
    ['He hid a linen belt by the river, and when he dug it up it was ruined. "So are this proud people," said God.', 'उनले नदीछेउ सुतीको पेटी लुकाए, र निकाल्दा त्यो बिग्रेको थियो। "यो घमण्डी जाति त्यस्तै छ," परमेश्वरले भन्नुभयो।'],
    ['lord', 'As a belt holds to a man\'s waist, I made them hold to me. But they would not listen.', 'पेटी मानिसको कम्मरमा टाँसिएझैँ मैले तिनीहरूलाई मसँग टाँसेँ। तर तिनीहरूले सुनेनन्।'],
    ['lord', 'Every jar should be full of wine, they say. I will fill them all: kings, priests and people, until they fall against each other.', 'हरेक घैँटो दाखमद्यले भरिनुपर्छ, तिनीहरू भन्छन्। म तिनीहरू सबैलाई भर्नेछु: राजा, पुजारी र मानिसहरू, एक अर्कामा नठोक्किउन्जेल।'],
    ['jeremiah', 'If you will not listen, I will weep in secret for your pride. Can a leopard change his spots? No more can you do good, who are used to doing evil.', 'तिमीहरूले सुनेनौ भने, तिमीहरूको घमण्डका निम्ति म गुप्तमा रुनेछु। के चितुवाले आफ्ना थोप्ला बदल्न सक्छ? खराब गर्न बानी परेका तिमीहरूले पनि असल गर्न त्यसरी नै सक्दैनौ।'],
    ['jeremiah', 'Say to the king and his mother, "Come down from your thrones. Your beautiful crowns have fallen."', 'राजा र उनकी आमालाई भन, "आफ्ना सिंहासनबाट ओर्लनुहोस्। तपाईंहरूका सुन्दर मुकुट खसेका छन्।"']]);

  scene('14:1-22,15:1-21', 'wild', { light: 'noon>dusk', props: 'well@150,s=.9,out=5.95 deer@240,out=5.95 jar@100,y=712,out=5.95', cast: 'jeremiah@0,sad boy@90,sad,out=5.95' }, [
    ['No rain came. The children brought their jars home empty from the wells. The deer left her newborn, for there was no grass.', 'पानी परेन। केटाकेटीले इनारबाट आफ्ना गाग्री रित्तै ल्याए। घाँस नभएकाले हरिणले भर्खर जन्मेको पाठो छोड्यो।'],
    ['jeremiah', 'You who are Israel\'s hope, why are you like a stranger in the land, like a traveller who stays one night?', 'हे इस्राएलको आशा, तपाईं किन यस देशमा परदेशीझैँ, एक रात बस्ने यात्रीझैँ हुनुहुन्छ?'],
    ['lord', 'The prophets promise you peace in my name. I did not send them. It is a dream from their own hearts.', 'अगमवक्ताहरूले मेरो नाममा तिमीहरूलाई शान्तिको वाचा गर्छन्। मैले तिनीहरूलाई पठाइनँ। त्यो तिनीहरूकै मनको सपना हो।'],
    ['jeremiah', 'Let my eyes run with tears night and day. If I go into the field, I see those killed by the sword. If I go into the city, I see hunger.', 'मेरा आँखाबाट रातदिन आँसु बगून्। म खेतमा गएँ भने तरवारले मारिएकाहरू देख्छु। सहरमा गएँ भने भोक देख्छु।'],
    ['lord', 'Even if Moses and Samuel stood before me, my heart would not turn to this people.', 'मोशा र शमूएल मेरो सामु उभिए पनि, मेरो हृदय यी मानिसतिर फर्कनेथिएन।'],
    ['jeremiah', 'I have not lent, and I have not borrowed, and still everyone curses me. Why was I ever born, mother?', 'मैले ऋण दिएको छैनँ, न लिएको छु, तैपनि सबैले मलाई सराप्छन्। आमा, म किन जन्मेँ?'],
    ['jeremiah', 'Your words were found, and I ate them, and they were the joy of my heart. But I sit alone. Why does my pain never end?', 'तपाईंका वचन भेट्टाइए, र मैले ती खाएँ, र ती मेरो हृदयको आनन्द भए। तर म एक्लै बस्छु। मेरो पीडा किन कहिल्यै सकिँदैन?'],
    ['lord', 'If you turn back, I will let you stand before me. I will make you a wall of bronze, and they will not beat you down.', 'तँ फर्किस् भने, म तँलाई मेरो सामु उभिन दिनेछु। म तँलाई काँसाको पर्खाल बनाउनेछु, र तिनीहरूले तँलाई ढाल्न सक्नेछैनन्।']]);

  scene('16:1-21,17:1-27', 'river', { light: 'gold>day', props: 'tree@-190,s=1.1,in=3.95', cast: 'jeremiah@0 man5@180,in=4.95' }, [
    ['He was told not to marry, as a sign of the sad days ahead, and not to go to any feast, or to any funeral.', 'आउने दुःखका दिनको चिन्हका निम्ति उनलाई विवाह नगर्न, र कुनै भोजमा वा अन्त्येष्टिमा नजान भनियो।'],
    ['lord', 'I am sending for many fishermen, and they will catch them, and then for many hunters. No one is hidden from my eyes.', 'म धेरै माझी बोलाउँदै छु, र तिनीहरूले तिनीहरूलाई समात्नेछन्, त्यसपछि धेरै सिकारी। मेरा आँखाबाट कोही लुकेको छैन।'],
    ['jeremiah', 'Yet I will bring them back, says the LORD, from every land where I drove them.', 'तैपनि मैले तिनीहरूलाई धपाएका हरेक देशबाट म तिनीहरूलाई फर्काएर ल्याउनेछु, परमप्रभु भन्नुहुन्छ।'],
    ['jeremiah', 'Cursed is the one who trusts only in people. He is like a bush in the desert, in a salt land where no one lives.', 'मानिसमाथि मात्र भरोसा गर्ने श्रापित हो। ऊ मरुभूमिको झाडीजस्तै छ, कोही नबस्ने नुनिलो भूमिमा।'],
    ['jeremiah', 'Blessed is the one who trusts the LORD. He is like a tree planted by the water, with leaves always green, not afraid when the dry year comes.', 'परमप्रभुमा भरोसा गर्ने धन्यको हो। ऊ पानीको छेउमा रोपेको, सधैँ हरिया पात भएको, सुक्खा वर्ष आउँदा नडराउने रूखझैँ हो।'],
    ['jeremiah', 'The heart is more deceitful than anything. Who can know it? Heal me, LORD, and I will be healed. And carry no load through the gates on the Sabbath.', 'हृदय सबै कुराभन्दा बढी छली हुन्छ। त्यसलाई कसले जान्न सक्छ? हे परमप्रभु, मलाई निको पार्नुहोस्, र म निको हुनेछु। अनि शबाथमा ढोकाभित्र कुनै भारी नबोक।'],
    ['jeremiah', 'The one who gets rich unfairly is like a bird sitting on eggs she did not lay. In the middle of his days they will leave him.', 'अन्यायले धनी हुने मानिस आफूले नपारेका अन्डामा बस्ने चराजस्तै हो। उसको जीवनको बीचैमा ती उसलाई छोडेर जानेछन्।']]);

  scene('18:1-23', 'street', { light: 'day>gold', props: 'potwheel@130,s=1 jar@210,y=712', cast: 'potter@175 jeremiah@0' }, [
    ['At the potter\'s house he watched a pot go wrong on the wheel. The potter did not throw the clay away. He made it into another pot.', 'कुमालेको घरमा उनले चक्रमा एउटा भाँडो बिग्रेको हेरे। कुमालेले माटो फालेनन्। उनले त्यसलाई अर्को भाँडो बनाए।'],
    ['lord', 'Can I not do the same with you, Israel? You are like clay in my hand.', 'के म पनि तँसँग त्यसै गर्न सक्दिनँ, इस्राएल? तँ मेरो हातमा माटोजस्तै छस्।'],
    ['jeremiah', 'If a nation turns away from its evil, I will change my mind about the harm I planned for it, he says.', 'कुनै जाति आफ्नो खराबीबाट फर्कियो भने, मैले त्यसका निम्ति योजना गरेको हानिबारे म आफ्नो मन बदल्नेछु, उहाँ भन्नुहुन्छ।'],
    ['jeremiah', 'Does the snow ever leave the high rocks of Lebanon? Yet my people have forgotten me, and left the old road for paths that no one built.', 'लेबनानका अग्ला चट्टानबाट के हिउँ कहिल्यै हराउँछ? तैपनि मेरा मानिसले मलाई बिर्सेका छन्, र पुरानो बाटो छोडेर कसैले नबनाएका गोरेटा लिएका छन्।'],
    ['"It is no use," they said. "We will follow our own plans." And they made a plot against him too.', '"यो बेकार छ," तिनीहरूले भने। "हामी आफ्नै योजनामा चल्नेछौँ।" अनि तिनीहरूले उनको विरुद्ध पनि षड्यन्त्र गरे।'],
    ['jeremiah', 'I stood before you to speak good for them, LORD, and they have dug a pit for me. Do not forgive them!', 'हे परमप्रभु, म तिनीहरूको भलाइको निम्ति बोल्न तपाईंको सामु उभिएँ, र तिनीहरूले मेरो निम्ति खाडल खनेका छन्। तिनीहरूलाई क्षमा नगर्नुहोस्!']]);

  scene('19:1-15,20:1-18', 'gate', { light: 'dusk>dark', props: 'jar@70,y=640,s=1.1,out=1.95 stones@70,s=.5,y=722,in=1.95', cast: 'jeremiah@0 elder@130 elder@185,id=e2 pashhur@-170,mad,in=1.95' }, [
    ['He bought a clay jar, and took the elders out to the valley where children had been burned.', 'उनले माटोको एउटा भाँडो किने, र धर्मगुरुहरूलाई छोराछोरी जलाइने उपत्यकामा लगे।'],
    ['jeremiah', 'This place will no longer be called Topheth, but the Valley of Killing. They filled it with the blood of the innocent.', 'अब यो ठाउँलाई तोपेत होइन, हत्याको उपत्यका भनिनेछ। तिनीहरूले यसलाई निर्दोषको रगतले भरे।'],
    ['Then he smashed a jar in front of the elders, for a city that would not listen. The priest Pashhur had him beaten, and locked in the stocks all night.', 'त्यसपछि सुन्न नमान्ने सहरको निम्ति उनले धर्मगुरुहरूको सामु एउटा घैँटो फुटाए। पुजारी पशहूरले उनलाई कुटे, र रातभरि ठिँगुरामा राखे।'],
    ['"The LORD has a new name for you," he told Pashhur in the morning. "Terror on every side."', '"परमप्रभुले तपाईंलाई नयाँ नाम दिनुभएको छ," उनले बिहान पशहूरलाई भने। "चारैतिर त्रास।"'],
    ['jeremiah', 'LORD, you were stronger than I, and you won. Everyone laughs at me.', 'हे परमप्रभु, तपाईं मभन्दा बलियो हुनुभयो, र तपाईंले जित्नुभयो। सबैले मलाई हाँस्छन्।'],
    ['jeremiah', 'If I say, "I will not speak in his name any more," then his word is like a fire shut up in my bones. I cannot hold it in.', '"म फेरि उहाँको नाउँमा बोल्दिनँ" भनेँ भने, उहाँको वचन मेरा हड्डीभित्र थुनिएको आगोझैँ हुन्छ। म त्यो थाम्न सक्दिनँ।'],
    ['jeremiah', 'I hear them whisper, "Report him!" All my friends are waiting for me to trip. But the LORD is with me, like a strong soldier.', 'म तिनीहरूले कानेखुसी गरेको सुन्छु, "यसको उजुरी गर!" मेरा सबै साथी म ठेस लागेको हेर्न पर्खिरहेका छन्। तर परमप्रभु बलियो योद्धाझैँ मसँग हुनुहुन्छ।'],
    ['jeremiah', 'Why was I ever born, to see only trouble and sorrow?', 'दुःख र शोक मात्र देख्न म किन जन्मेँ?'],
    ['He said that too, in the same prayer in which he praised God. The book does not tidy it up.', 'उनले परमेश्वरको प्रशंसा गरेकै प्रार्थनामा यो पनि भने। पुस्तकले त्यसलाई मिलाउन खोज्दैन।'], .6]);
});

part('Good figs and bad', 'असल र खराब अञ्जीर', () => {
  scene('21:1-14,22:1-30', 'hall', { light: 'day>dusk', props: 'throne@200', cast: 'jeremiah@0 jehoiakim@190,in=2.95 priest@90,out=2.95' }, [
    ['King Zedekiah sent to him when Babylon\'s army came. "Perhaps the LORD will do one of his wonders for us."', 'बेबिलोनको सेना आउँदा राजा सिदकियाहले उनीकहाँ मानिस पठाए। "सायद परमप्रभुले हाम्रा निम्ति आफ्नो कुनै अचम्मको काम गर्नुहुनेछ।"'],
    ['jeremiah', 'No. I set before you the way of life and the way of death. Whoever goes out to them will live.', 'गर्नुहुन्न। म तिमीहरूको सामु जीवनको बाटो र मृत्युको बाटो राख्दैछु। तिनीहरूकहाँ जाने बाँच्नेछ।'],
    ['jeremiah', 'Judge fairly every morning. Save the one who has been robbed. Do not hurt the stranger, the orphan or the widow.', 'हरेक बिहान ठीक न्याय गर्नुहोस्। लुटिएकोलाई बचाउनुहोस्। परदेशी, अनाथ वा विधवालाई दुःख नदिनुहोस्।'],
    ['jeremiah', 'Woe to the king who builds his palace without justice, and makes his neighbours work for nothing!', 'न्यायविना आफ्नो महल बनाउने, र छिमेकीहरूलाई सित्तैमा काम लगाउने राजालाई धिक्कार!'],
    ['jeremiah', 'Are you a king because you have more cedar than others? Your father ate and drank too, and defended the poor, and it went well with him. Is not that what it is to know me?', 'के अरूसँग भन्दा बढी देवदारु हुँदैमा तिमी राजा हुन्छौ? तिम्रा बुबाले पनि खानपिन गर्थे, र गरिबको पक्ष लिन्थे, र उनको भलो भयो। मलाई चिन्नु भनेको त्यही होइन र?'],
    ['jeremiah', 'Do not weep for the dead king. Weep for the one who goes away, for he will never see his own land again.', 'मरेका राजाका निम्ति नरोओ। टाढा जानेका निम्ति रोओ, किनभने उनले आफ्नो देश फेरि कहिल्यै देख्नेछैनन्।'],
    ['jeremiah', 'And King Jehoiachin: even if he were a ring on my right hand, I would pull him off, says the LORD.', 'र राजा यहोयाकीन: ऊ मेरो दाहिने हातको औँठी भए पनि म उसलाई फुकालिदिने थिएँ, परमप्रभु भन्नुहुन्छ।']]);

  scene('23:1-40', 'pasture', { light: 'dusk>dawn', props: 'sheep@240,n=8', cast: 'jeremiah@0 shepherd@130,in=0.95 man2@-130,in=2.95' }, [
    ['jeremiah', 'Woe to the shepherds who scatter my sheep! I will gather them myself, he says.', 'मेरा भेडाहरूलाई तितरबितर पार्ने गोठालाहरूलाई धिक्कार! म आफै तिनलाई बटुल्नेछु, उहाँ भन्नुहुन्छ।'],
    ['jeremiah', 'But the days are coming when God will raise up a true branch of David, and a king will rule with wisdom and do what is right.', 'तर परमेश्वरले दाऊदको एउटा धार्मिक हाँगा खडा गर्नुहुने दिनहरू आउँदै छन्, र एक जना राजाले बुद्धिले राज्य गर्नेछन् र ठिक काम गर्नेछन्।'],
    ['jeremiah', 'My heart is broken inside me, and all my bones shake. Both prophet and priest have gone wrong.', 'मेरो मुटु मभित्र टुटेको छ, र मेरा सबै हाड काम्छन्। अगमवक्ता र पुजारी दुवै बिग्रेका छन्।'],
    ['jeremiah', 'The prophets tell their own dreams. "I had a dream, I had a dream!" What has straw to do with wheat?', 'अगमवक्ताहरूले आफ्नै सपना सुनाउँछन्। "मैले सपना देखेँ, मैले सपना देखेँ!" परालको गहुँसँग के सम्बन्ध?'],
    ['lord', 'Is not my word like fire, and like a hammer that breaks the rock? Can anyone hide where I cannot see him?', 'के मेरो वचन आगोझैँ, र चट्टान फुटाउने घनझैँ छैन? के म देख्न नसक्ने ठाउँमा कोही लुक्न सक्छ?'],
    ['lord', 'Do not say any more, "The burden of the LORD". What you say yourselves will be your burden.', 'अब उप्रान्त "परमप्रभुको भारी" नभन। तिमीहरू आफैँले भनेको कुरा तिमीहरूको भारी हुनेछ।']]);

  scene('24:1-10,25:1-38', 'temple', { light: 'day>dusk', props: 'basket@-160,s=.9,y=712 basket@-90,id=b2,s=.9,y=712 cup@120,y=640,s=1.4,in=4.95', cast: 'jeremiah@0' }, [
    ['He saw two baskets, one of good figs and one of bad. The good ones were the people already taken away. God would bring them home.', 'उनले दुई डालो देखे, एउटामा असल अञ्जीर र अर्कोमा खराब। असल चाहिँ पहिले नै लगिएका मानिसहरू थिए। परमेश्वरले तिनीहरूलाई घर ल्याउनुहुनेथियो।'],
    ['lord', 'I will watch over them for good. I will build them up, and not pull them down. I will give them a heart to know me.', 'म तिनीहरूको भलाइको निम्ति हेरचाह गर्नेछु। म तिनीहरूलाई बनाउनेछु, भत्काउनेछैनँ। म तिनीहरूलाई मलाई चिन्ने हृदय दिनेछु।'],
    ['For twenty-three years he had spoken, and they had not listened.', 'तेईस वर्षसम्म उनी बोलेका थिए, र तिनीहरूले सुनेका थिएनन्।'],
    ['jeremiah', 'The voice of joy will go out of this land, the voice of bride and bridegroom, the sound of the millstones, and the light of the lamp.', 'यस देशबाट आनन्दको स्वर जानेछ, दुलहा र दुलहीको स्वर, जाँतोको आवाज, र बत्तीको उज्यालो।'],
    ['jeremiah', 'This land will serve the king of Babylon seventy years. Then Babylon too must drink the cup.', 'यो देशले सत्तरी वर्ष बेबिलोनका राजाको सेवा गर्नेछ। त्यसपछि बेबिलोनले पनि त्यो कचौरा पिउनुपर्नेछ।'],
    ['Nation after nation had to drink from that cup, from Egypt to the ends of the earth.', 'मिश्रदेखि पृथ्वीको कुनासम्म, एकपछि अर्को जातिले त्यो कचौराबाट पिउनुपर्यो।'],
    ['jeremiah', 'If they will not take the cup, tell them, "You must drink." I begin with the city that carries my own name, he says.', 'तिनीहरूले कचौरा लिएनन् भने भन, "तिमीहरूले पिउनैपर्छ।" म मेरो आफ्नै नाम बोकेको सहरबाट सुरु गर्दै छु, उहाँ भन्नुहुन्छ।']]);

  scene('26:1-24', 'temple', { light: 'day>dusk', props: 'crowd@340,kind=folk,n=12', cast: 'jeremiah@0 priest@-150,mad elder@120,in=2.95' }, [
    ['He stood in the yard of the temple at the time of the feast. "Say every word," God had told him. "Do not leave one out. Perhaps they will listen."', 'उनी चाडको बेला मन्दिरको चोकमा उभिए। "हरेक शब्द भन्नू," परमेश्वरले उनलाई भन्नुभएको थियो। "एउटै नछोड्नू। सायद तिनीहरूले सुन्नेछन्।"'],
    ['"This man must die!" shouted the priests and the prophets. "He has spoken against this city."', '"यो मानिस मर्नैपर्छ!" पुजारी र अगमवक्ताहरू कराए। "यसले यस सहरको विरुद्ध बोलेको छ।"'],
    ['jeremiah', 'The LORD sent me. Do with me what seems right to you. But know that if you kill me, you bring innocent blood on yourselves.', 'परमप्रभुले मलाई पठाउनुभयो। तपाईंहरूलाई जे ठीक लाग्छ, मलाई गर्नुहोस्। तर मलाई मार्नुभयो भने, निर्दोषको रगत आफैमाथि ल्याउनुहुन्छ भनी जान्नुहोस्।'],
    ['"He has spoken in the name of the LORD," said the officials, and some old men remembered the prophet Micah, and Jeremiah lived.', '"यिनी परमप्रभुको नाउँमा बोलेका हुन्," अधिकारीहरूले भने, र केही वृद्धले अगमवक्ता मीकालाई सम्झे, र यर्मिया बाँचे।'],
    ['Another prophet, Uriah, ran away to Egypt. They brought him back, and the king had him killed.', 'अर्को अगमवक्ता उरियाह मिश्रतिर भागे। तिनीहरूले उनलाई फर्काएर ल्याए, र राजाले उनलाई मार्न लगाए।'],
    ['But Ahikam, Shaphan\'s son, stood by Jeremiah, and the crowd did not get him.', 'तर शापानका छोरा अहीकाम यर्मियाको पक्षमा उभिए, र भिडले उनलाई पाएन।']]);

  scene('27:1-22,28:1-17', 'temple', { light: 'day>dark', props: 'crowd@340,kind=folk,n=12', cast: 'jeremiah@0,stick=1 hananiah@130,in=2.95,mad priest@-150' }, [
    ['Jeremiah walked about with a wooden yoke on his neck, and sent one to each of the kings round about.', 'यर्मिया आफ्नो घाँटीमा काठको जुवा राखेर हिँडे, र वरिपरिका हरेक राजालाई एउटा-एउटा पठाए।'],
    ['jeremiah', 'Put your necks under the yoke of the king of Babylon, and live.', 'आफ्ना घाँटी बेबिलोनका राजाको जुवामुनि राख, र बाँच।'],
    ['jeremiah', 'Do not listen to the prophets who say, "Soon the things from the temple will come back." Let them pray that what is left will not go too.', '"मन्दिरका सामान चाँडै फर्कनेछन्," भन्ने अगमवक्ताहरूको कुरा नसुन। बाँकी रहेको पनि नजाओस् भनी तिनीहरूले प्रार्थना गरून्।'],
    ['hananiah', 'So will God break the yoke of Babylon in two years!', 'परमेश्वरले बेबिलोनको जुवा दुई वर्षमा यसरी नै भाँच्नुहुनेछ!'],
    ['Hananiah pulled the yoke off Jeremiah\'s neck, and broke it in front of everyone.', 'हनन्याहले सबैको सामु यर्मियाको घाँटीबाट जुवा निकालेर भाँचिदिए।'],
    ['jeremiah', 'I wish it were so. But you have broken wood, and there will be iron in its place. God did not send you.', 'त्यस्तै भए हुन्थ्यो। तर तिमीले काठ भाँच्यौ, र त्यसको ठाउँमा फलाम हुनेछ। परमेश्वरले तिमीलाई पठाउनुभएको होइन।'],
    ['Hananiah died that same year.', 'हनन्याह त्यही वर्ष मरे।'], .6]);
});

part('A future and a hope', 'भविष्य र आशा', () => {
  scene('29:1-32', 'garden', { light: 'dusk>day', props: 'scroll@70,y=640 house@-280,s=.9', cast: 'jeremiah@0 baruch@120' }, [
    ['He wrote a letter to the captives in Babylon.', 'उनले बेबिलोनका कैदीहरूलाई एउटा पत्र लेखे।'],
    ['jeremiah', 'In the peace of that city you will have peace.', 'त्यस सहरको शान्तिमा तिमीहरूले शान्ति पाउनेछौ।'],
    ['jeremiah', 'Build houses and live in them. Plant gardens. Marry. Pray for the city where you are. "I know the plans I have for you," says the LORD, "to give you a future and a hope."', 'घरहरू बनाएर बस। बगैँचा लगाओ। विवाह गर। तिमीहरू भएको सहरको निम्ति प्रार्थना गर। "तिमीहरूका निम्ति बनाएका योजना म जान्दछु," परमप्रभु भन्नुहुन्छ, "तिमीहरूलाई भविष्य र आशा दिने।"'],
    ['jeremiah', 'After seventy years he will come for you, and bring you back to this place.', 'सत्तरी वर्षपछि उहाँ तिमीहरूका निम्ति आउनुहुनेछ, र तिमीहरूलाई यस ठाउँमा फर्काउनुहुनेछ।'],
    ['jeremiah', 'You will look for me, and find me, when you look for me with all your heart.', 'तिमीहरूले मलाई खोज्नेछौ, र सारा हृदयले खोज्दा मलाई भेट्टाउनेछौ।'],
    ['A man in Babylon wrote back to the priests, "Why have you not punished this madman?" And the priest read the letter out to Jeremiah.', 'बेबिलोनमा भएका एक जनाले पुजारीहरूलाई जवाफ लेखे, "तपाईंहरूले यो पागललाई किन दण्ड दिनुभएको छैन?" अनि पुजारीले त्यो चिठी यर्मियालाई पढेर सुनाए।'],
    ['Jeremiah answered him, in another letter: you have lied in God\'s name, and you will not see the good that is coming.', 'यर्मियाले अर्को पत्रमा उसलाई जवाफ दिए: तैँले परमेश्वरको नाममा झूट बोलेको छस्, र आउने भलाइ तैँले देख्नेछैनस्।']]);

  scene('30:1-24,31:1-40', 'hills', { light: 'night>gold', cast: 'jeremiah@-60 woman3@110,sad,in=2.95,out=5.95 folk@150,in=5.95,up folkw@200,in=5.95,up girl@245,in=5.95,up' }, [
    ['lord', 'Write in a book all the words I have told you. I will break the yoke from their neck.', 'मैले तँलाई भनेका सबै वचन पुस्तकमा लेख्। म तिनीहरूको घाँटीबाट जुवा भाँच्नेछु।'],
    ['lord', 'Your wound cannot be healed, and no one pleads for you. But I will heal you, because they called you an outcast, "Zion, whom no one wants."', 'तेरो घाउ निको हुन सक्दैन, र तेरो पक्षमा बोल्ने कोही छैन। तर म तँलाई निको पार्नेछु, किनभने तिनीहरूले तँलाई त्यागिएकी, "कसैले नचाहेकी सियोन" भने।'],
    ['lord', 'I will build you again, and you will take up your tambourines, and dance. Again you will plant vineyards on the hills of Samaria.', 'म तँलाई फेरि बनाउनेछु, र तैँले आफ्ना खैँजडी लिएर नाच्नेछस्। फेरि तैँले सामरियाका डाँडामा दाखबारी लगाउनेछस्।'],
    ['A voice is heard in Ramah, weeping. Rachel is crying for her children.', 'रामामा रुवाइको आवाज सुनिन्छ। राहेल आफ्ना सन्तानका निम्ति रुँदै छे।'],
    ['lord', 'Is Ephraim not my dear son? Every time I speak against him, I still remember him. My heart aches for him.', 'के एफ्राइम मेरो प्यारो छोरा होइन? जति पटक म उसको विरुद्ध बोल्छु, म उसलाई सम्झिरहन्छु। मेरो हृदय उसको निम्ति दुख्छ।'],
    ['lord', 'Dry your tears. They will come back. I have loved you with an everlasting love. I will make a new covenant, and write my law on their hearts, and remember their sin no more.', 'आफ्ना आँसु पुछ। तिनीहरू फर्कनेछन्। मैले तिमीहरूलाई अनन्त प्रेमले प्रेम गरेको छु। म नयाँ करार बाँध्नेछु, मेरो व्यवस्था तिनीहरूका हृदयमा लेख्नेछु, र तिनीहरूको पाप फेरि सम्झनेछैनँ।'],
    ['lord', 'The days are coming when I will make a new covenant. They will not need to teach each other, for they will all know me, from the least to the greatest.', 'दिनहरू आउँदैछन्, जब म नयाँ करार बाँध्नेछु। तिनीहरूले एकअर्कालाई सिकाउनुपर्नेछैन, किनभने सानादेखि ठूलासम्म सबैले मलाई चिन्नेछन्।'],
    ['lord', 'People will not say any more, "The fathers ate sour grapes, and the children\'s teeth hurt." Each one will answer for himself.', 'अब मानिसहरूले भन्नेछैनन्, "बुबाहरूले अमिला दाख खाए, र छोराछोरीका दाँत दुखे।" हरेकले आफ्नै जवाफ दिनेछ।'],
    ['lord', 'Only if the sun and the moon and the stars stop obeying me will Israel stop being a people before me.', 'सूर्य, चन्द्रमा र ताराले मेरो कुरा मान्न छोडे मात्र इस्राएल मेरो सामु एउटा जाति हुन छोड्नेछ।'],
    ['"I woke up," he says, "and looked round me. My sleep had been sweet."', '"म ब्यूँझेँ," उनी भन्छन्, "र वरिपरि हेरेँ। मेरो निद्रा मीठो भएको थियो।"']]);

  scene('32:1-44,33:1-26', 'prison', { light: 'dusk>dawn', props: 'scroll@70,y=640,in=0.95 jar@200,y=712,in=0.95', cast: 'jeremiah@0 hanamel@130 baruch@200,in=0.95' }, [
    ['Babylon\'s army was all around the city, and he was locked up in the guards\' yard. His cousin Hanamel came and asked him to buy a field.', 'बेबिलोनको सेनाले सहर घेरेको थियो, र उनी गारदको चोकमा थुनिएका थिए। उनका काकाका छोरा हनमेल आएर खेत किन्न भने।'],
    ['Who buys land in a lost war? Jeremiah did. He paid seventeen shekels of silver, and had the deed sealed in a clay jar.', 'हारेको युद्धमा कसले जग्गा किन्छ? यर्मियाले किने। उनले सत्र शेकेल चाँदी तिरे, र लिखतलाई माटोको भाँडोमा सुरक्षित राखे।'],
    ['jeremiah', 'Put the deed in a jar, Baruch, so that it will last a long time.', 'बारूक, यो लिखत घैँटोमा राख, ताकि यो धेरै समय टिकोस्।'],
    ['jeremiah', 'Ah, Lord God! You made the heavens and the earth. Nothing is too hard for you. But the siege ramps are at the wall, and you tell me to buy a field!', 'हे प्रभु परमेश्वर! तपाईंले आकाश र पृथ्वी बनाउनुभयो। तपाईंका निम्ति कुनै कुरा गाह्रो छैन। तर घेरा हाल्ने माटोको थुप्रो पर्खालसम्मै पुगेको छ, र तपाईं मलाई खेत किन्न भन्नुहुन्छ!'],
    ['lord', 'Houses and fields and vineyards will be bought again in this land. Is anything too hard for me?', 'यस देशमा घर, खेत र दाखबारी फेरि किनिनेछन्। के मेरो निम्ति कुनै कुरा असाध्यै गाह्रो छ?'],
    ['lord', 'I will give them one heart and one way. I will be glad to do them good, and plant them in this land with all my heart.', 'म तिनीहरूलाई एउटै हृदय र एउटै बाटो दिनेछु। तिनीहरूको भलाइ गर्न म खुसी हुनेछु, र आफ्नो सारा हृदयले तिनीहरूलाई यस देशमा रोप्नेछु।'],
    ['lord', 'Call to me, and I will answer you, and show you great and hidden things that you do not know.', 'मलाई पुकार्, र म तँलाई जवाफ दिनेछु, र तैँले नजानेका महान् र लुकेका कुरा तँलाई देखाउनेछु।'],
    ['lord', 'In this empty place the voice of the bride and the bridegroom will be heard again. As surely as day follows night, I will keep my promise to David.', 'यो रित्तो ठाउँमा दुलहा र दुलहीको सोर फेरि सुनिनेछ। रातपछि दिन आउनु जति पक्का छ, त्यति नै पक्का म दाऊदसँगको आफ्नो प्रतिज्ञा पूरा गर्नेछु।']]);

  scene('34:1-22,35:1-19', 'temple', { light: 'day>dusk', props: 'cup@-120,y=640,s=1.2,in=2.95 jar@-60,y=712,in=2.95', cast: 'jeremiah@0 servant@110,out=2.95 servant@160,id=sv,out=2.95 merchant@220,out=2.95 man5@-170,in=2.95 man6@-220,in=2.95' }, [
    ['When the army came, the rich set their slaves free in fear. When the danger passed, they took them back.', 'सेना आउँदा धनीहरूले डरले आफ्ना दासहरूलाई छोडिदिए। खतरा टरेपछि तिनीहरूलाई फेरि लिए।'],
    ['lord', 'Every seven years you were to let your brothers go free. That is what I asked of your fathers, when I freed them from Egypt.', 'हरेक सातौँ वर्ष तिमीहरूले आफ्ना दाजुभाइलाई स्वतन्त्र गर्नुपर्थ्यो। तिमीहरूका पुर्खालाई मिश्रबाट छुटाउँदा मैले त्यही भनेको थिएँ।'],
    ['lord', 'You did not give freedom to your brothers. See, I give you your freedom: to the sword, and to hunger.', 'तिमीहरूले आफ्ना दाजुभाइलाई स्वतन्त्रता दिएनौ। हेर, म तिमीहरूलाई स्वतन्त्रता दिन्छु: तरवार र भोकमरीका निम्ति।'],
    ['He set jars of wine before the Rechabites. "We drink no wine," they said, "for our forefather Jonadab told us not to, and to live in tents."', 'उनले रेकाबीहरूको सामु दाखमद्यका भाँडा राखिदिए। "हामी दाखमद्य पिउँदैनौँ," तिनीहरूले भने, "किनभने हाम्रा पुर्खा यहोनादाबले नपिउन, र पालमा बस्न भन्नुभयो।"'],
    ['lord', 'They have obeyed a man for two hundred years. But you have not listened to me.', 'तिनीहरूले दुई सय वर्षसम्म एक मानिसको आज्ञा मानेका छन्। तर तिमीहरूले मेरो कुरा सुनेका छैनौ।'],
    ['lord', 'The sons of Jonadab will always have someone to stand before me.', 'योनादाबका छोराहरूमा मेरो सामु उभिने मानिस सधैँ हुनेछ।']]);

  scene('36:1-32', 'room', { light: 'winter>dusk', props: 'fire@60,s=.8,y=710 scroll@-30,y=640,out=4.95 throne@200', cast: 'jehoiakim@170,out=6.95 baruch@-60,out=2.95 elder@-150,out=6.95 elder@-205,id=e2,out=6.95 jeremiah@-60,in=6.95 baruch@20,id=b3,in=6.95' }, [
    ['lord', 'Write down every word I have told you. Perhaps they will hear it, and turn back, and I will forgive them.', 'मैले तँलाई भनेका सबै कुरा लेख्। सायद तिनीहरूले सुन्नेछन्, र फर्कनेछन्, र म तिनीहरूलाई क्षमा गर्नेछु।'],
    ['Before this, in the days of Jehoiakim, Baruch had written down all of Jeremiah\'s words on a scroll. It was read out to the king by the fire in his winter house.', 'यसअगि, यहोयाकीमको समयमा, बारूकले यर्मियाका सबै वचन एउटा मुट्ठोमा लेखेका थिए। त्यो राजालाई जाडोको घरमा आगोको छेउमा पढेर सुनाइयो।'],
    ['"Go and hide," the officials told Baruch, "you and Jeremiah, and let no one know where you are."', '"गएर लुक," अधिकारीहरूले बारूकलाई भने, "तिमी र यर्मिया, र तिमीहरू कहाँ छौ, कसैलाई थाहा नहोस्।"'],
    ['After every few columns the king cut them off with a knife, and threw them in the fire, until nothing was left.', 'हरेक केही खण्डपछि राजाले चक्कुले ती काटे, र केही नरहेसम्म आगोमा फाले।'],
    ['Three men begged him not to burn it. He would not listen.', 'तीन जनाले नजलाउन उनलाई बिन्ती गरे। उनले सुनेनन्।'],
    ['He was not afraid, and did not tear his robes.', 'उनी डराएनन्, र आफ्ना लुगा च्यातेनन्।'],
    ['The king sent men to arrest them both. But the LORD had hidden them.', 'राजाले दुवैलाई पक्रन मानिस पठाए। तर परमप्रभुले उनीहरूलाई लुकाउनुभएको थियो।'],
    ['So Jeremiah took another scroll, and Baruch wrote it all again, and many more words were added.', 'त्यसैले यर्मियाले अर्को मुट्ठो लिए, र बारूकले सबै फेरि लेखे, र अरू धेरै वचन थपिए।'], .6]);
});

part('The well, the fire and the stone', 'इनार, आगो र ढुङ्गा', () => {
  scene('37:1-21', 'gate', { light: 'day>dusk', props: 'bread@60,y=712,in=4.95', cast: 'jeremiah@0 soldier@110,mad,out=3.95 elder@-110,mad,in=2.95,out=3.95 zedekiah@120,in=3.95' }, [
    ['King Zedekiah sent to him and said, "Pray for us." For Pharaoh\'s army was on its way from Egypt.', 'राजा सिदकियाहले उनलाई खबर पठाए, "हाम्रा निम्ति प्रार्थना गर्नुहोस्।" किनभने फारोको सेना मिश्रबाट आउँदै थियो।'],
    ['jeremiah', 'Pharaoh\'s army will go home again. Do not fool yourselves that the Babylonians will leave.', 'फारोको सेना घर फर्कनेछ। बेबिलोनीहरू जानेछन् भनी आफूलाई नठग।'],
    ['The Babylonians drew back for a while, and Jeremiah started out for his own village. At the gate a guard took hold of him. "You are deserting to the enemy!"', 'बेबिलोनीहरू केही समय पछि हटे, र यर्मिया आफ्नै गाउँतिर हिँडे। ढोकामा एउटा पहरेदारले उनलाई समात्यो। "तिमी शत्रुतिर भाग्दैछौ!"'],
    ['"It is a lie!" he said. They beat him, and shut him in an underground cell for many days.', '"यो झूट हो!" उनले भने। तिनीहरूले उनलाई पिटे, र धेरै दिन जमिनमुनिको कोठामा थुने।'],
    ['zedekiah', 'Is there any word from the LORD?', 'के परमप्रभुबाट कुनै वचन छ?'],
    ['jeremiah', 'There is. You will be given into the hand of the king of Babylon. What have I done to you, that I am in prison? Do not send me back there to die.', 'छ। तपाईं बेबिलोनका राजाको हातमा दिइनुहुनेछ। मैले तपाईंलाई के गरेँ र म झ्यालखानामा छु? मलाई मर्न त्यहाँ फेरि नपठाउनुहोस्।'],
    ['The king kept him in the guards\' yard, and gave him a loaf each day, until all the bread in the city was gone.', 'सहरको सबै रोटी नसकिउन्जेल, राजाले उनलाई पहरेदारहरूको चोकमा राखे, र हरेक दिन एउटा रोटी दिए।']]);

  scene('38:1-28', 'cave', { light: 'dark>dusk', props: 'light@0,s=.8 net@0,y=560,s=.6,in=1.95,out=3.95', cast: 'jeremiah@0,sad ebed@150,y=640,in=0.95,out=3.95 zedekiah@150,in=3.95' }, [
    ['"He takes the heart out of the soldiers," said the officials, and they let Jeremiah down into a well with no water in it, and he sank into the mud.', '"यसले सिपाहीहरूको मन मार्छ," अधिकारीहरूले भने, र तिनीहरूले यर्मियालाई पानी नभएको इनारमा झारिदिए, र उनी हिलोमा भासिए।'],
    ['Only a foreigner spoke up for him: Ebed-Melech, a man of Cush who served in the palace.', 'एक जना विदेशीले मात्र उनको पक्षमा बोले: महलमा सेवा गर्ने कूशी मानिस एबेद-मेलेक।'],
    ['ebed', 'Put these old rags under your arms, so that the ropes do not hurt you.', 'डोरीले तपाईंलाई नदुखाओस्, यी थोत्रा कपडा काखीमुनि राख्नुहोस्।'],
    ['Thirty men went with him, and they pulled Jeremiah up out of the mud with the ropes.', 'तीस जना मानिस उनीसँग गए, र तिनीहरूले यर्मियालाई डोरीले हिलोबाट माथि ताने।'],
    ['King Zedekiah asked him in secret, "What does the LORD say?" "Surrender," said Jeremiah, "and you will live." But the king was too afraid.', 'राजा सिदकियाहले गुप्तमा उनलाई सोधे, "परमप्रभु के भन्नुहुन्छ?" "आत्मसमर्पण गर्नुहोस्," यर्मियाले भने, "र तपाईं बाँच्नुहुनेछ।" तर राजा साह्रै डराए।'],
    ['jeremiah', 'Listen to the LORD, and it will go well with you. If you will not go out to them, the city will be burned, and you will not escape.', 'परमप्रभुको कुरा सुन्नुहोस्, र तपाईंको भलो हुनेछ। तपाईं तिनीहरूकहाँ जानुभएन भने सहर जलाइनेछ, र तपाईं उम्कनुहुनेछैन।'],
    ['"Do not tell anyone what we said," the king told him.', '"हामीले के कुरा गर्यौँ, कसैलाई नभन," राजाले उनलाई भने।']]);

  scene('39:1-18', 'jerusalem', { light: 'ember>dusk', props: 'fire@-220,s=1.3 fire@220,s=1.3 crowd@340,kind=babylon,n=14', cast: 'babylonian@130 zedekiah@60,sad,out=1.95 ebed@-60,in=3.95', fall: k => seg(k, 0.1, 1) }, [
    ['In the eleventh year of Zedekiah the wall was broken. The king fled by night, but they caught him near Jericho, killed his sons, blinded him, and took him to Babylon in chains.', 'सिदकियाहको एघारौँ वर्षमा पर्खाल भत्काइयो। राजा राति भागे, तर तिनीहरूले उनलाई यरीहोनजिकै समाते, उनका छोराहरूलाई मारे, उनलाई अन्धा बनाए, र साङ्लाले बाँधेर बेबिलोन लगे।'],
    ['They burned the palace and the houses.', 'तिनीहरूले महल र घरहरू जलाए।'],
    ['To the poor, who had nothing, they gave vineyards and fields.', 'केही नहुने गरिबहरूलाई तिनीहरूले दाखबारी र खेतहरू दिए।'],
    ['Nebuchadnezzar gave orders about Jeremiah. "Look after him. Do him no harm, and do for him whatever he asks."', 'नबूकदनेसरले यर्मियाको विषयमा आदेश दिए। "उनको हेरचाह गर। उनलाई हानि नगर, र उनले जे भन्छन् त्यही गर।"'],
    ['lord', 'Go and tell Ebed-Melech: I will save you on that day, because you trusted in me.', 'गएर एबेद-मेलेकलाई भन्: त्यस दिन म तँलाई बचाउनेछु, किनभने तैँले ममा भरोसा गरिस्।']]);

  scene('40:1-16,41:1-18', 'town', { light: 'dawn>dark', props: 'table@110,s=1,in=3.95 basket@200,y=712,in=2.95,out=3.95', cast: 'babylonian@110,out=1.95 jeremiah@-40,out=3.95 gedaliah@80,in=1.95,out=4.95 man4@160,in=2.95,out=3.95 man2@160,mad,in=3.95,out=4.95 folk@60,in=4.95,sad folkw@120,in=4.95,sad' }, [
    ['The captain of Babylon let Jeremiah go free. He could live well in Babylon. He chose to stay with the poor who were left.', 'बेबिलोनका कप्तानले यर्मियालाई स्वतन्त्र छोडिदिए। उनी बेबिलोनमा सुखसँग बस्न सक्थे। उनले बाँकी रहेका गरिबहरूसँगै बस्न रोजे।'],
    ['"Your God said this would happen," the captain told him, "and now it has happened. Today I take the chains from your hands."', '"तपाईंका परमेश्वरले यस्तो हुनेछ भन्नुभएको थियो," कप्तानले उनलाई भने, "र अहिले भयो। आज म तपाईंका हातबाट साङ्ला फुकाल्छु।"'],
    ['Gedaliah, a good man, was made governor. "Do not be afraid to serve the Babylonians," he said. "Settle down, and gather your wine and your summer fruit."', 'असल मानिस गदल्याह बडाहाकिम बनाइए। "बेबिलोनीहरूको सेवा गर्न नडराओ," उनले भने। "बसोबास गर, र आफ्नो दाखमद्य र गर्मीका फल बटुल।"'],
    ['People came home from Moab and Ammon, and they had a great harvest that year.', 'मानिसहरू मोआब र अम्मोनबाट घर फर्के, र त्यस वर्ष तिनीहरूले ठूलो कटनी गरे।'],
    ['He was warned of a plot, and would not believe it. Ishmael, of the royal family, killed him at his own table.', 'षड्यन्त्रको चेतावनी दिइँदा उनले पत्याएनन्। राजपरिवारका इश्माएलले उनलाई उनकै टेबलमा मारे।'],
    ['Ishmael killed seventy pilgrims too, and carried off the rest. Johanan rescued them, and now they were all afraid of Babylon.', 'इश्माएलले सत्तरी जना तीर्थयात्रीलाई पनि मारे, र बाँकीलाई लगे। योहानानले तिनीहरूलाई छुटाए, र अब तिनीहरू सबै बेबिलोनसँग डराए।'], .6]);
});

part('Down to Egypt', 'मिश्रतिर ओरालो', () => {
  scene('42:1-22,43:1-13', 'road', { light: 'day>dusk', props: 'donkey@-250,s=.9,in=2.95 stones@-110,y=720,s=.5,in=3.95', cast: 'jeremiah@0 baruch@-60 folk@130 folkw@190 man1@245,mad' }, [
    ['"Ask God what we should do," said the people, "and we will obey." After ten days he answered: "Stay in this land, and do not be afraid."', '"हामी के गरौँ, परमेश्वरलाई सोध्नुहोस्," मानिसहरूले भने, "र हामी मान्नेछौँ।" दस दिनपछि उनले जवाफ दिए: "यसै देशमा बस, र नडराओ।"'],
    ['jeremiah', 'I am sorry for the harm that has come to you, he says. I am with you, to save you.', 'तिमीहरूमाथि आएको हानिले म दुःखी छु, उहाँ भन्नुहुन्छ। तिमीहरूलाई बचाउन म तिमीहरूसँग छु।'],
    ['He warned them, "If you go to Egypt, the sword you fear will find you there."', 'उनले तिनीहरूलाई चेताए, "तिमीहरू मिश्र गयौ भने, तिमीहरू डराएको तरवारले तिमीहरूलाई त्यहीँ भेट्टाउनेछ।"'],
    ['"You are lying!" they said, and went to Egypt, and took the old man with them.', '"तपाईं झूट बोल्दै हुनुहुन्छ!" तिनीहरूले भने, र मिश्र गए, र ती वृद्धलाई पनि सँगै लगे।'],
    ['At Pharaoh\'s door in Tahpanhes he buried great stones. "Here the king of Babylon will set his throne."', 'तहपनेसमा फारोको ढोकानेर उनले ठूला ढुङ्गा गाडे। "बेबिलोनका राजाले आफ्नो सिंहासन यहीँ राख्नेछन्।"'],
    ['jeremiah', 'He will wrap himself in Egypt, as a shepherd wraps himself in his cloak, and walk away in peace.', 'गोठालोले आफूलाई खास्टोमा बेरेझैँ उसले आफूलाई मिश्रमा बेर्नेछ, र शान्तिसँग गएर जानेछ।']]);

  scene('44:1-30,45:1-5', 'egypt', { light: 'dusk>night', props: 'smoke@220,y=700,s=.5 scroll@-130,y=640,in=3.95', cast: 'jeremiah@0,sad baruch@-90,in=3.95 folkw@130,out=3.95 woman3@190,out=3.95 folk@245,out=3.95' }, [
    ['There they burned incense to the Queen of Heaven. "When we did this before, we had plenty of bread," they said. He warned them for the last time.', 'त्यहाँ तिनीहरूले स्वर्गकी रानीलाई धूप बाले। "पहिले यसो गर्दा हामीसँग प्रशस्त रोटी थियो," तिनीहरूले भने। उनले तिनीहरूलाई अन्तिम पटक चेतावनी दिए।'],
    ['folkw', 'We will keep on burning incense to her. Since we stopped, we have had nothing but hunger and the sword.', 'हामी उनलाई धूप बालिरहनेछौँ। हामीले छोडेदेखि हामीले भोक र तरवार मात्र पाएका छौँ।'],
    ['jeremiah', 'The LORD remembered that smoke. It is why your land is a ruin today.', 'परमप्रभुले त्यो धुवाँ सम्झनुभयो। आज तिमीहरूको देश उजाड हुनुको कारण त्यही हो।'],
    ['That was the last time he warned them.', 'उनले तिनीहरूलाई चेताएको त्यो अन्तिम पल्ट थियो।'],
    ['jeremiah', 'Baruch, do you look for great things for yourself? Do not look for them. But wherever you go, God will give you your life.', 'बारूक, के तिमी आफ्नो निम्ति ठूला कुरा खोज्छौ? नखोज। तर तिमी जहाँ गए पनि परमेश्वरले तिमीलाई तिम्रो जीवन दिनुहुनेछ।']]);

  scene('46:1-28,47:1-7', 'nile', { light: 'day>storm', props: 'chariot@220,s=.9', cast: 'jeremiah@-40' }, [
    ['He had words for the nations too: Egypt, Philistia, Moab, Ammon, Edom, Damascus, Kedar, Elam. Even for Moab he wept, and for some of them he promised a new day.', 'जातिहरूका निम्ति पनि उनका वचन थिए: मिश्र, पलिश्त, मोआब, अम्मोन, एदोम, दमस्कस, केदार, एलाम। मोआबको निम्ति पनि उनी रोए, र कतिलाई नयाँ दिनको प्रतिज्ञा दिए।'],
    ['jeremiah', 'Get your shields ready! Put on your armour! But what do I see? Their strong men run, and do not look back.', 'ढाल तयार गर! कवच लगाओ! तर म के देख्छु? तिनीहरूका बलिया मानिस भाग्छन्, र फर्केर हेर्दैनन्।'],
    ['jeremiah', 'Egypt rises like the Nile, and says, "I will cover the earth." But no medicine will heal you, daughter of Egypt.', 'मिश्र नील नदीझैँ उठ्छ, र भन्छ, "म पृथ्वीलाई ढाक्नेछु।" तर मिश्रकी छोरी, कुनै औषधिले तँलाई निको पार्नेछैन।'],
    ['jeremiah', 'They call Pharaoh "a big noise who missed his chance". Egypt is a fine young cow, but a horsefly is coming from the north.', 'तिनीहरू फारोलाई "मौका गुमाएको ठूलो हल्ला" भन्छन्। मिश्र एउटा राम्रो कोरली हो, तर उत्तरबाट डाँस आउँदै छ।'],
    ['lord', 'Do not be afraid, Jacob my servant. I am with you.', 'नडरा, मेरो दास याकूब। म तँसँग छु।'],
    ['jeremiah', 'And Philistia: fathers will not turn back for their children. Sword of the LORD, how long until you are quiet?', 'अनि पलिश्त: बुबाहरू आफ्ना छोराछोरीका निम्ति पनि फर्कनेछैनन्। ए परमप्रभुको तरवार, तँ कहिले शान्त हुन्छस्?']]);

  scene('48:1-47,49:1-39', 'hills', { light: 'gold>dusk', props: 'jar@140,y=712,in=0,out=2.95 eagle@180,h=280,in=2.95', cast: 'jeremiah@0' }, [
    ['jeremiah', 'Moab has been at ease since he was young, like wine left on its dregs, never poured from jar to jar. Now he will be poured out. My heart cries for Moab like a flute.', 'मोआब जवानीदेखि चैनमा छ, भाँडोबाट भाँडोमा कहिल्यै नखन्याइएको, थिग्रिएको दाखमद्यझैँ। अब त्यो खन्याइनेछ। मेरो हृदय मोआबका निम्ति बाँसुरीझैँ रुन्छ।'],
    ['jeremiah', 'Leave the towns, you people of Moab, and live among the rocks. Be like the dove that nests at the mouth of a cave.', 'ए मोआबका मानिसहरू हो, सहर छोड, र चट्टानमा बस। गुफाको मुखमा गुँड लगाउने ढुकुरजस्तै होओ।'],
    ['jeremiah', 'Ammon, why do you boast of your valleys?', 'अम्मोन, तँ किन आफ्ना उपत्यकाको घमण्ड गर्छस्?'],
    ['jeremiah', 'Edom, you who live in the clefts of the rock! Though you build your nest as high as the eagle, I will bring you down from there.', 'चट्टानका चिरामा बस्ने एदोम! तैँले गरुडझैँ अग्लो ठाउँमा गुँड बनाए पनि, म तँलाई त्यहाँबाट तल झार्नेछु।'],
    ['jeremiah', 'Leave your orphans with me, he says. I will keep them alive. And let your widows trust in me.', 'तिमीहरूका अनाथलाई मसँग छोड, उहाँ भन्नुहुन्छ। म तिनीहरूलाई जीवित राख्नेछु। र तिमीहरूका विधवाले ममाथि भरोसा गरून्।'],
    ['jeremiah', 'And Damascus, and the tents of Kedar, and far-off Elam. Yet to Moab, and Ammon, and Elam he says, "In the last days I will bring them back."', 'अनि दमस्कस, र केदारका पाल, र टाढाको एलाम। तैपनि मोआब, अम्मोन र एलामलाई उहाँ भन्नुहुन्छ, "अन्तिम दिनमा म तिनीहरूलाई फर्काएर ल्याउनेछु।"']]);

  scene('50:1-46,51:1-64', 'babylon', { light: 'dusk>night', props: 'sheep@-230,n=4,out=4.95 scroll@60,y=640,in=5.95 stones@60,y=650,s=.3,in=5.95', cast: 'jeremiah@-40,out=5.95 man4@0,in=5.95' }, [
    ['jeremiah', 'My people have been lost sheep. Their shepherds led them astray. Flee out of the middle of Babylon, and go home!', 'मेरा मानिस हराएका भेडा भएका छन्। तिनका गोठालाहरूले तिनलाई भड्काए। बेबिलोनको बीचबाट भाग, र घर जाओ!'],
    ['jeremiah', 'They will ask the way to Zion, weeping as they go. "Come," they will say, "let us join ourselves to the LORD."', 'तिनीहरू रुँदै जाँदै सियोनको बाटो सोध्नेछन्। "आओ," तिनीहरू भन्नेछन्, "हामी परमप्रभुसँग जोडिऔँ।"'],
    ['The longest word was for Babylon, the hammer of the whole earth. The hammer itself would be broken.', 'सबैभन्दा लामो वचन सारा पृथ्वीको घन बेबिलोनको निम्ति थियो। त्यो घन आफै भाँचिनेथियो।'],
    ['jeremiah', 'I set a trap for you, Babylon, and you were caught before you knew it. Pay her back for what she has done.', 'ए बेबिलोन, मैले तेरो निम्ति पासो थापेँ, र तैँले थाहा पाउनुअघि नै परिस्। त्यसले जे गरेको छ त्यही त्यसलाई फर्काओ।'],
    ['jeremiah', 'Babylon was a gold cup in the LORD\'s hand, and the nations drank from it and went mad. Now she has fallen.', 'बेबिलोन परमप्रभुको हातमा सुनको कचौरा थियो, र जातिहरूले त्यसबाट पिएर पागल भए। अहिले त्यो ढलेको छ।'],
    ['jeremiah', 'The wide walls of Babylon will be levelled, and her high gates burned. The peoples tire themselves for nothing.', 'बेबिलोनका फराकिला पर्खाल भत्काइनेछन्, र उसका अग्ला ढोका जलाइनेछन्। जातिहरू व्यर्थैका निम्ति थाक्छन्।'],
    ['Baruch\'s brother Seraiah carried the scroll there, tied a stone to it, and threw it into the Euphrates. "So will Babylon sink, and not rise again."', 'बारूकका भाइ सरायाहले त्यो मुट्ठो त्यहाँ लगे, त्यसमा ढुङ्गा बाँधे, र यूफ्रेटिस नदीमा फाले। "बेबिलोन यसरी नै डुब्नेछ, र फेरि उठ्नेछैन।"']]);

  scene('52:1-34', 'babhall', { light: 'dark>dawn', props: 'table@80,s=1,in=2.95 lamp@-180,y=520', cast: 'levite@-90,sad,out=2.95 king@30,in=2.95 babylonian@190,in=2.95' }, [
    ['The book ends by telling the fall of the city once more: the temple burned, the bronze pillars broken up, the people counted and led away.', 'पुस्तक सहरको पतनको कुरा फेरि एक पटक सुनाएर सकिन्छ: मन्दिर जलाइयो, काँसाका खम्बाहरू टुक्राइए, मानिसहरू गनिए र लगिए।'],
    ['They took even the pots and the shovels, the lamp snuffers and the bowls, and all that was gold, and all that was silver.', 'तिनीहरूले भाँडा र बेल्चा, बत्ती काट्ने कैँची र कचौरासमेत, र सुनका सबै, र चाँदीका सबै लगे।'],
    ['Four thousand six hundred went into exile, each one of them a name and a house.', 'चार हजार छ सय जना निर्वासनमा गए, हरेकको एउटा नाउँ र एउटा घर थियो।'],
    ['But after thirty-seven years King Jehoiachin was let out of prison, and given new clothes, and a place at the table. A small light, far from home.', 'तर सैँतीस वर्षपछि राजा यहोयाकीनलाई झ्यालखानाबाट निकालियो, र नयाँ लुगा, र टेबलमा ठाउँ दिइयो। घरबाट टाढा, एउटा सानो ज्योति।'], 1]);
});
