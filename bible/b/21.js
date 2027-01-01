/* Ecclesiastes. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ teacher: { like: 'solomon', name: ['The Teacher', 'उपदेशक'], hair: '#C8C0B4', beard: '#C8C0B4' } });

part('A chase after wind', 'बतासको पछि दौड', () => {
  scene('1:1-18', 'shore', { light: 'dawn>dusk', props: 'sun@-160,y=240,s=.9', cast: 'teacher@0' }, [
    ['teacher', 'Vanity of vanities! Everything is a breath of wind. What does a man gain from all his work under the sun?', 'व्यर्थ, सबै व्यर्थ! सबै कुरा बतासको एक सास हो। सूर्यमुनि गरेको सारा परिश्रमबाट मानिसले के पाउँछ?'],
    ['teacher', 'One generation goes, another comes, and the earth stays. The sun rises and sets, and hurries back to where it rose.', 'एउटा पुस्ता जान्छ, अर्को आउँछ, र पृथ्वी रहिरहन्छ। सूर्य उदाउँछ र अस्ताउँछ, र उदाएको ठाउँमा हतारिँदै फर्कन्छ।'],
    ['teacher', 'All the rivers run to the sea, and the sea is never full. There is nothing new under the sun.', 'सबै नदी समुद्रमा बग्छन्, र समुद्र कहिल्यै भरिँदैन। सूर्यमुनि नयाँ कुरा केही छैन।']]);
  scene('2:1-26', 'hall', { light: 'gold>night', props: 'gold@-90,y=716,s=1,out=1.95 table@150,s=.9,out=1.95 harp@-180,s=.9,out=1.95 throne@230,s=.9', cast: 'teacher@40 woman1@-130,out=1.95 servant@110,out=1.95' }, [
    ['teacher', 'I said to myself, "Try pleasure." I built houses, and planted gardens, and gathered silver and gold, and singers.', 'मैले आफूलाई भनेँ, "सुखविलास गरी हेर्।" मैले घरहरू बनाएँ, बगैँचा लगाएँ, सुन र चाँदी बटुलेँ, र गायकहरू पनि।'],
    ['teacher', 'I kept nothing from my eyes that they wanted.', 'मेरा आँखाले चाहेको कुनै कुरा मैले रोकिनँ।'],
    ['teacher', 'Then I looked at all my hands had done, and it was a chase after wind. The wise man dies, just like the fool. I hated life.', 'त्यसपछि मैले आफ्ना हातले गरेका सबै कुरा हेरेँ, र त्यो बतासको पछि दौडनु थियो। बुद्धिमान् पनि मूर्खझैँ मर्छ। मलाई जीवनदेखि घृणा लाग्यो।'],
    ['teacher', 'There is nothing better than to eat and drink, and enjoy your work. And even that comes from the hand of God.', 'खानु, पिउनु र आफ्नो काममा रमाउनुभन्दा असल केही छैन। अनि त्यो पनि परमेश्वरकै हातबाट आउँछ।']]);
  scene('3:1-22', 'farm', { light: 'dawn>night', back: (k, t) => starry(t, 110, seg(k, 4, 5)), props: 'sheaf@220,n=2,in=1.9', cast: 'teacher@-150 woman2@-40,holds=baby:1,out=1.9 old@60,out=1.9 man1@20,in=1.9,out=2.9 folkw@20,in=2.9,sad,out=3.9 man3@60,in=3.9,up girl@110,in=3.9,up' }, [
    ['teacher', 'For everything there is a season, and a time for every purpose under heaven.', 'हरेक कुराको एउटा ऋतु हुन्छ, र आकाशमुनिको हरेक कामको एउटा समय।'],
    ['teacher', 'A time to be born, and a time to die.', 'जन्मने समय, र मर्ने समय।'],
    ['teacher', 'A time to plant, and a time to pull up. A time to tear down, and a time to build.', 'रोप्ने समय, र उखेल्ने समय। भत्काउने समय, र बनाउने समय।'],
    ['teacher', 'A time to weep.', 'रुने समय।'],
    ['teacher', 'And a time to laugh. A time to mourn, and a time to dance.', 'अनि हाँस्ने समय। शोक गर्ने समय, र नाच्ने समय।'],
    ['teacher', 'A time to keep silent, and a time to speak. He has made everything beautiful in its time, and has set eternity in our hearts.', 'चुप रहने समय, र बोल्ने समय। उहाँले हरेक कुरालाई आफ्नो समयमा सुन्दर बनाउनुभएको छ, र हाम्रा हृदयमा अनन्तता राखिदिनुभएको छ।']]);
  scene('4:1-16,5:1-20,6:1-12', 'town', { light: 'day>dusk', cast: 'teacher@-130 servant@40,sad,out=.95 man4@20,in=.95,out=1.9 man1@75,in=.95,out=1.9 merchant@70,in=1.9,sad', props: 'gold@140,y=716,s=.9,in=1.9' }, [
    ['teacher', 'I saw the tears of the crushed, and they had no comforter.', 'मैले थिचिएकाहरूका आँसु देखेँ, र तिनीहरूलाई सान्त्वना दिने कोही थिएन।'],
    ['teacher', 'Two are better than one. If they fall, the one will lift up the other. And a cord of three strands is not quickly broken.', 'एक जनाभन्दा दुई जना असल हुन्छन्। तिनीहरू लडे भने एकले अर्कोलाई उठाउनेछ। अनि तीन डोरी बाटेको लट्ठा चाँडै चुँडिँदैन।'],
    ['teacher', 'The one who loves money never has enough of it. The worker sleeps sweetly, but the rich man\'s plenty will not let him sleep.', 'पैसालाई प्रेम गर्नेलाई त्यो कहिल्यै पुग्दैन। काम गर्नेको निद्रा मिठो हुन्छ, तर धनीको प्रशस्तताले उसलाई सुत्न दिँदैन।']]);
  scene('7:1-29,8:1-17,9:1-18', 'field', { light: 'dusk>gold', props: 'table@100,s=.9,in=1.9', cast: 'teacher@-120 man1@60,in=1.9 woman2@150,in=1.9' }, [
    ['teacher', 'It is better to go to a house of mourning than to a house of feasting, for there the living learn.', 'भोजको घरमा जानुभन्दा शोकको घरमा जानु असल हो, किनकि त्यहाँ जीवितहरूले सिक्छन्।'],
    ['teacher', 'The race is not to the swift, nor the battle to the strong. Time and chance come to them all. No one knows his hour, like a fish caught in a net.', 'दौड छिटो हुनेको होइन, न युद्ध बलियोको। समय र संयोग सबैलाई आउँछ। जालमा परेको माछाझैँ कसैलाई आफ्नो घडी थाहा हुँदैन।'],
    ['teacher', 'So go, eat your bread with joy. Live gladly with the wife you love. Whatever your hand finds to do, do it with all your might.', 'त्यसैले जाऊ, आनन्दसाथ आफ्नो रोटी खाऊ। प्रेम गर्ने पत्नीसँग रमाएर जिऊ। तिम्रो हातले जे गर्न पाउँछ, सारा शक्तिले गर।']]);
  scene('10:1-20,11:1-10,12:1-14', 'river', { light: 'dawn>dusk', props: 'bread@60,y=724,s=.8,in=.95,out=2', cast: 'teacher@-60,out=2.95 man3@60,in=1.95,out=2.95 girl@110,in=1.95,out=2.95 old@0,in=2.95' }, [
    ['teacher', 'Dead flies spoil the perfume, and a little folly spoils much wisdom.', 'मरेका झिँगाले अत्तर बिगार्छन्, र अलिकता मूर्खताले धेरै बुद्धि बिगार्छ।'],
    ['teacher', 'Throw your bread on the waters, and after many days you will find it. Whoever keeps watching the wind will never sow.', 'आफ्नो रोटी पानीमाथि फाल, र धेरै दिनपछि तिमीले त्यो भेट्टाउनेछौ। बतास हेरिरहनेले कहिल्यै बीउ छर्नेछैन।'],
    ['teacher', 'Be glad, young people, while you are young! Remember your Creator now.', 'हे जवानहरू, जवान छँदै रमाओ! अहिले नै आफ्ना सृष्टिकर्तालाई सम्झ।'],
    ['Remember him before the silver cord is broken and the golden bowl is crushed, and the dust goes back to the earth, and the spirit to God who gave it.', 'चाँदीको डोरी चुँडिनु र सुनको कचौरा फुट्नुअगि, धूलो माटोमा र आत्मा त्यो दिनुहुने परमेश्वरकहाँ फर्कनुअगि उहाँलाई सम्झ।'],
    ['Here is the end of it all: fear God, and keep his commandments. That is everything.', 'यो सबैको अन्त्य यही हो: परमेश्वरको भय मान, र उहाँका आज्ञा पालन गर। सबै कुरा यही हो।'], 1]);
});
