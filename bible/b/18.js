/* Job. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ job: { like: 'old', name: ['Job', 'अय्यूब'], beard: '#8A7A6E', mantle: '#3E6E8A' }, joba: { like: 'old', name: ['Job', 'अय्यूब'], beard: '#8A7A6E', cloth: '#8A7E70', mantle: null, rough: 1, hat: 'none', bald: 1 }, wife: { like: 'woman3', name: ['Job\'s wife', 'अय्यूबकी पत्नी'] }, eliphaz: { like: 'elder', name: ['Eliphaz', 'एलीपज'] }, bildad: { like: 'man4', name: ['Bildad', 'बिल्दद'] }, zophar: { like: 'man1', name: ['Zophar', 'सोपर'], mantle: '#8A5A2E' }, elihu: { like: 'man3', name: ['Elihu', 'एलीहू'], beard: null } });

part('The man who lost everything', 'सबै कुरा गुमाउने मानिस', () => {
  scene('1:1-5', 'pasture', { light: 'dawn>gold', props: 'camel@-280,s=.9 sheep@300,n=8 altar@150,s=.8,fire=1,in=3.95', cast: 'job@0 wife@-70 girl@-130 boy@80' }, [
    ['In the land of Uz lived a man named Job. He was honest and good, he respected God, and he turned away from evil.', 'ऊज देशमा अय्यूब नाउँका एक मानिस थिए। उनी सोझा र असल थिए, परमेश्वरको डर मान्थे, र खराबीबाट तर्किन्थे।'],
    ['He had seven sons and three daughters.', 'उनका सात छोरा र तीन छोरी थिए।'],
    ['He had seven thousand sheep, three thousand camels, five hundred pairs of oxen and five hundred donkeys. He was the greatest man in all the east.', 'उनका सात हजार भेडा, तीन हजार ऊँट, पाँच सय हल गोरु र पाँच सय गधा थिए। पूर्वभरि उनी सबभन्दा महान् मानिस थिए।'],
    ['His sons gave feasts in their houses by turns, and called their sisters to eat with them.', 'उनका छोराहरूले पालैपालो आफ्ना घरमा भोज दिन्थे, र आफ्ना दिदीबहिनीलाई सँगै खान बोलाउँथे।'],
    ['After each feast Job rose early and gave an offering for every one of them. "Perhaps my children have sinned in their hearts," he said. He always did this.', 'हरेक भोजपछि अय्यूब बिहानै उठेर हरेकका निम्ति भेटी चढाउँथे। "सायद मेरा सन्तानले मनमा पाप गरे होलान्," उनी भन्थे। उनी सधैँ यसै गर्थे।']]);

  scene('1:6-12', 'heaven', { light: 'heaven>heaven', props: 'light@0,s=1.6', cast: 'satan@90 angel@-180 angel@-250,id=a2' }, [
    ['One day, in heaven, the sons of God came before the LORD, and Satan came with them.', 'एक दिन स्वर्गमा परमेश्वरका छोराहरू परमप्रभुको सामु आए, र तिनीहरूसँगै शैतान पनि आयो।'],
    ['lord', 'Where have you come from?', 'तँ कहाँबाट आइस्?'],
    ['satan', 'From going to and fro on the earth.', 'पृथ्वीमा यताउता घुमेर।'],
    ['lord', 'Have you seen my servant Job? There is no one like him on the earth.', 'के तैँले मेरो दास अय्यूबलाई देखिस्? पृथ्वीमा ऊजस्तो कोही छैन।'],
    ['satan', 'Does Job love God for nothing? You have put a hedge around him on every side. Take away all he has, and he will curse you to your face.', 'के अय्यूबले त्यसै परमेश्वरको डर मान्छ र? तपाईंले उसलाई चारैतिरबाट बार लगाउनुभएको छ। उसको सबै खोस्नुहोस्, र उसले तपाईंको मुखैमा सराप्नेछ।'],
    ['lord', 'All that he has is in your hand. Only do not touch him.', 'उसको सबै कुरा तेरो हातमा छ। उसलाई मात्र नछो।']]);

  scene('1:13-22', 'town', { light: 'day>storm', props: 'lightning@240,in=0.95,out=1.95 dust@-240,s=1.5,in=2.95', cast: 'job@0,out=3.95 messenger@90,out=3.95 messenger@150,id=m2,in=0.95 servant@200,in=1.95 messenger@250,id=m3,in=2.95 joba@0,in=3.95,kneel', rain: 1 }, [
    ['A servant came running. "We were ploughing when raiders fell on us. They took the oxen and the donkeys, and killed your men. I alone escaped to tell you."', 'एउटा नोकर दगुर्दै आयो। "हामी जोत्दै थियौँ, अनि लुटेराहरू हामीमाथि आइलागे। तिनीहरूले गोरु र गधाहरू लगे, र तपाईंका मानिसहरूलाई मारे। खबर दिन म मात्र उम्केँ।"'],
    ['He was still speaking when another came. "Fire fell from heaven and burned the sheep and the shepherds. I alone escaped to tell you."', 'ऊ बोल्दै थियो, अर्को आइपुग्यो। "आकाशबाट आगो खसेर भेडा र गोठालाहरूलाई जलायो। खबर दिन म मात्र उम्केँ।"'],
    ['He was still speaking when another came. "The Chaldeans came in three bands and took the camels. I alone escaped to tell you."', 'ऊ बोल्दै थियो, अर्को आइपुग्यो। "कल्दीहरू तीन टोली भएर आए र ऊँटहरू लगे। खबर दिन म मात्र उम्केँ।"'],
    ['And then another. "Your sons and daughters were eating together. A great wind came from the desert and struck the house, and it fell on them."', 'अनि फेरि अर्को। "तपाईंका छोराछोरी सँगै खाँदै थिए। मरुभूमिबाट ठूलो बतास आएर घरलाई हिर्कायो, र त्यो तिनीहरूमाथि ढल्यो।"'],
    ['Job tore his robe, and shaved his head, and fell to the ground, and worshipped.', 'अय्यूबले आफ्नो वस्त्र च्याते, टाउको खौरे, र भुइँमा घोप्टो परेर आराधना गरे।'],
    ['joba', 'Naked I came from my mother, and naked I will go back. The LORD gave, and the LORD has taken away. Blessed be the name of the LORD.', 'म आमाको गर्भबाट नाङ्गै आएँ, र नाङ्गै फर्कनेछु। परमप्रभुले दिनुभयो, र परमप्रभुले नै लैजानुभयो। परमप्रभुको नाउँ धन्यको होस्।'],
    ['In all this Job did not blame God.', 'यी सबैमा अय्यूबले परमेश्वरलाई दोष दिएनन्।']]);

  scene('2:1-10', 'ruins', { light: 'heaven>storm', props: 'light@0,s=1.3,out=2.95 dust@0,s=.5,in=2.95', cast: 'satan@110,out=2.95 joba@0,sit,in=2.95 wife@90,in=3.95,mad' }, [
    ['lord', 'He still holds on to his goodness, though you turned me against him without cause.', 'कारणविना तैँले मलाई उसको विरुद्ध उक्साए तापनि ऊ अझै आफ्नो असलपनमा अडिग छ।'],
    ['satan', 'Skin for skin! A man will give all he has for his life. Touch his body, and he will curse you.', 'छालाको सट्टा छाला! मानिसले आफ्नो ज्यानका निम्ति सबै कुरा दिन्छ। उसको शरीरलाई छुनुहोस्, र उसले तपाईंलाई सराप्नेछ।'],
    ['lord', 'He is in your hand. Only spare his life.', 'ऊ तेरो हातमा छ। उसको ज्यान मात्र छोड्।'],
    ['Job was covered with sores from his feet to his head. He sat down among the ashes, and scraped himself with a broken pot.', 'अय्यूब पाउदेखि टाउकोसम्म घाउले ढाकिए। उनी खरानीमा बसे, र फुटेको भाँडाको टुक्राले आफूलाई कनाए।'],
    ['wife', 'Do you still hold on to your goodness? Curse God, and die!', 'के तपाईं अझै आफ्नो असलपनमा अडिग हुनुहुन्छ? परमेश्वरलाई सराप्नुहोस्, र मर्नुहोस्!'],
    ['joba', 'You talk as the foolish talk. Shall we take good from the hand of God, and not take trouble?', 'तिमी मूर्खहरूजस्तै बोल्छ्यौ। के हामी परमेश्वरको हातबाट असल मात्र लिऔँ, र दुःख नलिऔँ?']]);

  scene('2:11-13', 'ruins', { light: 'storm>night', props: 'dust@0,s=.4', cast: 'joba@0,sit eliphaz@-110 bildad@-180 zophar@130' }, [
    ['Three friends heard of it, Eliphaz, Bildad and Zophar, and they agreed to go and comfort him.', 'तीन जना साथीले यो सुने, एलीपज, बिल्दद र सोपर, र तिनीहरू उनलाई सान्त्वना दिन जान सहमत भए।'],
    ['From far off they did not even know him. They wept aloud, and tore their robes, and threw dust on their heads.', 'टाढाबाट तिनीहरूले उनलाई चिन्नै सकेनन्। तिनीहरू डाँको छोडेर रोए, वस्त्र च्याते, र टाउकोमा धूलो छरे।'],
    ['They sat with him on the ground seven days and seven nights. No one said a word, for they saw how great his pain was.', 'तिनीहरू उनीसँग सात दिन र सात रात भुइँमा बसे। कसैले एक शब्द बोलेन, किनभने तिनीहरूले उनको पीडा कति ठूलो छ भनी देखे।']]);

  scene('3:1-26', 'ruins', { light: 'night>dark', cast: 'joba@0,sit eliphaz@-110,sit bildad@-180,sit zophar@130,sit' }, [
    ['Then Job opened his mouth. He did not curse God. He cursed the day of his birth.', 'त्यसपछि अय्यूबले मुख खोले। उनले परमेश्वरलाई सरापेनन्। आफू जन्मेको दिनलाई सरापे।'],
    ['joba', 'Let that day be darkness. Let its stars go out. Let it look for light, and have none.', 'त्यो दिन अन्धकार होस्। त्यसका ताराहरू निभून्। त्यसले उज्यालो खोजोस्, र नपाओस्।'],
    ['joba', 'In the grave the wicked stop troubling, and the weary are at rest. The prisoner no longer hears the taskmaster\'s voice.', 'चिहानमा दुष्टहरूले सताउन छोड्छन्, र थाकेकाहरूले विश्राम पाउँछन्। कैदीले नाइकेको सोर फेरि सुन्दैन।'],
    ['joba', 'Why is light given to a man whose way is hidden? The thing I feared has come on me. I have no peace, no quiet, no rest.', 'बाटो लुकेको मानिसलाई किन उज्यालो दिइन्छ? म जेदेखि डराउँथेँ, त्यही ममाथि आयो। मलाई न शान्ति छ, न चैन, न विश्राम।'], .6]);
});

part('Words on the ash heap', 'खरानीको थुप्रोमा बोलिएका कुरा', () => {
  scene('4:1-21', 'ruins', { light: 'night>dusk', props: 'lion@260,s=.9,in=0.95,out=1.95', cast: 'joba@0,sit eliphaz@-110 bildad@-180,sit zophar@130,sit' }, [
    ['eliphaz', 'You have strengthened so many weak hands. Now trouble touches you, and you lose heart.', 'तिमीले कति कमजोर हातलाई बलियो बनायौ। अब दुःखले तिमीलाई छुन्छ, र तिमी हरेस खान्छौ।'],
    ['eliphaz', 'Think now: who that was innocent ever perished? Those who sow trouble reap it.', 'विचार गर: निर्दोष मानिस कहिले नाश भएको छ? दुःख छर्नेहरूले त्यही कटनी गर्छन्।'],
    ['eliphaz', 'Even the roaring of the lion is silenced.', 'सिंहको गर्जन पनि चुप लाग्छ।'],
    ['eliphaz', 'In the night a breath went past my face, and my hair stood up. I heard a voice: Can a man be more just than God?', 'राति मेरो मुखनिरबाट एउटा सास गयो, र मेरो रौँ ठाडो भयो। मैले एउटा सोर सुनेँ: के मानिस परमेश्वरभन्दा बढी न्यायी हुन सक्छ?'],
    ['eliphaz', 'We live in houses of clay. Between morning and evening we are broken, like a moth, and no one notices.', 'हामी माटाका घरमा बस्छौँ। बिहान र साँझको बीचमा हामी पुतलीझैँ नष्ट हुन्छौँ, र कसैले थाहा पाउँदैन।']]);

  scene('5:1-27', 'ruins', { light: 'dusk>day', props: 'fire@180,s=.6,out=0.95 wheat@240,n=3,in=2.95', cast: 'joba@0,sit eliphaz@-110 bildad@-180,sit zophar@130,sit', rain: k => seg(k, .9, 1.3) - seg(k, 1.8, 2.2) }, [
    ['eliphaz', 'Man is born to trouble, as surely as sparks fly upward.', 'आगोका झिल्का माथि उडेजस्तै मानिस दुःखका निम्ति जन्मन्छ।'],
    ['eliphaz', 'As for me, I would take my case to God. He sends rain on the fields. He lifts up those who mourn.', 'म भए, आफ्नो कुरा परमेश्वरकहाँ लैजान्थेँ। उहाँले खेतहरूमा पानी पठाउनुहुन्छ। शोक गर्नेहरूलाई उहाँले उठाउनुहुन्छ।'],
    ['eliphaz', 'Happy is the one whom God corrects. He wounds, and he binds up. His hands hurt, and his hands heal.', 'परमेश्वरले सुधार्नुहुने मानिस धन्यको हो। उहाँले घाउ लगाउनुहुन्छ, र पट्टी बाँध्नुहुन्छ। उहाँका हातले चोट दिन्छन्, र उहाँकै हातले निको पार्छन्।'],
    ['eliphaz', 'You will come to your grave in a full old age, like sheaves brought in at harvest. We have studied it, and it is true.', 'कटनीमा बिटा ल्याइएजस्तै तिमी पूरा बुढेसकालमा चिहानमा जानेछौ। हामीले यो खोजेका छौँ, र यो साँचो हो।']]);

  scene('6:1-30', 'wild', { light: 'day>gold', props: 'scales@-220,y=700,s=.9,out=1.95 camel@240,n=3,s=.8,in=2.95', cast: 'joba@0,sit eliphaz@-110 bildad@-180,sit zophar@130,sit' }, [
    ['joba', 'If my trouble could be weighed, it would be heavier than the sand of the seas. That is why my words are wild.', 'मेरो दुःख तौलन सकिने भए, त्यो समुद्रको बालुवाभन्दा गह्रौँ हुनेथियो। त्यसैले मेरा कुरा बेठेगानका छन्।'],
    ['joba', 'I wish God would crush me, and have done with it. Is my strength the strength of stones? Is my body made of bronze?', 'परमेश्वरले मलाई कुल्चेर सिध्याइदिनुभए हुन्थ्यो। के मेरो बल ढुङ्गाको बल हो? के मेरो शरीर काँसाले बनेको हो?'],
    ['joba', 'A friend should be kind to a man in despair, even one who has lost the fear of God.', 'निराश मानिसप्रति साथी दयालु हुनुपर्छ, परमेश्वरको डर गुमाएकोप्रति पनि।'],
    ['joba', 'But you are like a stream that is full in winter, and dries up in the heat. The caravans turn aside to it, and go on into the waste, and die.', 'तर तिमीहरू हिउँदमा भरिने र गर्मीमा सुक्ने खोलाजस्तै छौ। यात्री टोलीहरू त्यतातिर मोडिन्छन्, र उजाडमा पुगेर मर्छन्।'],
    ['joba', 'Did I ever ask you for a gift? Teach me, and I will be quiet. Show me where I was wrong.', 'के मैले तिमीहरूसँग कहिल्यै उपहार मागेँ? मलाई सिकाओ, र म चुप लाग्नेछु। म कहाँ गलत थिएँ, देखाइदेओ।']]);

  scene('7:1-21', 'ruins', { light: 'gold>night', props: 'loom@220,in=0.95,out=2.95', cast: 'joba@0,sit eliphaz@-110,sit bildad@-180,sit zophar@130,sit' }, [
    ['joba', 'A man\'s life on earth is hard service. When I lie down I say, "When will it be morning?" and I toss about until dawn.', 'पृथ्वीमा मानिसको जीवन कठोर सेवा हो। सुत्दा म भन्छु, "बिहान कहिले होला?" र उज्यालो नहुन्जेल छटपटाउँछु।'],
    ['joba', 'My days are swifter than a weaver\'s shuttle, and come to an end without hope.', 'मेरा दिन जुलाहाको तुरीभन्दा छिटो जान्छन्, र आशाविना सकिन्छन्।'],
    ['joba', 'Am I the sea, or a sea monster, that you set a guard over me? I hoped my bed would comfort me, and you frightened me with dreams.', 'के म समुद्र हुँ, वा समुद्रको दानव, कि तपाईंले ममाथि पहरा राख्नुहुन्छ? ओछ्यानले मलाई सान्त्वना देला भनी आशा गरेँ, र तपाईंले मलाई सपनाले डराउनुभयो।'],
    ['joba', 'God, what is man, that you think so much of him, and test him every moment?', 'हे परमेश्वर, मानिस के हो र तपाईं उसलाई यति महत्त्व दिनुहुन्छ, र हरेक पल जाँच्नुहुन्छ?'],
    ['joba', 'If I have sinned, what have I done to you, you who watch over men? Why have you made me your target?', 'मैले पाप गरेँ भने पनि, हे मानिसहरूका रखवाला, मैले तपाईंलाई के गरेँ? मलाई किन आफ्नो निसाना बनाउनुभयो?']]);

  scene('8:1-22', 'ruins', { light: 'dusk>night', props: 'reeds@220,in=0.95,out=1.95 web@220,y=640,in=1.95', cast: 'joba@0,sit bildad@-110,mad eliphaz@-180,sit zophar@130,sit' }, [
    ['bildad', 'How long will you go on like a great wind? Does God twist justice?', 'तिमी कहिलेसम्म ठूलो बतासझैँ बोलिरहन्छौ? के परमेश्वरले न्यायलाई बङ्ग्याउनुहुन्छ?'],
    ['bildad', 'If your children sinned against him, they got what they earned. Ask the fathers of old.', 'तिम्रा सन्तानले उहाँको विरुद्ध पाप गरेका थिए भने, तिनीहरूले आफ्नो फल पाए। पुराना पुर्खाहरूलाई सोध।'],
    ['bildad', 'Can reeds grow without water? So are all who forget God. What they trust in is a spider\'s web.', 'के पानीविना निगालो बढ्न सक्छ? परमेश्वरलाई बिर्सने सबै त्यस्तै हुन्। तिनीहरूले भरोसा गरेको कुरा माकुराको जालो हो।'],
    ['bildad', 'But God will not cast away a blameless man. He will yet fill your mouth with laughing.', 'तर परमेश्वरले निर्दोष मानिसलाई त्याग्नुहुन्न। उहाँले तिम्रो मुख फेरि हाँसोले भर्नुहुनेछ।']]);

  scene('9:1-35', 'space', { light: 'night>night', cast: 'joba@0,sit', back: (k, t) => starry(t, 200, seg(k, 0.5, 1.4)) }, [
    ['joba', 'I know it is so. But how can a man be right before God? If he argued with him, he could not answer once in a thousand times.', 'यो यस्तै हो भनी म जान्दछु। तर मानिस परमेश्वरको सामु कसरी धर्मी ठहरिन सक्छ? उहाँसँग बहस गरे, उसले हजारमा एउटा पनि जवाफ दिन सक्दैन।'],
    ['joba', 'He moves the mountains. He made the Bear, Orion and the Pleiades. He passes me by, and I do not see him.', 'उहाँले पहाडहरू सार्नुहुन्छ। उहाँले सप्तर्षि, मृगशिरा र किरकिटी बनाउनुभयो। उहाँ मेरो छेउबाट जानुहुन्छ, र म उहाँलाई देख्दिनँ।'],
    ['joba', 'It is all the same, I say. He destroys the good and the wicked together. If it is not he, then who is it?', 'म भन्छु, सबै एउटै हो। उहाँले असल र दुष्ट दुवैलाई नाश गर्नुहुन्छ। उहाँ होइन भने, को हो त?'],
    ['joba', 'If I washed myself with snow, you would still push me into the mud.', 'मैले आफूलाई हिउँले धोए पनि तपाईंले मलाई हिलोमै डुबाउनुहुनेथियो।'],
    ['joba', 'There is no one between us, to lay his hand on us both.', 'हामी दुवैमाथि हात राख्ने, हाम्रो बीचमा कोही छैन।']]);

  scene('10:1-22', 'ruins', { light: 'night>dark', props: 'jar@180,y=712,in=0.95', cast: 'joba@0,pray eliphaz@-180,sit bildad@-110,sit zophar@130,sit' }, [
    ['joba', 'I will say to God: Do not condemn me. Show me why you fight against me.', 'म परमेश्वरलाई भन्नेछु: मलाई दोषी नठहराउनुहोस्। तपाईं किन मसँग लड्नुहुन्छ, देखाउनुहोस्।'],
    ['joba', 'Your hands shaped me. Will you now turn me back to dust?', 'तपाईंका हातले मलाई बनाए। के अब तपाईं मलाई फेरि धूलोमा फर्काउनुहुन्छ?'],
    ['joba', 'You moulded me like clay. You gave me skin and flesh, and wove me together with bones. You gave me life, and your love kept me.', 'तपाईंले मलाई माटोझैँ ढाल्नुभयो। मलाई छाला र मासु दिनुभयो, र हाडहरूले बुन्नुभयो। तपाईंले मलाई जीवन दिनुभयो, र तपाईंको प्रेमले मलाई जोगायो।'],
    ['joba', 'Are my days not few? Let me alone, so that I may find a little comfort before I go to the land of darkness.', 'के मेरा दिन थोरै छैनन् र? मलाई छोडिदिनुहोस्, र अन्धकारको देशमा जानुअगि म अलिकति सान्त्वना पाऊँ।']]);

  scene('11:1-20', 'ruins', { light: 'dark>dawn', cast: 'joba@0,sit zophar@110,mad eliphaz@-180,sit bildad@-110,sit' }, [
    ['zophar', 'Should all this talk go unanswered? You say, "I am pure." If only God would speak!', 'के यी सबै कुराको जवाफ नदिने? तिमी भन्छौ, "म शुद्ध छु।" परमेश्वर बोल्नुभए हुन्थ्यो!'],
    ['zophar', 'God is punishing you less than you deserve.', 'परमेश्वरले तिमीलाई तिम्रो योग्यभन्दा कमै दण्ड दिँदै हुनुहुन्छ।'],
    ['zophar', 'Can you find the depths of God? They are higher than heaven, deeper than the grave, wider than the sea.', 'के तिमी परमेश्वरको गहिराइ भेट्टाउन सक्छौ? त्यो स्वर्गभन्दा अग्लो, चिहानभन्दा गहिरो, समुद्रभन्दा फराकिलो छ।'],
    ['zophar', 'Put your sin far away, and you will forget your misery, as water that has flowed past.', 'आफ्नो पापलाई टाढा राख, र बगेर गएको पानीझैँ तिमी आफ्नो दुःख बिर्सनेछौ।'], .6]);
});

part('Though he slay me', 'उहाँले मलाई मारे पनि', () => {
  scene('12:1-25', 'ruins', { light: 'dawn>day', props: 'donkey@-250,in=0.95 birds@240,in=0.95', cast: 'joba@0 zophar@110 eliphaz@-180,sit bildad@-110,sit' }, [
    ['joba', 'No doubt you are the people, and wisdom will die with you!', 'निस्सन्देह तिमीहरू नै मानिस हौ, र बुद्धि तिमीहरूसँगै मर्नेछ!'],
    ['joba', 'I have sense as well as you. It is easy for the comfortable to despise a man who is falling.', 'मसँग पनि तिमीहरूको जत्तिकै समझ छ। लड्दै गरेको मानिसलाई हेप्न सुखीहरूलाई सजिलो हुन्छ।'],
    ['joba', 'Ask the animals, and they will teach you. Ask the birds, and the fish of the sea. In his hand is the life of every living thing.', 'जनावरहरूलाई सोध, र तिनले तिमीहरूलाई सिकाउनेछन्। चराहरूलाई, र समुद्रका माछाहरूलाई सोध। हरेक जीवित प्राणीको जीवन उहाँकै हातमा छ।'],
    ['joba', 'He leads counsellors away stripped. He loosens the belts of kings. He makes nations great, and destroys them.', 'उहाँले सल्लाहकारहरूलाई नाङ्गै लैजानुहुन्छ। राजाहरूका पेटी फुकाल्नुहुन्छ। उहाँले जातिहरूलाई ठूला बनाउनुहुन्छ, र तिनलाई नाश गर्नुहुन्छ।']]);

  scene('13:1-28', 'ruins', { light: 'day>gold', cast: 'joba@0 zophar@110 eliphaz@-110 bildad@-180' }, [
    ['joba', 'I want to speak with God himself. You are doctors who cannot heal. If only you would be silent! That would be your wisdom.', 'म परमेश्वरसँगै बोल्न चाहन्छु। तिमीहरू निको पार्न नसक्ने वैद्य हौ। तिमीहरू चुप लागे हुन्थ्यो! त्यही तिमीहरूको बुद्धि हुनेथियो।'],
    ['joba', 'Will you tell lies for God? Will you take his side as if he needed it?', 'के तिमीहरू परमेश्वरका निम्ति झूट बोल्छौ? उहाँलाई खाँचो भएझैँ उहाँको पक्ष लिन्छौ?'],
    ['joba', 'Your wise sayings are proverbs of ashes, and your walls are walls of clay.', 'तपाईंहरूका बुद्धिका भनाइ खरानीका उखान हुन्, र तपाईंहरूका पर्खाल माटाका पर्खाल।'],
    ['joba', 'Even if he kills me, I will hope in him. But I will defend my ways to his face.', 'उहाँले मलाई मार्नुभए पनि, म उहाँमा आशा राख्नेछु। तर म उहाँकै सामु आफ्ना चाल सही ठहराउनेछु।'],
    ['joba', 'How many are my sins? Why do you hide your face, and count me your enemy? Will you frighten a leaf that the wind is blowing?', 'मेरा पाप कति छन्? तपाईं किन आफ्नो मुख लुकाउनुहुन्छ, र मलाई आफ्नो शत्रु ठान्नुहुन्छ? के तपाईं बतासले उडाएको पातलाई तर्साउनुहुन्छ?']]);

  scene('14:1-22', 'ruins', { light: 'gold>night', props: 'tree@240,s=.9,in=0.95', cast: 'joba@0,sit zophar@130,sit eliphaz@-180,sit bildad@-110,sit' }, [
    ['joba', 'Man is born of woman, lives a few days, and is full of trouble. He comes up like a flower, and is cut down.', 'स्त्रीबाट जन्मेको मानिस थोरै दिन बाँच्छ, र दुःखले भरिएको हुन्छ। ऊ फूलझैँ आउँछ, र काटिन्छ।'],
    ['joba', 'There is hope for a tree. If it is cut down, at the scent of water it will bud again.', 'रूखका निम्ति आशा छ। त्यो काटियो भने पनि, पानीको गन्ध पाउनेबित्तिकै फेरि पालुवा हाल्छ।'],
    ['joba', 'But a man dies, and is gone. If he dies, will he live again?', 'तर मानिस मर्छ, र जान्छ। ऊ मर्यो भने, के फेरि जीवित हुनेछ?'],
    ['joba', 'Water wears away the stones, and mountains crumble. So you wear away the hope of a man.', 'पानीले ढुङ्गा खियाउँछ, र पर्वतहरू भत्किन्छन्। त्यसै गरी तपाईंले मानिसको आशा खियाउनुहुन्छ।'],
    ['joba', 'If you would hide me in the grave until your anger is past, and set me a time, and remember me! You would call, and I would answer you.', 'आफ्नो रिस नमरुन्जेल तपाईं मलाई चिहानमा लुकाएर, समय तोकेर, मलाई सम्झनुभए हुन्थ्यो! तपाईं बोलाउनुहुनेथियो, र म जवाफ दिनेथिएँ।']]);

  scene('15:1-35', 'ruins', { light: 'night>dark', cast: 'joba@0,sit eliphaz@-110,mad bildad@-180,sit zophar@130,sit' }, [
    ['They went round again, and grew harder.', 'तिनीहरू फेरि पालैपालो बोले, र झन् कठोर भए।'],
    ['eliphaz', 'Your own mouth condemns you, not I. Were you the first man born? Were you there before the hills?', 'तिम्रो आफ्नै मुखले तिमीलाई दोषी ठहराउँछ, मैले होइन। के तिमी पहिलो जन्मेको मानिस हौ? के तिमी पहाडहरूभन्दा अगि थियौ?'],
    ['eliphaz', 'The old and the grey-haired are on our side. Are God\'s comforts too small for you?', 'बूढा र कपाल फुलेकाहरू हाम्रै पक्षमा छन्। के परमेश्वरको सान्त्वना तिमीलाई सानो लाग्छ?'],
    ['eliphaz', 'The wicked man writhes in pain all his days. He will be like a vine that drops its grapes before they are ripe.', 'दुष्ट मानिस जीवनभर पीडाले छटपटाउँछ। ऊ काँचै अङ्गुर झार्ने दाखको बोटजस्तो हुनेछ।']]);

  scene('16:1-22', 'ruins', { light: 'dark>night', cast: 'joba@0 eliphaz@-110 bildad@-180,sit zophar@130,sit' }, [
    ['joba', 'Miserable comforters are you all! I could talk like you, if you were in my place. But I would strengthen you.', 'तिमीहरू सबै दुःख दिने सान्त्वनादाता हौ! तिमीहरू मेरो ठाउँमा भए, म पनि तिमीहरूझैँ बोल्न सक्थेँ। तर म त तिमीहरूलाई बल दिनेथिएँ।'],
    ['joba', 'I was at ease, and God broke me. He set me up as his target.', 'म चैनमा थिएँ, र परमेश्वरले मलाई भाँच्नुभयो। उहाँले मलाई आफ्नो निसाना बनाउनुभयो।'],
    ['joba', 'Earth, do not cover my blood! Even now my witness is in heaven. My friends laugh at me, but my eyes pour out tears to God.', 'हे पृथ्वी, मेरो रगत नछोप! अहिले पनि मेरो साक्षी स्वर्गमा हुनुहुन्छ। मेरा साथीहरू मलाई खिसी गर्छन्, तर मेरा आँखाले परमेश्वरकहाँ आँसु बगाउँछन्।']]);

  scene('17:1-16', 'ruins', { light: 'night>dusk', props: 'tomb@250,s=.9', cast: 'joba@0,sit,sad eliphaz@-110,sit bildad@-180,sit zophar@130,sit' }, [
    ['joba', 'My spirit is broken, my days are put out, and the grave is ready for me.', 'मेरो आत्मा भाँचिएको छ, मेरा दिन निभेका छन्, र चिहान मेरा निम्ति तयार छ।'],
    ['joba', 'They have made me a byword, a man to spit at. Yet the good man will hold to his way, and those with clean hands will grow stronger.', 'तिनीहरूले मलाई उखान बनाएका छन्, थुक्ने मानिस। तैपनि असल मानिस आफ्नो बाटोमा अडिग रहनेछ, र शुद्ध हात हुनेहरू झन् बलिया हुनेछन्।'],
    ['joba', 'If I call the grave my home, where then is my hope? Who can see it?', 'म चिहानलाई आफ्नो घर भन्छु भने, मेरो आशा कहाँ छ त? त्यो कसले देख्न सक्छ?'], .6]);
});

part('I know that my Redeemer lives', 'मेरा उद्धारक जीवित हुनुहुन्छ भनी म जान्दछु', () => {
  scene('18:1-21', 'ruins', { light: 'dusk>dark', props: 'lamp@200,y=560,out=0.95 net@200,y=690,in=1.95', cast: 'joba@0,sit bildad@-110,mad eliphaz@-180,sit zophar@130,sit' }, [
    ['bildad', 'Why do you think of us as cattle? Shall the rocks be moved for your sake?', 'तिमी किन हामीलाई गाईवस्तु ठान्छौ? के तिम्रा निम्ति चट्टानहरू सारिऊन्?'],
    ['bildad', 'The lamp of the wicked goes out. His own feet walk him into the net.', 'दुष्टको बत्ती निभ्छ। उसका आफ्नै पाउले उसलाई जालमा पुर्याउँछन्।'],
    ['bildad', 'His roots dry up below, and his name is gone from the street. He leaves no child behind him.', 'तल उसका जरा सुक्छन्, र बाटोबाट उसको नाउँ हराउँछ। उसले आफ्नो पछि कुनै सन्तान छोड्दैन।']]);

  scene('19:1-29', 'ruins', { light: 'dark>dawn', props: 'scroll@-230,y=620,in=2.95', cast: 'joba@0 eliphaz@-110 bildad@-180 zophar@110' }, [
    ['joba', 'How long will you crush me with words? Ten times you have shamed me.', 'तिमीहरू कहिलेसम्म मलाई कुराले धुलो पार्छौ? तिमीहरूले मलाई दस पल्ट लाजमा पारेका छौ।'],
    ['joba', 'My brothers are far from me. My own servant will not answer when I call. My breath disgusts my wife. Even little children despise me.', 'मेरा दाजुभाइ मबाट टाढा छन्। बोलाउँदा मेरै नोकरले जवाफ दिँदैन। मेरो सास मेरी पत्नीलाई घिन लाग्छ। साना केटाकेटीले पनि मलाई हेला गर्छन्।'],
    ['joba', 'Have pity on me, my friends, have pity on me, for the hand of God has touched me!', 'ममाथि दया गर, मेरा साथीहरू, ममाथि दया गर, किनभने परमेश्वरको हातले मलाई छोएको छ!'],
    ['joba', 'If only my words were written in a book, or cut into the rock for ever!', 'मेरा कुरा पुस्तकमा लेखिए, वा सदाका निम्ति चट्टानमा खोपिए हुन्थ्यो!'],
    ['joba', 'But I know that my Redeemer lives, and at the last he will stand upon the earth. And I, in my own flesh, will see God.', 'तर मेरा उद्धारक जीवित हुनुहुन्छ भनी म जान्दछु, र अन्त्यमा उहाँ पृथ्वीमा खडा हुनुहुनेछ। अनि म, आफ्नै शरीरमा, परमेश्वरलाई देख्नेछु।'],
    ['joba', 'My eyes will see him, and not as a stranger. How my heart longs for it!', 'मेरै आँखाले उहाँलाई देख्नेछन्, र परदेशीझैँ होइन। मेरो हृदय त्यसका निम्ति कति तृष्णा गर्छ!']]);

  scene('20:1-29', 'ruins', { light: 'day>gold', props: 'snake@200,y=716,in=0.95,out=1.95 gold@220,y=716,in=1.95', cast: 'joba@0,sit zophar@110,mad eliphaz@-110,sit bildad@-180,sit' }, [
    ['zophar', 'The joy of the wicked is short. Though he is as tall as the clouds, he will fly away like a dream.', 'दुष्टको आनन्द छोटो हुन्छ। ऊ बादलजत्तिकै अग्लो भए पनि, सपनाझैँ उडेर जानेछ।'],
    ['zophar', 'Evil is sweet in his mouth. In his belly it turns to the poison of snakes.', 'खराबी उसको मुखमा गुलियो हुन्छ। पेटमा पुगेर त्यो सर्पको विष बन्छ।'],
    ['zophar', 'He swallowed riches, and he will vomit them up, for he crushed the poor.', 'उसले धन निल्यो, र उसले त्यो वान्ता गर्नेछ, किनभने उसले गरिबहरूलाई थिचोमिचो गर्यो।']]);

  scene('21:1-34', 'garden', { light: 'gold>day', props: 'cow@-240,n=2 harp@220,s=.8', cast: 'man5@130 boy@180,up girl@230,up joba@-60' }, [
    ['joba', 'Listen to me, and then go on mocking. Why do the wicked live, and grow old, and grow strong?', 'मेरो कुरा सुन, अनि खिसी गर्दै जाओ। दुष्टहरू किन बाँच्छन्, बूढा हुन्छन्, र बलिया हुँदै जान्छन्?'],
    ['joba', 'Their bulls never fail. Their children dance to the harp. They say to God, "Leave us alone," and they go down to the grave in peace.', 'तिनका साँढे कहिल्यै असफल हुँदैनन्। तिनका छोराछोरी वीणाको तालमा नाच्छन्। तिनीहरू परमेश्वरलाई भन्छन्, "हामीलाई छोडिदिनुहोस्," र शान्तिसाथ चिहानमा जान्छन्।'],
    ['joba', 'How often is their lamp really put out? You say, "God keeps the punishment for his children." Let him pay himself, so that he knows!', 'तिनीहरूको बत्ती साँच्चै कति पटक निभ्छ? तपाईंहरू भन्नुहुन्छ, "परमेश्वरले दण्ड उसका छोराछोरीका निम्ति राख्नुहुन्छ।" उसैले तिरोस्, र थाहा पाओस्!'],
    ['joba', 'One man dies full of health, another dies bitter and has never tasted good. They lie down alike in the dust.', 'एक जना स्वस्थ भएर मर्छ, अर्को तीतोपनमा मर्छ, र उसले कहिल्यै असल चाखेको हुँदैन। धूलोमा तिनीहरू उस्तै गरी पल्टन्छन्।'],
    ['joba', 'Ask any traveller, and he will tell you. So how can you comfort me with empty words?', 'कुनै यात्रीलाई सोध, र उसले तिमीहरूलाई भन्नेछ। अनि तिमीहरू खोक्रा कुराले मलाई कसरी सान्त्वना दिन सक्छौ?']]);

  scene('22:1-30', 'ruins', { light: 'day>dusk', cast: 'joba@0,sit eliphaz@-110,mad bildad@-180,sit zophar@130,sit' }, [
    ['Then Eliphaz made up crimes for him.', 'त्यसपछि एलीपजले उनका निम्ति अपराध नै बनाए।'],
    ['eliphaz', 'You gave no water to the weary. You held back bread from the hungry. You sent widows away with nothing.', 'तिमीले थाकेकालाई पानी दिएनौ। भोकालाई रोटी रोक्यौ। विधवाहरूलाई रित्तै पठायौ।'],
    ['eliphaz', 'Make friends with God, and be at peace. Lay your gold in the dust, and the Almighty will be your gold.', 'परमेश्वरसँग मित्रता गर, र शान्तिमा बस। आफ्नो सुन धूलोमा राख, र सर्वशक्तिमान् नै तिम्रो सुन हुनुहुनेछ।']]);

  scene('23:1-17', 'wild', { light: 'dusk>dawn', props: 'gold@160,y=716,s=.8,in=2.95', cast: 'joba@0,mv=1>4:60' }, [
    ['joba', 'If only I knew where to find him! I would lay my case before him, and he would listen.', 'उहाँलाई कहाँ भेट्टाउने भनी थाहा भए हुन्थ्यो! म उहाँको सामु आफ्नो मुद्दा राख्नेथिएँ, र उहाँले सुन्नुहुनेथियो।'],
    ['joba', 'I go east, and he is not there. I go west, and I cannot see him.', 'म पूर्वतिर जान्छु, र उहाँ त्यहाँ हुनुहुन्न। म पश्चिमतिर जान्छु, र उहाँलाई देख्न सक्दिनँ।'],
    ['joba', 'I have kept to his path. I have loved the words of his mouth more than my daily bread. But he does what he wants, and I am afraid.', 'म उहाँकै बाटोमा हिँडेको छु। मैले उहाँको मुखका वचनलाई दैनिक रोटीभन्दा बढी प्रेम गरेको छु। तर उहाँले जे चाहनुहुन्छ त्यही गर्नुहुन्छ, र म डराउँछु।'],
    ['joba', 'But he knows the way that I take. When he has tested me, I will come out like gold.', 'तर म जाने बाटो उहाँ जान्नुहुन्छ। उहाँले मलाई जाँच्नुभएपछि, म सुनझैँ निस्कनेछु।']]);

  scene('24:1-25', 'field', { light: 'dawn>dusk', props: 'sheaf@220,n=3 ox@-270', cast: 'servant@90 woman4@150,sad boy@190,sad joba@-60' }, [
    ['joba', 'Why are there no days for judging? Some move the boundary stones, and drive off the orphan\'s donkey, and take the widow\'s ox.', 'न्यायका दिन किन छैनन्? कोही सिमानाका ढुङ्गा सार्छन्, अनाथको गधा लैजान्छन्, र विधवाको गोरु लिन्छन्।'],
    ['joba', 'The poor carry the sheaves and go hungry. They tread the winepress and are thirsty. They lie in the cold with no cover.', 'गरिबहरू बिटा बोक्छन् र भोकै बस्छन्। दाख पेल्छन् र तिर्खाउँछन्। ओढ्नेविना जाडोमा सुत्छन्।'],
    ['joba', 'In the city the dying groan, and God seems to hear nothing. If it is not so, who will prove me a liar?', 'सहरमा मर्न लागेकाहरू कराउँछन्, र परमेश्वरले केही नसुन्नुभएजस्तो लाग्छ। यस्तो होइन भने, कसले मलाई झूटो प्रमाणित गर्ला?']]);

  scene('25:1-6,26:1-14', 'ruins', { light: 'night>dark', props: 'moon@240', cast: 'joba@0 bildad@-110 eliphaz@-180,sit zophar@130,sit', back: (k, t) => starry(t, 160, seg(k, 0, .6)) }, [
    ['bildad', 'The moon is not bright, and the stars are not pure in his sight. How much less man, who is a worm!', 'उहाँको नजरमा जून उज्यालो छैन, र ताराहरू शुद्ध छैनन्। झन् मानिस त के हो र, जो कीरा हो!'],
    ['That was Bildad\'s last speech, and it was very short. Zophar had nothing more to say.', 'त्यो बिल्ददको अन्तिम भाषण थियो, र साह्रै छोटो थियो। सोपरसँग भन्न अरू केही थिएन।'],
    ['joba', 'How you have helped the weak! He hangs the earth on nothing. He ties up the waters in his clouds.', 'तिमीले कमजोरलाई कति सहायता गर्यौ! उहाँले पृथ्वीलाई केहीमा पनि नअड्याई झुण्ड्याउनुहुन्छ। पानीलाई आफ्ना बादलमा बाँध्नुहुन्छ।'],
    ['joba', 'And these are only the edges of his ways. How small a whisper we hear of him! Who can understand his thunder?', 'अनि यी त उहाँका मार्गका छेउ मात्र हुन्। हामी उहाँको कति सानो साउती सुन्छौँ! उहाँको गर्जन कसले बुझ्न सक्छ?']]);

  scene('27:1-23', 'ruins', { light: 'dark>dusk', cast: 'joba@0 bildad@-110,sit eliphaz@-180,sit zophar@130,sit' }, [
    ['joba', 'As long as my breath is in me, my lips will not speak wrong. I will never say that you are right.', 'ममा सास रहुन्जेल मेरा ओठले गलत बोल्नेछैनन्। तिमीहरू ठीक छौ भनी म कहिल्यै भन्नेछैनँ।'],
    ['joba', 'I hold on to my goodness, and will not let it go. My heart does not accuse me for any of my days.', 'म आफ्नो असलपनमा अडिग छु, र त्यसलाई छोड्नेछैनँ। मेरा कुनै दिनका निम्ति मेरो हृदयले मलाई दोष दिँदैन।'],
    ['joba', 'The wicked man piles up silver like dust, and another will wear his clothes. He builds like a moth, and in one night it is gone.', 'दुष्टले चाँदी धूलोझैँ थुपार्छ, र उसका लुगा अर्कैले लगाउँछ। उसले किराझैँ घर बनाउँछ, र एकै रातमा त्यो हराउँछ।'], .6]);
});

part('Where is wisdom found?', 'बुद्धि कहाँ पाइन्छ?', () => {
  scene('28:1-28', 'cave', { light: 'dark>gold', props: 'gold@120,y=716,s=.8 lamp@-160,y=560', cast: 'joba@0 man5@180' }, [
    ['Men dig deep into the mountain for silver, sapphires and gold. They hang on ropes, far from anyone.', 'मानिसहरू चाँदी, नीर र सुनका निम्ति पहाडभित्र गहिरो खन्छन्। तिनीहरू सबैबाट टाढा, डोरीमा झुण्डिन्छन्।'],
    ['No bird knows that path, and no lion has walked on it. They cut through the rock, and bring hidden things to the light.', 'त्यो बाटो कुनै चराले जान्दैन, र कुनै सिंह त्यसमा हिँडेको छैन। तिनीहरू चट्टान काट्छन्, र लुकेका कुरा उज्यालोमा ल्याउँछन्।'],
    ['joba', 'But where can wisdom be found? The deep says, "It is not in me." The sea says, "It is not with me."', 'तर बुद्धि कहाँ भेट्टाउने? गहिरो सागर भन्छ, "त्यो ममा छैन।" समुद्र भन्छ, "त्यो मसँग छैन।"'],
    ['joba', 'It cannot be bought for gold, or weighed against onyx and pearls.', 'त्यो सुनले किन्न सकिँदैन, न त गोमेद र मोतीसँग तौलन सकिन्छ।'],
    ['joba', 'God knows the way to it. He said to man, "To fear the Lord, that is wisdom, and to turn from evil is understanding."', 'त्यहाँ जाने बाटो परमेश्वरले जान्नुहुन्छ। उहाँले मानिसलाई भन्नुभयो, "प्रभुको डर मान्नु नै बुद्धि हो, र खराबीबाट तर्कनु नै समझ हो।"']]);

  scene('29:1-25', 'gate', { light: 'gold>gold', cast: 'job@0 elder@-90 elder@-140,id=e2 old@90 woman4@150 boy@190' }, [
    ['job', 'If only I were as I was in the months gone by, when the lamp of God shone over my head, and my children were around me!', 'बितेका महिनाहरूमा जस्तो थिएँ, त्यस्तै भए हुन्थ्यो, जब परमेश्वरको बत्ती मेरो शिरमाथि बल्थ्यो, र मेरा छोराछोरी मेरा वरिपरि थिए!'],
    ['job', 'When I went out to the gate, young men stepped aside, old men stood up, and princes stopped talking.', 'म ढोकामा निस्कँदा जवानहरू छेउ लाग्थे, वृद्धहरू उभिन्थे, र शासकहरू बोल्न छोड्थे।'],
    ['job', 'I was eyes to the blind, and feet to the lame, and a father to the poor. I broke the jaws of the wicked and made him drop his prey.', 'म अन्धाका निम्ति आँखा, लङ्गडाका निम्ति खुट्टा, र गरिबका निम्ति बुबा थिएँ। म दुष्टको बङ्गारा भाँचेर उसको सिकार छुटाउँथेँ।'],
    ['job', 'I smiled at those who had lost heart, and sat among them like one who comforts mourners.', 'हरेस खाएकाहरूलाई म मुस्कुराउँथेँ, र शोक गर्नेहरूलाई सान्त्वना दिने मानिसझैँ तिनीहरूका माझमा बस्थेँ।']]);

  scene('30:1-31', 'gate', { light: 'dusk>night', cast: 'joba@0 man3@110,mad man1@160,mad boy@210,mad' }, [
    ['joba', 'But now younger men laugh at me, men whose fathers I would not have set with my sheepdogs.', 'तर अब मभन्दा साना मानिसहरू मलाई हाँस्छन्, जसका बुबाहरूलाई म आफ्ना भेडाका कुकुरसँग पनि राख्नेथिइनँ।'],
    ['joba', 'I am their song. They stand far off from me. At night my bones are pierced, and the pain that gnaws me never rests.', 'म तिनीहरूको गीत भएको छु। तिनीहरू मबाट टाढा उभिन्छन्। राति मेरा हाड छेडिन्छन्, र मलाई टोक्ने पीडाले विश्राम लिँदैन।'],
    ['joba', 'I cry to you, God, and you do not answer. I wept for those in trouble. And when I looked for good, evil came.', 'म तपाईंलाई पुकार्छु, परमेश्वर, र तपाईं जवाफ दिनुहुन्न। दुःखमा परेकाहरूका निम्ति म रोएँ। अनि मैले असल खोज्दा, खराबी आयो।'],
    ['joba', 'I am a brother to jackals. My harp is turned to mourning.', 'म स्यालहरूको भाइ भएको छु। मेरो वीणा शोकमा फेरिएको छ।']]);

  scene('31:1-40', 'ruins', { light: 'night>dawn', props: 'scales@-230,y=700,s=.9,in=0.95,out=2.95 scroll@200,y=620,in=5.95 thorns@250,in=6.95', cast: 'joba@0,up eliphaz@-110,sit bildad@-180,sit zophar@130,sit' }, [
    ['Then Job swore an oath, and laid his whole life open.', 'त्यसपछि अय्यूबले शपथ खाए, र आफ्नो सारा जीवन खोलेर राखे।'],
    ['joba', 'I made a promise with my eyes, not to look at a young woman with desire. Let me be weighed in honest scales.', 'कुनै जवान स्त्रीलाई अभिलाषाले नहेर्ने भनी मैले आफ्ना आँखासँग वाचा गरेँ। म ठीक तराजुमा तौलिऊँ।'],
    ['joba', 'If I refused justice to my servant, man or woman, what would I do when God stands up? Did not he who made me in the womb make them too?', 'मैले आफ्नो दास वा दासीलाई न्याय दिन अस्वीकार गरेको भए, परमेश्वर खडा हुँदा म के गर्नेथिएँ? गर्भमा मलाई बनाउनुहुनेले नै के तिनीहरूलाई पनि बनाउनुभएको होइन र?'],
    ['joba', 'If I ate my bread alone, and the orphan had none of it. If I saw anyone without clothes, and did not warm them with the wool of my sheep.', 'मैले आफ्नो रोटी एकलै खाएँ, र अनाथले केही पाएन भने। लुगा नभएको कसैलाई देखेर मैले आफ्ना भेडाको ऊनले न्यानो पारिनँ भने।'],
    ['joba', 'If I made gold my hope. If I was glad when my enemy fell. If I hid my sin like Adam.', 'मैले सुनलाई आफ्नो आशा बनाएँ भने। आफ्नो शत्रु ढल्दा म खुसी भएँ भने। आदमझैँ मैले आफ्नो पाप लुकाएँ भने।'],
    ['joba', 'No stranger ever had to sleep in the street. My door was open to everyone on the road.', 'कुनै परदेशीले कहिल्यै सडकमा सुत्नु परेन। बाटो हिँड्ने सबैका निम्ति मेरो ढोका खुला थियो।'],
    ['joba', 'If only someone would hear me! Here is my signature. Let the Almighty answer me!', 'कसैले मेरो कुरा सुनिदिए हुन्थ्यो! यो मेरो दस्तखत हो। सर्वशक्तिमान्ले मलाई जवाफ दिनुहोस्!'],
    ['joba', 'If my land cries out against me, let thorns grow instead of wheat.', 'मेरो भूमि मेरो विरुद्ध कराउँछ भने, गहुँको सट्टा काँढा उम्रून्।'],
    ['The words of Job are ended.', 'अय्यूबका कुरा सकिए।']]);

  scene('32:1-22', 'wild', { light: 'dawn>day', cast: 'joba@0,sit elihu@110,mad eliphaz@-110,sit bildad@-180,sit zophar@-240,sit' }, [
    ['A young man, Elihu, had been waiting because they were older. He was angry with Job for calling himself right rather than God, and angry with the three, who had found no answer.', 'एलीहू नाउँका जवान मानिस, तिनीहरू जेठा भएकाले पर्खिरहेका थिए। परमेश्वरलाई होइन आफूलाई ठीक ठहराएकाले उनी अय्यूबसँग रिसाए, र जवाफ नभेट्टाएका तीनै जनासँग पनि।'],
    ['elihu', 'I am young, and you are old, so I was afraid to speak. But it is the breath of the Almighty that gives understanding. It is not only the old who are wise.', 'म जवान छु, र तपाईंहरू वृद्ध हुनुहुन्छ, यसैले बोल्न डराएँ। तर समझ दिने त सर्वशक्तिमान्को सास हो। वृद्धहरू मात्र बुद्धिमान् हुँदैनन्।'],
    ['elihu', 'I am full of words. I am like new wine with no vent, ready to burst.', 'म कुराले भरिएको छु। म निकास नभएको नयाँ दाखमद्यजस्तो, फुट्नै लागेको छु।']]);

  scene('33:1-33', 'wild', { light: 'day>gold', props: 'bed@240,y=716,s=.9,in=1.95', cast: 'joba@0,sit elihu@110 eliphaz@-110,sit bildad@-180,sit zophar@-240,sit' }, [
    ['elihu', 'You need not be afraid of me. I too was pinched from a piece of clay.', 'तपाईं मदेखि डराउनुपर्दैन। म पनि माटोको एउटा टुक्राबाट बनेको हुँ।'],
    ['elihu', 'You say God does not answer. But God does speak, once, and twice, though no one notices. In a dream, in a vision of the night.', 'परमेश्वरले जवाफ दिनुहुन्न भन्नुहुन्छ। तर परमेश्वर बोल्नुहुन्छ, एक पल्ट, र दुई पल्ट, कसैले ध्यान नदिए पनि। सपनामा, रातको दर्शनमा।'],
    ['elihu', 'Or a man lies on a bed of pain, and hates his bread. Then a messenger comes and says, "Spare him from the pit. I have found a ransom."', 'वा मानिस पीडाको ओछ्यानमा पल्टन्छ, र उसलाई रोटी मन पर्दैन। अनि दूत आएर भन्छ, "उसलाई खाडलबाट बचाउनुहोस्। मैले छुटकाराको मोल भेट्टाएको छु।"'],
    ['elihu', 'And his flesh is fresh again like a child\'s, and he sings. God does all this, twice, even three times, to bring a man back to the light.', 'अनि उसको शरीर बालकको जस्तै ताजा हुन्छ, र ऊ गाउँछ। मानिसलाई उज्यालोमा फर्काउन परमेश्वरले यी सबै दुई पल्ट, तीन पल्टसम्म पनि गर्नुहुन्छ।']]);

  scene('34:1-37,35:1-16', 'wild', { light: 'gold>dusk', cast: 'joba@0,sit elihu@110 eliphaz@-110 bildad@-180 zophar@-240' }, [
    ['elihu', 'Listen, you wise men. God cannot do wrong. If he took back his breath, every living thing would die together.', 'सुन्नुहोस्, बुद्धिमान् मानिसहरू। परमेश्वरले गलत गर्न सक्नुहुन्न। उहाँले आफ्नो सास फिर्ता लिनुभयो भने, हरेक जीवित प्राणी एकसाथ मर्नेछ।'],
    ['elihu', 'He does not favour princes, or look at the rich above the poor. They are all the work of his hands.', 'उहाँले शासकहरूको पक्ष लिनुहुन्न, न त धनीलाई गरिबभन्दा माथि हेर्नुहुन्छ। तिनीहरू सबै उहाँकै हातका काम हुन्।'],
    ['elihu', 'Job talks without knowledge. He adds rebellion to his sin.', 'अय्यूब ज्ञानविना बोल्नुहुन्छ। आफ्नो पापमा उहाँले विद्रोह थप्नुहुन्छ।'],
    ['elihu', 'Look up at the sky. If you sin, what does that do to God? If you are good, what do you give him? People cry out, but no one says, "Where is God my maker, who gives songs in the night?"', 'आकाशतिर हेर्नुहोस्। तपाईंले पाप गर्नुभयो भने, त्यसले परमेश्वरलाई के हुन्छ? असल हुनुभयो भने, उहाँलाई के दिनुहुन्छ? मानिसहरू कराउँछन्, तर कसैले भन्दैन, "मलाई बनाउनुहुने परमेश्वर कहाँ हुनुहुन्छ, जसले राति गीत दिनुहुन्छ?"']]);

  scene('36:1-33,37:1-24', 'wild', { light: 'dusk>storm', props: 'lightning@250,in=1.95', cast: 'joba@0 elihu@110 eliphaz@-110 bildad@-180 zophar@-240' }, [
    ['elihu', 'God is mighty, and despises no one. He opens people\'s ears by their suffering.', 'परमेश्वर शक्तिशाली हुनुहुन्छ, र कसैलाई हेला गर्नुहुन्न। दुःखद्वारा उहाँले मानिसहरूका कान खोल्नुहुन्छ।'],
    ['elihu', 'God is greater than we can know. He draws up the drops of water, and they fall as rain from the mist.', 'हामीले जान्न सक्नेभन्दा परमेश्वर महान् हुनुहुन्छ। उहाँले पानीका थोपा माथि तान्नुहुन्छ, र कुहिरोबाट ती वर्षा भएर झर्छन्।'],
    ['elihu', 'Listen to the thunder of his voice! To the snow he says, "Fall on the earth." Out of the south comes the storm, and by his breath ice is given.', 'उहाँको सोरको गर्जन सुन्नुहोस्! हिउँलाई उहाँ भन्नुहुन्छ, "पृथ्वीमा झर्।" दक्षिणबाट आँधी आउँछ, र उहाँको सासले हिउँ जम्छ।'],
    ['elihu', 'Stand still, Job, and consider the wonders of God. Can you spread out the sky with him, hard as a mirror?', 'अय्यूब, स्थिर भएर परमेश्वरका अचम्मका काम विचार गर्नुहोस्। के तपाईं उहाँसँगै ऐनाझैँ कडा आकाश फैलाउन सक्नुहुन्छ?'],
    ['The sky was growing dark as he spoke.', 'उनी बोल्दै गर्दा आकाश अँध्यारो हुँदै थियो।'], .6]);
});

part('Out of the whirlwind', 'आँधीबाट', () => {
  scene('38:1-15', 'deep', { light: 'storm>dawn', props: 'sun@-240,y=300,s=.9,in=3.95', cast: 'joba@0,kneel', back: (k, t) => { starry(t, 160, seg(k, 2, 3) - seg(k, 4.5, 5.2)); } }, [
    ['Then the LORD answered Job out of the whirlwind.', 'त्यसपछि परमप्रभुले आँधीबाट अय्यूबलाई जवाफ दिनुभयो।'],
    ['lord', 'Who is this that darkens my plans with words without knowledge? Stand up like a man. I will ask, and you will answer me.', 'ज्ञानविनाका कुराले मेरो योजनालाई अँध्यारो पार्ने यो को हो? मर्दझैँ खडा हो। म सोध्नेछु, र तैँले मलाई जवाफ दिनेछस्।'],
    ['lord', 'Where were you when I laid the foundation of the earth, when the morning stars sang together, and all the sons of God shouted for joy?', 'मैले पृथ्वीको जग बसाल्दा तँ कहाँ थिइस्, जब बिहानका ताराहरूले सँगै गाए, र परमेश्वरका सबै छोरा आनन्दले कराए?'],
    ['lord', 'Who shut in the sea with doors, when it burst out of the womb? I wrapped it in cloud, and said, "This far, and no farther. Here your proud waves stop."', 'गर्भबाट फुटेर निस्कँदा समुद्रलाई कसले ढोका लगाएर थुन्यो? मैले त्यसलाई बादलले बेरेँ, र भनेँ, "यहाँसम्म, यसभन्दा पर होइन। तेरा घमण्डी छाल यहीँ रोकिन्छन्।"'],
    ['lord', 'Have you ever told the morning to come, and shown the dawn its place?', 'के तैँले कहिल्यै बिहानलाई आउने आज्ञा दिएको छस्, र उज्यालोलाई त्यसको ठाउँ देखाएको छस्?']]);

  scene('38:16-21', 'under', { light: 'night>night', props: 'fish@200,n=4', cast: 'joba@0,kneel' }, [
    ['lord', 'Have you walked at the bottom of the sea? Have the gates of death been shown to you?', 'के तँ समुद्रको पिँधमा हिँडेको छस्? के मृत्युका ढोकाहरू तँलाई देखाइएका छन्?'],
    ['lord', 'Do you know how wide the earth is? Which is the way to the house of light, and where does darkness live?', 'पृथ्वी कति फराकिलो छ तँलाई थाहा छ? ज्योतिको घर जाने बाटो कुन हो, र अन्धकार कहाँ बस्छ?'],
    ['lord', 'You must know, for you were born by then! The number of your days is so great.', 'तँलाई त थाहा हुनुपर्छ, किनभने तँ त्यतिबेला जन्मिसकेको थिइस्! तेरा दिनको सङ्ख्या यति धेरै छ।']]);

  scene('38:22-38', 'mountain', { light: 'storm>night', props: 'snow@0,out=0.95 lightning@230,in=2.95', cast: 'joba@0,kneel', rain: k => seg(k, 0.9, 1.3) - seg(k, 1.7, 3), back: (k, t) => { starry(t, 160, seg(k, 1.7, 3.4)); } }, [
    ['lord', 'Have you seen the storehouses of the snow, and the hail?', 'के तैँले हिउँका भण्डार र असिनाका भण्डार देखेको छस्?'],
    ['lord', 'Who cuts a channel for the rain, to water a land where no one lives, and make the grass grow there?', 'कोही नबस्ने भूमिलाई भिजाउन र त्यहाँ घाँस उमार्न, वर्षाका निम्ति कसले नहर काट्छ?'],
    ['lord', 'Has the rain a father? Who gave birth to the drops of dew, and the ice, and the frost of heaven?', 'के पानीको बुबा छ? शीतका थोपा, हिउँ, र आकाशको तुसारोलाई कसले जन्म दियो?'],
    ['lord', 'Can you tie the cords of the Pleiades, or loosen Orion\'s belt? Can you call to the lightning, and it says to you, "Here we are"?', 'के तैँले किरकिटीलाई बाँध्न, वा मृगशिराको पेटी फुकाल्न सक्छस्? के तैँले बिजुलीलाई बोलाउन सक्छस्, र त्यसले तँलाई "हामी यहाँ छौँ" भन्छ?']]);

  scene('38:39-41,39:1-12', 'wild', { light: 'dawn>day', props: 'lion@-220,out=1.95 raven@100,h=40,out=0.95 deer@200,n=2,in=0.95,out=2.95 donkey@-200,in=1.95 ox@250,in=2.95', cast: 'joba@0,kneel' }, [
    ['lord', 'Do you hunt food for the lioness? Who feeds the raven, when its young ones cry?', 'के तैँले सिंहनीका निम्ति सिकार गर्छस्? कागका बचेरा कराउँदा कसले त्यसलाई आहार दिन्छ?'],
    ['lord', 'Do you know when the mountain goats give birth? Do you count their months?', 'पहाडी बाख्राहरू कहिले ब्याउँछन्, तँ जान्दछस्? के तँ तिनका महिना गन्छस्?'],
    ['lord', 'Who let the wild donkey go free? I made the desert his home. He laughs at the noise of the city.', 'जङ्गली गधालाई कसले स्वतन्त्र छोडिदियो? मैले मरुभूमिलाई त्यसको घर बनाएँ। त्यो सहरको हल्लालाई हाँस्छ।'],
    ['lord', 'Will the wild ox serve you, or stay the night in your stall?', 'के जङ्गली साँढेले तेरो सेवा गर्ला, वा तेरो गोठमा रात बिताउला?']]);

  scene('39:13-30,40:1-2', 'wild', { light: 'day>gold', props: 'ostrich@-200,s=1.1,out=.95 horse@200,s=1.2,in=.95,out=2.95 eagle@-100,h=250,in=1.95', cast: 'joba@0,kneel' }, [
    ['lord', 'The ostrich leaves her eggs on the ground, and forgets that a foot may crush them. But when she runs, she laughs at the horse and his rider.', 'शुतुरमुर्गले आफ्ना फुल भुइँमा छोड्छ, र पाउले ती कुल्चन सक्छ भनी बिर्सन्छ। तर दगुर्दा त्यो घोडा र घोडचढीलाई हाँस्छ।'],
    ['lord', 'Did you give the horse his strength? He paws the ground and is not afraid. When the trumpet sounds he says, "Aha!" and smells the battle from far off.', 'के घोडालाई त्यसको बल तैँले दिइस्? त्यो भुइँ खोस्रन्छ, र डराउँदैन। तुरही बज्दा त्यो "आहा!" भन्छ, र टाढैबाट युद्ध सुँघ्छ।'],
    ['lord', 'Does the hawk fly by your wisdom? Does the eagle rise at your command, and build her nest on high?', 'के बाज तेरो बुद्धिले उड्छ? के गरुड तेरो आज्ञामा माथि उड्छ, र उचाइमा गुँड बनाउँछ?'],
    ['lord', 'Will the one who finds fault argue with the Almighty?', 'दोष खोज्नेले के सर्वशक्तिमान्सँग बहस गर्ला?']]);

  scene('40:3-24', 'river', { light: 'gold>day', props: 'reeds@330 behemoth@200,in=1.95,y=712', cast: 'joba@-80,kneel' }, [
    ['joba', 'I am small. What can I answer? I put my hand over my mouth. I have spoken once, and twice, and I will say no more.', 'म तुच्छ छु। म के जवाफ दिऊँ? म आफ्नो मुखमा हात राख्छु। म एक पल्ट, दुई पल्ट बोलेँ, र अब बोल्नेछैनँ।'],
    ['lord', 'Will you put me in the wrong, to make yourself right? Have you an arm like God\'s? Then dress yourself in glory, and bring down the proud, and I will praise you.', 'के तँ आफूलाई ठीक ठहराउन मलाई गलत ठहराउँछस्? के तेरो पाखुरा परमेश्वरको जस्तो छ? त्यसो भए महिमा पहिर, र घमण्डीहरूलाई झार्, र म तेरो प्रशंसा गर्नेछु।'],
    ['lord', 'Look at Behemoth, whom I made, as I made you. He eats grass like an ox, and his bones are like tubes of bronze.', 'बहेमोथलाई हेर्, जसलाई मैले तँलाई बनाएझैँ बनाएँ। त्यसले गोरुझैँ घाँस खान्छ, र त्यसका हाड काँसाका नलीजस्ता छन्।'],
    ['lord', 'He lies under the lotus plants, in the shade of the reeds. The river may rage, and he is not afraid.', 'त्यो कमलका बोटमुनि, निगालाको छायामा पल्टन्छ। नदी उर्लँदा पनि त्यो डराउँदैन।']]);

  scene('41:1-34', 'sea', { light: 'day>storm', props: 'bigfish@140,s=1.1 fire@150,y=600,s=.5,in=0.95,out=2.95', cast: 'joba@-120,kneel,y=690' }, [
    ['lord', 'Can you catch Leviathan with a hook, or play with him as with a bird, or put him on a lead for your girls?', 'के तँ लिव्यातनलाई बल्छीले समात्न सक्छस्, वा चरासँग झैँ त्यससँग खेल्न, वा आफ्ना छोरीहरूका निम्ति डोरीले बाँध्न सक्छस्?'],
    ['lord', 'His back is made of rows of shields. His sneezing flashes light, and sparks leap from his mouth.', 'त्यसको ढाड ढालका लहरले बनेको छ। त्यसको हाच्छ्यूँले ज्योति चम्काउँछ, र मुखबाट झिल्काहरू निस्कन्छन्।'],
    ['lord', 'Will he beg you for mercy? Will he make a promise to serve you? Lay a hand on him once. You will not do it again.', 'के त्यसले तँसँग दया माग्नेछ? के त्यसले तेरो सेवा गर्ने वाचा गर्नेछ? एक पटक त्यसलाई छोएर हेर्। फेरि छुनेछैनस्।'],
    ['lord', 'He makes the deep boil like a pot. On earth there is nothing like him, a creature without fear.', 'त्यसले गहिरो सागरलाई भाँडोझैँ उमाल्छ। पृथ्वीमा त्यसजस्तो केही छैन, डर नभएको प्राणी।'],
    ['lord', 'No one dares to wake him. Who then can stand before me? Everything under heaven is mine.', 'त्यसलाई ब्यूँझाउने साहस कसैले गर्दैन। त्यसो भए मेरो सामु को खडा हुन सक्छ? आकाशमुनिको सबै कुरा मेरै हो।']]);

  scene('42:1-9', 'ruins', { light: 'storm>dawn', props: 'altar@220,s=.8,fire=1,in=4.95', cast: 'joba@0,kneel eliphaz@90,in=3.95,bow bildad@140,in=3.95,bow zophar@180,in=3.95,bow' }, [
    ['joba', 'I know that you can do everything. I spoke of things too wonderful for me, which I did not understand.', 'तपाईं सबै कुरा गर्न सक्नुहुन्छ भनी म जान्दछु। मैले आफूले नबुझेका, मेरा निम्ति अति अचम्मका कुरा बोलेँ।'],
    ['joba', 'You asked, "Who is this that hides my plans without knowledge?" It was I.', 'तपाईंले सोध्नुभयो, "ज्ञानविना मेरो योजना ढाक्ने यो को हो?" त्यो म नै थिएँ।'],
    ['joba', 'I had heard of you with my ears, but now my eyes have seen you. I take it back, in dust and ashes.', 'मैले तपाईंको बारेमा कानले सुनेको थिएँ, तर अब मेरा आँखाले तपाईंलाई देखेका छन्। धूलो र खरानीमा म आफ्ना कुरा फिर्ता लिन्छु।'],
    ['God had not told him why. But God had come.', 'परमेश्वरले उनलाई किन भनी बताउनुभएन। तर परमेश्वर आउनुभयो।'],
    ['lord', 'Eliphaz, I am angry with you and your two friends. You have not spoken rightly of me, as my servant Job has.', 'एलीपज, म तँ र तेरा दुई साथीसँग रिसाएको छु। मेरो दास अय्यूबले झैँ तिमीहरूले मेरो विषयमा ठीक बोलेनौ।'],
    ['lord', 'Take seven bulls and seven rams to him. My servant Job will pray for you, and I will hear him.', 'सात साँढे र सात भेडा लिएर उसकहाँ जाओ। मेरो दास अय्यूबले तिमीहरूका निम्ति प्रार्थना गर्नेछ, र म उसको सुन्नेछु।']]);

  scene('42:10-17', 'pasture', { light: 'dawn>gold', props: 'sheep@300,n=10 camel@-300,s=.9 table@150,w=130,in=.95,out=2.95', cast: 'job@0 wife@70 folk@150,in=.95,out=2.95 folkw@200,in=.95,out=2.95 girl@130,in=2.95 girl@180,id=g2,in=2.95,cloth=#8A5AA0 girl@230,id=g3,in=2.95,cloth=#4A8A6A' }, [
    ['Job prayed for his friends. And the LORD turned his life around, and gave him twice as much as he had before.', 'अय्यूबले आफ्ना साथीहरूका निम्ति प्रार्थना गरे। अनि परमप्रभुले उनको जीवन फेरिदिनुभयो, र पहिलेको भन्दा दोब्बर दिनुभयो।'],
    ['All his brothers and sisters came, and ate with him, and comforted him, and each gave him a piece of silver and a gold ring.', 'उनका सबै दाजुभाइ र दिदीबहिनी आए, उनीसँग खाए, उनलाई सान्त्वना दिए, र हरेकले चाँदीको सिक्का र सुनको औँठी दिए।'],
    ['Fourteen thousand sheep, six thousand camels. And he had seven more sons, and three daughters.', 'चौध हजार भेडा, छ हजार ऊँट। अनि उनका अरू सात छोरा र तीन छोरी भए।'],
    ['Jemimah, Keziah and Keren-Happuch were the loveliest in the land, and their father gave them a share with their brothers.', 'यमीमा, कसीआ र केरेन-हप्पूक देशभरि सबभन्दा सुन्दरी थिए, र तिनका बुबाले तिनीहरूलाई दाजुभाइसँगै हिस्सा दिए।'],
    ['Job lived a hundred and forty years more, and saw his children\'s children, four generations. He died old, and full of days.', 'अय्यूब अरू एक सय चालीस वर्ष बाँचे, र आफ्ना छोराछोरीका छोराछोरी, चार पुस्तासम्म देखे। उनी वृद्ध भएर, पूरा उमेरमा मरे।'], 1]);
});
