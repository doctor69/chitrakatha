/* Ecclesiastes. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ teacher: { like: 'solomon', name: ['The Teacher', 'उपदेशक'], hair: '#C8C0B4', beard: '#C8C0B4' } });

part('A chase after wind', 'बतासको पछि दौड', () => {
  scene('1:1-18', 'shore', { light: 'dawn>dusk', props: 'sun@-160,y=240,s=.9', cast: 'teacher@0' }, [
    ['The words of the Teacher, the son of David, king in Jerusalem.', 'यरूशलेमका राजा, दाऊदका छोरा, उपदेशकका वचन।'],
    ['teacher', 'Vanity of vanities! Everything is a breath of wind. What does a man gain from all his work under the sun?', 'व्यर्थैव्यर्थ! सबै कुरा बतासको सास हो। घाममुनिको आफ्नो सारा परिश्रमबाट मानिसले के पाउँछ?'],
    ['teacher', 'One generation goes, another comes, and the earth stays. The sun rises and sets, and hurries back to where it rose.', 'एउटा पुस्ता जान्छ, अर्को आउँछ, र पृथ्वी रहिरहन्छ। घाम उदाउँछ र अस्ताउँछ, र उदाएकै ठाउँमा हतारिएर फर्कन्छ।'],
    ['teacher', 'All the rivers run to the sea, and the sea is never full. What has been is what will be. There is nothing new under the sun.', 'सबै नदी समुद्रमा बग्छन्, र समुद्र कहिल्यै भरिँदैन। जे भयो, त्यही हुनेछ। घाममुनि नयाँ केही छैन।'],
    ['teacher', 'I was king, and I set my heart to learn about everything. Much wisdom brings much sorrow.', 'म राजा थिएँ, र मैले सबै कुरा जान्न मन लगाएँ। धेरै बुद्धिले धेरै शोक ल्याउँछ।']]);

  scene('2:1-26', 'hall', { light: 'gold>night', props: 'gold@-90,y=716,s=1,in=1.95,out=3.95 table@150,s=.9,out=3.95 harp@-180,s=.9,in=1.95,out=3.95 throne@230,s=.9', cast: 'teacher@40 woman1@-130,in=1.95,out=3.95 servant@110,out=3.95' }, [
    ['teacher', 'I said to myself, "Try pleasure." I laughed, and I cheered myself with wine.', 'मैले आफैलाई भनेँ, "सुख-विलास चाखौँ।" म हाँसेँ, र दाखमद्यले आफूलाई रमाइलो बनाएँ।'],
    ['teacher', 'I built houses, and planted gardens and vineyards, and made pools to water them.', 'मैले घरहरू बनाएँ, बगैँचा र दाखबारी लगाएँ, र तिनलाई सिँच्न पोखरीहरू बनाएँ।'],
    ['teacher', 'I gathered silver and gold, and singers, and herds. I kept nothing from my eyes that they wanted.', 'मैले चाँदी र सुन, गायकहरू र बगालहरू जम्मा गरेँ। मेरा आँखाले चाहेको कुनै कुरा मैले तिनलाई रोकिनँ।'],
    ['teacher', 'Then I looked at all my hands had done, and it was a chase after wind.', 'त्यसपछि मैले आफ्ना हातले गरेका सबै कुरा हेरेँ, र त्यो बतासको पछि दौडनु मात्र थियो।'],
    ['teacher', 'The wise man dies, just like the fool. I must leave it all to one who comes after me, and who knows if he will be wise?', 'बुद्धिमान् पनि मूर्खझैँ मर्छ। यो सबै मैले पछि आउनेलाई छोड्नुपर्छ, र ऊ बुद्धिमान् होला कि, कसलाई थाहा?'],
    ['teacher', 'There is nothing better than to eat and drink, and enjoy your work. And even that comes from the hand of God.', 'खानु, पिउनु, र आफ्नो काममा रमाउनुभन्दा असल केही छैन। अनि त्यो पनि परमेश्वरकै हातबाट आउँछ।']]);

  scene('3:1-15', 'farm', { light: 'dawn>night', props: 'sheaf@220,n=2,in=1.95', cast: 'teacher@-150 woman2@-40,holds=baby:1,out=1.95 old@60,in=0.95,out=1.95 man1@20,in=1.95,out=3.95 folkw@20,in=3.95,sad,out=5.95 man3@60,in=4.95,up girl@110,in=4.95,up', back: (k, t) => starry(t, 110, seg(k, 6, 7.4)) }, [
    ['teacher', 'For everything there is a season, and a time for every purpose under heaven.', 'हरेक कुराको एउटा ऋतु हुन्छ, र आकाशमुनिको हरेक कामको एउटा समय।'],
    ['teacher', 'A time to be born, and a time to die.', 'जन्मने समय, र मर्ने समय।'],
    ['teacher', 'A time to plant, and a time to pull up. A time to tear down, and a time to build.', 'रोप्ने समय, र उखेल्ने समय। भत्काउने समय, र बनाउने समय।'],
    ['teacher', 'A time to keep, and a time to throw away. A time to tear, and a time to sew.', 'राख्ने समय, र फाल्ने समय। च्यात्ने समय, र सिउने समय।'],
    ['teacher', 'A time to weep.', 'रुने समय।'],
    ['teacher', 'And a time to laugh. A time to mourn, and a time to dance.', 'अनि हाँस्ने समय। शोक गर्ने समय, र नाच्ने समय।'],
    ['teacher', 'A time to keep silent, and a time to speak. A time to love, and a time to hate. A time for war, and a time for peace.', 'चुप लाग्ने समय, र बोल्ने समय। प्रेम गर्ने समय, र घृणा गर्ने समय। युद्धको समय, र शान्तिको समय।'],
    ['teacher', 'God has made everything beautiful in its time. And he has set eternity in our hearts, yet no one can find out what he has done from the beginning to the end.', 'परमेश्वरले हरेक कुरा आफ्नो समयमा सुन्दर बनाउनुभएको छ। अनि उहाँले हाम्रो हृदयमा अनन्तता राख्नुभएको छ, तैपनि सुरुदेखि अन्त्यसम्म उहाँले के गर्नुभयो, कसैले पत्ता लगाउन सक्दैन।']]);

  scene('3:16-22', 'gate', { light: 'dusk>night', props: 'sheep@-230,n=3', cast: 'teacher@0 elder@130' }, [
    ['teacher', 'I looked in the place of judgment, and there was wickedness there too.', 'मैले न्याय गर्ने ठाउँमा हेरेँ, र त्यहाँ पनि दुष्टता थियो।'],
    ['teacher', 'People die as the animals die. All are from the dust, and all go back to the dust. Who knows whether our spirit goes upward?', 'जनावर मरेझैँ मानिस पनि मर्छ। सबै धूलोबाट आएका हुन्, र सबै धूलोमै फर्कन्छन्। हाम्रो आत्मा माथि जान्छ कि जाँदैन, कसलाई थाहा छ?']]);

  scene('4:1-16', 'town', { light: 'day>dusk', cast: 'teacher@-130 servant@40,sad,out=0.95 man5@90,in=0.95,out=1.95 man4@20,in=1.95,out=2.95 man1@75,in=1.95,out=2.95 boy@40,in=2.95,hat=crown king@110,in=2.95' }, [
    ['teacher', 'I saw the tears of the crushed, and they had no comforter. Those who crushed them had the power, and they had no comforter either.', 'मैले थिचिएकाहरूका आँसु देखेँ, र तिनीहरूलाई सान्त्वना दिने कोही थिएन। थिच्नेहरूसँग शक्ति थियो, र तिनीहरूलाई पनि सान्त्वना दिने कोही थिएन।'],
    ['teacher', 'I saw a man alone, with no son and no brother, and no end to his work. "For whom am I doing this?" he never asked.', 'मैले एकलो मानिस देखेँ, जसको न छोरा थियो न भाइ, र जसको कामको अन्त्य थिएन। "म यो कसका निम्ति गर्दैछु?" भनी उसले कहिल्यै सोधेन।'],
    ['teacher', 'Two are better than one. If they fall, the one will lift up the other. And a cord of three strands is not quickly broken.', 'एक जनाभन्दा दुई जना असल हुन्छन्। लडे भने, एकले अर्कोलाई उठाउनेछ। अनि तीन लडीको डोरी चाँडै चुँडिँदैन।'],
    ['teacher', 'Better a poor and wise boy than an old and foolish king who will not listen any more.', 'सल्लाह नमान्ने बूढो र मूर्ख राजाभन्दा गरिब र बुद्धिमान् केटो असल हो।']]);

  scene('5:1-20', 'temple', { light: 'day>gold', props: 'gold@180,y=716,s=.9,in=1.95', cast: 'teacher@-60 man1@60,pray,out=1.95 merchant@120,in=1.95,sad servant@-170,in=2.95,lie,y=712' }, [
    ['teacher', 'Watch your step when you go to the house of God. Go near to listen. God is in heaven, and you are on earth, so let your words be few.', 'परमेश्वरको भवनमा जाँदा आफ्नो पाइलामा होस गर। सुन्नका निम्ति नजिक जाऊ। परमेश्वर स्वर्गमा हुनुहुन्छ, र तिमी पृथ्वीमा छौ, यसैले तिम्रा कुरा थोरै होऊन्।'],
    ['teacher', 'If you make a promise to God, keep it. It is better not to promise than to promise and not pay.', 'परमेश्वरसँग वाचा गर्यौ भने, पूरा गर। वाचा गरेर नतिर्नुभन्दा वाचा नगर्नु नै असल हो।'],
    ['teacher', 'The one who loves money never has enough of it.', 'पैसालाई प्रेम गर्नेसँग त्यो कहिल्यै पुग्दैन।'],
    ['teacher', 'The worker sleeps sweetly, whether he eats little or much, but the rich man\'s plenty will not let him sleep.', 'काम गर्ने मानिस थोरै खाए पनि धेरै खाए पनि मीठो निदाउँछ, तर धनीको प्रशस्तताले उसलाई सुत्न दिँदैन।'],
    ['teacher', 'As he came from his mother, naked, so he will go, with nothing in his hand.', 'ऊ आमाबाट जस्तै नाङ्गै आयो, त्यस्तै जानेछ, हातमा केही नलिई।']]);

  scene('6:1-12', 'hall', { light: 'dusk>night', props: 'table@120,w=150', cast: 'teacher@-60 merchant@180,sad man5@70' }, [
    ['teacher', 'There is a man to whom God gives riches and honour, and all he could want, and he cannot enjoy it. A stranger eats it.', 'एउटा मानिस हुन्छ जसलाई परमेश्वरले धन, आदर र चाहेको सबै कुरा दिनुहुन्छ, र उसले त्यो भोग्न पाउँदैन। परदेशीले त्यो खान्छ।'],
    ['teacher', 'All a man\'s work is for his mouth, and yet he is never filled. Better what the eyes can see than desire that wanders.', 'मानिसको सारा काम उसको मुखका निम्ति हो, तैपनि ऊ कहिल्यै अघाउँदैन। भौँतारिने इच्छाभन्दा आँखाले देखेको कुरा असल हो।'],
    ['teacher', 'Who knows what is good for a man in the few days of his life, that he spends like a shadow?', 'छायाझैँ बिताउने आफ्नो जीवनका थोरै दिनमा मानिसका निम्ति के असल हो, कसलाई थाहा छ?'], .6]);
});

part('Cast your bread on the waters', 'आफ्नो रोटी पानीमाथि फाल', () => {
  scene('7:1-29', 'room', { light: 'dusk>day', cast: 'teacher@-120 woman3@60,sad,out=1.95 folk@110,sad,out=1.95 man1@60,in=2.95 woman2@120,in=2.95' }, [
    ['teacher', 'A good name is better than perfume, and the day of death than the day of birth.', 'असल नाउँ अत्तरभन्दा असल हुन्छ, र मृत्युको दिन जन्मको दिनभन्दा।'],
    ['teacher', 'It is better to go to a house of mourning than to a house of feasting, for there the living learn.', 'भोजको घरमा जानुभन्दा शोकको घरमा जानु असल हो, किनभने त्यहाँ जीवितहरूले सिक्छन्।'],
    ['teacher', 'The laughter of fools is like thorns crackling under a pot. Do not say, "Why were the old days better?" It is not wise to ask that.', 'मूर्खहरूको हाँसो भाँडामुनि काँढा पड्केजस्तै हो। "पुराना दिन किन राम्रा थिए?" नभन। त्यो सोध्नु बुद्धिमानी होइन।'],
    ['teacher', 'On a good day, be glad. On a bad day, think: God made this one too. There is no one on earth so good that he never sins.', 'असल दिनमा रमाऊ। खराब दिनमा विचार गर: यो पनि परमेश्वरले नै बनाउनुभयो। कहिल्यै पाप नगर्ने असल मानिस पृथ्वीमा कोही छैन।'],
    ['teacher', 'God made people straight, but they have gone looking for many schemes.', 'परमेश्वरले मानिसहरूलाई सोझो बनाउनुभयो, तर तिनीहरू धेरै युक्ति खोज्दै हिँडेका छन्।']]);

  scene('8:1-17', 'hall', { light: 'day>dusk', props: 'throne@180', cast: 'king@180,sit,y=676 man1@70 teacher@-90' }, [
    ['teacher', 'Wisdom makes a man\'s face shine.', 'बुद्धिले मानिसको मुहार चम्काउँछ।'],
    ['teacher', 'No one has power over the wind, and no one has power over the day of his death.', 'बतासमाथि कसैको शक्ति छैन, र आफ्नो मृत्युको दिनमाथि पनि कसैको शक्ति छैन।'],
    ['teacher', 'When a crime is not punished quickly, people\'s hearts are filled with plans to do wrong.', 'अपराधको दण्ड चाँडै नदिइँदा, मानिसका हृदय खराब गर्ने योजनाले भरिन्छन्।'],
    ['teacher', 'I saw good men get what the wicked deserve, and wicked men get what the good deserve. However hard he looks, no one can find out the work of God.', 'दुष्टले पाउनुपर्ने कुरा असल मानिसले पाएको, र असलले पाउनुपर्ने दुष्टले पाएको मैले देखेँ। जति खोजे पनि, परमेश्वरको काम कसैले पत्ता लगाउन सक्दैन।']]);

  scene('9:1-18', 'field', { light: 'dusk>gold', props: 'table@100,s=.9,in=0.95,out=2.95', cast: 'teacher@-120 man1@60,in=0.95,out=2.95 woman2@150,in=0.95,out=2.95 boy@70,run,in=1.95,out=2.95 man4@80,in=2.95,rough=1' }, [
    ['teacher', 'The same end comes to all, the good and the wicked. But whoever is among the living has hope. A living dog is better than a dead lion.', 'सबैको अन्त्य एउटै हुन्छ, असल र दुष्ट दुवैको। तर जीवितहरूको माझमा हुनेसँग आशा छ। मरेको सिंहभन्दा जीवित कुकुर असल हो।'],
    ['teacher', 'So go, eat your bread with joy. Live gladly with the wife you love. Whatever your hand finds to do, do it with all your might.', 'यसैले जाऊ, आनन्दले आफ्नो रोटी खाऊ। आफूले प्रेम गर्ने पत्नीसँग खुसीसाथ बाँच। तिम्रो हातले जे काम भेट्टाउँछ, त्यो आफ्नो सारा बलले गर।'],
    ['teacher', 'The race is not to the swift, nor the battle to the strong. Time and chance come to them all. No one knows his hour, like a fish caught in a net.', 'दौड छिटो दगुर्नेले जित्दैन, न युद्ध बलियोले। समय र संयोग सबैमाथि आउँछ। जालमा परेको माछाझैँ, आफ्नो घडी कसैलाई थाहा हुँदैन।'],
    ['teacher', 'There was a little city, and a great king besieged it. A poor man saved it by his wisdom, and no one remembered that poor man.', 'एउटा सानो सहर थियो, र एक महान् राजाले त्यसलाई घेरा हाले। एउटा गरिब मानिसले आफ्नो बुद्धिले त्यसलाई बचायो, र त्यो गरिब मानिसलाई कसैले सम्झेन।']]);

  scene('10:1-20', 'town', { light: 'day>gold', props: 'horse@180,s=1,in=.95,out=1.95 dove@60,h=240,fly=1,in=2.95', cast: 'teacher@-120 servant@180,in=.95,out=1.95,y=640 king@70,in=.95,out=2.95' }, [
    ['teacher', 'Dead flies spoil the perfume, and a little folly spoils much wisdom.', 'मरेका झिँगाले अत्तर बिगार्छन्, र अलिकति मूर्खताले धेरै बुद्धि बिगार्छ।'],
    ['teacher', 'I have seen slaves riding on horses, and princes walking on the ground like slaves.', 'मैले दासहरूलाई घोडामाथि चढेको, र राजकुमारहरूलाई दासझैँ भुइँमा हिँडेको देखेको छु।'],
    ['teacher', 'If the axe is blunt, you must use more strength. Wisdom helps. And through laziness the roof falls in.', 'बन्चरो बोधो छ भने, बढी बल लगाउनुपर्छ। बुद्धिले सहायता गर्छ। अनि अल्छीले गर्दा छानो भत्किन्छ।'],
    ['teacher', 'Do not curse the king, even in your thoughts. A bird of the sky may carry your words.', 'मनमा पनि राजालाई नसराप। आकाशको चराले तिम्रा कुरा पुर्याउन सक्छ।']]);

  scene('11:1-10', 'river', { light: 'dawn>gold', props: 'bread@60,y=724,s=.8,out=0.95', cast: 'teacher@-60 man3@60,in=1.95 girl@110,in=1.95' }, [
    ['teacher', 'Throw your bread on the waters, and after many days you will find it.', 'आफ्नो रोटी पानीमाथि फाल, र धेरै दिनपछि तिमीले त्यो भेट्टाउनेछौ।'],
    ['teacher', 'Whoever keeps watching the wind will never sow. Sow in the morning, and in the evening do not rest your hand. You do not know which will do well.', 'बतासलाई हेरिरहनेले कहिल्यै छर्दैन। बिहान बीउ छर, र साँझ पनि आफ्नो हात नरोक। कुन सप्रन्छ, तिमीलाई थाहा छैन।'],
    ['teacher', 'The light is sweet, and it is good to see the sun. Be glad, young people, while you are young! But know that God will ask you about all of it.', 'ज्योति मीठो छ, र घाम देख्नु असल हो। ए जवानहरू, जवान छँदै रमाओ! तर यी सबैको विषयमा परमेश्वरले तिमीहरूलाई सोध्नुहुनेछ भनी जान।']]);

  scene('12:1-14', 'room', { light: 'gold>night', props: 'lamp@-200,y=560,out=3.95 jar@190,y=712,s=.9', cast: 'old@0 teacher@-110 scribe@120,in=3.95' }, [
    ['teacher', 'Remember your Creator while you are young, before the days come when you say, "I have no joy in them."', 'आफ्नो जवानीमै आफ्ना सृष्टिकर्तालाई सम्झ, "यिनमा मलाई आनन्द छैन" भन्ने दिन आउनुअगि।'],
    ['teacher', 'Before the men who guard the house tremble, and the women grinding are few, and those who look out of the windows grow dim.', 'घरका रक्षकहरू काम्नुअगि, पिस्ने स्त्रीहरू थोरै हुनुअगि, र झ्यालबाट हेर्नेहरू धमिला हुनुअगि।'],
    ['He is singing about an old body: the hands, the teeth, the eyes, the white hair like almond blossom, and the sleep that a bird can break.', 'उनी वृद्ध शरीरको गीत गाउँदैछन्: हात, दाँत, आँखा, हाडे-बदामको फूलजस्तो सेतो कपाल, र एउटा चराले बिथोल्ने निद्रा।'],
    ['teacher', 'Before the silver cord is broken, and the golden bowl is crushed, and the dust goes back to the earth, and the spirit to God who gave it.', 'चाँदीको तार चुँडिनुअगि, सुनको कचौरा फुट्नुअगि, धूलो भूमिमा फर्कनुअगि, र आत्मा त्यसलाई दिनुहुने परमेश्वरकहाँ फर्कनुअगि।'],
    ['Of making many books there is no end, and much study makes the body tired.', 'धेरै पुस्तक बनाउने कामको अन्त्य छैन, र धेरै अध्ययनले शरीर थाक्छ।'],
    ['Here is the end of it all: fear God, and keep his commandments. For God will bring every work to judgment, every hidden thing, good or bad.', 'सबै कुराको अन्त्य यही हो: परमेश्वरको भय मान, र उहाँका आज्ञा पालन गर। किनभने परमेश्वरले हरेक काम, हरेक लुकेको कुरा, असल होस् वा खराब, न्यायमा ल्याउनुहुनेछ।'], 1]);
});
