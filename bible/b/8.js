/* Ruth. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ naomi: { like: 'oldwoman', name: ['Naomi', 'नाओमी'] }, ruth: { like: 'woman2', name: ['Ruth', 'रूथ'] }, orpah: { like: 'woman3', name: ['Orpah', 'ओर्पा'] }, boaz: { like: 'man1', name: ['Boaz', 'बोअज'], beard: '#7A6A5E', mantle: '#4E7A3E' }, elimelech: { like: 'man4', name: ['Elimelech', 'एलीमेलेक'] } });

part('Where you go, I will go', 'तपाईं जहाँ जानुहुन्छ, म त्यहाँ जानेछु', () => {
  scene('1:1-18', 'road', { light: 'noon>dusk', cast: 'elimelech@90,out=1 boy@-10,out=1 boy@-60,id=b2,out=1,s=1.1 naomi@30 ruth@-40,in=1 orpah@110,in=1,sad,mv=4.1>5:380', props: 'donkey@-150,out=1' }, [
    ['In the days of the judges there was hunger in the land. A man of Bethlehem, Elimelech, went to live in Moab with his wife Naomi and their two sons.', 'न्यायकर्ताहरूका दिनमा देशमा अनिकाल पर्यो। बेथलेहेमका एलीमेलेक नाउँ गरेका मानिस आफ्नी पत्नी नाओमी र दुई छोरासँग मोआबमा बस्न गए।'],
    ['He died there. The sons married Orpah and Ruth, women of Moab. Ten years later both sons died too, and the three women were left alone.', 'त्यहीँ उनी मरे। छोराहरूले मोआबका स्त्री ओर्पा र रूथलाई विवाह गरे। दश वर्षपछि दुवै छोरा पनि मरे, र ती तीन स्त्री एक्लै रहे।'],
    ['naomi', 'I am going home to Bethlehem. Go back, each of you, to your mother\'s house. May the LORD be as kind to you as you were to me.', 'म बेथलेहेममा घर फर्कन्छु। तिमीहरू आ-आफ्नी आमाको घर फर्क। तिमीहरूले मलाई दया गरेझैँ परमप्रभुले तिमीहरूलाई दया गरून्।'],
    ['"No," they said, "we will come with you." "I am too old to have more sons for you," said Naomi. "It is more bitter for me than for you."', '"होइन," तिनीहरूले भने, "हामी तपाईंसँगै आउँछौँ।" "तिमीहरूका निम्ति अरू छोरा जन्माउन म साह्रै वृद्ध भइसकेँ," नाओमीले भनिन्। "यो मेरो निम्ति तिमीहरूको भन्दा तीतो छ।"'],
    ['They wept. Orpah kissed her, and went back. But Ruth held on to her.', 'तिनीहरू रोए। ओर्पाले उनलाई म्वाइँ खाइन्, र फर्किन्। तर रूथले उनलाई छोडिनन्।'],
    ['ruth', 'Do not ask me to leave you. Where you go, I will go, and where you stay, I will stay. Your people will be my people, and your God my God.', 'मलाई तपाईंलाई छोड्न नलगाउनुहोस्। तपाईं जहाँ जानुहुन्छ, म त्यहाँ जानेछु, र तपाईं जहाँ बस्नुहुन्छ, म त्यहीँ बस्नेछु। तपाईंका मानिस मेरा मानिस हुनेछन्, र तपाईंका परमेश्वर मेरा परमेश्वर।'],
    ['ruth', 'Where you die, I will die, and there I will be buried.', 'तपाईं जहाँ मर्नुहुन्छ, म त्यहीँ मर्नेछु, र त्यहीँ गाडिनेछु।']]);
  scene('1:19-22', 'town', { light: 'gold>gold', cast: 'naomi@-20,sad ruth@-90 woman1@90 woman4@150 girl@200' }, [
    ['"Can this be Naomi?" said the women of Bethlehem.', '"के यिनी नाओमी हुन्?" बेथलेहेमका स्त्रीहरूले भने।'],
    ['naomi', 'Do not call me Naomi, "pleasant". Call me Mara, "bitter". I went away full, and the LORD has brought me home empty.', 'मलाई नाओमी, अर्थात् "रमाइली" नभन। मलाई मारा, अर्थात् "तीतो" भन। म भरिपूर्ण गएकी थिएँ, र परमप्रभुले मलाई रित्तै घर ल्याउनुभयो।'],
    ['It was the beginning of the barley harvest.', 'त्यो जौको कटनीको सुरुको समय थियो।']]);
  scene('2:1-23', 'farm', { light: 'dawn>gold', props: 'sheaf@-230,n=3', cast: 'ruth@-40,bow boaz@90,in=.95 man2@-150 servant@200' }, [
    ['It was the barley harvest. Ruth went out to gather what the reapers left behind, and came by chance to the field of Boaz, a good man of Elimelech\'s family.', 'जौ काट्ने बेला थियो। रूथ कटनी गर्नेहरूले छोडेका बाला बटुल्न गइन्, र संयोगले एलीमेलेकको परिवारका असल मानिस बोअजको खेतमा पुगिन्।'],
    ['"The LORD be with you!" he called to his reapers. "Whose young woman is that?" "She came back with Naomi from Moab," they said. "She has been on her feet since morning."', '"परमप्रभु तिमीहरूसँग रहून्!" उनले कटनी गर्नेहरूलाई भने। "ती जवान स्त्री कसकी हुन्?" "उनी मोआबबाट नाओमीसँग फर्केकी हुन्," तिनीहरूले भने। "बिहानदेखि खुट्टामै छिन्।"'],
    ['boaz', 'Listen, my daughter. Stay in my field, and drink from my servants\' jars. No one will trouble you.', 'सुन, मेरी छोरी। मेरै खेतमा बस, र मेरा सेवकहरूका भाँडाबाट पानी पिऊ। कसैले तिमीलाई दुःख दिनेछैन।'],
    ['ruth', 'Why are you so kind to me? I am a stranger.', 'तपाईं मप्रति किन यति दयालु हुनुहुन्छ? म त परदेशी हुँ।'],
    ['boaz', 'I have heard all you did for your mother-in-law. May the LORD reward you, under whose wings you have come for shelter.', 'तिमीले आफ्नी सासूको निम्ति गरेका सबै कुरा मैले सुनेको छु। तिमी जसका पखेटामुनि शरण लिन आएकी छ्यौ, उही परमप्रभुले तिमीलाई इनाम दिऊन्।'],
    ['boaz', 'Come here at mealtime, and eat with us. Dip your bread in the vinegar.', 'खाने बेला यहाँ आऊ, र हामीसँग खाऊ। आफ्नो रोटी सिर्कामा चोप।'],
    ['He told his men to drop some stalks for her on purpose. She carried home a great load, and Naomi said, "He is a close relative. He has the right to care for us."', 'उनले आफ्ना मानिसहरूलाई जानाजानी केही बाला खसाल्न भने। उनले ठूलो भारी घर लगिन्, र नाओमीले भनिन्, "उनी नजिकका नातेदार हुन्। हाम्रो हेरचाह गर्ने अधिकार उनको हो।"'],
    ['Ruth gleaned in his fields to the end of the barley, and the wheat, and lived with her mother-in-law.', 'रूथले जौ र गहुँको कटनी नसकिउन्जेल उनकै खेतमा सिला खोजिन्, र आफ्नी सासूसँगै बसिन्।']]);
  scene('3:1-5', 'room', { light: 'dusk>night', props: 'lamp@-220,y=560 basket@150,y=712', cast: 'naomi@-50,sit ruth@50' }, [
    ['naomi', 'My daughter, should I not find a home for you, where you will be happy?', 'मेरी छोरी, तिमी सुखी हुने घर मैले तिम्रो निम्ति खोज्नुपर्दैन र?'],
    ['naomi', 'Boaz is winnowing barley tonight. Wash, put on your best clothes, and go down there. When he lies down, he will tell you what to do.', 'बोअजले आज राति जौ निफन्दै छन्। नुहाऊ, आफ्नो असल लुगा लगाऊ, र त्यहाँ जाऊ। उनी सुतेपछि, के गर्ने उनैले तिमीलाई भन्नेछन्।'],
    ['ruth', 'All that you say I will do.', 'तपाईंले भन्नुभएको सबै म गर्नेछु।']]);
});

part('The redeemer', 'छुटकारा दिने', () => {
  scene('3:6-15', 'threshing', { light: 'night>dawn', cast: 'boaz@70,sit ruth@-50', props: 'sheaf@220,n=4' }, [
    ['That night Boaz slept beside his heap of grain. As Naomi had told her, Ruth came softly, uncovered his feet, and lay down there.', 'त्यस रात बोअज आफ्नो अन्नको थुप्रोको छेउमा सुते। नाओमीले भनेझैँ रूथ बिस्तारै आइन्, उनका पाउ उघारिन्, र त्यहीँ पल्टिन्।'],
    ['At midnight he woke with a start. "Who are you?"', 'मध्यरातमा उनी झस्केर ब्युँझे। "तिमी को हौ?"'],
    ['ruth', 'I am Ruth, your servant. Spread your cloak over me, for you are our family\'s redeemer.', 'म तपाईंकी दासी रूथ हुँ। आफ्नो खास्टो ममाथि ओढाइदिनुहोस्, किनकि तपाईं हाम्रो परिवारको उद्धार गर्ने नातेदार हुनुहुन्छ।'],
    ['boaz', 'Do not be afraid. Everyone knows what a good woman you are. But one man is a closer relative than I am. If he will not, then as the LORD lives, I will.', 'नडराऊ। तिमी असल स्त्री हौ भनी सबैलाई थाहा छ। तर मभन्दा नजिकका एक जना नातेदार छन्। उनले गरेनन् भने, जीवित परमप्रभुको नाउँमा, म गर्नेछु।'],
    ['Before it was light he filled her shawl with barley, and she went home.', 'उज्यालो हुनुअगि उनले उनको पछ्यौरामा जौ भरिदिए, र उनी घर गइन्।']]);
  scene('3:16-18', 'room', { light: 'dawn>dawn', props: 'basket@110,y=712', cast: 'naomi@-50 ruth@50' }, [
    ['ruth', 'He gave me all this barley. "Do not go back to your mother-in-law with empty hands," he said.', 'उनले मलाई यो सबै जौ दिए। "आफ्नी सासूकहाँ रित्तो हात नजाऊ," उनले भने।'],
    ['naomi', 'Wait now, my daughter. The man will not rest until he has settled it today.', 'अब पर्ख, मेरी छोरी। आजै यो कुरा नटुङ्ग्याई ती मानिसले विश्राम गर्नेछैनन्।']]);
  scene('4:1-12', 'gate', { light: 'day>day', cast: 'boaz@-20 man5@70 elder@-110 elder@-170 elder@150' }, [
    ['In the morning Boaz sat at the town gate with ten elders, and called the other man.', 'बिहान बोअज दश जना धर्मगुरुसँग सहरको ढोकामा बसे, र अर्को मानिसलाई बोलाए।'],
    ['boaz', 'Naomi is selling the field that was Elimelech\'s. You have the first right to buy it back.', 'नाओमीले एलीमेलेकको खेत बेच्दै छिन्। त्यो किन्ने पहिलो हक तपाईंको हो।'],
    ['"I will buy it," he said. "Then you take Ruth of Moab too," said Boaz, "to keep the dead man\'s name on his land."', '"म किन्नेछु," उनले भने। "त्यसो भए, मरेकाको नाउँ उनको भूमिमा राख्न, मोआबकी रूथलाई पनि लिनुपर्छ," बोअजले भने।'],
    ['man5', 'If I must marry Ruth as well, I cannot do it. Take my right yourself.', 'मैले रूथलाई पनि विवाह गर्नुपर्छ भने म सक्दिनँ। मेरो अधिकार तपाईं आफै लिनुहोस्।', 'The relative', 'नातेदार'],
    ['He pulled off his sandal and gave it to him, which was how they sealed a promise. "You are witnesses," said Boaz. And they blessed him.', 'उनले आफ्नो जुत्ता फुकालेर दिए, जुन त्यस बेला वाचा पक्का गर्ने चलन थियो। "तपाईंहरू साक्षी हुनुहुन्छ," बोअजले भने। अनि तिनीहरूले उनलाई आशिष् दिए।']]);
  scene('4:13-22', 'room', { light: 'gold>dawn', cast: 'boaz@90 ruth@30 naomi@-50,holds=baby:1 woman1@-140 woman4@-200' }, [
    ['Ruth and Boaz married, and had a son. Naomi took him on her lap.', 'रूथ र बोअजको विवाह भयो, र एउटा छोरो जन्म्यो। नाओमीले उसलाई काखमा लिइन्।'],
    ['woman1', 'Your daughter-in-law, who loves you, is better to you than seven sons!', 'तपाईंलाई प्रेम गर्ने तपाईंकी बुहारी तपाईंको निम्ति सात छोराभन्दा असल छिन्!', 'The women', 'स्त्रीहरू'],
    ['They named him Obed. He became the father of Jesse, and Jesse was the father of David, the king.', 'तिनीहरूले उसको नाउँ ओबेद राखे। उनी यिशैका बुबा भए, र यिशै राजा दाऊदका बुबा।'],
    ['So a stranger from Moab became the great-grandmother of King David. And her name stands in the family of Jesus.', 'यसरी मोआबकी एक बिरानी राजा दाऊदकी बज्यै भइन्। अनि उनको नाउँ येशूको वंशमा छ।'], 1]);
});
