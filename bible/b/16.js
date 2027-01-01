/* Nehemiah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ nehemiah: { like: 'man1', name: ['Nehemiah', 'नहेम्याह'], beard: '#3A2620', mantle: '#3E7A5A' }, artaxerxes: { like: 'king', name: ['The king', 'राजा'], mantle: '#6A2E5A' }, sanballat: { like: 'merchant', name: ['Sanballat', 'सन्बलत'] }, tobiah: { like: 'man5', name: ['Tobiah', 'तोबिया'] }, ezra: { like: 'scribe', name: ['Ezra', 'एज्रा'] } });

part('The wall in fifty-two days', 'बाउन्न दिनमा पर्खाल', () => {
  scene('1:1-11', 'persia', { light: 'dusk>night', cast: 'nehemiah@0,sad man4@90,out=1.9 man2@140,out=1.9' }, [
    ['Nehemiah was cupbearer to the king of Persia, in Susa. His brother came from Jerusalem. "The wall is broken down, and its gates are burned."', 'नहेम्याह शूशनमा फारसका राजाको पियाला-वाहक थिए। उनका भाइ यरूशलेमबाट आए। "पर्खाल भत्केको छ, र त्यसका ढोका जलेका छन्।"'],
    ['He sat down and wept for days.', 'उनी बसे, र धेरै दिन रोए।'],
    ['nehemiah', 'God of heaven, hear the prayer of your servant. We have sinned, my father\'s house and I. Give me favour today in the eyes of this man.', 'हे स्वर्गका परमेश्वर, आफ्नो दासको प्रार्थना सुन्नुहोस्। हामीले पाप गरेका छौँ, मैले र मेरा बुबाको घरानाले। आज यस मानिसको दृष्टिमा मलाई निगाह दिनुहोस्।']]);
  scene('2:1-10', 'persia', { light: 'gold>gold', props: 'throne@140 cup@-10,y=640,s=1.2', cast: 'artaxerxes@140,sit,y=676 queen@220 nehemiah@-50,sad' }, [
    ['artaxerxes', 'Why is your face so sad, when you are not ill? This is sadness of the heart.', 'तिमी बिरामी नभई तिम्रो मुख किन यति दुःखी छ? यो त हृदयको दुःख हो।'],
    ['Nehemiah was very much afraid. He prayed a quick prayer, and answered.', 'नहेम्याह ज्यादै डराए। उनले छोटो प्रार्थना गरे, र जवाफ दिए।'],
    ['nehemiah', 'The city where my fathers are buried lies in ruins. Send me, so that I may build it.', 'मेरा पुर्खाहरू गाडिएको सहर भग्नावशेष भएको छ। मलाई पठाउनुहोस्, ताकि म त्यो बनाऊँ।'],
    ['The king gave him letters, and timber, and an escort of horsemen.', 'राजाले उनलाई पत्रहरू, काठ, र घोडचढीहरूको दल दिए।']]);
  scene('2:11-20', 'ruins', { light: 'night>dawn', props: 'donkey@-90,s=1,out=1.9 moon@240,y=240,s=.8,out=1.9', cast: 'nehemiah@0 man2@90,in=1.9 man4@150,in=1.9 sanballat@240,in=2.9,mad' }, [
    ['Three days after he came he rode out at night with a few men, and told no one. He looked at the broken walls by moonlight.', 'आइपुगेको तीन दिनपछि उनी राति केही मानिससँग निस्के, र कसैलाई बताएनन्। उनले जूनको उज्यालोमा भत्केका पर्खाल हेरे।'],
    ['In one place there was no room for his animal to pass.', 'एक ठाउँमा उनको जनावर छिर्ने ठाउँसमेत थिएन।'],
    ['nehemiah', 'You see the trouble we are in. Come, let us build the wall!', 'हामी कस्तो दुःखमा छौँ तिमीहरू देख्छौ। आओ, हामी पर्खाल बनाऔँ!'],
    ['"Let us start!" they said. But Sanballat and Tobiah laughed.', '"सुरु गरौँ!" तिनीहरूले भने। तर सन्बलत र तोबिया हाँसे।']]);
  scene('3:1-32,4:1-23', 'jerusalem', { light: 'dawn>dusk', props: 'stones@-180,s=1 stones@150,s=.8 trumpet@0,y=560,s=1.1,in=3.9', cast: 'man5@-120 man1@-60,out=5 woman1@20 girl@65 priest@110 sanballat@260,in=.95,out=2.9 tobiah@310,in=.95,out=2.9 nehemiah@-10,in=2.9 israelite@200,in=2.9 israelite@250,id=i2,in=2.9' }, [
    ['Everyone took a piece of the wall: priests, goldsmiths, perfume makers, merchants, and Shallum with his daughters, each in front of his own house.', 'सबैले पर्खालको एउटा भाग लिए: पुजारी, सुनार, अत्तर बनाउने, व्यापारी, र शल्लूम आफ्ना छोरीहरूसँग, हरेक आफ्नै घरको अगाडि।'],
    ['sanballat', 'What are these feeble Jews doing? Will they bring burnt stones back to life?', 'यी कमजोर यहूदीहरू के गर्दै छन्? के यिनीहरूले जलेका ढुङ्गाहरूलाई जीवित पार्नेछन्?'],
    ['tobiah', 'If even a fox climbs up on it, it will fall down!', 'त्यसमाथि एउटा फ्याउरो चढ्यो भने पनि त्यो ढल्नेछ!'],
    ['When the enemies planned to attack, half the men built and half stood guard. Each builder worked with one hand, and held a weapon in the other.', 'शत्रुहरूले हमला गर्ने योजना गर्दा आधा मानिसले बनाए, र आधाले पहरा दिए। हरेक बनाउनेले एउटा हातले काम गर्थ्यो, र अर्को हातमा हतियार समात्थ्यो।'],
    ['nehemiah', 'Wherever you hear the trumpet, gather to us there. Our God will fight for us!', 'जहाँ तुरहीको आवाज सुन्छौ, त्यहीँ हामीकहाँ भेला होओ। हाम्रा परमेश्वर हाम्रो निम्ति लड्नुहुनेछ!']]);
  scene('5:1-19', 'street', { light: 'day>gold', cast: 'woman4@-130,sad man4@-70,sad boy@-180,sad nehemiah@20,mad merchant@120 merchant@180,id=m2' }, [
    ['There was another trouble, among themselves. The poor had pledged their fields for food, and sold their children to pay their debts to their own brothers.', 'अर्को दुःख पनि थियो, आफ्नै बीचमा। गरिबहरूले खानाको निम्ति खेत बन्धक राखेका थिए, र आफ्नै दाजुभाइको ऋण तिर्न छोराछोरी बेचेका थिए।'],
    ['nehemiah', 'What you are doing is not good! Give them back their fields, their vineyards and their houses, today.', 'तिमीहरूले जे गर्दै छौ त्यो असल होइन! तिनीहरूका खेत, दाखबारी र घर आजै फिर्ता देओ।'],
    ['And they did. He himself was governor for twelve years, and never once took the governor\'s food allowance, because the people\'s load was heavy.', 'अनि तिनीहरूले गरे। उनी आफै बाह्र वर्ष शासक भए, र मानिसहरूको बोझ गह्रौँ भएकोले शासकको खाना-भत्ता एक पटक पनि लिएनन्।']]);
  scene('6:1-19,7:1-73', 'jerusalem', { light: 'day>gold', props: 'crowd@340,kind=folk,n=14,in=2.9', cast: 'nehemiah@0 messenger@90,in=.0,out=1.9 priest@-110,in=1.9,out=2.9' }, [
    ['Four times his enemies sent for him. "Come and meet us in the plain."', 'चार पटक उनका शत्रुहरूले उनलाई बोलाउन पठाए। "आऊ, मैदानमा हामीलाई भेट।"'],
    ['nehemiah', 'I am doing a great work, and I cannot come down. Why should the work stop?', 'म महान् काम गर्दै छु, र म तल आउन सक्दिनँ। काम किन रोकियोस्?'],
    ['A hired prophet told him to run and hide in the temple. "Should a man like me run away?"', 'पैसामा किनिएका एक अगमवक्ताले उनलाई भागेर मन्दिरमा लुक्न भने। "के मजस्तो मानिस भाग्नु?"'],
    ['The wall was finished in fifty-two days. And he counted the people who had come home, family by family.', 'पर्खाल बाउन्न दिनमा सकियो। अनि उनले घर फर्केका मानिसहरूलाई परिवार-परिवार गरी गने।'], .6]);
  scene('8:1-18', 'gate', { light: 'dawn>gold', props: 'crowd@-330,kind=folk,n=18 crowd@340,kind=folk,n=18 hut@-180,s=.7,in=3.9 hut@200,s=.7,in=3.9 scroll@10,y=560,s=1.1', cast: 'ezra@0,y=650 nehemiah@80,in=1.9 levite@-80' }, [
    ['All the people gathered in the square as one. Ezra stood on a high wooden platform, and read the law from early morning until midday, and everyone listened, men, women and children.', 'सबै मानिस एक भई चोकमा भेला भए। एज्रा काठको अग्लो मञ्चमा उभिए, र बिहानदेखि मध्य दिनसम्म व्यवस्था पढे, र पुरुष, स्त्री र बालबालिका सबैले सुने।'],
    ['The Levites walked among them, and made the meaning clear. And the people wept as they listened.', 'लेवीहरू तिनीहरूका बीचमा गए, र अर्थ स्पष्ट पारिदिए। अनि सुन्दासुन्दै मानिसहरू रोए।'],
    ['nehemiah', 'Do not weep. Go home, eat well, and send some to those who have nothing. The joy of the LORD is your strength.', 'नरोओ। घर जाओ, मिठो खाओ, र केही नहुनेहरूलाई पनि पठाइदेओ। परमप्रभुको आनन्द नै तिमीहरूको बल हो।'],
    ['They found it written that they should live in huts. So they cut branches, and built them on their roofs and in their yards, and were very glad.', 'छाप्रोमा बस्नू भनी लेखिएको तिनीहरूले भेट्टाए। त्यसैले तिनीहरूले हाँगा काटे, र छाना र आँगनमा छाप्रा बनाए, र ज्यादै खुसी भए।']]);
  scene('9:1-38,10:1-39', 'temple', { light: 'dusk>dusk', props: 'scroll@20,y=620,in=1.9', cast: 'levite@-90,up levite@-30,up folk@110,sad folkw@170,sad nehemiah@70,in=1.9' }, [
    ['A few days later they fasted, and told over their whole story in one long prayer.', 'केही दिनपछि तिनीहरू उपवास बसे, र एउटा लामो प्रार्थनामा आफ्नो सारा कथा भने।'],
    ['levite', 'You made the heavens and the earth. You saw our fathers\' tears in Egypt. They were proud, and would not listen. But you are a God ready to forgive, slow to anger, and you did not leave them.', 'तपाईंले आकाश र पृथ्वी बनाउनुभयो। मिश्रमा हाम्रा पुर्खाहरूका आँसु देख्नुभयो। तिनीहरू घमण्डी भए, र सुनेनन्। तर तपाईं क्षमा गर्न तयार, रिसाउनमा ढिलो परमेश्वर हुनुहुन्छ, र तपाईंले तिनीहरूलाई त्याग्नुभएन।', 'The Levites', 'लेवीहरू'],
    ['They wrote down a promise to keep the law, and the leaders put their seals on it.', 'तिनीहरूले व्यवस्था पालन गर्ने वाचा लेखे, र नाइकेहरूले त्यसमा छाप लगाए।']]);
  scene('11:1-36,12:1-47', 'jerusalem', { light: 'gold>gold', props: 'trumpet@-160,y=560,s=1.2 harp@130,s=.9', cast: 'ezra@-100 nehemiah@-20 levite@80,up levite@180,up girl@230,up woman1@280,up' }, [
    ['One family in ten was chosen by lot to live in Jerusalem. Then they gave thanks for the wall.', 'दशमध्ये एक परिवारलाई यरूशलेममा बस्न चिट्ठाले छानियो। त्यसपछि तिनीहरूले पर्खालको निम्ति धन्यवाद दिए।'],
    ['Two great choirs walked along the top of it in opposite directions, and met at the temple. The joy of Jerusalem was heard far away.', 'दुई ठूला गायन-दल त्यसमाथि उल्टो दिशामा हिँडे, र मन्दिरमा भेटिए। यरूशलेमको आनन्द टाढासम्म सुनियो।']]);
  scene('13:1-31', 'temple', { light: 'dusk>night', props: 'table@150,s=.8,out=1 bed@220,s=.8,out=1 basket@140,y=712,in=.95,out=1.9 donkey@250,in=.95,out=1.9', cast: 'nehemiah@0,mad,out=2.9 nehemiah@0,id=n2,in=2.9,pray tobiah@110,out=1,sad merchant@110,in=.95,out=1.9' }, [
    ['He went back to Persia, and when he came again he found Tobiah living in a room of the temple. He threw all his furniture out.', 'उनी फारस फर्के, र फेरि आउँदा उनले तोबियालाई मन्दिरको एउटा कोठामा बसिरहेको भेटे। उनले उसका सबै सामान बाहिर फालिदिए।'],
    ['He shut the gates on the Sabbath, so that no one could carry loads to sell.', 'बेच्न कसैले भारी नल्याओस् भनी उनले शबाथमा ढोकाहरू बन्द गराए।'],
    ['He scolded those who had married foreign wives, even beat some of them, and pulled out their hair.', 'विदेशी पत्नी ल्याउनेहरूलाई उनले गाली गरे, कतिलाई पिटे पनि, र तिनीहरूको कपाल लुछे।'],
    ['nehemiah', 'Remember me, my God, for good.', 'हे मेरा परमेश्वर, भलाइको निम्ति मलाई सम्झनुहोस्।'], 1]);
});
