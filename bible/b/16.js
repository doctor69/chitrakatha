/* Nehemiah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ nehemiah: { like: 'man1', name: ['Nehemiah', 'नहेम्याह'], beard: '#3A2620', mantle: '#3E7A5A' }, artaxerxes: { like: 'king', name: ['The king', 'राजा'], mantle: '#6A2E5A' }, sanballat: { like: 'merchant', name: ['Sanballat', 'सन्बलत'] }, tobiah: { like: 'man5', name: ['Tobiah', 'तोबिया'] }, ezra: { like: 'scribe', name: ['Ezra', 'एज्रा'] } });

part('The wall in fifty-two days', 'बाउन्न दिनमा पर्खाल', () => {
  scene('1:1-11', 'persia', { light: 'dusk>night', cast: 'nehemiah@0,sad man4@90,out=1.9 man2@140,out=1.9' }, [
    ['Nehemiah was cupbearer to the king of Persia, in Susa. His brother came from Jerusalem. "The wall is broken down, and its gates are burned."', 'नहेम्याह शूशनमा फारसका राजाको पियाला-वाहक थिए। उनका भाइ यरूशलेमबाट आए। "पर्खाल भत्केको छ, र त्यसका ढोका जलेका छन्।"'],
    ['He sat down and wept for days.', 'उनी बसे, र धेरै दिन रोए।'],
    ['nehemiah', 'God of heaven, hear the prayer of your servant. We have sinned, my father\'s house and I. Give me favour today in the eyes of this man.', 'हे स्वर्गका परमेश्वर, आफ्नो दासको प्रार्थना सुन्नुहोस्। हामीले पाप गरेका छौँ, मैले र मेरा बुबाको घरानाले। आज यस मानिसको दृष्टिमा मलाई निगाह दिनुहोस्।'],
    ['nehemiah', 'Let your ear hear, and your eyes be open, for I pray to you day and night for your servants.', 'तपाईंका कान सुनून्, र तपाईंका आँखा खुला रहून्, किनभने तपाईंका सेवकहरूका निम्ति म दिनरात प्रार्थना गर्छु।'],
    ['nehemiah', 'Remember your promise: if we come back to you, you will gather us, even from the ends of heaven.', 'आफ्नो प्रतिज्ञा सम्झनुहोस्: हामी तपाईंकहाँ फर्क्यौँ भने, आकाशको कुनाबाट पनि तपाईंले हामीलाई बटुल्नुहुनेछ।']]);
  scene('2:1-10', 'persia', { light: 'gold>gold', props: 'throne@140 cup@-10,y=640,s=1.2', cast: 'artaxerxes@140,sit,y=676 queen@220 nehemiah@-50,sad' }, [
    ['artaxerxes', 'Why is your face so sad, when you are not ill? This is sadness of the heart.', 'तिमी बिरामी नभई तिम्रो मुख किन यति दुःखी छ? यो त हृदयको दुःख हो।'],
    ['He had never been sad before the king in all those months of waiting.', 'पर्खेका ती सबै महिनामा उनी राजाको सामु कहिल्यै उदास भएका थिएनन्।'],
    ['Nehemiah was very much afraid. He prayed a quick prayer, and answered.', 'नहेम्याह ज्यादै डराए। उनले छोटो प्रार्थना गरे, र जवाफ दिए।'],
    ['nehemiah', 'The city where my fathers are buried lies in ruins. Send me, so that I may build it.', 'मेरा पुर्खाहरू गाडिएको सहर भग्नावशेष भएको छ। मलाई पठाउनुहोस्, ताकि म त्यो बनाऊँ।'],
    ['The king gave him letters, and timber, and an escort of horsemen.', 'राजाले उनलाई पत्रहरू, काठ, र घोडचढीहरूको दल दिए।'],
    ['artaxerxes', 'How long will you be gone? And when will you come back?', 'तिमी कति समय जान्छौ? अनि कहिले फर्कन्छौ?']]);
  scene('2:11-20', 'ruins', { light: 'night>dawn', props: 'donkey@-90,s=1,out=1.9 moon@240,y=240,s=.8,out=1.9', cast: 'nehemiah@0 man2@90,in=1.9 man4@150,in=1.9 sanballat@240,in=2.9,mad' }, [
    ['Three days after he came he rode out at night with a few men, and told no one. He looked at the broken walls by moonlight.', 'आइपुगेको तीन दिनपछि उनी राति केही मानिससँग निस्के, र कसैलाई बताएनन्। उनले जूनको उज्यालोमा भत्केका पर्खाल हेरे।'],
    ['In one place there was no room for his animal to pass.', 'एक ठाउँमा उनको जनावर छिर्ने ठाउँसमेत थिएन।'],
    ['nehemiah', 'You see the trouble we are in. Come, let us build the wall!', 'हामी कस्तो दुःखमा छौँ तिमीहरू देख्छौ। आओ, हामी पर्खाल बनाऔँ!'],
    ['"Let us start!" they said. But Sanballat and Tobiah laughed.', '"सुरु गरौँ!" तिनीहरूले भने। तर सन्बलत र तोबिया हाँसे।'],
    ['nehemiah', 'The God of heaven will make us succeed. We will get up and build.', 'स्वर्गका परमेश्वरले हामीलाई सफल बनाउनुहुनेछ। हामी उठेर बनाउनेछौँ।']]);
  scene('3:1-32', 'jerusalem', { light: 'dawn>day', props: 'stones@-200,s=1 stones@170,s=.9 cart@300,s=.8', cast: 'highpriest@-130 man5@-70 merchant@20 woman1@90,in=1.95 girl@130,in=1.95 man1@230,in=2.95' }, [
    ['The high priest and his brothers began at the Sheep Gate. Next to them worked the men of Jericho, and next to them Zaccur.', 'प्रधान पुजारी र उनका दाजुभाइले भेडा-ढोकाबाट सुरु गरे। तिनको छेउमा यरीहोका मानिसहरूले काम गरे, र तिनको छेउमा जक्कूरले।'],
    ['Gate by gate and tower by tower: goldsmiths, perfume makers, merchants, each in front of his own house.', 'ढोका-ढोका र धरहरा-धरहरा: सुनार, अत्तर बनाउने, व्यापारी, हरेक आफ्नै घरको सामु।'],
    ['Shallum built his piece with his daughters.', 'शल्लूमले आफ्ना छोरीहरूसँग आफ्नो भाग बनाए।'],
    ['The nobles of Tekoa would not bend their necks to the work. The rest of Tekoa did two pieces.', 'तकोका कुलीनहरूले कामका निम्ति आफ्नो गर्दन निहुराएनन्। तकोका अरूले दुई भाग बनाए।']]);
  scene('4:1-23', 'jerusalem', { light: 'dawn>dusk', props: 'stones@-180,s=1 stones@150,s=.8 trumpet@0,y=560,s=1.1,in=11.95', cast: 'man5@-120 man1@-60 sanballat@260,out=6.95 tobiah@310,out=6.95 nehemiah@10,in=0.95 israelite@200,in=10.95 israelite@250,id=i2,in=10.95' }, [
    ['sanballat', 'What are these feeble Jews doing? Will they bring burnt stones back to life?', 'यी कमजोर यहूदीहरू के गर्दै छन्? के यिनीहरूले जलेका ढुङ्गाहरूलाई जीवित पार्नेछन्?'],
    ['tobiah', 'If even a fox climbs up on it, it will fall down!', 'त्यसमाथि एउटा फ्याउरो चढ्यो भने पनि त्यो ढल्नेछ!'],
    ['nehemiah', 'Hear us, our God. We are despised.', 'हे हाम्रा परमेश्वर, हाम्रो सुन्नुहोस्। हामी तुच्छ ठानिएका छौँ।'],
    ['The wall grew to half its height, for the people had a mind to work.', 'पर्खाल आधा उचाइसम्म बढ्यो, किनभने मानिसहरूको मन काममा थियो।'],
    ['"The strength of those who carry is failing, and there is so much rubbish," people said. And word came that the enemy would strike from every side.', '"बोक्नेहरूको बल घट्दैछ, र भग्नावशेष साह्रै धेरै छ," मानिसहरूले भने। अनि शत्रुले चारैतिरबाट आक्रमण गर्नेछ भन्ने खबर आयो।'],
    ['"They will not know or see," said the enemy, "until we are in among them, and kill them."', '"हामी तिनीहरूको बीचमा पसेर नमारेसम्म," शत्रुहरूले भने, "तिनीहरूले न थाहा पाउनेछन् न देख्नेछन्।"'],
    ['nehemiah', 'Do not be afraid of them. Remember the Lord, and fight for your families and your homes!', 'तिनीहरूसँग नडराओ। प्रभुलाई सम्झ, र आफ्ना परिवार र घरका निम्ति लड!'],
    ['When the enemies planned to attack, half the men built and half stood guard. Each builder worked with one hand, and held a weapon in the other.', 'शत्रुहरूले हमला गर्ने योजना गर्दा आधा मानिसले बनाए, र आधाले पहरा दिए। हरेक बनाउनेले एउटा हातले काम गर्थ्यो, र अर्को हातमा हतियार समात्थ्यो।'],
    ['nehemiah', 'Wherever you hear the trumpet, gather to us there. Our God will fight for us!', 'जहाँ तुरहीको आवाज सुन्छौ, त्यहीँ हामीकहाँ भेला होओ। हाम्रा परमेश्वर हाम्रो निम्ति लड्नुहुनेछ!'],
    ['From the first light until the stars came out they worked, and none of them took off his clothes to sleep.', 'उज्यालो भएदेखि तारा ननिस्कुन्जेल तिनीहरूले काम गरे, र कसैले सुत्नका निम्ति लुगा फुकालेन।']]);
});

part('The governor\'s table', 'बडाहाकिमको टेबल', () => {
  scene('5:1-19', 'street', { light: 'day>gold', cast: 'woman4@-130,sad man4@-70,sad boy@-180,sad nehemiah@20,mad merchant@120 merchant@180,id=m2' }, [
    ['There was another trouble, among themselves. The poor had pledged their fields for food, and sold their children to pay their debts to their own brothers.', 'अर्को दुःख पनि थियो, आफ्नै बीचमा। गरिबहरूले खानाको निम्ति खेत बन्धक राखेका थिए, र आफ्नै दाजुभाइको ऋण तिर्न छोराछोरी बेचेका थिए।'],
    ['woman4', 'Our flesh is the same as theirs, and our children as good as theirs. Yet we must make slaves of our sons and daughters.', 'हाम्रो मासु तिनीहरूको जस्तै हो, र हाम्रा सन्तान तिनीहरूका जस्तै। तैपनि हामीले आफ्ना छोराछोरीलाई दास बनाउनुपर्छ।', 'The people', 'मानिसहरू'],
    ['woman4', 'Some of our daughters are slaves already, and we can do nothing, for other men have our fields.', 'हाम्रा कति छोरी दास भइसके, र हामी केही गर्न सक्दैनौँ, किनभने हाम्रा खेत अरूको हातमा छन्।', 'The people', 'मानिसहरू'],
    ['merchant', 'We will give it back, and ask for nothing.', 'हामी फिर्ता दिनेछौँ, र केही माग्नेछैनौँ।', 'The nobles', 'कुलीनहरू'],
    ['He shook out the fold of his robe. "So may God shake out anyone who breaks this promise!" And all the people said, "Amen."', 'उनले आफ्नो लुगाको पोल्टा टकटकाए। "यो वाचा तोड्ने हरेकलाई परमेश्वरले यसरी नै टकटकाऊन्!" अनि सबै मानिसले भने, "आमेन।"'],
    ['nehemiah', 'What you are doing is not good! Give them back their fields, their vineyards and their houses, today.', 'तिमीहरूले जे गर्दै छौ त्यो असल होइन! तिनीहरूका खेत, दाखबारी र घर आजै फिर्ता देओ।'],
    ['And they did. He himself was governor for twelve years, and never once took the governor\'s food allowance, because the people\'s load was heavy.', 'अनि तिनीहरूले गरे। उनी आफै बाह्र वर्ष शासक भए, र मानिसहरूको बोझ गह्रौँ भएकोले शासकको खाना-भत्ता एक पटक पनि लिएनन्।'],
    ['A hundred and fifty people ate at his own table every day, and he paid for it himself.', 'उनको आफ्नै टेबुलमा हरेक दिन डेढ सय मानिस खान्थे, र त्यसको खर्च उनले आफैँ तिर्थे।']]);
  scene('6:1-19', 'jerusalem', { light: 'day>gold', props: 'stones@-200,s=.8', cast: 'nehemiah@0 messenger@90,out=5.95 priest@-110,in=5.95' }, [
    ['Four times his enemies sent for him. "Come and meet us in the plain."', 'चार पटक उनका शत्रुहरूले उनलाई बोलाउन पठाए। "आऊ, मैदानमा हामीलाई भेट।"'],
    ['nehemiah', 'I am doing a great work, and I cannot come down. Why should the work stop?', 'म महान् काम गर्दै छु, र म तल आउन सक्दिनँ। काम किन रोकियोस्?'],
    ['The fifth time it was an open letter. "People say you mean to rebel, and to be king." "You are making it up in your own head," he wrote.', 'पाँचौँ पल्ट त्यो खुला चिठी थियो। "तपाईं विद्रोह गरेर राजा हुन चाहनुहुन्छ भन्छन्।" "तपाईंले आफ्नै मनबाट बनाउनुभएको हो," उनले लेखे।'],
    ['nehemiah', 'O God, make my hands strong.', 'हे परमेश्वर, मेरा हात बलिया बनाइदिनुहोस्।'],
    ['A hired prophet told him to run and hide in the temple. "Should a man like me run away?"', 'पैसामा किनिएका एक अगमवक्ताले उनलाई भागेर मन्दिरमा लुक्न भने। "के मजस्तो मानिस भाग्नु?"'],
    ['He saw that God had not sent the man. Tobiah and Sanballat had paid him, to make Nehemiah afraid.', 'त्यो मानिसलाई परमेश्वरले पठाउनुभएको होइन भन्ने उनले देखे। नहेम्याहलाई डराउन तोबिया र सन्बल्लतले उसलाई पैसा दिएका थिए।'],
    ['The wall was finished in fifty-two days. When their enemies heard it they were afraid, for they saw that God had done this.', 'पर्खाल बाउन्न दिनमा तयार भयो। शत्रुहरूले सुनेपछि डराए, किनभने यो परमेश्वरले गर्नुभएको हो भनी तिनीहरूले देखे।']]);
  scene('7:1-73', 'gate', { light: 'dusk>dawn', props: 'scroll@20,y=620,in=1.95 crowd@340,kind=folk,n=14,in=1.95', cast: 'nehemiah@-40 man2@80 soldier@-150 soldier@150,id=s2,out=1.95' }, [
    ['He hung the doors, and set his brother Hanani over the city, for he was a faithful man and feared God more than most.', 'उनले ढोका हाले, र आफ्ना भाइ हनानीलाई सहरमाथि राखे, किनभने उनी विश्वासी थिए, र अरूले भन्दा बढी परमेश्वरको डर मान्थे।'],
    ['"Do not open the gates until the sun is hot. And let each man keep watch in front of his own house."', '"घाम चर्को नहुन्जेल ढोका नखोल। अनि हरेकले आफ्नै घरको सामु पहरा देओस्।"'],
    ['The city was wide and large, but the people in it were few. So he found the book of those who came home first, and the whole list is written here again, name by name.', 'सहर फराकिलो र ठूलो थियो, तर त्यसमा मानिस थोरै थिए। यसैले उनले पहिले घर फर्कनेहरूको पुस्तक भेट्टाए, र सारा सूची नाउँ-नाउँ गरी यहाँ फेरि लेखिएको छ।'], .6]);
});

part('The book read aloud', 'ठूलो सोरमा पढिएको पुस्तक', () => {
  scene('8:1-18', 'gate', { light: 'dawn>gold', props: 'crowd@-330,kind=folk,n=18 crowd@340,kind=folk,n=18 hut@-180,s=.7,in=5.9 hut@200,s=.7,in=5.9 scroll@10,y=560,s=1.1', cast: 'ezra@0,y=650 nehemiah@80,in=2.9 levite@-80' }, [
    ['All the people gathered in the square as one. Ezra stood on a high wooden platform, and read the law from early morning until midday, and everyone listened, men, women and children.', 'सबै मानिस एक भई चोकमा भेला भए। एज्रा काठको अग्लो मञ्चमा उभिए, र बिहानदेखि मध्य दिनसम्म व्यवस्था पढे, र पुरुष, स्त्री र बालबालिका सबैले सुने।'],
    ['When he opened the book they all stood up. Ezra blessed the LORD, and they answered, "Amen, amen!" with their hands lifted high.', 'उनले पुस्तक खोल्दा सबै उठे। एज्राले परमप्रभुको स्तुति गरे, र तिनीहरूले हात माथि उठाएर जवाफ दिए, "आमेन, आमेन!"'],
    ['The Levites walked among them, and made the meaning clear. And the people wept as they listened.', 'लेवीहरू तिनीहरूका बीचमा गए, र अर्थ स्पष्ट पारिदिए। अनि सुन्दासुन्दै मानिसहरू रोए।'],
    ['nehemiah', 'Do not weep. Go home, eat well, and send some to those who have nothing. The joy of the LORD is your strength.', 'नरोओ। घर जाओ, मिठो खाओ, र केही नहुनेहरूलाई पनि पठाइदेओ। परमप्रभुको आनन्द नै तिमीहरूको बल हो।'],
    ['They went and ate and drank and were glad, for they had understood the words.', 'तिनीहरू गएर खाए, पिए र रमाए, किनभने तिनीहरूले ती वचन बुझेका थिए।'],
    ['They found it written that they should live in huts. So they cut branches, and built them on their roofs and in their yards, and were very glad.', 'छाप्रोमा बस्नू भनी लेखिएको तिनीहरूले भेट्टाए। त्यसैले तिनीहरूले हाँगा काटे, र छाना र आँगनमा छाप्रा बनाए, र ज्यादै खुसी भए।'],
    ['Since the days of Joshua, son of Nun, it had not been done like this.', 'नूनका छोरा यहोशूको समयदेखि यस्तो गरिएको थिएन।']]);
  scene('9:1-38', 'temple', { light: 'dusk>dusk', props: 'crowd@340,kind=folk,n=14', cast: 'levite@-90,up levite@-30,id=l2,up folk@110,sad folkw@170,sad' }, [
    ['A few days later they fasted, and told over their whole story in one long prayer.', 'केही दिनपछि तिनीहरू उपवास बसे, र एउटा लामो प्रार्थनामा आफ्नो सारा कथा भने।'],
    ['levite', 'You made the heavens, and the heaven of heavens, and the earth, and the seas, and you keep them all alive.', 'तपाईंले आकाश, आकाशभन्दा माथिको आकाश, पृथ्वी र समुद्र बनाउनुभयो, र तपाईंले तिनलाई जीवित राख्नुहुन्छ।', 'The Levites', 'लेवीहरू'],
    ['levite', 'You saw our fathers\' tears in Egypt. You split the sea. You came down on Sinai. You gave them bread from heaven for their hunger, and water from a rock.', 'तपाईंले मिश्रमा हाम्रा पुर्खाका आँसु देख्नुभयो। तपाईंले समुद्र चिर्नुभयो। तपाईं सीनैमा ओर्लनुभयो। तपाईंले तिनीहरूको भोकका निम्ति स्वर्गबाट रोटी, र चट्टानबाट पानी दिनुभयो।', 'The Levites', 'लेवीहरू'],
    ['levite', 'For forty years you fed them in the desert, and they lacked nothing. Their clothes did not wear out, and their feet did not swell.', 'चालीस वर्षसम्म तपाईंले मरुभूमिमा तिनीहरूलाई पाल्नुभयो, र तिनीहरूलाई केही कमी भएन। तिनीहरूका लुगा फाटेनन्, र खुट्टा सुन्निएनन्।', 'The Levites', 'लेवीहरू'],
    ['levite', 'They were proud, and would not listen. But you are a God ready to forgive, slow to anger, and you did not leave them in the desert.', 'तिनीहरू घमण्डी थिए, र सुनेनन्। तर तपाईं क्षमा गर्न तयार, रिसाउनमा ढिलो परमेश्वर हुनुहुन्छ, र तपाईंले तिनीहरूलाई मरुभूमिमा छोड्नुभएन।', 'The Levites', 'लेवीहरू'],
    ['levite', 'Again and again they turned away, and again and again you saved them. You have been just in all that has come on us. We are slaves today, in the land you gave our fathers.', 'बारम्बार तिनीहरू तर्किए, र बारम्बार तपाईंले तिनीहरूलाई बचाउनुभयो। हामीमाथि आएका सबै कुरामा तपाईं न्यायी हुनुहुन्छ। तपाईंले हाम्रा पुर्खालाई दिनुभएको देशमा आज हामी दास छौँ।', 'The Levites', 'लेवीहरू']]);
  scene('10:1-39', 'temple', { light: 'dusk>gold', props: 'scroll@20,y=620 sheaf@200,n=2,in=2.95', cast: 'nehemiah@-50 levite@80 priest@130 man1@-130 woman2@-180' }, [
    ['They wrote down a promise, and sealed it. Nehemiah\'s name comes first, and then the priests, the Levites and the heads of the people.', 'तिनीहरूले एउटा वाचा लेखे, र छाप लगाए। पहिले नहेम्याहको नाउँ छ, र त्यसपछि पुजारी, लेवी र मानिसहरूका मुखियाहरू।'],
    ['And all the rest, their wives, their sons and daughters, everyone old enough to understand, swore to it with them.', 'अनि बाँकी सबै, तिनका पत्नी, छोराछोरी, बुझ्ने उमेरका सबैले तिनीहरूसँगै शपथ खाए।'],
    ['No marriages with those who served other gods. No buying on the Sabbath. Every seventh year the land would rest, and debts be forgiven.', 'अरू देवताको सेवा गर्नेहरूसँग विवाह नगर्ने। शबाथमा किनमेल नगर्ने। हरेक सातौँ वर्ष भूमिले विश्राम पाउने, र ऋण मिनाहा हुने।'],
    ['The first of the grain and the fruit, and the wood for the altar, each family in its turn. "We will not neglect the house of our God."', 'अन्न र फलको पहिलो भाग, र वेदीका निम्ति दाउरा, हरेक परिवारले आफ्नो पालोमा। "हामी आफ्ना परमेश्वरको भवनलाई बेवास्ता गर्नेछैनौँ।"']]);
});

part('Songs on the wall', 'पर्खालमाथिका गीत', () => {
  scene('11:1-36', 'jerusalem', { light: 'gold>gold', props: 'house@-260,s=.9', cast: 'nehemiah@-20 man1@70 woman1@120 boy@165 man4@220' }, [
    ['One family in ten was chosen by lot to live in Jerusalem. Then they gave thanks for the wall.', 'दशमध्ये एक परिवारलाई यरूशलेममा बस्न चिट्ठाले छानियो। त्यसपछि तिनीहरूले पर्खालको निम्ति धन्यवाद दिए।'],
    ['Others offered to go, and the people blessed them for it.', 'अरूहरू आफै जान तयार भए, र मानिसहरूले त्यसका निम्ति तिनीहरूलाई आशिष दिए।'],
    ['The names of those who lived in the city are written, and the villages too, from Beersheba to the valley of Hinnom.', 'सहरमा बस्नेहरूका नाउँ लेखिएका छन्, र गाउँहरू पनि, बेर्शेबादेखि हिन्नोमको उपत्यकासम्म।']]);
  scene('12:1-47', 'jerusalem', { light: 'day>gold', props: 'trumpet@-160,y=560,s=1.2,in=1.95 harp@130,s=.9,in=0.95', cast: 'ezra@-100,in=1.95 nehemiah@-20,in=1.95 levite@80,up,in=0.95 levite@180,id=l2,up,in=0.95 girl@230,up,in=4.95 woman1@280,up,in=4.95 priest@-180' }, [
    ['First the priests and Levites are named, all the way back to those who came with Zerubbabel.', 'पहिले पुजारी र लेवीहरूका नाउँ छन्, यरुबाबेलसँग आएकाहरूसम्मै।'],
    ['Then the singers were brought in from the villages round Jerusalem, to give thanks for the wall.', 'त्यसपछि पर्खालका निम्ति धन्यवाद दिन यरूशलेम वरिपरिका गाउँबाट गायकहरू ल्याइए।'],
    ['Two great choirs went up on the wall. One walked to the right, with Ezra in front.', 'दुई ठूला गायन-टोली पर्खालमाथि उक्ले। एउटा दाहिनेतिर हिँड्यो, एज्रालाई अगि राखेर।'],
    ['The other walked to the left, and Nehemiah followed it. They met at the house of God, and stood still, and sang.', 'अर्को देब्रेतिर हिँड्यो, र नहेम्याह त्यसको पछि लागे। तिनीहरू परमेश्वरको भवनमा भेटे, र उभिएर गाए।'],
    ['They had cymbals, harps and lyres, and the trumpets of the priests, and Jezrahiah led them.', 'तिनीहरूसँग झ्याली, वीणा र सारङ्गी थिए, र पुजारीहरूका तुरही, र यज्रहियाहले तिनीहरूलाई अगुवाइ गरे।'],
    ['The women and the children were glad too, and the joy of Jerusalem was heard far away.', 'स्त्री र बालबालिका पनि आनन्दित भए, र यरूशलेमको आनन्द टाढासम्म सुनियो।']]);
  scene('13:1-31', 'temple', { light: 'dusk>night', props: 'table@150,s=.8,out=2 bed@220,s=.8,out=2 basket@140,y=712,in=1.95,out=5.9 donkey@250,in=1.95,out=5.9', cast: 'nehemiah@0,mad,out=6.9 nehemiah@0,id=n2,in=6.9,pray tobiah@110,out=2,sad merchant@110,in=1.95,out=5.9' }, [
    ['He went back to Persia, and when he came again he found Tobiah living in a room of the temple. He threw all his furniture out.', 'उनी फारस फर्के, र फेरि आउँदा उनले तोबियालाई मन्दिरको एउटा कोठामा बसिरहेको भेटे। उनले उसका सबै सामान बाहिर फालिदिए।'],
    ['The Levites had gone back to their fields, because no one had brought them their share. "Why is the house of God forsaken?" he said, and called them in again.', 'कसैले भाग नल्याएकाले लेवीहरू आफ्ना खेतमा फर्केका थिए। "परमेश्वरको भवन किन त्यागिएको छ?" उनले भने, र तिनीहरूलाई फेरि बोलाए।'],
    ['He shut the gates on the Sabbath, so that no one could carry loads to sell.', 'बेच्न कसैले भारी नल्याओस् भनी उनले शबाथमा ढोकाहरू बन्द गराए।'],
    ['nehemiah', 'Did not your fathers do this, and did not our God bring all this trouble on us and on this city?', 'तिमीहरूका पुर्खाले यही गरेनन् र? अनि हाम्रा परमेश्वरले यी सबै विपत्ति हामी र यस सहरमाथि ल्याउनुभएन र?'],
    ['nehemiah', 'If you spend the night outside the wall again, I will lay hands on you!', 'तिमीहरू फेरि पर्खालबाहिर रात बितायौ भने, म तिमीहरूमाथि हात हाल्नेछु!'],
    ['"Was it not foreign wives who made Solomon sin?" He was an angry man that day, and the book does not hide it.', '"के विदेशी पत्नीहरूले नै सोलोमनलाई पाप गराएका होइनन्?" त्यस दिन उनी रिसाएका मानिस थिए, र पुस्तकले त्यो लुकाउँदैन।'],
    ['He scolded those who had married foreign wives, even beat some of them, and pulled out their hair.', 'विदेशी पत्नी ल्याउनेहरूलाई उनले गाली गरे, कतिलाई पिटे पनि, र तिनीहरूको कपाल लुछे।'],
    ['nehemiah', 'Remember me, my God, for good.', 'हे मेरा परमेश्वर, भलाइको निम्ति मलाई सम्झनुहोस्।'], 1]);
});
