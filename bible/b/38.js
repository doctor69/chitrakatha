/* Zechariah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ zechariah: { like: 'prophet', name: ['Zechariah', 'जकरिया'], mantle: '#6A4A7A' }, zerubbabel: { like: 'man3', name: ['Zerubbabel', 'यरुबाबेल'] }, joshuap: { like: 'highpriest', name: ['Joshua the high priest', 'प्रधान पुजारी यहोशू'] }, joshuad: { like: 'man5', name: ['Joshua the high priest', 'प्रधान पुजारी यहोशू'], rough: 1, cloth: '#8A7A62' } });

part('Eight visions in one night', 'एकै रातका आठ दर्शन', () => {
  scene('1:1-21', 'garden', { light: 'night>night', props: 'horse@200,s=1,in=1.95,out=4.95 horse@290,id=h2,s=.9,in=1.95,out=4.95', cast: 'zechariah@-60 angel@40,in=1.95 man1@130,in=4.95 man5@180,in=4.95 man6@230,in=4.95', back: (k, t) => starry(t, 120, 1) }, [
    ['Zechariah preached in the same months as Haggai. "Return to me, and I will return to you," he told them, "and do not be like your fathers."', 'जकरियाले हाग्गैले प्रचार गरेकै महिनाहरूमा प्रचार गरे। "मकहाँ फर्क, र म तिमीहरूकहाँ फर्कनेछु," उनले तिनीहरूलाई भने, "र आफ्ना पुर्खाझैँ नहोओ।"'],
    ['zechariah', 'Where are your fathers now? And the prophets, do they live for ever? But his words came true, every one.', 'तिमीहरूका पुर्खा अहिले कहाँ छन्? र अगमवक्ताहरू, के तिनीहरू सधैँ बाँच्छन्? तर उहाँका वचन सबै पूरा भए।'],
    ['Then, in one night, he saw eight visions, and an angel stood beside him to explain them. First, riders among the myrtle trees, who had gone through all the earth, and found it at rest.', 'त्यसपछि एकै रातमा उनले आठवटा दर्शन देखे, र एउटा स्वर्गदूत तिनको अर्थ बताउन उनको छेउमा उभिए। पहिलो, मेंहदीका रूखहरूका बीचमा घोडचढीहरू, जो सारा पृथ्वी घुमेका थिए, र त्यसलाई चैनमा भेट्टाएका थिए।'],
    ['"How long will you not pity Jerusalem?" asked the angel. And the LORD answered with kind words. "My house will be built again."', '"कहिलेसम्म तपाईं यरूशलेममाथि दया गर्नुहुन्न?" स्वर्गदूतले सोधे। अनि परमप्रभुले दयालु वचनले जवाफ दिनुभयो। "मेरो भवन फेरि बनाइनेछ।"'],
    ['lord', 'My towns will overflow again with good things. I will comfort Zion, and choose Jerusalem again.', 'मेरा सहरहरू फेरि असल कुराले भरिनेछन्। म सियोनलाई सान्त्वना दिनेछु, र यरूशलेमलाई फेरि चुन्नेछु।'],
    ['Then four horns, the powers that had scattered his people, and four craftsmen come to strike them down.', 'त्यसपछि चारवटा सिङ, उहाँका मानिसलाई छरपष्ट पार्ने शक्तिहरू, र तिनलाई ढाल्न आएका चार कालिगढ।']]);

  scene('2:1-13', 'jerusalem', { light: 'night>dusk', props: 'fire@-220,s=.8,in=0.95 fire@220,id=f2,s=.8,in=0.95', cast: 'zechariah@-60 angel@40 man1@150 girl@200,in=1.95,up' }, [
    ['Then a man with a measuring line. "No need to measure," he was told. "The city will be too full for walls. I will be a wall of fire around it, and the glory within."', 'त्यसपछि नाप्ने डोरी लिएका एक जना मानिस। "नाप्नुपर्दैन," उनलाई भनियो। "पर्खाल अटाउन नसक्ने गरी सहर भरिनेछ। म त्यसको वरिपरि आगोको पर्खाल हुनेछु, र त्यसभित्रको महिमा।"'],
    ['lord', 'Come away from Babylon! Whoever touches you touches the apple of my eye.', 'बेबिलोनबाट निस्केर आओ! तिमीहरूलाई छुनेले मेरो आँखाको नानी छुन्छ।'],
    ['lord', 'Sing and be glad, daughter of Zion, for I am coming to live with you. And many nations will join me on that day.', 'सियोनकी छोरी, गाऊ र रमाऊ, किनभने म तिमीसँग बस्न आउँदैछु। अनि त्यस दिन धेरै जातिहरू मसँग मिल्नेछन्।'],
    ['Be still, everyone, before the LORD, for he has risen up out of his holy home.', 'सबै जना परमप्रभुको सामु चुप लाग, किनभने उहाँ आफ्नो पवित्र घरबाट उठ्नुभएको छ।']]);

  scene('3:1-10', 'temple', { light: 'night>dusk', props: 'vine@240,s=.9,in=3.95', cast: 'zechariah@-200 joshuad@0,sad,out=1.95 joshuap@0,in=1.95 satan@120,out=1.95 angel@-90' }, [
    ['He saw the high priest Joshua in filthy clothes, and the accuser beside him, ready to accuse.', 'उनले प्रधान पुजारी यहोशूलाई फोहोर लुगामा, र दोष लगाउन तयार दोष लगाउनेलाई उनको छेउमा देखे।'],
    ['angel', 'Is he not a burning stick, pulled out of the fire? Take off those dirty clothes. See, I have taken your guilt away.', 'के उनी आगोबाट निकालिएको दाउरा होइनन् र? ती फोहोर लुगाहरू फुकालिदेओ। हेर, मैले तिम्रो दोष हटाएको छु।'],
    ['They put clean robes on him, and a clean turban on his head.', 'तिनीहरूले उनलाई सफा पोशाक लगाइदिए, र शिरमा सफा फेटा।'],
    ['angel', 'If you walk in his ways, and keep his house, you may come and go among those who stand here.', 'तिमी उहाँका बाटामा हिँड्यौ, र उहाँको भवनको हेरचाह गर्यौ भने, यहाँ उभिनेहरूमाझ तिमी आवतजावत गर्न सक्नेछौ।'],
    ['lord', 'I will bring my servant, the Branch. In one day I will take away the guilt of this land, and each of you will invite his neighbour under his vine and his fig tree.', 'म मेरो दास, हाँगालाई ल्याउनेछु। एकै दिनमा म यस देशको दोष हटाउनेछु, र तिमीहरू हरेकले आफ्नो छिमेकीलाई दाख र नेभाराको रूखमुनि बोलाउनेछौ।']]);

  scene('4:1-14', 'temple', { light: 'dusk>gold', props: 'menorah@200,s=1.1 olive@130,s=.7 olive@290,id=o2,s=.7 stones@-120,s=.7,in=2.95', cast: 'zechariah@-40 angel@60 zerubbabel@-170,in=1.95' }, [
    ['"What do you see?" asked the angel, and woke him as a man is woken from sleep.', '"तिमी के देख्छौ?" स्वर्गदूतले सोधे, र निद्राबाट ब्यूँझाएझैँ उनलाई ब्यूँझाए।'],
    ['And he saw a golden lampstand between two olive trees, that gave it oil without end.', 'अनि उनले दुई जैतूनका रूखको बीचमा एउटा सुनको सामदान देखे, जसलाई ती रूखले अन्त्यहीन तेल दिन्थे।'],
    ['This is the word for Zerubbabel: "Not by might, nor by power, but by my Spirit." Who has despised the day of small things? His hands began this house, and his hands will finish it.', 'यरुबाबेलको निम्ति वचन यही हो: "न त बलले, न शक्तिले, तर मेरो आत्माले।" साना कुराहरूका दिनलाई कसले तुच्छ ठानेको छ? उनका हातले यो भवन सुरु गरे, र उनकै हातले यसलाई सिद्ध्याउनेछन्।'],
    ['What is the great mountain in front of him? It will become flat ground, and he will set the last stone with shouts of "Grace to it!"', 'उनको सामुको ठूलो पहाड के हो? त्यो समतल भूमि हुनेछ, र "यसमाथि अनुग्रह होस्!" भन्ने जयध्वनिसँग उनले अन्तिम ढुङ्गा राख्नेछन्।'],
    ['"And what are the two olive trees?" he asked. "They are the two anointed ones," said the angel, "who stand beside the Lord of all the earth."', '"र ती दुई जैतूनका रूख के हुन्?" उनले सोधे। "ती सारा पृथ्वीका प्रभुको छेउमा उभिने दुई अभिषिक्त हुन्," स्वर्गदूतले भने।']]);

  scene('5:1-11', 'hills', { light: 'night>dusk', props: 'scroll@130,y=480,s=1.6,out=1.95 basket@130,s=1.1,in=1.95', cast: 'zechariah@-120 angel@-40 woman1@90,in=2.95,y=640 woman2@180,in=2.95,y=640', back: (k, t) => starry(t, 90, 1) }, [
    ['A huge scroll went flying over the land, to enter the house of every thief and every liar.', 'हरेक चोर र हरेक झूटो मानिसको घरमा पस्न एउटा विशाल मुट्ठो देशमाथि उडिरहेको थियो।'],
    ['It was as big as a room, and it would burn down their houses, timber and stones.', 'त्यो एउटा कोठाजत्रो थियो, र त्यसले तिनीहरूका घर, काठ र ढुङ्गासमेत भस्म पार्नेछ।'],
    ['A woman sat shut in a basket, and her name was Wickedness. Two winged women carried it far away to Babylon.', 'डालोभित्र एउटी स्त्री थुनिएकी थिई, र त्यसको नाउँ दुष्टता थियो। पखेटा भएका दुई स्त्रीले त्यसलाई टाढा बेबिलोन लगे।'],
    ['"Where are they taking it?" he asked. "To build a house for it there," said the angel.', '"तिनीहरू त्यो कहाँ लैजाँदैछन्?" उनले सोधे। "त्यहाँ त्यसका निम्ति घर बनाउन," स्वर्गदूतले भने।']]);

  scene('6:1-15', 'mountain', { light: 'dusk>dawn', props: 'chariot@150,s=.9,out=1.95 chariot@300,id=c2,s=.8,out=1.95 gold@80,y=716,s=.6,in=1.95,out=2.95', cast: 'zechariah@-120 angel@-40,out=1.95 joshuap@60,in=1.95' }, [
    ['Last came four chariots from between two mountains of bronze, with red, black, white and dappled horses, out to the four winds of heaven.', 'अन्तमा काँसाका दुई पर्वतको बीचबाट चार रथ आए, राता, काला, सेता र टाटेपाटे घोडासहित, आकाशका चारै दिशातिर।'],
    ['The strong horses pulled to be off. "Go," said the angel. "Those who went north have given my Spirit rest in the north country."', 'बलिया घोडाहरू जान हतारिए। "जाओ," स्वर्गदूतले भने। "उत्तर जानेहरूले उत्तरी देशमा मेरो आत्मालाई विश्राम दिएका छन्।"'],
    ['Morning came. Three men had arrived from Babylon with silver and gold.', 'बिहान भयो। चाँदी र सुन लिएर बेबिलोनबाट तीन जना मानिस आइपुगेका थिए।'],
    ['Then he made a crown and set it on Joshua\'s head. "Here is the man whose name is the Branch. He will build the temple, and be a priest on his throne."', 'त्यसपछि उनले मुकुट बनाएर यहोशूको शिरमा राखे। "हाँगा नाउँ भएको मानिस यही हो। उसले मन्दिर बनाउनेछ, र आफ्नो सिंहासनमा पुजारी हुनेछ।"'],
    ['"And those who are far away will come and help to build."', '"अनि टाढा भएकाहरू आएर बनाउन सहायता गर्नेछन्।"'], .6]);
});

part('Your king comes, riding on a donkey', 'तिम्रा राजा गधामाथि चढेर आउँछन्', () => {
  scene('7:1-14', 'temple', { light: 'dawn>day', props: 'bread@60,y=714,s=.9', cast: 'zechariah@0 man1@110 priest@-150' }, [
    ['They asked him, "Must we go on fasting in the fifth month, as we have for seventy years?"', 'तिनीहरूले उनलाई सोधे, "के हामी सत्तरी वर्षदेखि बसेझैँ पाँचौँ महिनामा उपवास बसिरहनुपर्छ?"'],
    ['lord', 'Was it really for me that you fasted? Judge fairly. Be kind to one another. Do not wrong the widow, the orphan, the stranger or the poor.', 'के तिमीहरू साँच्चै मेरै निम्ति उपवास बसेका थियौ? साँचो न्याय गर। एकअर्कालाई दया गर। विधवा, अनाथ, परदेशी वा गरिबलाई अन्याय नगर।'],
    ['Their fathers had pulled away their shoulders, and stopped their ears, and made their hearts as hard as diamond. That was why the land lay empty.', 'तिनीहरूका पुर्खाहरूले काँध फर्काएका थिए, कान थुनेका थिए, र आफ्ना हृदय हीराझैँ कडा बनाएका थिए। देश उजाड भएको कारण त्यही थियो।'],
    ['lord', 'I called, and they would not hear. So they called, and I would not hear.', 'मैले बोलाएँ, र तिनीहरूले सुनेनन्। त्यसैले तिनीहरूले पुकारे, र मैले सुनिनँ।']]);

  scene('8:1-23', 'street', { light: 'day>gold', cast: 'zechariah@0 old@-130 oldwoman@-180 boy@130,mv=1>3:60 girl@200,mv=1>3:-50 egyptian@250,in=3.95' }, [
    ['lord', 'I have come back to Zion. I will live in the middle of Jerusalem, and it will be called the faithful city.', 'म सियोनमा फर्केको छु। म यरूशलेमको बीचमा बस्नेछु, र त्यो विश्वासी सहर भनिनेछ।'],
    ['lord', 'Old men and old women will sit again in the streets of Jerusalem, each with a stick in hand, and the streets will be full of boys and girls playing. Your fasts will turn into feasts.', 'यरूशलेमका सडकहरूमा फेरि वृद्ध पुरुष र स्त्रीहरू हातमा लौरो लिएर बस्नेछन्, र सडकहरू खेल्ने केटाकेटीले भरिनेछन्। तिमीहरूका उपवास चाड हुनेछन्।'],
    ['lord', 'Let your hands be strong. The vine will give its fruit, and the sky its dew. As you were a curse among the nations, so you will be a blessing.', 'तिमीहरूका हात बलिया होऊन्। दाखले आफ्नो फल दिनेछ, र आकाशले शीत। जातिहरूमाझ तिमीहरू जसरी सराप थियौ, त्यसरी नै आशिष् हुनेछौ।'],
    ['lord', 'If it seems too wonderful to you, must it seem too wonderful to me? Speak the truth to each other, and make peace in your courts.', 'तिमीहरूलाई यो अति अचम्मको लाग्छ भने, के मलाई पनि लाग्नुपर्छ र? एकअर्कालाई साँचो बोल, र आफ्ना अदालतमा मेलमिलाप गर।'],
    ['Ten people from every nation will take hold of one Jew by his robe, and say, "Let us go with you, for we have heard that God is with you."', 'हरेक जातिका दस जनाले एक यहूदीको लुगा समात्नेछन्, र भन्नेछन्, "हामी तिमीहरूसँगै जाऔँ, किनभने परमेश्वर तिमीहरूसँग हुनुहुन्छ भनी हामीले सुनेका छौँ।"']]);

  scene('9:1-17,10:1-12', 'road', { light: 'day>gold', props: 'donkey@110,s=1 sheep@-240,n=5,in=4.95', cast: 'zechariah@-80 king@110,y=632,z=90 girl@200,up' }, [
    ['zechariah', 'Tyre has heaped up silver like dust, and the Lord will throw it into the sea. But I will camp at my house as a guard, he says.', 'टुरोसले धूलोझैँ चाँदी थुपारेको छ, र प्रभुले त्यो समुद्रमा फालिदिनुहुनेछ। तर म पहरेदारझैँ मेरो भवननेर छाउनी लगाउनेछु, उहाँ भन्नुहुन्छ।'],
    ['Rejoice, daughter of Zion! See, your king comes to you, just and gentle, riding on a donkey. He will speak peace to the nations.', 'हे सियोनकी छोरी, आनन्द मना! हेर, तेरा राजा तँकहाँ आउँदै हुनुहुन्छ, धर्मी र नम्र, गधामा सवार भएर। उहाँले जातिहरूलाई शान्ति घोषणा गर्नुहुनेछ।'],
    ['He will have no war horses and no chariots, and his rule will go from sea to sea.', 'उनीसँग युद्धका घोडा र रथ हुनेछैनन्, र उनको राज्य समुद्रदेखि समुद्रसम्म हुनेछ।'],
    ['lord', 'Come back to your stronghold, you prisoners of hope! I will give you back twice as much.', 'आशाका कैदीहरू हो, आफ्नो किल्लामा फर्क! म तिमीहरूलाई दोब्बर फिर्ता दिनेछु।'],
    ['zechariah', 'Ask the LORD for rain in spring. It is he who makes the storm clouds. The idols talk nonsense.', 'वसन्तमा परमप्रभुसँग पानी माग। आँधीका बादल बनाउनुहुने उहाँ नै हुनुहुन्छ। मूर्तिहरू बकबास गर्छन्।'],
    ['lord', 'My people wander like sheep with no shepherd. I will whistle for them, and gather them in, and there will not be room for them all.', 'मेरा मानिस गोठालो नभएका भेडाझैँ भौँतारिन्छन्। म सिट्ठी बजाएर तिनीहरूलाई भेला गर्नेछु, र ती सबैका निम्ति ठाउँ पुग्नेछैन।']]);

  scene('11:1-17', 'pasture', { light: 'day>dark', props: 'sheep@220,n=8,out=3.95 gold@130,y=716,s=.5,in=2.95 cedar@-260,s=1,out=1.95', cast: 'zechariah@-60 shepherd@80 merchant@150,in=2.95 priest@200,in=2.95' }, [
    ['zechariah', 'Howl, you oaks! The cedar has fallen. Hear the shepherds crying, for their green fields are gone.', 'ए फलाँटहरू, विलाप गर! देवदारु ढलेको छ। गोठालाहरूको रुवाइ सुन, किनभने तिनका हरिया खर्क नष्ट भए।'],
    ['lord', 'Feed the flock that is going to be killed. Those who buy them kill them, and those who sell them say, "Thank God, I am rich."', 'मारिन लागेको बगाललाई चराऊ। किन्नेहरूले तिनीहरूलाई मार्छन्, र बेच्नेहरू भन्छन्, "परमेश्वरलाई धन्यवाद, म धनी भएँ।"'],
    ['Then he played the part of a shepherd, with two sticks, called Favour and Union. The flock grew tired of him, and he of them.', 'त्यसपछि उनले गोठालोको भूमिका खेले, निगाह र एकता नाउँका दुई लौरो लिएर। बगाल उनीसँग थाक्यो, र उनी बगालसँग।'],
    ['They paid him off with thirty pieces of silver, the price of a slave. He threw the money to the potter, in the LORD\'s house, and broke the sticks.', 'तिनीहरूले उनलाई तीस चाँदीका सिक्का दिएर पठाए, एउटा दासको मोल। उनले त्यो पैसा परमप्रभुको भवनमा कुमालेलाई फालिदिए, र लौराहरू भाँचे।'],
    ['zechariah', 'Woe to the worthless shepherd, who leaves the flock!', 'बगाललाई छोड्ने बेकामको गोठालोलाई धिक्कार!']]);

  scene('12:1-14,13:1-9', 'jerusalem', { light: 'dark>dusk', props: 'crowd@340,kind=host,n=16,out=1.95 well@180,s=.9,in=3.95 sheep@-230,n=4,in=5.95', cast: 'zechariah@-40 woman2@110,sad,in=1.95 folk@160,sad,in=1.95' }, [
    ['lord', 'I will make Jerusalem a heavy stone. All the nations that try to lift it will hurt themselves.', 'म यरूशलेमलाई गह्रौँ ढुङ्गा बनाउनेछु। त्यसलाई उठाउन खोज्ने सबै जातिले आफैलाई चोट लगाउनेछन्।'],
    ['lord', 'I will make the clans of Judah like a pan of fire among the wood. Even the weakest of them will be like David on that day.', 'म यहूदाका कुलहरूलाई दाउराबीचको आगोको भाँडोझैँ बनाउनेछु। त्यस दिन तिनीहरूमध्ये सबभन्दा कमजोर पनि दाऊदजस्तो हुनेछ।'],
    ['Then God will pour out a spirit of grace. They will look on the one they have pierced, and weep as for an only child.', 'त्यसपछि परमेश्वरले अनुग्रहको आत्मा खन्याउनुहुनेछ। तिनीहरूले आफूले छेडेकोलाई हेर्नेछन्, र एउटै छोराका निम्ति झैँ रुनेछन्।'],
    ['The land will mourn, family by family, each one apart.', 'देशले शोक गर्नेछ, परिवार-परिवार गरेर, हरेक अलग-अलग।'],
    ['On that day a fountain will be opened, to wash away sin.', 'त्यस दिन पाप पखाल्न एउटा मूल खोलिनेछ।'],
    ['And no one will want to be called a prophet any more. "I am a farmer," he will say.', 'अनि अब कसैले अगमवक्ता भनिन चाहनेछैन। "म त किसान हुँ," ऊ भन्नेछ।'],
    ['Strike the shepherd, and the sheep will be scattered. A third will come through the fire, refined like silver. "They are my people." "The LORD is our God."', 'गोठालोलाई हान, र भेडाहरू छरपष्ट हुनेछन्। एक तिहाइ आगोबाट भएर आउनेछन्, चाँदीझैँ शुद्ध। "यिनीहरू मेरा मानिस हुन्।" "परमप्रभु हाम्रा परमेश्वर हुनुहुन्छ।"']]);

  scene('14:1-21', 'mountain', { light: 'dark>gold', props: 'olive@-250,s=1.1 rock@260,s=.8 light@0,s=1.5,in=0.95 well@180,s=.9,in=2.95 horse@130,s=.9,in=5.95 hut@220,s=.9,in=4.95', cast: 'zechariah@-40 folk@-130,in=4.95,up folkw@-180,in=4.95,up' }, [
    ['All the nations will gather to fight against Jerusalem, and half the city will be led away. Then the LORD will go out.', 'यरूशलेमसँग लड्न सबै जातिहरू भेला हुनेछन्, र आधा सहर कैदमा लगिनेछ। त्यसपछि परमप्रभु निस्कनुहुनेछ।'],
    ['On that day his feet will stand on the Mount of Olives, and it will be split in two. At evening there will be light.', 'त्यस दिन उहाँका पाउ जैतून डाँडामा टेक्नेछन्, र त्यो दुई भाग हुनेछ। साँझमा पनि ज्योति हुनेछ।'],
    ['It will be one single day, known only to the LORD, not day and not night.', 'त्यो एउटै दिन हुनेछ, परमप्रभुलाई मात्र थाहा भएको, न दिन न रात।'],
    ['Living water will flow out of Jerusalem, summer and winter. The LORD will be king over all the earth.', 'यरूशलेमबाट जीवित पानी बग्नेछ, गर्मी र हिउँद दुवैमा। परमप्रभु सारा पृथ्वीका राजा हुनुहुनेछ।'],
    ['And there will be no more curse. Jerusalem will live in safety.', 'र फेरि सराप हुनेछैन। यरूशलेम सुरक्षित बस्नेछ।'],
    ['Those who are left of the nations will come up year after year, to keep the feast of shelters.', 'जातिहरूका बाँकी रहेकाहरू वर्षैपिच्छे छाप्रो-वासको चाड मनाउन आउनेछन्।'],
    ['Even the bells on the horses, and the cooking pots, will be marked "Holy to the LORD".', 'घोडाका घण्टीहरूमा, र पकाउने भाँडाहरूमा पनि "परमप्रभुका निम्ति पवित्र" लेखिएको हुनेछ।'], 1]);
});
