/* Genesis. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. */
names({ adam: ['Adam', 'आदम'], eve: ['Eve', 'हव्वा'], snake: ['The snake', 'सर्प'] });

part('In the beginning', 'आदिमा', () => {
  scene('1:1-2', 'void', { light: 'void>void', cam: [[0, 0, 470, 1500], [2, 0, 500, 1200]] }, [
    ['In the beginning, God created the heavens and the earth.', 'आदिमा परमेश्वरले आकाश र पृथ्वी सृष्टि गर्नुभयो।'],
    ['The earth had no shape, and it was empty. Darkness lay on the deep water.', 'पृथ्वीको कुनै आकार थिएन, र त्यो रित्तो थियो। गहिरो पानीमाथि अन्धकार थियो।'],
    ['And the Spirit of God moved over the face of the water.', 'अनि परमेश्वरका आत्मा पानीमाथि घुमिरहनुभएको थियो।']]);
  scene('1:3-5', 'deep', { light: 'void>heaven', stay: 1, cam: [[0, 0, 500, 1200], [2, 0, 450, 1400]], props: 'light@0,in=.5,s=1.6 glory@0,h=420,in=.6' }, [
    ['god', 'Let there be light.', 'उज्यालो होस्।'],
    ['And there was light. God saw that the light was good.', 'र उज्यालो भयो। परमेश्वरले उज्यालो असल छ भनी देख्नुभयो।'],
    ['He called the light day, and the darkness he called night. There was evening, and there was morning: the first day.', 'उहाँले उज्यालोलाई दिन र अन्धकारलाई रात भन्नुभयो। साँझ पर्यो र बिहान भयो: पहिलो दिन।']]);
  scene('1:6-8', 'deep', { light: 'dawn>day', cam: [[0, 0, 540, 1200], [1.9, 0, 300, 1500]] }, [
    ['God parted the waters. Some he left below, and some he lifted up above.', 'परमेश्वरले पानीलाई छुट्ट्याउनुभयो। केही तल रह्यो, र केही उहाँले माथि उठाउनुभयो।'],
    ['And the wide space between them he called the sky. That was the second day.', 'त्यसको बीचको फराकिलो ठाउँलाई उहाँले आकाश भन्नुभयो। त्यो दोस्रो दिन थियो।']]);
  scene('1:9-13', 'shore', { light: 'day>day', props: 'mount@-300,s=.7,in=.4 mount@420,s=.5,in=.7' , cam: [[0, 0, 500, 1400], [1, 0, 500, 1200]] }, [
    ['god', 'Let the water gather in one place, and let the dry land appear.', 'पानी एक ठाउँमा जम्मा होस्, र ओभानो जमिन देखा परोस्।'],
    ['He called the dry land earth, and the gathered water he called seas.', 'उहाँले ओभानो जमिनलाई पृथ्वी र जम्मा भएको पानीलाई समुद्र भन्नुभयो।']]);
  scene('1:11-13', 'field', { light: 'day>spring', props: 'tree@-380,s=1.2,in=.3 fruit@-120,s=.9,in=.7 palm@160,s=1.1,in=1 fig@400,s=1.2,in=1.3 wheat@0,n=50,in=1 flowers@-200,s=1.3,in=.5 flowers@220,s=1.3,in=.9' }, [
    ['god', 'Let the earth grow green: grass, and plants with seeds, and trees with fruit.', 'पृथ्वीले हरियाली उमारोस्: घाँस, बिउ हुने बिरुवा, र फल फल्ने रुखहरू।'],
    ['And up they came, every kind. God saw that it was good. That was the third day.', 'र सबै किसिमका उम्रिए। परमेश्वरले त्यो असल छ भनी देख्नुभयो। त्यो तेस्रो दिन थियो।']]);
  scene('1:14-19', 'hills', { light: 'gold>night',  cam: [[0, -200, 420, 1300], [1.4, 220, 380, 1300], [3, 0, 400, 1200]] }, [
    ['god', 'Let there be lights in the sky, for the days, and the seasons, and the years.', 'दिन, ऋतु र वर्षहरूका लागि आकाशमा ज्योतिहरू होऊन्।'],
    ['He made the greater light to rule the day, and the lesser light to rule the night.', 'उहाँले दिनमा राज गर्न ठूलो ज्योति र रातमा राज गर्न सानो ज्योति बनाउनुभयो।'],
    ['He made the stars too. That was the fourth day.', 'उहाँले ताराहरू पनि बनाउनुभयो। त्यो चौथो दिन थियो।']]);
  scene('1:20-23', 'sea', { light: 'dawn>day', props: 'birds@0,n=14,s=1.5 eagle@300,s=.8 bigfish@-120,s=.62,y=752,f=1 fish@250,n=6,y=770,s=1.2,f=1 dove@-300,s=1,h=120' }, [
    ['god', 'Let the waters be full of living things, and let birds fly across the sky.', 'पानी जीवित प्राणीहरूले भरियोस्, र आकाशमा पक्षीहरू उडून्।'],
    ['He made the great creatures of the sea, and every bird with its wings. He blessed them, and told them to fill the water and the air.', 'उहाँले समुद्रका ठूला प्राणी र पखेटा भएका सबै पक्षी बनाउनुभयो। उहाँले तिनलाई आशिष् दिनुभयो, र पानी र आकाश भर्न भन्नुभयो।'],
    ['That was the fifth day.', 'त्यो पाँचौँ दिन थियो।']]);
  scene('1:24-25', 'pasture', { light: 'day>day', props: 'elephant@-400,s=1 lion@-150,s=1 deer@70,s=.9 cow@250,s=1 camel@430,s=.9 snake@-20,y=735,s=.6 ram@160,y=740' }, [
    ['god', 'Let the earth bring forth living things: cattle, and creeping things, and wild animals.', 'पृथ्वीले जीवित प्राणी उत्पन्न गरोस्: गाईबस्तु, घस्रने जन्तु र जङ्गली जनावरहरू।'],
    ['And so it was. God saw that it was good.', 'र त्यस्तै भयो। परमेश्वरले त्यो असल छ भनी देख्नुभयो।']]);
  scene('1:26-31', 'garden', { light: 'gold>gold', props: 'light@0,out=2.5,s=1.3 deer@-330 sheep@340,n=2 birds@0,n=6 bush@-130,y=735,s=1.1,fl=1,f=1 bush@130,y=735,s=1.1,fl=1,f=1 bush@0,y=748,s=1,f=1', cast: 'adam@-52,in=1 eve@52,in=1.1' }, [
    ['god', 'Let us make mankind in our image, after our likeness.', 'मानिसलाई हाम्रो स्वरूपमा, हाम्रै प्रतिरूपमा बनाऔँ।'],
    ['So God created mankind in his own image. Male and female he created them.', 'यसरी परमेश्वरले मानिसलाई आफ्नै स्वरूपमा सृष्टि गर्नुभयो। नर र नारी गरी उहाँले तिनीहरूलाई सृष्टि गर्नुभयो।'],
    ['god', 'Be fruitful, and fill the earth, and care for it. I give you every plant with seed and every tree with fruit for food.', 'फल्दैफुल्दै जाओ, पृथ्वी भर, र त्यसलाई सम्हाल। बिउ हुने हरेक बिरुवा र फल फल्ने हरेक रुख म तिमीहरूलाई खानाका लागि दिन्छु।'],
    ['God looked at everything he had made, and it was very good. That was the sixth day.', 'परमेश्वरले आफूले बनाएका सबै कुरा हेर्नुभयो, र त्यो ज्यादै असल थियो। त्यो छैटौँ दिन थियो।']]);
  scene('2:1-3', 'hills', { light: 'gold>dusk', cam: [[0, 0, 420, 1100], [1.8, 0, 380, 1400]], props: 'tree@-300 deer@200,s=.8 birds@0,n=5' }, [
    ['The heavens and the earth were finished. On the seventh day God rested from all his work.', 'आकाश र पृथ्वीको सृष्टि पूरा भयो। सातौँ दिनमा परमेश्वरले आफ्ना सबै कामबाट विश्राम लिनुभयो।'],
    ['He blessed the seventh day, and made it holy.', 'उहाँले सातौँ दिनलाई आशिष् दिनुभयो, र त्यसलाई पवित्र बनाउनुभयो।'], .8]);
});
