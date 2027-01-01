/* Genesis. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. */
names({ adam: ['Adam', 'आदम'], eve: ['Eve', 'हव्वा'], snake: ['The snake', 'सर्प'] });
people({
  adam2: { like: 'adam', name: ['Adam', 'आदम'], leaf: 0, cloth: '#B08A5E', trim: '#7A5236' }, eve2: { like: 'eve', name: ['Eve', 'हव्वा'], leaf: 0, cloth: '#C29A6A', trim: '#7A5236' },
  cain: { like: 'man5', name: ['Cain', 'कयिन'], beard: '#3A2620' }, abel: { like: 'shepherd', name: ['Abel', 'हाबिल'], beard: null }, lamech: { like: 'man1', name: ['Lamech', 'लेमेक'] },
  noah: { like: 'old', name: ['Noah', 'नोआ'], mantle: '#5E8A6A', trim: '#3E6A4A' }, nwife: { like: 'oldwoman', name: ["Noah's wife", 'नोआकी पत्नी'] }, shem: { like: 'man3', name: ['Shem', 'शेम'] }, ham: { like: 'man5', name: ['Ham', 'हाम'] }, japheth: { like: 'man6', name: ['Japheth', 'येपेत'] },
  terah: { like: 'old', name: ['Terah', 'तेरह'] }, abram: { like: 'elder', name: ['Abram', 'अब्राम'], cloth: '#F2E4C8', mantle: '#8E4A32', trim: '#E3B04B', beard: '#E8E0D4' }, abraham: { like: 'abram', name: ['Abraham', 'अब्राहाम'] }, sarai: { like: 'woman2', name: ['Sarai', 'साराई'], mantle: '#3E7A9A', hair: '#8A7A70' }, sarah: { like: 'sarai', name: ['Sarah', 'सारा'] }, lot: { like: 'man2', name: ['Lot', 'लोत'] }, hagar: { like: 'maid', name: ['Hagar', 'हागार'], cloth: '#C8783E', mantle: '#F2D8A0' }, melchizedek: { like: 'priest', name: ['Melchizedek', 'मल्कीसेदेक'], hat: 'crown', mantle: '#E8D8A8' },
  ishmael: { like: 'boy', name: ['Ishmael', 'इश्माएल'], skin: '#A8704A', s: .8 }, isaacb: { like: 'boy', name: ['Isaac', 'इसहाक'], s: .8, cloth: '#DCE4F0' }, isaac: { like: 'man3', name: ['Isaac', 'इसहाक'], hat: 'cloth', hc: '#E4ECF6' }, isaacold: { like: 'old', name: ['Isaac', 'इसहाक'], mantle: '#4E6E9A' }, abimelech: { like: 'king', name: ['Abimelech', 'अबीमेलेक'], mantle: '#3E7A5A' }, visitor1: { like: 'man6', name: ['The visitor', 'पाहुना'], cloth: '#FFFDF4', mantle: '#F2E8C8', trim: '#E3B04B' }, visitor2: { like: 'man3', name: ['The visitor', 'पाहुना'], cloth: '#FFFDF4', mantle: '#E8E4D8', trim: '#E3B04B' },
  asker: { like: 'servant', name: ["Abraham's servant", 'अब्राहामका सेवक'], beard: '#B8A898', cloth: '#E8D2A8' }, rebekah: { like: 'woman4', name: ['Rebekah', 'रिबेका'], cloth: '#D8643E', mantle: '#F2C07A', hc: '#FFE8C0' }, laban: { like: 'man4', name: ['Laban', 'लाबान'] }, esau: { like: 'man5', name: ['Esau', 'एसाव'], skin: '#B8603E', hair: '#8A3A20', beard: '#8A3A20', cloth: '#9A6A3E', mantle: '#6A4428', rough: 1 }, jacob: { like: 'man2', name: ['Jacob', 'याकूब'], cloth: '#E8DCB8', mantle: '#4E7A6A', hc: '#F2EAD0' }, rachel: { like: 'woman1', name: ['Rachel', 'राहेल'], cloth: '#E07A8A', mantle: '#F8C8C0', hc: '#FFE0D8' }, leah: { like: 'woman3', name: ['Leah', 'लेआ'] },
  dinah: { like: 'girl', name: ['Dinah', 'दीना'], s: .95, cloth: '#E8A0C0', hat: 'veil', hc: '#FFE0EC' }, shechem: { like: 'man5', name: ['Shechem', 'शकेम'] }, hamor: { like: 'man4', name: ['Hamor', 'हमोर'] }, simeon: { like: 'man2', name: ['Simeon', 'शिमियोन'] }, levi: { like: 'man6', name: ['Levi', 'लेवी'] }, reuben: { like: 'man3', name: ['Reuben', 'रूबेन'] }, judah: { like: 'man1', name: ['Judah', 'यहूदा'], mantle: '#B84E2E' }, israel: { like: 'old', name: ['Jacob', 'याकूब'], mantle: '#4E7A6A', hat: 'cloth', hc: '#F2EAD0' }, tamar: { like: 'woman4', name: ['Tamar', 'तामार'] }, brothers: { like: 'man5', name: ['The brothers', 'दाजुभाइहरू'] },
  josephy: { like: 'boy', name: ['Joseph', 'योसेफ'], s: .92, cloth: '#F2C45A', mantle: '#D84E6A', trim: '#3E8AB8', stripes: 1 }, josephs: { like: 'servant', name: ['Joseph', 'योसेफ'], skin: '#C08A5E', cloth: '#F4ECD8', hat: 'none' }, josephe: { like: 'egyptian', name: ['Joseph', 'योसेफ'], skin: '#C08A5E', spear: 0, short: 0, mantle: '#E8D8A0', trim: '#E3B04B', royal: 1 }, potiphar: { like: 'egyptian', name: ['Potiphar', 'पोतीफर'], spear: 0, short: 0, mantle: '#8A3A3A' }, potwife: { like: 'queen', name: ["Potiphar's wife", 'पोतीफरकी पत्नी'], cloth: '#FFF8E8', mantle: '#C23B6A', hat: 'band', skin: '#B87E56' }, cupbearer: { like: 'egyptian', name: ['The cupbearer', 'पियाउने मानिस'], spear: 0, hat: 'band' }, baker: { like: 'egyptian', name: ['The baker', 'पकाउने मानिस'], spear: 0, hat: 'none', cloth: '#E8D8B8' }, steward: { like: 'egyptian', name: ['The steward', 'भण्डारे'], spear: 0, short: 0 }, benjamin: { like: 'boy', name: ['Benjamin', 'बेन्यामीन'], s: .88, cloth: '#A8C8E0', mantle: '#5E8AB0' },
  sodomking: { like: 'king', name: ['The king of Sodom', 'सदोमका राजा'], mantle: '#5E3A6A' },
});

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

part('The garden', 'बगैँचा', () => {
  scene('2:4-7', 'field', { light: 'dawn>gold', props: 'dust@0,in=1.1,out=2.3 light@0,in=1.5,out=2.8', cast: 'adam@0,in=2.1' }, [
    ['This is the story of the heavens and the earth. At first no plant had sprung up, for there was no rain, and no one to work the ground.', 'यो आकाश र पृथ्वीको कथा हो। सुरुमा कुनै बिरुवा उम्रेको थिएन, किनकि पानी परेको थिएन, र भूमि खनजोत गर्ने कोही थिएन।'],
    ['Then the LORD God formed a man from the dust of the ground.', 'तब परमप्रभु परमेश्वरले भूमिको धूलोबाट मानिसलाई बनाउनुभयो।'],
    ['He breathed into him the breath of life, and the man became a living being.', 'उहाँले त्यसमा जीवनको सास फुकिदिनुभयो, र मानिस जीवित प्राणी भयो।']]);
  scene('2:8-14', 'garden', { light: 'gold>day', props: 'fruit@-330,s=1.2 fig@330,s=1.2 flowers@-120,s=1.2 flowers@180 tree@-150,s=1.5,in=.9,out=2.4 fruit@170,s=1.5,in=1.5,out=2.4', cast: 'adam@0,mv=0>1.4:10' }, [
    ['The LORD God planted a garden in the east, in Eden, and there he put the man.', 'परमप्रभु परमेश्वरले पूर्वतिर अदनमा एउटा बगैँचा लगाउनुभयो, र मानिसलाई त्यहाँ राख्नुभयो।'],
    ['Every lovely tree grew there. In the middle stood the tree of life, and the tree of the knowledge of good and evil.', 'त्यहाँ हरेक राम्रो रुख उम्र्यो। बगैँचाको बीचमा जीवनको रुख थियो, र असल र खराबको ज्ञान दिने रुख पनि थियो।'],
    ['A river ran out of Eden and became four rivers: Pishon, Gihon, Tigris and Euphrates.', 'अदनबाट एउटा नदी निस्क्यो, र चार नदी भयो: पीशोन, गीहोन, टाइग्रिस र यूफ्रेटिस।']]);
  scene('2:15-17', 'garden', { light: 'day>day', props: 'fruit@150,s=1.6 light@150,s=.8 flowers@-200', cast: 'adam@-60,up' }, [
    ['The man was to work the garden and take care of it.', 'मानिसले बगैँचामा काम गर्नु र त्यसको हेरचाह गर्नु थियो।'],
    ['god', 'You may freely eat from every tree of the garden. But do not eat from the tree of the knowledge of good and evil. On the day you eat from it, you will surely die.', 'बगैँचाको हरेक रुखबाट तैँले खान सक्छस्। तर असल र खराबको ज्ञान दिने रुखबाट नखानू। जुन दिन तैँले त्यो खान्छस्, तँ निश्चय मर्नेछस्।']]);
  scene('2:18-20', 'garden', { light: 'day>day', props: 'deer@-300 elephant@330,s=.9 lion@200,s=.9 cow@-190,s=.9 birds@0,n=8 sheep@110,y=744', cast: 'adam@-20,up,mv=.9>1.8:30' }, [
    ['god', 'It is not good for the man to be alone. I will make a helper to match him.', 'मानिस एक्लै रहनु असल छैन। म त्यसको निम्ति सुहाउने सहयोगी बनाउनेछु।'],
    ['God brought every animal and every bird to the man, and whatever he called each one, that was its name.', 'परमेश्वरले हरेक पशु र पक्षी मानिसकहाँ ल्याउनुभयो, र उनले जुनलाई जे भने, त्यही त्यसको नाउँ भयो।'],
    ['But among them all he found no one who matched him.', 'तर ती सबैमा उनलाई सुहाउने सहयोगी भेटिएन।']]);
  scene('2:21-25', 'garden', { light: 'dusk>gold', props: 'light@120,in=.4,out=1.5,s=1.2 flowers@-200 flowers@240 bush@-150,y=735,f=1,fl=1 bush@160,y=738,f=1,fl=1', cast: 'adam@-60,lie,out=1.1 adam@-60,id=ad2,in=1.1 eve@60,in=1.1' }, [
    ['So the LORD God made the man sleep deeply, and took one of his ribs, and from it he made a woman.', 'त्यसैले परमप्रभु परमेश्वरले मानिसलाई गहिरो निद्रामा पार्नुभयो, र त्यसको एउटा करङ निकालेर त्यसबाट स्त्री बनाउनुभयो।'],
    ['adam', 'This at last is bone of my bones, and flesh of my flesh!', 'अब भने यो मेरै हाडको हाड र मेरै मासुको मासु हो!'],
    ['That is why a man leaves his father and his mother, and holds to his wife, and they become one.', 'यसैकारण पुरुषले आफ्ना बाबु र आमालाई छोडेर आफ्नी पत्नीसित मिलिरहन्छ, र तिनीहरू एक हुन्छन्।'],
    ['They were both naked, the man and his wife, and they felt no shame.', 'ती पुरुष र स्त्री दुवै नाङ्गै थिए, तर तिनीहरूलाई लाज लागेन।']]);
  scene('3:1-5', 'garden', { light: 'gold>dusk', near: 620, props: 'fruit@150,s=1.7 snake@95,y=720,s=1.1', cast: 'eve@-40' }, [
    ['Now the snake was more cunning than any wild animal God had made.', 'अब परमेश्वरले बनाउनुभएका सबै जङ्गली जनावरभन्दा सर्प धूर्त थियो।'],
    ['snake', 'Did God really say that you must not eat from any tree of the garden?', 'के परमेश्वरले साँच्चै भन्नुभएको हो, बगैँचाको कुनै पनि रुखबाट नखानू?'],
    ['eve', 'We may eat from all of them but one. If we eat from it, or even touch it, we will die.', 'एउटाबाहेक सबैबाट हामी खान सक्छौँ। त्यसबाट खायौँ वा छोयौँ भने पनि हामी मर्नेछौँ।'],
    ['snake', 'You will not die. God knows that when you eat it your eyes will be opened, and you will be like God, knowing good and evil.', 'तिमीहरू मर्नेछैनौ। परमेश्वर जान्नुहुन्छ, त्यो खाएपछि तिमीहरूका आँखा खुल्नेछन्, र असल र खराब जानेर तिमीहरू परमेश्वरजस्तै हुनेछौ।']]);
  scene('3:6-7', 'garden', { light: 'dusk>dusk', near: 620, props: 'fruit@170,s=1.7 snake@240,y=722,s=.9,out=1.4', cast: 'eve@70,up,mv=1>1.6:20 adam@-60,sad=0' }, [
    ['She saw that the fruit looked good to eat and would make her wise. She took it, and ate.', 'त्यो फल खान असल र बुद्धिमान् बनाउने देखेर उनले टिपिन्, र खाइन्।'],
    ['She gave some to her husband, who was with her, and he ate it too.', 'उनले आफूसँग भएका पतिलाई पनि दिइन्, र उनले पनि खाए।'],
    ['Then their eyes were opened, and they knew that they were naked. They sewed fig leaves together to cover themselves.', 'तब तिनीहरूका आँखा खुले, र आफू नाङ्गै भएको तिनीहरूले थाहा पाए। तिनीहरूले अञ्जीरका पात गाँसेर आफूलाई ढाके।']]);
  scene('3:8-13', 'garden', { light: 'dusk>dusk', props: 'light@-330,in=.2,s=1.4 fig@130,s=1.5 bush@60,y=735,f=1 bush@190,y=738,f=1 snake@300,y=735,s=.8', cast: 'adam@60,sad eve@150,sad' }, [
    ['In the cool of the evening they heard God walking in the garden, and they hid among the trees.', 'साँझको शीतलमा तिनीहरूले बगैँचामा परमेश्वर हिँडिरहनुभएको सुने, र रुखहरूबीच लुके।'],
    ['god', 'Where are you?', 'तँ कहाँ छस्?'],
    ['adam', 'I heard you, and I was afraid, because I was naked. So I hid.', 'मैले तपाईंको आवाज सुनेँ, र नाङ्गै भएकोले म डराएँ। त्यसैले म लुकेँ।'],
    ['god', 'Who told you that you were naked? Have you eaten from the tree?', 'तँ नाङ्गै छस् भनी तँलाई कसले भन्यो? के तैँले त्यस रुखबाट खाइस्?'],
    ['adam', 'The woman you gave me gave me the fruit, and I ate it.', 'तपाईंले मलाई दिनुभएकी स्त्रीले मलाई फल दिइन्, र मैले खाएँ।'],
    ['eve', 'The snake tricked me, and I ate.', 'सर्पले मलाई छल्यो, र मैले खाएँ।']]);
  scene('3:14-19', 'garden', { light: 'dusk>dark', props: 'light@-300,s=1.3 snake@150,y=735,s=1 thorns@330,in=2.2 dead@-420,in=2.2', cast: 'adam@-70,sad eve@40,sad' }, [
    ['god', 'Snake, you are cursed above all animals. On your belly you will go. The woman\'s child will crush your head, and you will strike his heel.', 'हे सर्प, सबै जनावरमा तँ श्रापित छस्। तँ पेटले घस्रिनेछस्। स्त्रीको सन्तानले तेरो शिर कुच्याउनेछ, र तैँले उसको कुर्कुच्चा डस्नेछस्।'],
    ['god', 'Woman, in pain you will bear children, and your husband will rule over you.', 'हे स्त्री, कष्टमा तैँले बालबच्चा जन्माउनेछस्, र तेरो पतिले तँमाथि अधिकार गर्नेछ।'],
    ['god', 'Adam, the ground is cursed because of you. By the sweat of your face you will eat bread. For you are dust, and to dust you will return.', 'हे आदम, तेरो कारण भूमि श्रापित भएको छ। निधारको पसिनाले तैँले रोटी खानेछस्। तँ धूलो होस्, र धूलोमै फर्किनेछस्।']]);
  scene('3:20-21', 'garden', { light: 'dark>dusk', near: 620, props: 'light@0,s=1.1', cast: 'adam@-50,out=1.4 eve@50,out=1.4 adam2@-50,in=1.4 eve2@50,in=1.4' }, [
    ['Adam named his wife Eve, because she was the mother of all the living.', 'आदमले आफ्नी पत्नीको नाउँ हव्वा राखे, किनकि उनी सबै जीवितकी आमा थिइन्।'],
    ['And the LORD God made clothes of skin for them, and dressed them.', 'अनि परमप्रभु परमेश्वरले तिनीहरूका निम्ति छालाका वस्त्र बनाएर लगाइदिनुभयो।']]);
  scene('3:22-24', 'wild', { light: 'dusk>dusk', props: 'tree@360,s=1.3 fruit@470,s=1.2 cherubim@300,in=.8,s=.9 sword@200,fire=1,in=1.1,y=640', cast: 'adam2@60,sad,mv=.2>2.6:-220 eve2@130,sad,mv=.2>2.6:-130' }, [
    ['So God sent them out of the garden of Eden, so that they could not eat from the tree of life and live for ever.', 'यसरी परमेश्वरले तिनीहरूलाई अदनको बगैँचाबाट पठाइदिनुभयो, ताकि तिनीहरूले जीवनको रुखबाट खाएर सधैँ नबाँचून्।'],
    ['At its east he set the cherubim, and a flaming sword that turned every way, to guard the path to the tree of life.', 'जीवनको रुखतिर जाने बाटोको रखवाली गर्न उहाँले पूर्वपट्टि करूबहरू र चारैतिर घुम्ने ज्वालामय तरवार राख्नुभयो।'], .8]);
});

part('Two brothers', 'दुई दाजुभाइ', () => {
  scene('4:1-2', 'farm', { light: 'day>day', props: 'house@-330,s=.8', cast: 'eve2@-60 adam2@-150 boy@40,in=.4,out=1.5 boy@110,id=b2,in=.9,out=1.5,s=.8 cain@60,in=1.6 abel@180,in=1.6' }, [
    ['Eve had a son and named him Cain. "With the LORD\'s help I have had a child," she said.', 'हव्वाले एउटा छोरा जन्माइन्, र त्यसको नाउँ कयिन राखिन्। उनले भनिन्, "परमप्रभुको सहायताले मैले एउटा बालक पाएँ।"'],
    ['Then she had his brother, Abel.', 'त्यसपछि उनले त्यसको भाइ हाबिललाई जन्माइन्।'],
    ['Abel kept sheep, and Cain worked the soil.', 'हाबिल गोठालो भए, र कयिनले खेती गरे।']]);
  scene('4:3-5', 'hills', { light: 'day>day', props: 'altar@-200,s=.8,wood=1 altar@200,s=.8,fire=1 basket@-130,y=712 wheat@-260,y=700,n=8 lamb@120,y=716 light@200,in=1,s=1.2', cast: 'cain@-90,mad=0 abel@80,pray' }, [
    ['In time Cain brought the LORD an offering from his crops. Abel brought the best of the firstborn of his flock.', 'केही समयपछि कयिनले आफ्नो उब्जनीबाट परमप्रभुलाई भेटी ल्याए। हाबिलले आफ्नो बगालको पहिलो बच्चाको सबैभन्दा असल भाग ल्याए।'],
    ['The LORD was pleased with Abel and his gift, but not with Cain and his. Cain was very angry, and his face fell.', 'परमप्रभु हाबिल र उनको भेटीसँग प्रसन्न हुनुभयो, तर कयिन र त्यसको भेटीसँग हुनुभएन। कयिन साह्रै रिसायो, र त्यसको मुख अँध्यारो भयो।']]);
  scene('4:6-7', 'hills', { light: 'day>dusk', props: 'light@-320,s=1.1', cast: 'cain@20,sad,mad' }, [
    ['lord', 'Why are you angry? If you do well, will you not be accepted?', 'तँ किन रिसाउँछस्? तैँले ठिक गरिस् भने के तँ ग्रहण गरिनेछैनस् र?'],
    ['lord', 'If you do not do well, sin waits at the door. It wants you, but you must rule over it.', 'ठिक गरिनस् भने पाप ढोकैमा ढुकेर बसेको छ। त्यसले तँलाई चाहन्छ, तर तैँले त्यसमाथि राज गर्नुपर्छ।']]);
  scene('4:8', 'field', { light: 'dusk>dark', props: 'wheat@0,n=40,s=1', cast: 'cain@-60,mad,mv=.2>1:-10 abel@80,mv=.1>1:110,out=1.2' }, [
    ['cain', 'Let us go out to the field.', 'आऊ, हामी खेततिर जाऔँ।'],
    ['And there in the field Cain rose up against his brother Abel, and killed him.', 'अनि त्यही खेतमा कयिन आफ्नो भाइ हाबिलमाथि जाइलाग्यो, र त्यसलाई मार्यो।'], .9]);
  scene('4:9-16', 'wild', { light: 'dusk>dusk', props: 'light@-320,s=1.3,out=6.8 thorns@330', cast: 'cain@20,sad,mv=6.1>7.6:380' }, [
    ['lord', 'Where is Abel, your brother?', 'तेरो भाइ हाबिल कहाँ छ?'],
    ['cain', 'I do not know. Am I my brother\'s keeper?', 'मलाई थाहा छैन। के म मेरो भाइको रखवाला हुँ र?'],
    ['lord', 'What have you done? Your brother\'s blood cries to me from the ground.', 'तैँले के गरिस्? तेरो भाइको रगतले भूमिबाट मलाई पुकारिरहेको छ।'],
    ['lord', 'The ground will no longer give you its strength. You will wander the earth.', 'अबदेखि भूमिले तँलाई आफ्नो उब्जनी दिनेछैन। तँ पृथ्वीमा भौँतारिने हुनेछस्।'],
    ['cain', 'My punishment is more than I can bear. Whoever finds me will kill me.', 'मेरो दण्ड मैले सहनै नसक्ने छ। मलाई भेट्ने जोसुकैले मार्नेछ।'],
    ['The LORD put a mark on Cain, so that no one who found him would kill him.', 'कयिनलाई भेट्ने कसैले नमारोस् भनेर परमप्रभुले त्यसमाथि एउटा चिन्ह लगाइदिनुभयो।'],
    ['And Cain went away from the LORD, and lived in the land of Nod, east of Eden.', 'अनि कयिन परमप्रभुको सामुबाट गयो, र अदनको पूर्वपट्टि नोद देशमा बस्यो।']]);
  scene('4:17-22', 'town', { light: 'day>gold', props: 'harp@-150,in=1.2 sheep@-330,n=4,in=1.1 fire@200,s=.6,in=1.6 tent@-420,s=.7,in=1', cast: 'cain@-40,out=1 woman1@40,out=1 boy@100,out=1 lamech@0,in=1.05 woman2@-80,in=1.05 woman3@90,in=1.05' }, [
    ['Cain had a son, Enoch. He was building a city, and he named it after his son.', 'कयिनको हनोक नाउँ गरेको एउटा छोरा भयो। त्यसले एउटा सहर बनाउँदै थियो, र त्यसको नाउँ आफ्नो छोराकै नाउँमा राख्यो।'],
    ['From his line came Lamech, who took two wives, Adah and Zillah.', 'त्यसको वंशबाट लेमेक आयो, जसले आदा र सिल्ला नाउँका दुई पत्नी ल्यायो।'],
    ['His sons were the first to live in tents with herds, the first to play harp and flute, and the first to forge bronze and iron.', 'त्यसका छोराहरू नै गाईबस्तु पालेर पालमा बस्ने, वीणा र बाँसुरी बजाउने, अनि काँसा र फलामका औजार बनाउने पहिला मानिस भए।']]);
  scene('4:23-26', 'hills', { light: 'dusk>dawn', props: 'altar@220,s=.7,fire=1,in=1.9', cast: 'lamech@0,mad,out=1 woman2@-110,sad,out=1 woman3@110,sad,out=1 adam2@-120,in=1.05 eve2@-40,in=1.05,holds=baby:.9 man3@60,in=2,pray man6@130,in=2.1,pray' }, [
    ['lamech', 'I have killed a man for wounding me. If Cain is avenged seven times, Lamech will be avenged seventy-seven times.', 'मलाई घाइते पारेकोमा मैले एक जना मानिसलाई मारेँ। कयिनको बदला सात गुणा हो भने लेमेकको सतहत्तर गुणा हुनेछ।'],
    ['Eve had another son. "God has given me another child in place of Abel," she said, and named him Seth.', 'हव्वाले अर्को छोरा जन्माइन्। "परमेश्वरले मलाई हाबिलको सट्टामा अर्को सन्तान दिनुभएको छ," उनले भनिन्, र त्यसको नाउँ शेत राखिन्।'],
    ['Seth had a son too, Enosh. In those days people began to call on the name of the LORD.', 'शेतको पनि एनोश नाउँको छोरा भयो। त्यस बेलादेखि मानिसहरूले परमप्रभुको नाउँ पुकार्न लागे।']]);
  scene('5:1-20', 'road', { light: 'gold>day', cast: 'adam2@-240 man3@-150,in=.9 man4@-60,in=1 man1@30,in=1.1 man6@120,in=1.2 man5@210,in=1.3' }, [
    ['This is the line of Adam. He lived nine hundred and thirty years, and then he died.', 'यो आदमको वंशावली हो। उनी नौ सय तीस वर्ष बाँचे, र त्यसपछि मरे।'],
    ['After him came Seth, Enosh, Kenan, Mahalalel and Jared. Each lived long, each had sons and daughters, and each one died.', 'उनीपछि शेत, एनोश, केनान, महलालेल र येरेद आए। हरेक धेरै वर्ष बाँचे, हरेकका छोराछोरी भए, र हरेक मरे।']]);
  scene('5:21-24', 'mountain', { light: 'day>heaven', props: 'light@160,in=.8,s=1.7', cast: 'man3@-90,mv=.2>1.7:120,out=1.6' }, [
    ['But Enoch walked with God for three hundred years.', 'तर हनोक तीन सय वर्ष परमेश्वरसँगै हिँडे।'],
    ['And then he was not there, for God took him.', 'अनि उनी त्यहाँ रहेनन्, किनकि परमेश्वरले उनलाई लैजानुभयो।']]);
  scene('5:25-32', 'farm', { light: 'day>gold', props: 'house@340,s=.8', cast: 'old@-130,out=1.1 lamech@30,in=.9,holds=baby:.9 noah@0,in=2,id=n2 shem@-140,in=2.1 ham@120,in=2.2 japheth@200,in=2.3' }, [
    ['Enoch\'s son Methuselah lived nine hundred and sixty-nine years, longer than anyone.', 'हनोकका छोरा मतूशेलह नौ सय उनन्सत्तरी वर्ष बाँचे, सबैभन्दा लामो।'],
    ['His son, another Lamech, had a boy and named him Noah. "He will comfort us in our hard work on this cursed ground," he said.', 'उनका छोरा अर्का लेमेकको एउटा छोरा भयो, र त्यसको नाउँ नोआ राखे। उनले भने, "श्रापित भूमिको हाम्रो कठिन परिश्रममा यसले हामीलाई सान्त्वना दिनेछ।"'],
    ['And Noah had three sons: Shem, Ham and Japheth.', 'अनि नोआका तीन छोरा भए: शेम, हाम र येपेत।'], .6]);
});

part('The flood', 'जलप्रलय', () => {
  scene('6:1-4', 'town', { light: 'dusk>dusk', props: 'light@-330,s=.9', cast: 'woman1@-120 woman3@-50 king@80,s=1.15 soldier@190,s=1.35,in=1.1 captain@-240,s=1.35,in=1.2' }, [
    ['People grew many on the earth. The sons of God saw that the daughters of men were beautiful, and took them as wives.', 'पृथ्वीमा मानिसहरू धेरै बढे। परमेश्वरका छोराहरूले मानिसका छोरीहरू सुन्दरी देखेर तिनीहरूसित विवाह गरे।'],
    ['The giants were on the earth in those days, the mighty men of old, men of renown.', 'ती दिनमा पृथ्वीमा ठूला कदका मानिसहरू थिए। तिनीहरू प्राचीन समयका शक्तिशाली र नाउँ चलेका मानिस थिए।'],
    ['lord', 'My Spirit will not strive with man for ever. His days will be one hundred and twenty years.', 'मेरो आत्मा मानिससँग सधैँ रहनेछैन। त्यसको आयु एक सय बीस वर्ष हुनेछ।']]);
  scene('6:5-10', 'hills', { light: 'dark>dusk', back: k => { c.globalAlpha = 1; }, props: 'crowd@-380,kind=folk,n=9,s=.8 smoke@-420 light@70,in=2,s=1.1', cast: 'noah@70,in=1.9,pray' }, [
    ['The LORD saw how great the evil of mankind was, and that every thought of their hearts was only evil, all the time.', 'परमप्रभुले मानिसको दुष्टता कति ठूलो छ, र त्यसका हृदयका हरेक विचार सधैँ खराब मात्र छन् भनी देख्नुभयो।'],
    ['He was sorry that he had made them, and it grieved his heart.', 'तिनीहरूलाई बनाएकोमा उहाँलाई दुःख लाग्यो, र उहाँको हृदय शोकित भयो।'],
    ['But Noah found favour in his eyes. Noah was a good man, and he walked with God.', 'तर नोआले उहाँको दृष्टिमा निगाह पाए। नोआ धर्मी मानिस थिए, र उनी परमेश्वरसँग हिँड्थे।']]);
  scene('6:11-22', 'field', { light: 'day>gold', wide: 1150, near: 980, props: 'light@-340,s=1.1,out=3.4', back: (k, t) => PROPS.noahark(130, 690, .8, t, { built: clamp(.1 + k*.2, .12, 1) }), cast: 'noah@-250,up shem@-120,in=2.6 ham@-60,in=2.9 japheth@330,in=2.8' }, [
    ['lord', 'The earth is full of violence. I will bring a flood, and everything on it will die.', 'पृथ्वी हिंसाले भरिएको छ। म जलप्रलय ल्याउनेछु, र त्यसमा भएका सबै मर्नेछन्।'],
    ['lord', 'Make yourself an ark of wood, and cover it with pitch. Make it three hundred cubits long, fifty wide and thirty high.', 'आफ्नो निम्ति काठको जहाज बना, र अलकत्रा लगा। तीन सय हात लामो, पचास हात चौडा र तीस हात अग्लो बना।'],
    ['lord', 'Give it a door in the side, and three decks. But with you I will make my covenant.', 'त्यसको छेउमा ढोका र तीन तला राख्नू। तर तँसँग म मेरो करार स्थापित गर्नेछु।'],
    ['lord', 'Bring your family, and two of every living thing, male and female, and food for all of them.', 'तेरो परिवार, हरेक जीवित प्राणीका भाले र पोथी गरी दुई-दुई, र सबैका निम्ति खाना लिएर आइज।'],
    ['Noah did everything just as God told him.', 'परमेश्वरले आज्ञा गर्नुभएझैँ नोआले सबै कुरा गरे।']]);
  scene('7:1-9', 'field', { light: 'gold>dusk', wide: 1150, near: 980, props: 'noahark@160,s=.8,door=1 elephant@-330,s=.8,mv=.4>2.6:-90 lion@-430,s=.8,mv=.5>2.6:-190 camel@-520,s=.8,mv=.5>2.6:-290 deer@-600,s=.8,mv=.6>2.6:-380 birds@0,n=16', cast: 'noah@-10,up nwife@50 ' }, [
    ['lord', 'Go into the ark with all your household. I have seen that you are righteous. In seven days I will send rain, forty days and forty nights.', 'तेरो सबै परिवारसँग जहाजभित्र जा। तँ धर्मी छस् भनी मैले देखेको छु। सात दिनपछि म चालीस दिन र चालीस रातसम्म पानी पार्नेछु।'],
    ['Two by two they came to Noah: clean and unclean, birds, and everything that creeps.', 'शुद्ध र अशुद्ध पशु, पक्षी र घस्रने सबै जन्तु दुई-दुई गरी नोआकहाँ आए।'],
    ['Of the clean animals, he took seven pairs.', 'शुद्ध पशुका भने उनले सात-सात जोडी लिए।']]);
  scene('7:10-16', 'field', { light: 'dark>storm', wide: 1150, near: 980, rain: 1, props: 'noahark@60,s=.9,lit=1 lightning@-300', cast: [] }, [
    ['Noah was six hundred years old. On that day the springs of the deep burst open, and the windows of the sky were opened.', 'नोआ छ सय वर्षका थिए। त्यस दिन गहिरा पानीका मूलहरू फुटे, र आकाशका झ्यालहरू खुले।'],
    ['Noah, his wife, his three sons and their wives went in, and every kind of animal with them. And the LORD shut the door.', 'नोआ, उनकी पत्नी, तीन छोरा र बुहारीहरू, र तिनीहरूसँग हरेक किसिमका प्राणी भित्र पसे। अनि परमप्रभुले ढोका थुनिदिनुभयो।']]);
  scene('7:17-24', 'storm', { light: 'storm>dark', wide: 1200, near: 1000, rain: 1, props: 'noahark@0,s=.62,float=1,lit=1,y=700', cast: [] }, [
    ['For forty days the flood came. The water rose, and lifted the ark above the earth.', 'चालीस दिनसम्म जलप्रलय आइरह्यो। पानी बढ्यो, र जहाजलाई पृथ्वीभन्दा माथि उठायो।'],
    ['It covered all the high mountains under the sky.', 'त्यसले आकाशमुनिका सबै अग्ला पर्वतहरूलाई ढाक्यो।'],
    ['Everything on dry land that breathed died. Only Noah was left, and those with him in the ark.', 'ओभानो जमिनमा सास फेर्ने सबै मरे। नोआ र उनीसँग जहाजमा भएकाहरू मात्र बाँकी रहे।'],
    ['The water stayed over the earth for a hundred and fifty days.', 'एक सय पचास दिनसम्म पानी पृथ्वीमाथि रह्यो।']]);
  scene('8:1-5', 'sea', { light: 'dusk>day', wide: 1200, near: 1000, props: 'noahark@0,s=.6,float=1,y=720 mount@-420,s=.5,in=1.2 mount@430,s=.6,in=1.5' }, [
    ['But God remembered Noah, and all the animals with him. He sent a wind, and the waters began to sink.', 'तर परमेश्वरले नोआ र उनीसँग भएका सबै जनावरको सम्झना गर्नुभयो। उहाँले बतास पठाउनुभयो, र पानी घट्न थाल्यो।'],
    ['In the seventh month the ark came to rest on the mountains of Ararat.', 'सातौँ महिनामा जहाज आरारातका पर्वतहरूमा अडियो।']]);
  scene('8:6-14', 'mountain', { light: 'day>gold', wide: 1150, near: 940, props: 'noahark@150,s=.7,door=1 raven@-160,out=1,h=240 dove@-130,in=1.05,out=3.7,h=160', cast: 'noah@-130,up' }, [
    ['After forty days Noah opened the window and sent out a raven. It flew back and forth until the earth was dry.', 'चालीस दिनपछि नोआले झ्याल खोलेर एउटा काग पठाए। पृथ्वी नओभाएसम्म त्यो यताउता उडिरह्यो।'],
    ['Then he sent a dove, but it found nowhere to rest its feet, and came back to him.', 'त्यसपछि उनले एउटा ढुकुर पठाए, तर त्यसले टेक्ने ठाउँ पाएन, र उनीकहाँ फर्क्यो।'],
    ['Seven days later he sent it again, and in the evening it came back with a fresh olive leaf in its beak.', 'सात दिनपछि उनले त्यसलाई फेरि पठाए, र साँझमा त्यो चुच्चोमा जैतुनको हरियो पात लिएर फर्क्यो।'],
    ['The third time it did not return. Noah took off the cover of the ark and looked, and the ground was dry.', 'तेस्रो पटक त्यो फर्केन। नोआले जहाजको ढकनी हटाएर हेरे, र जमिन ओभाइसकेको थियो।'], .6]);
});

part('The rainbow and the tower', 'इन्द्रेणी र धरहरा', () => {
  scene('8:15-22', 'mountain', { light: 'gold>day', wide: 1100, near: 900, props: 'noahark@300,s=.62,door=1 altar@-90,s=.9,fire=1,in=1 sheep@420,n=4,mv=.2>2:200 deer@160,mv=.2>1.4:-420 birds@0,n=12 light@-90,in=1.6,s=1.5', cast: 'noah@10,pray nwife@90 shem@-230 japheth@-300 ham@170' }, [
    ['god', 'Come out of the ark, you and your family, and bring out every living thing, so that they may fill the earth.', 'तँ र तेरो परिवार जहाजबाट बाहिर निस्क, र सबै जीवित प्राणी बाहिर निकाल्, ताकि तिनीहरूले पृथ्वी भरून्।'],
    ['Noah built an altar to the LORD and made an offering on it.', 'नोआले परमप्रभुको निम्ति एउटा वेदी बनाए, र त्यसमाथि बलि चढाए।'],
    ['lord', 'I will never again curse the ground because of man. While the earth remains, seedtime and harvest, cold and heat, summer and winter, day and night will not cease.', 'मानिसको कारण म फेरि कहिल्यै भूमिलाई श्राप दिनेछैन। पृथ्वी रहेसम्म बिउ छर्ने र कटनी गर्ने समय, जाडो र गर्मी, ग्रीष्म र हिउँद, दिन र रात कहिल्यै टुट्नेछैनन्।']]);
  scene('9:1-7', 'field', { light: 'day>day', props: 'light@0,s=1.1 wheat@-330,n=14 sheep@330,n=3', cast: 'noah@0 nwife@80 shem@-90 japheth@-170 ham@170' }, [
    ['god', 'Be fruitful, and fill the earth. Every moving thing may be food for you now, as the green plants were. Only do not eat meat with its blood in it.', 'फल्दैफुल्दै गएर पृथ्वी भर। हरिया बिरुवाझैँ अब चलहल गर्ने हरेक प्राणी तिमीहरूको खाना हुन सक्छ। तर रगतसँगै मासु नखानू।'],
    ['god', 'And I will ask for the life of whoever takes a life, because mankind is made in the image of God.', 'अनि जसले मानिसको प्राण लिन्छ, म त्यससँग लेखा लिनेछु, किनकि मानिस परमेश्वरको स्वरूपमा बनाइएको हो।']]);
  scene('9:8-17', 'mountain', { light: 'day>gold', wide: 1150, near: 980, props: 'rainbow@0,in=.9,s=1.1 noahark@380,s=.5 sheep@-360,n=3', cast: 'noah@-40,up nwife@40,up shem@-130,up japheth@120,up' }, [
    ['god', 'I make my covenant with you, with your children, and with every living creature. Never again will a flood destroy the earth.', 'म तिमीहरूसँग, तिमीहरूका सन्तानसँग र हरेक जीवित प्राणीसँग मेरो करार स्थापित गर्छु। फेरि कहिल्यै जलप्रलयले पृथ्वीलाई नष्ट गर्नेछैन।'],
    ['god', 'I set my rainbow in the cloud. It is the sign of the covenant between me and the earth.', 'म मेरो इन्द्रेणी बादलमा राख्छु। यो म र पृथ्वीबीचको करारको चिन्ह हो।'],
    ['god', 'When the rainbow is in the cloud, I will see it, and remember.', 'बादलमा इन्द्रेणी देखा पर्दा म त्यसलाई हेर्नेछु, र सम्झनेछु।']]);
  scene('9:18-29', 'vineyard', { light: 'gold>dusk', props: 'tent@150,s=1.1 jar@-60,y=712 cup@-20,y=716', cast: 'noah@-60,sit,out=1 ham@-90,in=1.1,out=2 shem@40,in=2,mv=2>2.9:110,dir=-1 japheth@-40,in=2,mv=2>2.9:60,dir=-1 noah@-20,id=n2,in=3' }, [
    ['Noah became a farmer and planted a vineyard. One day he drank its wine, got drunk, and lay uncovered in his tent.', 'नोआ किसान भए, र उनले दाखबारी लगाए। एक दिन उनले दाखमद्य पिए, मातिए, र आफ्नो पालभित्र नाङ्गै पल्टे।'],
    ['Ham, the father of Canaan, saw his father\'s nakedness, and told his two brothers outside.', 'कनानका बाबु हामले आफ्नो बाबुको नग्नता देखे, र बाहिर आफ्ना दुई दाजुभाइलाई भने।'],
    ['Shem and Japheth took a cloak, walked in backward, and covered him without looking.', 'शेम र येपेतले एउटा खास्टो लिए, उँधो नहेरी पछाडिपट्टिबाट गए, र उनलाई ढाकिदिए।'],
    ['When Noah woke, he knew what had happened. He cursed Canaan to be a servant to his brothers, and blessed Shem and Japheth.', 'नोआ ब्युँझँदा के भएको थियो, उनले थाहा पाए। उनले कनानलाई आफ्ना दाजुभाइको दास हुने श्राप दिए, र शेम र येपेतलाई आशिष् दिए।'],
    ['Noah lived three hundred and fifty years after the flood: nine hundred and fifty in all. Then he died.', 'जलप्रलयपछि नोआ तीन सय पचास वर्ष बाँचे: जम्मा नौ सय पचास वर्ष। त्यसपछि उनी मरे।']]);
  scene('10:1-32', 'road', { light: 'day>gold', props: 'camel@-420,mv=0>4:-200,s=.9 camel@300,mv=0>4:520,s=.9 tent@-300,s=.6,in=2', cast: 'japheth@-160,mv=.1>1.2:-280 ham@120,mv=1>2.3:280 shem@0 king@160,in=2,s=1.12,out=3 woman3@60,in=3.1 woman1@-60,in=3.1 man4@-130,in=3.2' }, [
    ['From Noah\'s three sons came the nations. Japheth\'s children spread to the coasts and islands.', 'नोआका तीन छोराबाट जातिहरू निस्के। येपेतका सन्तान समुद्रतट र टापुहरूमा फैलिए।'],
    ['Ham\'s children were Cush, Egypt, Put and Canaan, and from them came great peoples.', 'हामका सन्तान कूश, मिश्र, पूत र कनान थिए, र तिनीहरूबाट ठूला जातिहरू आए।'],
    ['One of them was Nimrod, a mighty hunter before the LORD. His kingdom began with Babel, and he built Nineveh.', 'तिनीहरूमध्ये एक निम्रोद थिए, परमप्रभुको सामु शक्तिशाली सिकारी। उनको राज्य बाबेलबाट सुरु भयो, र उनले निनवे बनाए।'],
    ['Shem was the father of all the children of Eber. By their families, their languages and their lands, these are the nations that spread over the earth.', 'शेम एबेरका सबै सन्तानका पुर्खा थिए। आ-आफ्ना वंश, भाषा र देशअनुसार पृथ्वीभरि फैलिएका जातिहरू यिनै हुन्।']]);
  scene('11:1-4', 'bricks', { nopyr: 1, light: 'day>gold', wide: 1150, near: 960, back: (k, t) => PROPS.babel(40, 660, .95, t, { built: clamp(.25 + k*.2, .2, .85) }), cast: 'man2@-230,mv=0>3:-120 man5@180,mv=0>3:80 servant@-60,holds=stones:.25 man1@280,up' }, [
    ['At that time all the earth had one language. People came to a plain in the land of Shinar, and settled there.', 'त्यस बेला सारा पृथ्वीको एउटै भाषा थियो। मानिसहरू शिनार देशको एउटा मैदानमा आइपुगे, र त्यहीँ बसोबास गरे।'],
    ['man1', 'Come, let us bake bricks! Let us build a city, and a tower whose top reaches the sky.', 'आओ, हामी इँटा पोलौँ! एउटा सहर र आकाश छुने एउटा धरहरा बनाऔँ।', 'The people', 'मानिसहरू'],
    ['man1', 'Let us make a name for ourselves, so that we are not scattered over the whole earth.', 'हामी आफ्नो नाउँ कमाऔँ, नत्र हामी सारा पृथ्वीमा तितरबितर हुनेछौँ।', 'The people', 'मानिसहरू']]);
  scene('11:5-9', 'bricks', { nopyr: 1, light: 'gold>dusk', wide: 1150, near: 960, props: 'babel@40,s=.95,built=.85 light@40,y=300,s=1.4,out=2', cast: 'man2@-110,mad,mv=1.9>3.6:-420 man5@-30,mad,mv=1.9>3.6:-340 man1@80,mad,mv=1.9>3.6:420 man6@160,mad,mv=1.9>3.6:500' }, [
    ['The LORD came down to see the city and the tower.', 'परमप्रभु त्यो सहर र धरहरा हेर्न तल ओर्लनुभयो।'],
    ['lord', 'They are one people, with one language. Now nothing they plan will be beyond them. Let us confuse their language, so that they do not understand each other.', 'तिनीहरू एउटै जाति र एउटै भाषाका छन्। अब तिनीहरूले योजना गरेका कुनै कुरा असम्भव हुनेछैन। आओ, तिनीहरूको भाषा खलबल्याइदिऔँ, ताकि एकअर्काको कुरा नबुझून्।'],
    ['So the LORD scattered them over all the earth, and they stopped building the city.', 'यसरी परमप्रभुले तिनीहरूलाई सारा पृथ्वीमा तितरबितर पार्नुभयो, र तिनीहरूले सहर बनाउन छोडे।'],
    ['That is why it was called Babel: there the LORD confused the language of all the earth.', 'यसैकारण त्यसको नाउँ बाबेल राखियो: त्यहाँ परमप्रभुले सारा पृथ्वीको भाषा खलबल्याउनुभयो।']]);
  scene('11:10-32', 'road', { light: 'dusk>gold', props: 'camel@260,mv=1>4:-40,s=.95 cart@380,mv=1>4:80', cast: 'terah@60,mv=1>4:-180 abram@130,mv=1>4:-110 sarai@200,mv=1>4:-30 lot@270,mv=1>4:40' }, [
    ['From Shem the years ran on, father to son, for ten generations, down to a man named Terah.', 'शेमबाट बाबुदेखि छोरासम्म दस पुस्ता बित्यो, र तेरह नाउँका मानिससम्म आइपुग्यो।'],
    ['Terah had three sons: Abram, Nahor and Haran. Haran died in Ur, the city of his birth, and left a son named Lot.', 'तेरहका तीन छोरा थिए: अब्राम, नाहोर र हारान। हारान आफ्नो जन्मस्थल ऊरमा मरे, र लोत नाउँका छोरा छोडे।'],
    ['Abram married Sarai. She had no child.', 'अब्रामले साराईसँग विवाह गरे। उनको कुनै सन्तान थिएन।'],
    ['Terah set out from Ur with Abram, Sarai and Lot, for the land of Canaan. But they came to the town of Haran, and stayed, and there Terah died.', 'तेरह अब्राम, साराई र लोतलाई लिएर ऊरबाट कनान देशतिर हिँडे। तर तिनीहरू हारान सहरमा आइपुगे, र त्यहीँ बसे। त्यहीँ तेरह मरे।'], .6]);
});

part('Abram\'s journey', 'अब्रामको यात्रा', () => {
  scene('12:1-3', 'town', { light: 'dusk>night', props: '', cast: 'abram@0,up' }, [
    ['lord', 'Leave your country, your people and your father\'s house, and go to the land that I will show you.', 'तेरो देश, तेरा आफन्त र तेरा बाबुको घर छोडेर म तँलाई देखाउने देशमा जा।'],
    ['lord', 'I will make you a great nation. I will bless you, and make your name great, and you will be a blessing.', 'म तँलाई एउटा ठूलो जाति बनाउनेछु। म तँलाई आशिष् दिनेछु, र तेरो नाउँ महान् बनाउनेछु, र तँ आशिष्को कारण हुनेछस्।'],
    ['lord', 'Through you all the families of the earth will be blessed.', 'तँद्वारा पृथ्वीका सबै परिवार आशिषित हुनेछन्।']]);
  scene('12:4-9', 'road', { light: 'dawn>day', props: 'camel@-60,mv=0>3.6:160,s=.95 sheep@-300,n=5,mv=0>3.6:-80 oak@360,s=1.4 altar@250,s=.7,fire=1,in=2.1', cast: 'abram@-140,mv=0>2:80 sarai@-210,mv=0>2:10 lot@-280,mv=0>2:-60' }, [
    ['So Abram went, as the LORD had told him. He was seventy-five years old. He took Sarai, and Lot, and everything they owned.', 'अब्राम परमप्रभुले भन्नुभएझैँ गए। उनी पचहत्तर वर्षका थिए। उनले साराई, लोत र आफूसँग भएका सबै थोक लगे।'],
    ['They came to Canaan, to the great oak at Shechem. The Canaanites were living in the land.', 'तिनीहरू कनानमा, शकेममा भएको मोरेको फलाँटको ठूलो रुखनिर आइपुगे। त्यस देशमा कनानीहरू बस्थे।'],
    ['lord', 'I will give this land to your children.', 'म यो देश तेरा सन्तानलाई दिनेछु।'],
    ['There Abram built an altar to the LORD, and another near Bethel, and travelled on toward the south.', 'त्यहाँ अब्रामले परमप्रभुको निम्ति एउटा वेदी बनाए, र बेथेलनजिक अर्को बनाए, र दक्षिणतिर लागे।']]);
  scene('12:10-16', 'egypt', { light: 'noon>day', props: 'camel@-330,s=.95 palm@330', cast: 'abram@-60 sarai@40,sad=0 egyptian@240,in=1.9 egyptian@320,in=2,id=e2' }, [
    ['Then famine came, and Abram went down to Egypt.', 'त्यसपछि अनिकाल पर्यो, र अब्राम मिश्रमा झरे।'],
    ['abram', 'You are a beautiful woman. They will kill me to have you. Say that you are my sister.', 'तिमी सुन्दरी छ्यौ। तिमीलाई लिन तिनीहरूले मलाई मार्नेछन्। तिमी मेरी बहिनी हौ भन।'],
    ['Pharaoh\'s men saw her and praised her, and she was taken into his house. For her sake he gave Abram sheep, cattle, donkeys, camels and servants.', 'फारोका अधिकारीहरूले उनलाई देखे र प्रशंसा गरे, र उनलाई फारोको घरमा लगियो। उनको खातिर फारोले अब्रामलाई भेडा, गाईबस्तु, गधा, ऊँट र नोकरचाकर दिए।']]);
  scene('12:17-20', 'pharaohs', { light: 'day>day', props: 'throne@220', cast: 'pharaoh@150,mad sarai@0,sad abram@-90,sad egyptian@340' }, [
    ['But the LORD struck Pharaoh and his house with great plagues because of Sarai.', 'तर साराईको कारण परमप्रभुले फारो र तिनको घरानामाथि ठूला विपत्ति ल्याउनुभयो।'],
    ['pharaoh', 'What have you done to me? Why did you not tell me she was your wife? Here she is. Take her, and go!', 'तिमीले मलाई यो के गर्यौ? उनी तिम्री पत्नी हुन् भनी किन भनेनौ? तिम्री पत्नी यिनै हुन्। यिनलाई लिएर जाऊ!']]);
  scene('13:1-13', 'hills', { light: 'day>gold', props: 'sheep@-360,n=6 cow@330,s=.9 cow@420,s=.9 tent@-420,s=.7', cast: 'shepherd@-120,mad,out=1.3 man5@20,mad,out=1.3 abram@-70,in=1.4 lot@60,in=1.4,mv=3>3.9:420' }, [
    ['Abram came back, very rich in cattle, silver and gold. Lot had flocks too, and the land could not hold them both.', 'अब्राम गाईबस्तु, चाँदी र सुनले निकै धनी भएर फर्के। लोतका पनि बगाल थिए, र त्यस भूमिले दुवैलाई धान्न सकेन।'],
    ['abram', 'Let there be no quarrel between us, for we are family. The whole land is before you. If you go left, I will go right.', 'हाम्रो बीचमा झगडा नहोस्, किनकि हामी एउटै परिवारका हौँ। सारा देश तिम्रो सामु छ। तिमी देब्रेतिर गयौ भने म दाहिनेतिर जानेछु।'],
    ['Lot looked out over the plain of the Jordan. It was green and well watered, like a garden.', 'लोतले यर्दनको मैदान हेरे। त्यो हरियो र पानीले सिञ्चित थियो, बगैँचाजस्तै।'],
    ['He chose it, and pitched his tents near Sodom. But the men of Sodom were very wicked.', 'उनले त्यही रोजे, र सदोमनजिक आफ्नो पाल टाँगे। तर सदोमका मानिसहरू अत्यन्तै दुष्ट थिए।']]);
  scene('13:14-18', 'mountain', { light: 'gold>dusk', props: 'oak@330,s=1.4 altar@180,s=.7,fire=1,in=1.9', cast: 'abram@0,up' }, [
    ['lord', 'Lift up your eyes, north and south, east and west. All the land that you see I will give to you and to your children.', 'आँखा उठाएर उत्तर र दक्षिण, पूर्व र पश्चिम हेर्। तैँले देखेको सबै देश म तँ र तेरा सन्तानलाई दिनेछु।'],
    ['lord', 'I will make your children as many as the dust of the earth. Walk through the land, for I give it to you.', 'म तेरा सन्तानलाई पृथ्वीको धूलोझैँ असङ्ख्य बनाउनेछु। यस देशको चारैतिर हिँड्, किनकि म यो तँलाई दिन्छु।'],
    ['Abram moved his tent to the oaks of Mamre at Hebron, and built an altar there.', 'अब्रामले हेब्रोनको मम्रेका फलाँटनजिक आफ्नो पाल सारे, र त्यहाँ एउटा वेदी बनाए।']]);
  scene('14:1-12', 'battle', { light: 'dusk>dusk', enemy: 'assyria', us: 'folk', props: 'smoke@-420 dust@0', cast: 'sodomking@-130,sad king@150,mad lot@40,sad,in=2,mv=2>3.4:360 soldier@130,in=2,mv=2>3.4:440' }, [
    ['In those days four kings of the east, with Chedorlaomer of Elam, made war on five kings of the plain.', 'ती दिनमा एलामका राजा कदोर्लाओमेरसहित पूर्वका चार राजाले मैदानका पाँच राजासँग युद्ध गरे।'],
    ['They fought in the valley of Siddim. The kings of Sodom and Gomorrah fled, and some of their men fell into the tar pits.', 'तिनीहरू सिद्दीमको बेसीमा लडे। सदोम र गमोराका राजाहरू भागे, र तिनका कति मानिस अलकत्राका खाडलमा परे।'],
    ['The victors took all the goods of Sodom, and they carried Lot away too.', 'जित्नेहरूले सदोमका सबै धनसम्पत्ति लुटे, र लोतलाई पनि लगे।']]);
  scene('14:13-16', 'camp', { light: 'night>night', props: 'fire@-260,s=.7', cast: 'abram@20,mad messenger@-110,kneel,out=1.3 israelite@130,in=1.1 israelite@200,in=1.2,id=i2 lot@-60,in=2.1 woman1@-140,in=2.1' }, [
    ['One man escaped, and told Abram the Hebrew.', 'भागेर बाँचेको एक जना मानिसले हिब्रू अब्रामलाई खबर दियो।'],
    ['Abram led out three hundred and eighteen trained men of his own house, and struck by night.', 'अब्रामले आफ्नै घरमा जन्मेका तीन सय अठार तालिम पाएका मानिसलाई लिएर राति आक्रमण गरे।'],
    ['He brought back all the goods, and Lot, and the women, and the people.', 'उनले सबै धनसम्पत्ति, लोत, स्त्रीहरू र मानिसहरूलाई फर्काएर ल्याए।']]);
  scene('14:17-24', 'hills', { light: 'dawn>day', props: 'table@0,s=.7 bread@-16,y=636 cup@26,y=636', cast: 'melchizedek@70,up,out=2.4 abram@-90,nod sodomking@180,in=1.9' }, [
    ['Melchizedek, king of Salem and priest of God Most High, brought out bread and wine.', 'शालेमका राजा र सर्वोच्च परमेश्वरका पुजारी मल्कीसेदेकले रोटी र दाखमद्य ल्याए।'],
    ['melchizedek', 'Blessed be Abram by God Most High, maker of heaven and earth!', 'आकाश र पृथ्वीका सृष्टिकर्ता सर्वोच्च परमेश्वरबाट अब्रामलाई आशिष् मिलोस्!'],
    ['sodomking', 'Give me the people, and keep the goods for yourself.', 'मलाई मानिसहरू देऊ, र सामानहरू आफैँ राख।'],
    ['abram', 'I will take nothing of yours, not a thread, not a sandal strap. You will never say that you made Abram rich.', 'म तपाईंको केही पनि लिन्नँ, एउटा धागो वा जुत्ताको फित्ता पनि। मैले अब्रामलाई धनी बनाएँ भनी तपाईंले कहिल्यै भन्नुहुनेछैन।'], .7]);
});

part('The stars and the promise', 'ताराहरू र प्रतिज्ञा', () => {
  scene('15:1-6', 'camp', { light: 'night>night', cam: [[0, 0, 490, 900], [2, 0, 430, 1100], [3.6, 0, 440, 1000]], props: 'tent@-280,s=1', back: (k, t) => { starry(t, 120, seg(k, 1.5, 2.3)); }, cast: 'abram@20,sad=0' }, [
    ['lord', 'Do not be afraid, Abram. I am your shield, and your very great reward.', 'नडरा, अब्राम। म तेरो ढाल र तेरो अत्यन्तै ठूलो इनाम हुँ।'],
    ['abram', 'Lord, what can you give me? I have no child. A servant born in my house will be my heir.', 'हे प्रभु, तपाईंले मलाई के दिनुहुन्छ र? म निस्सन्तान छु। मेरो घरको नोकर नै मेरो उत्तराधिकारी हुनेछ।'],
    ['lord', 'Your own son will be your heir. Look up at the sky, and count the stars, if you can. So many will your children be.', 'तेरै आफ्नै छोरो तेरो उत्तराधिकारी हुनेछ। आकाशतिर हेर्, र सक्छस् भने ताराहरू गन्। तेरा सन्तान त्यति नै हुनेछन्।'],
    ['Abram believed the LORD, and the LORD counted it to him as righteousness.', 'अब्रामले परमप्रभुमाथि विश्वास गरे, र परमप्रभुले त्यो उनको निम्ति धार्मिकता गन्नुभयो।']]);
  scene('15:7-21', 'rocks', { light: 'dusk>night', props: 'altar@180,s=.8 birds@200,n=4,out=1 smoke@60,in=2.9,s=.6 fire@60,in=2.9,s=.8,mv=3>4:200', cast: 'abram@-100,out=1 abram@-160,id=a2,lie,in=1' }, [
    ['Abram asked for a sign. God told him to bring a heifer, a goat, a ram, a dove and a pigeon. He cut the animals in two, and drove away the birds of prey.', 'अब्रामले चिन्ह मागे। परमेश्वरले उनलाई कोरली, बाख्री, भेडा, ढुकुर र परेवा ल्याउन भन्नुभयो। उनले पशुहरूलाई दुई-दुई टुक्रा पारे, र सिनो खाने चराहरूलाई धपाए।'],
    ['As the sun went down a deep sleep fell on him, and a great, dark dread.', 'घाम अस्ताउँदा उनी गहिरो निद्रामा परे, र एउटा ठूलो अन्धकारको त्रास उनीमाथि आयो।'],
    ['lord', 'Your children will be strangers and slaves in another land for four hundred years. Then I will judge that nation, and they will come out with great wealth.', 'तेरा सन्तान चार सय वर्षसम्म अर्काको देशमा परदेशी र दास हुनेछन्। त्यसपछि म त्यो जातिलाई न्याय गर्नेछु, र तिनीहरू धेरै धनसम्पत्ति लिएर निस्कनेछन्।'],
    ['In the dark a smoking pot and a flaming torch passed between the pieces. So the LORD made a covenant with Abram, and gave his children the land from the river of Egypt to the Euphrates.', 'अँध्यारोमा धूवाँ निस्कने एउटा भाँडो र बलिरहेको राँको ती टुक्राका बीचबाट गए। यसरी परमप्रभुले अब्रामसँग करार बाँध्नुभयो, र मिश्रको नदीदेखि यूफ्रेटिससम्मको देश उनका सन्तानलाई दिनुभयो।']]);
  scene('16:1-6', 'tents', { light: 'day>gold', cast: 'sarai@-60,sad abram@40 hagar@150,mv=2>3.6:430' }, [
    ['sarai', 'The LORD has kept me from having children. Go to my maid Hagar. Perhaps I will have a family through her.', 'परमप्रभुले मलाई सन्तान हुन दिनुभएको छैन। मेरी कमारी हागारकहाँ जानुहोस्। सायद त्यसैद्वारा म सन्तान पाउँछु कि।'],
    ['Abram listened. Hagar, who was Egyptian, became pregnant, and she began to look down on her mistress.', 'अब्रामले उनको कुरा माने। मिश्री हागार गर्भवती भइन्, र तिनले आफ्नी मालिक्नीलाई हेला गर्न थालिन्।'],
    ['Sarai dealt harshly with her, and Hagar ran away.', 'साराईले तिनलाई कठोर व्यवहार गरिन्, र हागार भागिन्।']]);
  scene('16:7-16', 'wild', { light: 'noon>day', props: 'well@-130,s=.9 palm@-260,s=.9 jar@-60,y=716', cast: 'hagar@-20,sit,sad,out=4 angel@140,in=.3,fly,out=3.8 abram@30,in=4 hagar@120,id=h2,in=4,holds=baby:.9' }, [
    ['The angel of the LORD found her beside a spring in the wilderness.', 'परमप्रभुका दूतले तिनलाई उजाड-स्थानको एउटा पानीको मूलनेर भेट्टाए।'],
    ['angel', 'Hagar, where have you come from, and where are you going?', 'हागार, तिमी कहाँबाट आयौ, र कहाँ जाँदै छ्यौ?'],
    ['angel', 'Go back. You will have a son. Name him Ishmael, God hears, for the LORD has heard your sorrow. He will be free as a wild donkey, and live at odds with all his brothers.', 'फर्केर जाऊ। तिम्रो एउटा छोरो हुनेछ। त्यसको नाउँ इश्माएल राख्नू, किनकि परमप्रभुले तिम्रो दुःख सुन्नुभएको छ। ऊ वनगधाजस्तै स्वतन्त्र हुनेछ, र आफ्ना सबै दाजुभाइसँग अलग्गै बस्नेछ।'],
    ['hagar', 'You are a God who sees me.', 'तपाईं मलाई देख्नुहुने परमेश्वर हुनुहुन्छ।'],
    ['So Hagar had a son, and Abram named him Ishmael. Abram was eighty-six years old.', 'यसरी हागारले एउटा छोरा जन्माइन्, र अब्रामले त्यसको नाउँ इश्माएल राखे। अब्राम छयासी वर्षका थिए।']]);
  scene('17:1-27', 'hills', { light: 'gold>day', props: 'light@0,s=1.5,out=5', cast: 'abram@0,bow,out=1.1 abraham@0,in=1.1,pray,out=5 abraham@-60,id=ab,in=5 ishmael@40,in=5 servant@120,in=5 man5@190,in=5' }, [
    ['lord', 'I am God Almighty. Walk before me, and be blameless. I will make my covenant with you.', 'म सर्वशक्तिमान् परमेश्वर हुँ। मेरो सामु हिँड्, र निर्दोष हो। म तँसँग मेरो करार स्थापित गर्नेछु।'],
    ['lord', 'You will no longer be called Abram. Your name will be Abraham, for I make you the father of many nations. I will be your God, and the God of your children after you.', 'अब तेरो नाउँ अब्राम हुनेछैन, तर अब्राहाम हुनेछ, किनकि म तँलाई धेरै जातिका पिता बनाउँछु। म तेरो र तँपछि तेरा सन्तानका परमेश्वर हुनेछु।'],
    ['lord', 'This is the sign of the covenant: every male among you will be circumcised on the eighth day.', 'करारको चिन्ह यही हो: तिमीहरूका हरेक पुरुषको आठौँ दिनमा खतना गरिनेछ।'],
    ['lord', 'Your wife\'s name will be Sarah. I will bless her, and give you a son by her. Kings will come from her.', 'तेरी पत्नीको नाउँ सारा हुनेछ। म त्यसलाई आशिष् दिनेछु, र त्यसद्वारा तँलाई एउटा छोरो दिनेछु। त्यसबाट राजाहरू निस्कनेछन्।'],
    ['abraham', 'Can a man have a child at a hundred? Can Sarah, at ninety? If only Ishmael might live before you!', 'के सय वर्षको मानिसको बालक जन्मन सक्छ? के नब्बे वर्षकी साराले जन्माउन सक्छिन्? इश्माएल नै तपाईंको सामु बाँचिरहोस्!'],
    ['I will bless Ishmael too, God said, but my covenant is with Isaac. That same day Abraham, Ishmael and every man of the house were circumcised.', 'म इश्माएललाई पनि आशिष् दिनेछु, परमेश्वरले भन्नुभयो, तर मेरो करार इसहाकसँग हुनेछ। त्यही दिन अब्राहाम, इश्माएल र घरका सबै पुरुषको खतना गरियो।']]);
  scene('18:1-15', 'tents', { light: 'noon>day', props: 'oak@-300,s=1.5 bread@40,y=650,s=.9 jar@90,y=705,s=.7', cast: 'abraham@-130,bow=0 visitor1@20,in=.2 visitor2@90,in=.2 visitor1@160,in=.2,id=v3,dir=-1,hc=#F2E0B8 sarah@300,z=-20' }, [
    ['In the heat of the day Abraham looked up, and three men were standing there. He ran to meet them.', 'दिनको गर्मीमा अब्राहामले आँखा उठाएर हेर्दा तीन जना मानिस उभिरहेका थिए। उनी तिनीहरूलाई भेट्न दौडे।'],
    ['abraham', 'My lord, do not pass me by. Rest under the tree. Let me bring water for your feet, and a little bread.', 'हे मेरा प्रभु, नगईदिनुहोस्। रुखमुनि विश्राम गर्नुहोस्। म खुट्टा धुने पानी र अलिकता रोटी ल्याउँछु।'],
    ['He gave them fresh cakes, butter, milk and a tender calf, and stood by while they ate.', 'उनले तिनीहरूलाई ताजा रोटी, मक्खन, दूध र कलिलो बाछोको मासु दिए, र खाउन्जेल छेउमा उभिरहे।'],
    ['lord', 'I will come back to you next year, and your wife Sarah will have a son.', 'आउने वर्ष म तँकहाँ फर्केर आउनेछु, र तेरी पत्नी साराको एउटा छोरो हुनेछ।'],
    ['Sarah was listening at the door of the tent, and she laughed to herself. She was far too old.', 'सारा पालको ढोकामा सुनिरहेकी थिइन्, र मनमनै हाँसिन्। उनी धेरै वृद्ध भइसकेकी थिइन्।'],
    ['lord', 'Why did Sarah laugh? Is anything too hard for the LORD?', 'सारा किन हाँसी? के परमप्रभुको निम्ति कुनै कुरो असम्भव छ र?']]);
});

part('Sodom', 'सदोम', () => {
  scene('18:16-33', 'mountain', { light: 'gold>dusk', props: 'light@180,s=1.4', cast: 'visitor1@200,mv=0>1.6:470 visitor2@260,mv=0>1.6:520 abraham@-40' }, [
    ['lord', 'The cry against Sodom and Gomorrah is great, and their sin is very heavy.', 'सदोम र गमोराको विरुद्धको चिच्च्याहट ठूलो छ, र तिनीहरूको पाप ज्यादै भारी छ।'],
    ['abraham', 'Will you sweep away the good with the wicked? If there are fifty good people in the city, will you not spare it?', 'के तपाईंले दुष्टसँगै धर्मीलाई पनि नष्ट गर्नुहुनेछ? सहरमा पचास जना धर्मी छन् भने के त्यसलाई बचाउनुहुनेछैन र?'],
    ['abraham', 'Will not the Judge of all the earth do right?', 'के सारा पृथ्वीका न्यायाधीशले ठिक गर्नुहुनेछैन र?'],
    ['lord', 'If I find fifty, I will spare the whole place for their sake.', 'मैले पचास जना भेट्टाएँ भने तिनीहरूको खातिर म सारा ठाउँलाई बचाउनेछु।'],
    ['Abraham kept asking. What if there are forty-five? Forty? Thirty? Twenty? Ten?', 'अब्राहामले सोधिरहे। पैँतालीस भए नि? चालीस? तीस? बीस? दस?'],
    ['lord', 'For the sake of ten, I will not destroy it.', 'दस जनाको खातिर पनि म त्यसलाई नष्ट गर्नेछैन।']]);
  scene('19:1-3', 'gate', { light: 'dusk>dusk', cast: 'lot@-40,bow=0 visitor1@90,in=.1 visitor2@160,in=.1' }, [
    ['Two angels came to Sodom in the evening. Lot was sitting at the gate.', 'दुई जना दूत साँझमा सदोम आइपुगे। लोत सहरको ढोकामा बसिरहेका थिए।'],
    ['lot', 'My lords, come to my house. Wash your feet, and stay the night.', 'हे मेरा प्रभुहरू, मेरो घरमा आउनुहोस्। खुट्टा धुनुहोस्, र रात बिताउनुहोस्।']]);
  scene('19:4-11', 'street', { light: 'night>night', props: 'crowd@-300,kind=folk,n=14 light@120,in=3,s=1.3', cast: 'lot@40 man5@-90,mad man2@-160,mad visitor1@130,in=2.9 visitor2@190,in=2.9' }, [
    ['Before they slept, the men of Sodom surrounded the house, young and old, and shouted for the guests, to do them violence.', 'तिनीहरू सुत्नुअघि सदोमका जवान र वृद्ध सबै पुरुषले घर घेरे, र पाहुनाहरूमाथि दुर्व्यवहार गर्न तिनीहरूलाई बाहिर ल्याउन कराए।'],
    ['lot', 'Brothers, do not do such a wicked thing. They are under my roof.', 'हे भाइहरू, यस्तो दुष्ट काम नगर। तिनीहरू मेरो छानामुनि छन्।'],
    ['In his fear he even offered them his two daughters. They pushed him aside, and came to break the door.', 'डरले उनले आफ्ना दुई छोरीसमेत दिन्छु भने। तिनीहरूले उनलाई धकेले, र ढोका फोर्न आए।'],
    ['The guests pulled Lot inside, and struck the men at the door blind.', 'पाहुनाहरूले लोतलाई भित्र ताने, र ढोकामा भएका मानिसहरूलाई अन्धा बनाइदिए।']]);
  scene('19:12-22', 'street', { light: 'night>dawn', cast: 'visitor1@130,mv=2>3.7:330 visitor2@190,mv=2>3.7:400 lot@50,mv=2.2>3.7:250 woman2@-20,mv=2.2>3.7:180 girl@-70,s=.95,mv=2.2>3.7:120 girl@-110,id=g2,s=.9,cloth=#C8A0D0,mv=2.2>3.7:80' }, [
    ['visitor1', 'Take your family out of this place. The LORD has sent us to destroy it.', 'तपाईंको परिवारलाई यस ठाउँबाट बाहिर लैजानुहोस्। परमप्रभुले हामीलाई यसलाई नष्ट गर्न पठाउनुभएको छ।', 'The angels', 'दूतहरू'],
    ['Lot\'s sons-in-law thought he was joking. At dawn he still lingered, so the angels took them by the hand and led them out.', 'लोतका ज्वाइँहरूले उनले ठट्टा गरेको ठाने। बिहान हुँदा पनि उनी ढिलो गर्दै थिए, त्यसैले दूतहरूले तिनीहरूको हात समातेर बाहिर लगे।'],
    ['visitor1', 'Run for your lives! Do not look back!', 'ज्यान बचाउन भाग्नुहोस्! पछाडि नहेर्नुहोस्!', 'The angels', 'दूतहरू'],
    ['Lot begged to flee only as far as a little town, Zoar, and it was granted him.', 'लोतले सोअर नाउँको एउटा सानो सहरसम्म मात्र भाग्न बिन्ती गरे, र उनलाई त्यो दिइयो।']]);
  scene('19:23-29', 'rocks', { light: 'dawn>dusk', wide: 1150, back: (k, t) => { for(const x of [-430, -340, -250]) { PROPS.smoke(x, 640, 1.3, t, {}); PROPS.fire(x, 655, 1 + seg(k, 0, 1), t, {}); } }, props: 'dust@-340', front: (k, t) => { const a = seg(k, 1.35, 1.7); if(a > 0){ c.globalAlpha = a; pg('#F6F2EA', [-56, 706], [-4, 706], [-10, 610], [-20, 574], [-40, 574], [-50, 612]); pg('rgba(190,186,200,.55)', [-30, 706], [-4, 706], [-10, 610], [-20, 574], [-28, 574]); c.globalAlpha = 1; } }, cast: 'lot@180,mv=0>2:330 girl@120,s=.95,mv=0>2:270 girl@80,id=g2,s=.9,cloth=#C8A0D0,mv=0>2:220 woman2@-30,out=1.5 abraham@60,in=2.1,sad' }, [
    ['As the sun rose the LORD rained fire and sulphur on Sodom and Gomorrah, and overthrew the cities and the whole plain.', 'घाम उदाउँदा परमप्रभुले सदोम र गमोरामाथि आगो र गन्धक बर्साउनुभयो, र ती सहर र सारा मैदानलाई नष्ट गर्नुभयो।'],
    ['But Lot\'s wife looked back, and she became a pillar of salt.', 'तर लोतकी पत्नीले पछाडि फर्केर हेरिन्, र उनी नुनको खामो भइन्।'],
    ['Early that morning Abraham looked toward the plain, and the smoke went up like the smoke of a furnace. God had remembered Abraham, and brought Lot out.', 'त्यस बिहान सबेरै अब्राहामले मैदानतिर हेरे, र भट्टीको धूवाँझैँ धूवाँ माथि उठिरहेको थियो। परमेश्वरले अब्राहामको सम्झना गर्नुभयो, र लोतलाई बाहिर निकाल्नुभयो।'], .5]);
  scene('19:30-38', 'cave', { light: 'night>night', cast: 'lot@-60,sit,sad woman1@60,sad woman3@130,sad' }, [
    ['Lot was afraid, and lived in a cave with his two daughters. They thought no man was left on earth. They made their father drunk, and both had children by him while he knew nothing.', 'लोत डराए, र आफ्ना दुई छोरीसँग एउटा ओडारमा बसे। तिनीहरूले पृथ्वीमा कुनै पुरुष बाँकी छैन भन्ने ठाने। तिनीहरूले आफ्ना बाबुलाई मात्न लाए, र उनलाई थाहै नहुने गरी दुवैले उनीबाट सन्तान जन्माए।'],
    ['Their sons were Moab and Ben-Ammi, and from them came the Moabites and the Ammonites.', 'तिनीहरूका छोराहरू मोआब र बेन-अम्मी थिए, र तिनीहरूबाट मोआबी र अम्मोनीहरू आए।']]);
  scene('20:1-18', 'hall', { light: 'night>day', props: 'throne@200', cast: 'abimelech@120,sad,mad=0 sarah@-10,in=1.1 abraham@-90,in=1.9,nod' }, [
    ['Abraham moved to Gerar, and again he said that Sarah was his sister. So King Abimelech sent for her. But God came to him in a dream.', 'अब्राहाम गरारमा सरे, र फेरि सारालाई आफ्नी बहिनी भने। त्यसैले राजा अबीमेलेकले उनलाई झिकाए। तर परमेश्वर सपनामा तिनीकहाँ आउनुभयो।'],
    ['god', 'The woman you have taken is another man\'s wife. I have kept you from touching her. Give her back.', 'तैँले ल्याएकी स्त्री अर्काकी पत्नी हो। मैले नै तँलाई त्यसलाई छुनबाट रोकेको हुँ। त्यसलाई फिर्ता दे।'],
    ['abraham', 'I thought there was no fear of God here, and that I would be killed. She is truly my sister, my father\'s daughter but not my mother\'s.', 'यहाँ परमेश्वरको डर छैन, र म मारिनेछु भन्ने मैले ठानेँ। उनी साँच्चै मेरी बहिनी हुन्, मेरा बाबुकी छोरी तर मेरी आमाकी होइनन्।'],
    ['Abimelech gave Sarah back, with sheep, cattle, servants and silver. Abraham prayed, and God healed Abimelech\'s house.', 'अबीमेलेकले भेडा, गाईबस्तु, नोकरचाकर र चाँदीसहित सारालाई फिर्ता दिए। अब्राहामले प्रार्थना गरे, र परमेश्वरले अबीमेलेकको घरानालाई निको पार्नुभयो।'], .6]);
});

part('Isaac', 'इसहाक', () => {
  scene('21:1-8', 'tents', { light: 'day>day', props: 'bread@200,y=660 table@200,in=2', cast: 'abraham@-60 sarah@30,holds=baby:1,nod,out=2 sarah@60,id=s2,in=2 isaacb@110,in=2,s=.6 woman1@-170,in=2,up man3@-230,in=2,up' }, [
    ['The LORD kept his word. Sarah had a son in Abraham\'s old age, and they named him Isaac, which means he laughs. Abraham was a hundred years old.', 'परमप्रभुले आफ्नो वचन पूरा गर्नुभयो। अब्राहामको वृद्धावस्थामा साराले एउटा छोरा जन्माइन्, र तिनीहरूले त्यसको नाउँ इसहाक राखे, जसको अर्थ ऊ हाँस्छ हो। अब्राहाम सय वर्षका थिए।'],
    ['sarah', 'God has made me laugh. Everyone who hears it will laugh with me!', 'परमेश्वरले मलाई हाँस्न लगाउनुभएको छ। यो सुन्ने सबै मसँगै हाँस्नेछन्!'],
    ['The child grew, and on the day he was weaned Abraham gave a great feast.', 'बालक हुर्क्यो, र दूध छुटाएको दिन अब्राहामले ठूलो भोज दिए।']]);
  scene('21:9-14', 'tents', { light: 'dusk>dawn', cast: 'sarah@-120,mad,out=1.9 abraham@-20,sad hagar@80,in=1.9,sad,mv=2.2>3.8:330 ishmael@140,in=1.9,mv=2.2>3.8:400' }, [
    ['sarah', 'That boy is mocking my son. Send him away, and his mother! He will not share what is Isaac\'s.', 'त्यो केटोले मेरो छोरोलाई गिज्याउँछ। त्यसलाई र त्यसकी आमालाई निकालिदिनुहोस्! इसहाकको हकमा त्यसको भाग हुनेछैन।'],
    ['god', 'Do not grieve over the boy. I will make a nation of him too, because he is your child.', 'केटोको कारण दुःखी नहो। म त्यसलाई पनि एउटा जाति बनाउनेछु, किनकि ऊ तेरै सन्तान हो।'],
    ['Early in the morning Abraham gave Hagar bread and a skin of water, and sent her away with the boy.', 'बिहान सबेरै अब्राहामले हागारलाई रोटी र एक मशक पानी दिए, र केटोसँगै उनलाई पठाइदिए।']]);
  scene('21:15-21', 'wild', { light: 'noon>gold', props: 'bush@170,s=1.1 well@-10,in=2.1,s=.9 light@-10,in=1,s=1.2', cast: 'hagar@-150,sit,sad,out=2 ishmael@170,sit,sad,out=2 hagar@-90,id=h2,in=2 ishmael@70,id=i2,in=2,out=3 man5@90,in=3' }, [
    ['The water ran out. Hagar laid the boy under a bush, sat down far off, and wept. "Let me not see the child die."', 'पानी सकियो। हागारले केटोलाई एउटा झाडीमुनि राखिन्, टाढा गएर बसिन्, र रोइन्। "बालक मरेको मैले देख्न नपरोस्।"'],
    ['angel', 'Hagar, do not be afraid. God has heard the boy\'s voice. Get up, and hold his hand.', 'हागार, नडराऊ। परमेश्वरले केटोको आवाज सुन्नुभएको छ। उठ, र उसको हात समात।'],
    ['God opened her eyes, and she saw a well. She filled the skin, and gave the boy a drink.', 'परमेश्वरले उनका आँखा खोलिदिनुभयो, र उनले एउटा इनार देखिन्। उनले मशक भरिन्, र केटोलाई पानी खुवाइन्।'],
    ['God was with him. He grew up in the wilderness of Paran and became an archer, and his mother found him a wife from Egypt.', 'परमेश्वर उसको साथमा हुनुहुन्थ्यो। ऊ पारानको उजाड-स्थानमा हुर्क्यो, र धनुर्धारी भयो, र उसकी आमाले मिश्रबाट उसलाई एउटी पत्नी ल्याइदिइन्।']]);
  scene('21:22-34', 'hills', { light: 'day>gold', props: 'well@0,s=1 lamb@130,n=7,y=712 tree@330,in=1.6,s=1.1', cast: 'abraham@-120 abimelech@180,nod captain@260' }, [
    ['Abimelech came with Phicol, the captain of his army, and asked Abraham to swear to be his friend. "God is with you in all that you do," he said.', 'अबीमेलेक आफ्ना सेनापति पीकोलसँग आए, र अब्राहामलाई मित्र हुने शपथ खान भने। "तपाईंले गर्ने सबै कुरामा परमेश्वर तपाईंसँग हुनुहुन्छ," तिनले भने।'],
    ['They had quarrelled over a well. Abraham gave seven lambs as a witness that it was his, and they made peace. So it was called Beersheba, the well of the oath.', 'एउटा इनारको विषयमा झगडा भएको थियो। त्यो आफ्नै हो भन्ने साक्षीको रूपमा अब्राहामले सात पाठी दिए, र तिनीहरूले मेल गरे। त्यसैले त्यसको नाउँ बेर्शेबा राखियो, अर्थात् शपथको इनार।'],
    ['Abraham planted a tamarisk tree there, and called on the name of the LORD, the everlasting God.', 'अब्राहामले त्यहाँ एउटा झ्याउको रुख रोपे, र अनन्त परमेश्वर परमप्रभुको नाउँ पुकारे।']]);
  scene('22:1-5', 'tents', { light: 'night>dawn', props: 'donkey@180,in=1.4', cast: 'abraham@-30,sad,bow=0 isaacb@90,in=1.4 servant@260,in=1.5' }, [
    ['lord', 'Abraham! Take your son, your only son Isaac, whom you love, and offer him to me on a mountain that I will show you.', 'अब्राहाम! तेरो छोरो, तेरो एकमात्र छोरो इसहाक, जसलाई तँ प्रेम गर्छस्, त्यसलाई ले, र म तँलाई देखाउने एउटा पर्वतमा मलाई चढा।'],
    ['Abraham rose early, saddled his donkey, split the wood, and set out with Isaac and two young men. On the third day he saw the place far off.', 'अब्राहाम बिहान सबेरै उठे, गधामा काठी कसे, दाउरा चिरे, र इसहाक र दुई जना जवानलाई लिएर हिँडे। तेस्रो दिनमा उनले टाढैबाट त्यो ठाउँ देखे।']]);
  scene('22:6-14', 'mountain', { light: 'dawn>gold', props: 'altar@130,s=.9,wood=1,in=1.8 bush@330,s=1 ram@320,in=3.9 light@0,in=3,s=1.4', cast: 'isaacb@-60,mv=0>1.7:30 abraham@-150,mv=0>1.7:-50,sad angel@-240,fly,in=3,y=560' }, [
    ['isaacb', 'Father, here is the fire, and here is the wood. But where is the lamb?', 'बुबा, आगो र दाउरा यहाँ छन्। तर थुमा कहाँ छ?'],
    ['abraham', 'God himself will provide the lamb, my son.', 'मेरो छोरो, परमेश्वर आफैँले थुमा जुटाउनुहुनेछ।'],
    ['They walked on together. Abraham built an altar, laid the wood, and bound his son. He reached out his hand for the knife.', 'तिनीहरू दुवै सँगै गए। अब्राहामले वेदी बनाए, दाउरा मिलाए, र आफ्नो छोरोलाई बाँधे। उनले छुरीतिर हात पसारे।'],
    ['angel', 'Abraham, Abraham! Do not lay your hand on the boy. Now I know that you fear God.', 'अब्राहाम, अब्राहाम! केटोमाथि हात नलगाऊ। अब म जान्दछु, तिमी परमेश्वरको भय मान्छौ।'],
    ['He looked up, and saw a ram caught by its horns in a bush. He offered it in place of his son, and named that place The LORD Will Provide.', 'उनले हेर्दा झाडीमा सिङ अल्झेको एउटा भेडा देखे। उनले आफ्नो छोरोको सट्टा त्यसैलाई चढाए, र त्यस ठाउँको नाउँ "परमप्रभुले जुटाउनुहुन्छ" राखे।']]);
  scene('22:15-24', 'mountain', { light: 'gold>night', back: (k, t) => starry(t, 90, seg(k, .6, 1.4)), cast: 'abraham@-30,up isaacb@50' }, [
    ['lord', 'Because you have not kept back your only son, I will surely bless you. Your children will be as many as the stars of the sky and the sand on the shore.', 'तैँले आफ्नो एकमात्र छोरोलाई पनि नरोकेकोले म निश्चय तँलाई आशिष् दिनेछु। तेरा सन्तान आकाशका तारा र समुद्र किनारका बालुवाझैँ असङ्ख्य हुनेछन्।'],
    ['They went home to Beersheba. News came that Abraham\'s brother Nahor had twelve sons, and a granddaughter named Rebekah.', 'तिनीहरू बेर्शेबामा घर फर्के। अब्राहामका भाइ नाहोरका बाह्र छोरा र रिबेका नाउँकी एउटी नातिनी भएको खबर आयो।'], .6]);
});

part('A wife for Isaac', 'इसहाकको विवाह', () => {
  scene('23:1-20', 'rocks', { light: 'dusk>day', props: 'tomb@220,open=1,s=1.1 oak@-330,s=1.2', cast: 'abraham@-40,sad man4@90,in=.9,nod man1@160,in=.9 man6@-170,in=.9' }, [
    ['Sarah died at Hebron. She was a hundred and twenty-seven years old. Abraham mourned and wept for her.', 'सारा हेब्रोनमा मरिन्। उनी एक सय सत्ताईस वर्षकी थिइन्। अब्राहामले उनको निम्ति शोक र विलाप गरे।'],
    ['abraham', 'I am a stranger among you. Sell me a place to bury my dead. Let Ephron sell me the cave of Machpelah, at its full price.', 'म तपाईंहरूका बीचमा परदेशी हुँ। मेरो लाश गाड्न मलाई एउटा ठाउँ बेच्नुहोस्। एप्रोनले मलाई मक्पेलाको ओडार पूरै दाममा बेचून्।'],
    ['Ephron the Hittite offered it as a gift, but Abraham weighed out four hundred shekels of silver before them all. So the field and its cave became his, and there he buried Sarah.', 'हित्ती एप्रोनले त्यो सित्तैमा दिन्छु भने, तर अब्राहामले सबैको सामु चार सय शेकेल चाँदी जोखेर दिए। यसरी त्यो खेत र ओडार उनको भयो, र उनले सारालाई त्यहीँ गाडे।']]);
  scene('24:1-9', 'tentin', { light: 'dusk>dusk', cast: 'abraham@-60,sit asker@70,nod' }, [
    ['abraham', 'Do not take a wife for my son from the Canaanites. Go to my own country, to my family, and find her there.', 'मेरो छोरोको निम्ति कनानीहरूबाट पत्नी नल्याऊ। मेरो आफ्नै देशमा, मेरा आफन्तकहाँ जाऊ, र त्यहाँ उनलाई खोज।'],
    ['asker', 'What if she will not come back with me? Shall I take your son there?', 'उनी मसँग आउन मानिनन् भने नि? के म तपाईंको छोरोलाई त्यहाँ लैजाऊँ?'],
    ['abraham', 'No, never take him back there. God will send his angel ahead of you. If she will not come, you are free of this oath.', 'होइन, उसलाई त्यहाँ कहिल्यै नलैजाऊ। परमेश्वरले तिम्रो अघि आफ्ना दूत पठाउनुहुनेछ। उनी आउन मानिनन् भने तिमी यस शपथबाट मुक्त हुनेछौ।']]);
  scene('24:10-14', 'town', { light: 'gold>dusk', props: 'camel@-330,n=3,s=.9 well@60,s=1.1', cast: 'asker@-60,pray' }, [
    ['The servant took ten camels and fine gifts, and came to the city of Nahor at evening, when the women go out to draw water.', 'सेवकले दस ऊँट र असल उपहारहरू लिए, र स्त्रीहरू पानी भर्न निस्कने साँझको बेलामा नाहोरको सहरमा आइपुगे।'],
    ['asker', 'LORD, show kindness to my master. Let the girl who says, "Drink, and I will water your camels too," be the one you have chosen.', 'हे परमप्रभु, मेरा मालिकमाथि दया देखाउनुहोस्। जुन केटीले "पिउनुहोस्, म तपाईंका ऊँटलाई पनि पानी खुवाउँछु" भन्छे, तपाईंले चुन्नुभएकी त्यही होस्।']]);
  scene('24:15-28', 'town', { light: 'dusk>dusk', props: 'camel@-330,n=3,s=.9 well@60,s=1.1 gold@-90,in=3,s=.4,y=716', cast: 'asker@-70,bow=0 rebekah@200,mv=0>.9:130,holds=jar:.7' }, [
    ['Before he had finished praying, Rebekah came out with her jar on her shoulder.', 'उनले प्रार्थना सिध्याउन नपाउँदै रिबेका काँधमा गाग्रो राखेर आइन्।'],
    ['asker', 'Please, give me a little water from your jar.', 'कृपया, तपाईंको गाग्रोबाट मलाई अलिकता पानी दिनुहोस्।'],
    ['rebekah', 'Drink, my lord. And I will draw water for your camels too, until they have had enough.', 'पिउनुहोस्, हजुर। अनि म तपाईंका ऊँटहरूलाई पनि नअघाउन्जेल पानी भरिदिन्छु।'],
    ['He gave her a gold ring and two bracelets, and asked whose daughter she was. She was the granddaughter of Abraham\'s own brother! He bowed low and thanked the LORD.', 'उनले तिनलाई सुनको मुन्द्री र दुई बाला दिए, र कसकी छोरी हौ भनी सोधे। तिनी अब्राहामकै भाइकी नातिनी थिइन्! उनले निहुरिएर परमप्रभुलाई धन्यवाद दिए।']]);
  scene('24:29-61', 'room', { light: 'dusk>dawn', props: 'table@30,out=2 gold@-150,in=1.9,s=.6,y=716', cast: 'laban@110 old@180 asker@-80 rebekah@240,in=1.8 oldwoman@300,in=1.9' }, [
    ['Her brother Laban ran out to bring him in. But the servant would not eat until he had told them everything.', 'तिनका दाजु लाबान उनलाई भित्र ल्याउन दौडे। तर सबै कुरा नभनी सेवकले केही खाएनन्।'],
    ['laban', 'This comes from the LORD. Here is Rebekah. Take her, and let her be the wife of your master\'s son.', 'यो परमप्रभुबाट आएको हो। रिबेका यहीँ छिन्। तिनलाई लैजानुहोस्, र तिनी तपाईंका मालिकका छोराकी पत्नी होऊन्।'],
    ['In the morning her mother and brother asked for ten more days. They called Rebekah. "Will you go with this man?"', 'बिहान तिनकी आमा र दाजुले अझ दस दिन मागे। तिनीहरूले रिबेकालाई बोलाए। "के तिमी यी मानिससँग जान्छ्यौ?"'],
    ['rebekah', 'I will go.', 'म जान्छु।'],
    ['So they blessed her, and she rode away with her nurse and her maids.', 'त्यसैले तिनीहरूले तिनलाई आशिष् दिए, र तिनी आफ्नी धाई र दासीहरूसँग ऊँटमा चढेर गइन्।']]);
  scene('24:62-67', 'field', { light: 'gold>dusk', props: 'camel@330,n=2,mv=0>1.4:240,s=.95 tent@-360,s=.9', cast: 'isaac@-150,mv=.4>2.4:-20 rebekah@200,in=.9,mv=1>2.4:60 asker@270,in=.9' }, [
    ['Isaac was out walking in the field at evening, and he looked up and saw camels coming.', 'इसहाक साँझमा खेतमा टहलिन निस्केका थिए, र आँखा उठाएर हेर्दा ऊँटहरू आइरहेका देखे।'],
    ['Rebekah got down from her camel, and covered her face with her veil.', 'रिबेका ऊँटबाट ओर्लिन्, र घुम्टोले आफ्नो मुख ढाकिन्।'],
    ['He brought her into his mother\'s tent, and she became his wife, and he loved her. So Isaac was comforted after his mother\'s death.', 'उनले तिनलाई आफ्नी आमाको पालमा ल्याए, र तिनी उनकी पत्नी भइन्, र उनले तिनलाई प्रेम गरे। यसरी आमाको मृत्युपछि इसहाकले सान्त्वना पाए।'], .7]);
});

part('The twins', 'जुम्ल्याहा', () => {
  scene('25:1-18', 'rocks', { light: 'day>dusk', props: 'tomb@220,open=1,s=1.1', cast: 'abraham@-40,out=1 boy@30,out=1 boy@80,out=1,id=b2,s=.6 isaac@-50,in=1.05,sad man5@60,in=1.05,sad' }, [
    ['Abraham took another wife, Keturah, and had six more sons. He gave them gifts and sent them east, but all he owned he left to Isaac.', 'अब्राहामले कतूरा नाउँकी अर्की पत्नी ल्याए, र उनका अझ छ छोरा भए। उनले तिनीहरूलाई उपहार दिएर पूर्वतिर पठाए, तर आफूसँग भएको सबै थोक इसहाकलाई दिए।'],
    ['He died at a hundred and seventy-five, old and full of years. His sons Isaac and Ishmael buried him together, beside Sarah.', 'उनी एक सय पचहत्तर वर्षको पाको उमेरमा मरे। उनका छोराहरू इसहाक र इश्माएलले उनलाई साराको छेउमा सँगै गाडे।'],
    ['Ishmael had twelve sons, princes of twelve tribes. He lived a hundred and thirty-seven years.', 'इश्माएलका बाह्र छोरा थिए, बाह्र कुलका शासकहरू। उनी एक सय सैँतीस वर्ष बाँचे।']]);
  scene('25:19-28', 'tents', { light: 'dawn>day', props: 'light@0,out=1.3,s=1.1 deer@380,in=2,s=.8', cast: 'rebekah@0,pray,out=2 isaac@-80,out=2 rebekah@60,id=r2,in=2 jacob@130,in=2 isaac@-60,id=i2,in=2 esau@-150,in=2' }, [
    ['Isaac prayed for Rebekah, because she had no child, and she conceived. But the children struggled inside her, and she asked the LORD why.', 'रिबेका निस्सन्तान भएकीले इसहाकले उनको निम्ति प्रार्थना गरे, र उनी गर्भवती भइन्। तर बालकहरू उनको गर्भमा एकआपसमा लडे, र उनले परमप्रभुलाई किन भनी सोधिन्।'],
    ['lord', 'Two nations are in your womb. One will be stronger than the other, and the older will serve the younger.', 'तेरो गर्भमा दुई जाति छन्। एउटा अर्कोभन्दा बलियो हुनेछ, र जेठोले कान्छोको सेवा गर्नेछ।'],
    ['The first came out red and hairy: Esau. His brother came after, holding his heel: Jacob. Esau was a hunter, and Isaac loved him. Jacob was quiet, and stayed among the tents, and Rebekah loved him.', 'पहिलो रातो र रौँले ढाकिएको निस्क्यो: एसाव। उसको भाइ कुर्कुच्चा समातेर निस्क्यो: याकूब। एसाव सिकारी थिए, र इसहाकले उनलाई प्रेम गर्थे। याकूब शान्त थिए, र पालमै बस्थे, र रिबेकाले उनलाई प्रेम गर्थिन्।']]);
  scene('25:29-34', 'tents', { light: 'dusk>dusk', props: 'fire@90,s=.5 jar@90,y=694,s=.6 bread@30,y=718', cast: 'jacob@150 esau@-50,sad' }, [
    ['esau', 'I am starving. Give me some of that red stew!', 'म भोकले मर्न लागेँ। मलाई त्यो रातो तिहुन देऊ!'],
    ['jacob', 'First sell me your birthright.', 'पहिले मलाई तिम्रो ज्येष्ठ-अधिकार बेच।'],
    ['esau', 'I am about to die. What good is a birthright to me?', 'म मर्नै लागेँ। ज्येष्ठ-अधिकारले मलाई के फाइदा?'],
    ['He swore it, and ate, and drank, and went his way. So little did Esau value his birthright.', 'उनले शपथ खाए, खाए र पिए, र आफ्नो बाटो लागे। एसावले आफ्नो ज्येष्ठ-अधिकारलाई यति तुच्छ ठाने।']]);
  scene('26:1-35', 'hills', { light: 'day>gold', props: 'well@60,s=1.1 wheat@-330,n=18 sheep@330,n=4', cast: 'isaac@-40 rebekah@-120 abimelech@170,in=1,out=3 servant@130,in=2.9 man5@250,in=1.9,out=3,mad esau@300,in=4' }, [
    ['When famine came the LORD told Isaac to stay, and promised him all that he had promised Abraham.', 'अनिकाल पर्दा परमप्रभुले इसहाकलाई त्यहीँ बस्न भन्नुभयो, र अब्राहामसँग गर्नुभएको सबै प्रतिज्ञा उनलाई पनि गर्नुभयो।'],
    ['In Gerar he too called his wife his sister, until King Abimelech saw them together, and warned his people not to touch her.', 'गरारमा उनले पनि आफ्नी पत्नीलाई बहिनी भने, तर राजा अबीमेलेकले तिनीहरूलाई सँगै देखे, र आफ्ना मानिसहरूलाई उनलाई नछुनू भनी चेताउनी दिए।'],
    ['Isaac grew so rich that the Philistines envied him. They stopped up his father\'s wells, and quarrelled over every new one he dug.', 'इसहाक यति धनी भए कि पलिश्तीहरूले उनको डाह गरे। तिनीहरूले उनका बाबुका इनारहरू पुरिदिए, र उनले खनेका हरेक नयाँ इनारको निम्ति झगडा गरे।'],
    ['Each time he moved on, until he dug one that no one fought over. He called it Rehoboth, room at last. And there Abimelech came to make peace.', 'हरेक पटक उनी अगाडि बढे, र अन्तमा कसैले झगडा नगरेको एउटा इनार खने। उनले त्यसको नाउँ रहोबोत, अर्थात् ठाउँ, राखे। पछि अबीमेलेक मेल गर्न आए।'],
    ['Esau married two Hittite women, and they brought Isaac and Rebekah much sorrow.', 'एसावले दुई हित्ती स्त्रीसित विवाह गरे, र तिनीहरूले इसहाक र रिबेकालाई धेरै दुःख दिए।']]);
  scene('27:1-17', 'tentin', { light: 'day>day', cast: 'isaacold@-110,sit,out=1.1 esau@0,out=1.1 rebekah@-30,in=1.15 jacob@60,in=1.15' }, [
    ['isaacold', 'I am old, and my eyes are dim. Hunt some game, and cook me the food I love, and I will bless you before I die.', 'म वृद्ध भएँ, र मेरा आँखा धमिला भए। सिकार मारेर मलाई मन पर्ने खाना पकाइदे, र मर्नुअघि म तँलाई आशिष् दिनेछु।'],
    ['rebekah', 'Jacob, your father is going to bless Esau. Bring me two young goats. You will take him the food, and he will bless you instead.', 'याकूब, तेरा बाबुले एसावलाई आशिष् दिन लाग्नुभएको छ। मलाई बाख्राका दुई पाठा ल्याइदे। तैँले खाना लैजा, र उहाँले उसको सट्टा तँलाई आशिष् दिनुहुनेछ।'],
    ['jacob', 'But Esau is hairy, and my skin is smooth. If he touches me, I will bring down a curse.', 'तर एसाव रौँ भएको मानिस हो, र मेरो छाला चिल्लो छ। उहाँले मलाई छाम्नुभयो भने ममाथि श्राप पर्नेछ।'],
    ['She dressed him in Esau\'s clothes, and covered his hands and neck with goatskin.', 'उनले याकूबलाई एसावका लुगा लगाइदिइन्, र उनका हात र घाँटी पाठाको छालाले ढाकिदिइन्।']]);
  scene('27:18-29', 'tentin', { light: 'day>day', props: 'bread@-40,y=716,s=.8', cast: 'isaacold@-90,sit jacob@40,kneel,id=jacob,mantle=#6A4428' }, [
    ['isaacold', 'Who are you, my son?', 'तँ को होस्, मेरो छोरो?'],
    ['jacob', 'I am Esau, your firstborn.', 'म तपाईंको जेठो छोरो एसाव हुँ।'],
    ['isaacold', 'The voice is Jacob\'s voice, but the hands are the hands of Esau.', 'आवाज त याकूबको हो, तर हात एसावका हातजस्तै छन्।'],
    ['He ate, and kissed him, and smelled the field on his clothes, and blessed him. "May nations bow down to you. Be lord over your brothers."', 'उनले खाए, उनलाई चुम्बन गरे, लुगामा खेतको बास्ना सुँघे, र आशिष् दिए। "जातिहरू तँसामु निहुरून्। तँ आफ्ना दाजुभाइको मालिक होस्।"']]);
  scene('27:30-46', 'tentin', { light: 'dusk>dark', cast: 'isaacold@-90,sit,sad esau@50,kneel,sad,out=3 rebekah@-10,in=3.05 jacob@80,in=3.05,sad' }, [
    ['Jacob had hardly gone out when Esau came in from his hunt, with his own dish of food. Isaac trembled. "Who was it, then, that I blessed?"', 'याकूब निस्केका मात्र थिए, एसाव सिकारबाट आफ्नै खाना लिएर आइपुगे। इसहाक थरथर काँपे। "त्यसो भए मैले आशिष् दिएको त्यो को थियो?"'],
    ['esau', 'Bless me too, my father! Have you only one blessing?', 'मलाई पनि आशिष् दिनुहोस्, बुबा! के तपाईंसँग एउटै मात्र आशिष् छ?'],
    ['Esau lifted up his voice and wept. His father said he would live by the sword and serve his brother, until he broke free. And Esau planned to kill Jacob.', 'एसाव डाँको छोडेर रोए। उनका बाबुले उनी तरवारले बाँच्नेछन् र मुक्त नहुन्जेल भाइको सेवा गर्नेछन् भने। अनि एसावले याकूबलाई मार्ने विचार गरे।'],
    ['rebekah', 'Your brother means to kill you. Flee to my brother Laban in Haran, until his anger has passed.', 'तेरो दाजुले तँलाई मार्न खोज्दै छ। उसको रिस नमरुन्जेल हारानमा मेरा दाजु लाबानकहाँ भाग्।'], .6]);
});

part('The ladder and Laban', 'भर्‍याङ र लाबान', () => {
  scene('28:1-9', 'tents', { light: 'dawn>day', cast: 'isaacold@-90 rebekah@-160,sad jacob@20,mv=.9>2:330 esau@-280,in=1.2' }, [
    ['Isaac called Jacob and blessed him, and told him to find a wife among Laban\'s daughters, not among the Canaanites.', 'इसहाकले याकूबलाई बोलाएर आशिष् दिए, र कनानीहरूबाट होइन, लाबानका छोरीहरूबाट पत्नी खोज्नू भने।'],
    ['Esau saw that his Canaanite wives displeased his father, and he also married a daughter of Ishmael.', 'आफ्ना कनानी पत्नीहरू बाबुलाई मन नपरेको एसावले देखे, र उनले इश्माएलकी छोरीसित पनि विवाह गरे।']]);
  scene('28:10-22', 'rocks', { light: 'night>dawn', wide: 1100, near: 960, props: 'ladder@120,in=.8,out=3.7 pillar@-40,in=3.9,oil=1,h=70', cast: 'jacob@-160,lie,out=3.7 jacob@-120,id=j2,in=3.8,pray angel@130,in=1,out=3.5,y=600,fly,s=.7 angel@190,id=an2,in=1.2,out=3.5,y=500,fly,s=.55' }, [
    ['Jacob stopped where the sun set. He took a stone for a pillow, and slept.', 'घाम अस्ताएको ठाउँमा याकूब रोकिए। उनले एउटा ढुङ्गालाई सिरानी बनाए, र सुते।'],
    ['He dreamed of a ladder that stood on the earth and reached to heaven, and the angels of God were going up and down on it.', 'उनले सपनामा पृथ्वीमा टेकेको र स्वर्गसम्म पुगेको एउटा भर्‍याङ देखे, र परमेश्वरका दूतहरू त्यसमा उक्लँदै र ओर्लँदै थिए।'],
    ['lord', 'I am the LORD, the God of Abraham and the God of Isaac. I will give you this land. I am with you, and will keep you wherever you go, and bring you back.', 'म परमप्रभु, अब्राहामका परमेश्वर र इसहाकका परमेश्वर हुँ। म तँलाई यो देश दिनेछु। म तँसँग छु, र तँ जहाँ गए पनि म तेरो रक्षा गर्नेछु, र तँलाई फर्काएर ल्याउनेछु।'],
    ['jacob', 'The LORD is in this place, and I did not know it! This is the house of God, the gate of heaven.', 'परमप्रभु यस ठाउँमा हुनुहुन्छ, र मलाई थाहै थिएन! यो त परमेश्वरको घर, स्वर्गको ढोका हो।'],
    ['He set up the stone as a pillar, poured oil on it, and named the place Bethel. He vowed that if God kept him, the LORD would be his God.', 'उनले त्यो ढुङ्गा खामोझैँ खडा गरे, त्यसमाथि तेल खन्याए, र त्यस ठाउँको नाउँ बेथेल राखे। परमेश्वरले रक्षा गर्नुभयो भने परमप्रभु नै मेरा परमेश्वर हुनुहुनेछ भनी उनले भाकल गरे।']]);
  scene('29:1-14', 'pasture', { light: 'day>gold', props: 'well@30,s=1.2 sheep@230,n=5,y=712,mv=0>1:150', cast: 'jacob@-70 shepherd@-200 rachel@300,mv=0>1:150,crook=1' }, [
    ['Jacob came to a well in the east, with a great stone over its mouth. While he spoke with the shepherds, Rachel came with her father Laban\'s sheep.', 'याकूब पूर्वमा एउटा इनारनिर आइपुगे, जसको मुख ठूलो ढुङ्गाले छोपिएको थियो। उनी गोठालाहरूसँग कुरा गर्दै गर्दा राहेल आफ्ना बाबु लाबानका भेडा लिएर आइन्।'],
    ['Jacob rolled the stone away by himself, and watered her sheep. Then he kissed her, and wept, and told her he was her family.', 'याकूबले एक्लै ढुङ्गा हटाए, र उनका भेडालाई पानी खुवाए। त्यसपछि उनले राहेललाई चुम्बन गरे, रोए, र आफू नातेदार हुँ भनी बताए।']]);
  scene('29:15-30', 'town', { light: 'dusk>dawn', cast: 'laban@-110 jacob@0 rachel@200,out=2.2 leah@90,in=2,hc=#FFF8EA leah@270,out=1.9,id=l0 rachel@160,id=r3,in=3.9' }, [
    ['jacob', 'I will work for you seven years for Rachel, your younger daughter.', 'तपाईंकी कान्छी छोरी राहेलको निम्ति म तपाईंको सात वर्ष सेवा गर्नेछु।'],
    ['The seven years seemed to him only a few days, because he loved her.', 'उनलाई प्रेम गरेकाले ती सात वर्ष उनलाई केही दिनझैँ मात्र लागे।'],
    ['But on the wedding night Laban brought his older daughter, Leah, to him. In the morning Jacob saw that it was Leah!', 'तर विवाहको रात लाबानले आफ्नी जेठी छोरी लेआलाई उनीकहाँ ल्याए। बिहान याकूबले देखे, त्यो त लेआ पो थिइन्!'],
    ['laban', 'It is not our custom to give the younger before the older. Finish this week, and you shall have Rachel too, for seven more years of work.', 'जेठीभन्दा अघि कान्छी दिने हाम्रो चलन छैन। यो सप्ताह पूरा गर, र अझ सात वर्षको सेवाको सट्टा तिमीलाई राहेल पनि दिनेछु।'],
    ['So Jacob married Rachel as well. He loved her more than Leah, and he worked another seven years.', 'यसरी याकूबले राहेललाई पनि विवाह गरे। उनले लेआभन्दा राहेललाई धेरै प्रेम गरे, र अर्को सात वर्ष सेवा गरे।']]);
  scene('29:31-35,30:1-24', 'tents', { light: 'day>gold', cast: 'leah@-90,holds=baby:1 rachel@110,sad,out=3.9 boy@-150,in=.4,s=.75 boy@-190,id=b2,in=.5,s=.65,cloth=#A8C8A0 boy@-230,id=b3,in=.6,s=.55,cloth=#C8A0A0 maid@190,in=1.1,out=3.9 girl@-40,in=2.9,s=.6 rachel@110,id=r2,in=3.9,holds=baby:1 jacob@20,in=3.9' }, [
    ['The LORD saw that Leah was not loved, and gave her sons: Reuben, Simeon, Levi, and then Judah. "This time I will praise the LORD," she said.', 'लेआलाई प्रेम नगरिएको परमप्रभुले देख्नुभयो, र उनलाई छोराहरू दिनुभयो: रूबेन, शिमियोन, लेवी, र त्यसपछि यहूदा। "यस पाली म परमप्रभुको प्रशंसा गर्नेछु," उनले भनिन्।'],
    ['Rachel had none, and she envied her sister. She gave Jacob her maid Bilhah, who had Dan and Naphtali. Then Leah gave him her maid Zilpah, who had Gad and Asher.', 'राहेलको कुनै सन्तान थिएन, र उनले आफ्नी दिदीको डाह गरिन्। उनले याकूबलाई आफ्नी कमारी बिल्हा दिइन्, जसले दान र नप्ताली जन्माइन्। त्यसपछि लेआले आफ्नी कमारी जिल्पा दिइन्, जसले गाद र आशेर जन्माइन्।'],
    ['Once Rachel gave up her night with Jacob for some mandrakes that Leah\'s boy had found. So Leah had Issachar, and after him Zebulun, and a daughter, Dinah.', 'एक पटक लेआका छोराले भेट्टाएका दूदीफलको सट्टा राहेलले याकूबसँगको आफ्नो रात छोडिदिइन्। यसरी लेआले इस्साखार, त्यसपछि जबूलून, र दीना नाउँकी एउटी छोरी जन्माइन्।'],
    ['Then God remembered Rachel, and she had a son. She named him Joseph. "May the LORD add to me another."', 'त्यसपछि परमेश्वरले राहेलको सम्झना गर्नुभयो, र उनले एउटा छोरा जन्माइन्। उनले त्यसको नाउँ योसेफ राखिन्। "परमप्रभुले मलाई अर्को छोरो थपिदिऊन्।"']]);
  scene('30:25-43', 'pasture', { light: 'day>gold', props: 'goat@-260,n=4,y=712 sheep@260,n=5,y=712,black=1', cast: 'laban@90,nod jacob@-50' }, [
    ['jacob', 'Let me go home now. Or if I stay, let every speckled and spotted goat and every black lamb be my wages.', 'अब मलाई घर जान दिनुहोस्। वा म बसेँ भने हरेक थोप्ले र पाटे बाख्रा, र हरेक कालो थुमा मेरो ज्याला होस्।'],
    ['Laban agreed, then quietly took all such animals away.', 'लाबान राजी भए, र त्यसपछि सुटुक्क त्यस्ता सबै पशु हटाए।'],
    ['But Jacob set peeled branches before the watering troughs, and the strong animals bore spotted young. He became very rich.', 'तर याकूबले पानी खाने डुँडका सामु ताछेका हाँगा राखे, र बलिया पशुहरूले थोप्ले बच्चा जन्माए। उनी अत्यन्तै धनी भए।']]);
  scene('31:1-21', 'road', { light: 'night>dawn', props: 'camel@-60,n=3,mv=1>3.5:220,s=.9 sheep@-300,n=6,mv=1>3.5:-40', cast: 'jacob@60,mv=1>3.5:330 rachel@-30,mv=1>3.5:140 leah@-110,mv=1>3.5:60' }, [
    ['lord', 'Go back to the land of your fathers, and I will be with you.', 'तेरा पुर्खाहरूको देशमा फर्केर जा, र म तँसँग हुनेछु।'],
    ['Laban\'s face had changed toward him, and his sons were angry. So Jacob told his wives in the field that God had called him home.', 'उनीप्रति लाबानको व्यवहार बदलिएको थियो, र तिनका छोराहरू रिसाएका थिए। त्यसैले याकूबले खेतमा आफ्ना पत्नीहरूलाई परमेश्वरले घर बोलाउनुभएको कुरा बताए।'],
    ['While Laban was away shearing, they slipped off with all they had. And Rachel stole her father\'s household gods.', 'लाबान भेडाको ऊन कत्रन गएका बेला तिनीहरू आफूसँग भएका सबै थोक लिएर सुटुक्क हिँडे। अनि राहेलले आफ्ना बाबुका घरका मूर्तिहरू चोरिन्।']]);
  scene('31:22-55', 'mountain', { light: 'dusk>dawn', props: 'tent@-330,s=.9 tent@340,s=.9 stones@20,in=3,s=1 pillar@20,in=3,h=70', cast: 'laban@110,mad jacob@-60,mad rachel@-240,sit' }, [
    ['On the seventh day Laban caught up with them. But God had warned him in a dream not to harm Jacob.', 'सातौँ दिनमा लाबानले तिनीहरूलाई भेट्टाए। तर याकूबलाई हानि नगर्नू भनी परमेश्वरले सपनामा तिनलाई चेताउनी दिनुभएको थियो।'],
    ['laban', 'Why did you run away in secret, and steal my gods?', 'तिमी किन लुकेर भाग्यौ, र मेरा देवताहरू किन चोर्यौ?'],
    ['Laban searched every tent. Rachel sat on the camel\'s saddle, with the idols hidden under it, and said she could not get up. He found nothing.', 'लाबानले हरेक पाल खोजे। राहेल मूर्तिहरू लुकाएको ऊँटको काठीमाथि बसिन्, र आफू उठ्न सक्दिनँ भनिन्। तिनले केही भेट्टाएनन्।'],
    ['Jacob told him of his twenty years of hard work. So they piled up stones as a witness, and swore not to cross that place to harm each other.', 'याकूबले आफ्नो बीस वर्षको कठोर परिश्रमको कुरा सुनाए। त्यसैले तिनीहरूले साक्षीको निम्ति ढुङ्गाको थुप्रो लगाए, र एकअर्कालाई हानि गर्न त्यो ठाउँ नाघ्नेछैनौँ भनी शपथ खाए।'],
    ['laban', 'May the LORD watch between you and me, when we are out of each other\'s sight.', 'हामी एकअर्काबाट अलग हुँदा परमप्रभुले तिमी र मेरो बीचमा निगरानी राखून्।'],
    ['Early in the morning Laban kissed his daughters and his grandchildren, blessed them, and went home.', 'बिहान सबेरै लाबानले आफ्ना छोरीहरू र नातिनातिनाहरूलाई चुम्बन गरे, आशिष् दिए, र घर फर्के।'], .6]);
});

part('The wrestler', 'कुस्ती', () => {
  scene('32:1-21', 'camp', { light: 'gold>dusk', props: 'sheep@-330,n=6,mv=2>4:-600 goat@330,n=5,mv=2>4:520 angels@0,out=.9', cast: 'jacob@-40,sad=0 messenger@90,in=.9,out=2,kneel servant@150,in=2.9,mv=3>4.4:430' }, [
    ['On the road home the angels of God met Jacob. He sent messengers ahead to his brother Esau.', 'घर जाने बाटोमा परमेश्वरका दूतहरूले याकूबलाई भेटे। उनले आफ्ना दाजु एसावकहाँ अघि-अघि दूतहरू पठाए।'],
    ['messenger', 'Esau is coming to meet you, and four hundred men with him.', 'एसाव तपाईंलाई भेट्न आउँदै छन्, र उनीसँग चार सय मानिस छन्।'],
    ['jacob', 'God of my fathers, I am not worthy of all your kindness. I crossed this Jordan with only my staff. Save me from my brother, for I am afraid.', 'हे मेरा पुर्खाका परमेश्वर, तपाईंको सारा दयाको योग्य म छैनँ। मैले यो यर्दन एउटा लौरो मात्र लिएर तरेको थिएँ। मलाई मेरा दाजुबाट बचाउनुहोस्, किनकि म डराएको छु।'],
    ['He split his people into two camps, and sent on gifts for Esau: goats, sheep, camels, cattle and donkeys, herd after herd.', 'उनले आफ्ना मानिसहरूलाई दुई दलमा बाँडे, र एसावको निम्ति बाख्रा, भेडा, ऊँट, गाईबस्तु र गधाहरूको बगालपछि बगाल उपहार पठाए।']]);
  scene('32:22-32', 'river', { light: 'night>dawn', props: 'light@20,in=2.6,s=1.1', cast: 'jacob@-30,lean=.15,out=4.9 man3@50,id=angelman,cloth=#FFFDF4,mantle=#F2E8C8,aura=.5,lean=.15,dir=-1,out=4.6 jacob@-30,id=j2,in=4.9,mv=5>6:120,stick=1,lean=.08' }, [
    ['That night he sent his family across the river Jabbok, and was left alone. And a man wrestled with him until daybreak.', 'त्यस रात उनले आफ्नो परिवारलाई यब्बोक नदी पारि पठाए, र आफू एक्लै रहे। अनि एक जना मानिसले मिरमिरे उज्यालो नहोउन्जेल उनीसँग कुस्ती खेले।'],
    ['When the man could not win, he touched Jacob\'s hip, and it went out of joint.', 'जित्न नसकेपछि ती मानिसले याकूबको कम्मर छोए, र त्यो जोर्नीबाट खुस्क्यो।'],
    ['angelman', 'Let me go, for the day is breaking.', 'मलाई जान देऊ, किनकि उज्यालो हुँदै छ।', 'The man', 'मानिस'],
    ['jacob', 'I will not let you go unless you bless me.', 'मलाई आशिष् नदिएसम्म म तपाईंलाई जान दिन्नँ।'],
    ['angelman', 'Your name will no longer be Jacob, but Israel, for you have struggled with God and with men, and have won.', 'अबदेखि तिम्रो नाउँ याकूब होइन, तर इस्राएल हुनेछ, किनकि तिमीले परमेश्वर र मानिसहरूसँग सङ्घर्ष गरेर जितेका छौ।', 'The man', 'मानिस'],
    ['Jacob named the place Peniel. "I have seen God face to face, and my life was spared." And he limped away as the sun rose.', 'याकूबले त्यस ठाउँको नाउँ पनीएल राखे। "मैले परमेश्वरलाई आमने-सामने देखेँ, तैपनि मेरो प्राण बच्यो।" अनि घाम झुल्किँदा उनी खोच्याउँदै हिँडे।']]);
  scene('33:1-20', 'road', { light: 'dawn>day', props: 'crowd@430,kind=folk,n=14,out=3 altar@260,in=3.2,s=.7,fire=1', cast: 'jacob@-60,bow,out=1.1 jacob@10,id=j2,in=1.1 esau@220,mv=.4>1.2:70 leah@-230 rachel@-300 boy@-180,s=.7 josephy@-340,s=.6' }, [
    ['Jacob went ahead of his family and bowed to the ground seven times.', 'याकूब आफ्नो परिवारको अघि-अघि गए, र सात पटक भुइँसम्म निहुरिए।'],
    ['But Esau ran to meet him, and hugged him, and kissed him, and they wept.', 'तर एसाव उनलाई भेट्न दौडे, उनलाई अँगालो हाले, चुम्बन गरे, र तिनीहरू रोए।'],
    ['jacob', 'To see your face is like seeing the face of God. Please take my gift.', 'तपाईंको मुख देख्नु परमेश्वरको मुख देख्नुजस्तै हो। कृपया मेरो उपहार लिनुहोस्।'],
    ['They parted in peace. Jacob came to Shechem, bought a piece of land there, and built an altar.', 'तिनीहरू शान्तिसँग छुट्टिए। याकूब शकेममा आए, त्यहाँ एक टुक्रा जग्गा किने, र एउटा वेदी बनाए।']]);
  scene('34:1-31', 'gate', { light: 'dusk>dark', cast: 'dinah@-60,out=1,mv=0>.9:20 shechem@110,out=1 hamor@90,in=1.05,out=3 israel@-120,in=1.05,sad simeon@-50,in=1.05,mad levi@10,in=1.05,mad dinah@-190,id=d2,in=3.1,sad' }, [
    ['Dinah, Leah\'s daughter, went out to visit the women of that land. Shechem, the prince\'s son, seized her and forced her.', 'लेआकी छोरी दीना त्यस देशका स्त्रीहरूलाई भेट्न निस्किन्। त्यहाँका शासकका छोरा शकेमले उनलाई समाते, र बलात्कार गरे।'],
    ['Then he wanted to marry her, and his father Hamor came to ask. Her brothers were burning with grief and anger.', 'त्यसपछि उनले दीनालाई विवाह गर्न चाहे, र उनका बाबु हमोर माग्न आए। दीनाका दाजुहरू शोक र क्रोधले जलिरहेका थिए।'],
    ['They answered with a trick. "If every man of your town is circumcised, we will become one people." The men agreed.', 'तिनीहरूले छल गरेर जवाफ दिए। "तपाईंको सहरका हरेक पुरुषको खतना गरियो भने हामी एउटै जाति हुनेछौँ।" ती पुरुषहरू राजी भए।'],
    ['On the third day, while they were in pain, Simeon and Levi killed every man in the town, and took Dinah home. The others plundered it.', 'तेस्रो दिनमा तिनीहरू पीडामा हुँदा शिमियोन र लेवीले सहरका हरेक पुरुषलाई मारे, र दीनालाई घर ल्याए। अरूहरूले सहर लुटे।'],
    ['israel', 'You have brought trouble on me! They will gather against us and destroy us.', 'तिमीहरूले ममाथि सङ्कष्ट ल्यायौ! तिनीहरू हाम्रो विरुद्धमा जम्मा भएर हामीलाई नष्ट गर्नेछन्।'],
    ['simeon', 'Should he have treated our sister like a harlot?', 'के उसले हाम्री बहिनीलाई वेश्यालाई झैँ व्यवहार गर्नु ठिक थियो र?', 'The brothers', 'दाजुहरू']]);
  scene('35:1-15', 'rocks', { light: 'dawn>day', props: 'oak@-280,s=1.3 idol@-250,y=712,s=.4,out=1.2 altar@160,s=.8,fire=1,in=1 pillar@250,in=2,oil=1', cast: 'israel@20,pray leah@-90 rachel@-150' }, [
    ['God told Jacob to go to Bethel. He gathered all the foreign gods of his household, and buried them under the oak near Shechem.', 'परमेश्वरले याकूबलाई बेथेलमा जान भन्नुभयो। उनले आफ्नो घरानाका सबै विदेशी देवताहरू जम्मा गरे, र शकेमनजिकको फलाँटको रुखमुनि गाडे।'],
    ['There he built an altar to the God who had answered him when he was in trouble.', 'त्यहाँ उनले आफू सङ्कष्टमा हुँदा जवाफ दिनुहुने परमेश्वरको निम्ति एउटा वेदी बनाए।'],
    ['god', 'Your name is Israel. A company of nations will come from you, and kings will be among your children.', 'तेरो नाउँ इस्राएल हो। तँबाट जातिहरूको समूह निस्कनेछ, र तेरा सन्तानमा राजाहरू हुनेछन्।']]);
  scene('35:16-29,36:1-43', 'rocks', { light: 'dusk>gold', props: 'pillar@180,in=1,h=110 tomb@0,in=2,out=2.9,open=1,s=1.1', cast: 'rachel@-80,lie,out=1 israel@80,sad woman2@-160,out=1,holds=baby:1 esau@160,in=2,sad reuben@-150,in=1,out=2,sad man5@240,in=3 king@300,in=3' }, [
    ['On the road to Bethlehem Rachel gave birth, and it went hard with her. As she was dying she named her son Ben-Oni, son of my sorrow. But his father called him Benjamin.', 'बेथलेहेम जाने बाटोमा राहेलले सन्तान जन्माइन्, र उनलाई ज्यादै कष्ट भयो। मर्ने बेलामा उनले आफ्नो छोरोको नाउँ बेन-ओनी, अर्थात् मेरो शोकको छोरो, राखिन्। तर बाबुले त्यसलाई बेन्यामीन नाउँ दिए।'],
    ['Jacob set up a pillar on her grave. Near there Reuben shamed his father by sleeping with Bilhah, and Israel heard of it. Now he had twelve sons.', 'याकूबले उनको चिहानमाथि एउटा खामो खडा गरे। त्यहीँ नजिक रूबेनले बिल्हासँग सुतेर आफ्ना बाबुलाई अपमान गरे, र इस्राएलले त्यो सुने। अब उनका बाह्र छोरा थिए।'],
    ['He came home to his father Isaac at last. Isaac died at a hundred and eighty, and his sons Esau and Jacob buried him.', 'अन्तमा उनी आफ्ना बाबु इसहाककहाँ घर आइपुगे। इसहाक एक सय असी वर्षको उमेरमा मरे, र उनका छोराहरू एसाव र याकूबले उनलाई गाडे।'],
    ['Esau moved to the hill country of Seir, for the land could not hold both their herds. He is Edom, and chiefs and kings came from him, long before any king ruled in Israel.', 'एसाव सेइरको पहाडी देशमा सरे, किनकि त्यस देशले दुवैका बगाललाई धान्न सकेन। उनी नै एदोम हुन्, र इस्राएलमा कुनै राजाले राज गर्नुभन्दा धेरै अघि उनीबाट मुखिया र राजाहरू आए।'], .6]);
});

part('The coat', 'रङ्गीचङ्गी लबेदा', () => {
  scene('37:1-4', 'tents', { light: 'day>day', props: 'sheep@-330,n=4', cast: 'israel@-60 josephy@20 judah@170,mad simeon@230,mad levi@290,mad' }, [
    ['Jacob settled in Canaan. Joseph was seventeen, and he kept the flock with his brothers, and told their father of the bad things they did.', 'याकूब कनानमा बसोबास गरे। योसेफ सत्र वर्षका थिए, र आफ्ना दाजुहरूसँग बगाल चराउँथे, र उनीहरूले गरेका नराम्रा काम बाबुलाई बताउँथे।'],
    ['Israel loved Joseph more than all his other sons, and made him a coat of many colours.', 'इस्राएलले अरू सबै छोराभन्दा योसेफलाई बढी प्रेम गर्थे, र उनलाई एउटा रङ्गीचङ्गी लबेदा बनाइदिए।'],
    ['His brothers saw it, and they hated him, and could not speak one kind word to him.', 'उनका दाजुहरूले त्यो देखे, र उनलाई घृणा गरे, र उनीसँग एउटै मिठो वचन बोल्न सकेनन्।']]);
  scene('37:5-11', 'field', { light: 'gold>night', back: (k, t) => starry(t, 100, seg(k, 1.6, 2.3)), props: 'sheaf@-190,in=.1,out=1.9 sheaf@-250,out=1.9,s=.8 sheaf@-310,out=1.9,s=.8 moon@300,in=2.1,s=.6', cast: 'josephy@0,up judah@120,mad levi@180,mad israel@-100,in=2.9' }, [
    ['josephy', 'Listen to my dream! We were binding sheaves in the field. My sheaf stood up, and yours gathered round and bowed down to it.', 'मेरो सपना सुन्नुहोस्! हामी खेतमा बिटा बाँध्दै थियौँ। मेरो बिटा खडा भयो, र तपाईंहरूका बिटा वरिपरि आएर त्यसलाई निहुरिए।'],
    ['judah', 'Will you be our king, then, and rule over us?', 'त्यसो भए के तँ हाम्रो राजा भएर हामीमाथि राज गर्छस्?', 'The brothers', 'दाजुहरू'],
    ['josephy', 'I dreamed again. The sun and the moon and eleven stars were bowing down to me.', 'मैले फेरि सपना देखेँ। सूर्य, चन्द्रमा र एघार ताराले मलाई दण्डवत् गर्दै थिए।'],
    ['israel', 'Shall I and your mother and your brothers bow to the ground before you?', 'के म, तेरी आमा र तेरा दाजुहरूले तँलाई भुइँसम्म निहुरिएर दण्डवत् गर्नेछौँ?'],
    ['His brothers were jealous. But his father kept the matter in his mind.', 'उनका दाजुहरूले डाह गरे। तर उनका बाबुले त्यो कुरा मनमा राखे।']]);
  scene('37:12-24', 'hills', { light: 'day>dusk', props: 'sheep@-380,n=5 pit@130,y=704,in=1,s=1.1', cast: 'josephy@330,mv=0>1.2:40,out=3.1 judah@-90,mad simeon@-150,mad levi@-30,mad reuben@200,in=1.9,sad' }, [
    ['Jacob sent Joseph to see how his brothers were. They saw him coming from far away.', 'याकूबले योसेफलाई दाजुहरूको हालखबर बुझ्न पठाए। उनीहरूले उनलाई टाढैबाट आउँदै गरेको देखे।'],
    ['simeon', 'Here comes that dreamer. Let us kill him, and throw him into a pit, and say a wild animal ate him.', 'त्यो सपना देख्ने आउँदै छ। त्यसलाई मारेर खाडलमा फालौँ, र जङ्गली जनावरले खायो भनौँ।', 'The brothers', 'दाजुहरू'],
    ['reuben', 'Shed no blood. Throw him into this pit, but do not harm him.', 'रगत नबगाऔँ। यसलाई यस खाडलमा फाल, तर हानि नगर।'],
    ['Reuben meant to save him later. They tore off Joseph\'s coat of many colours, and threw him into the empty pit.', 'रूबेनले उनलाई पछि बचाउने विचार गरेका थिए। उनीहरूले योसेफको रङ्गीचङ्गी लबेदा खोसे, र उनलाई रित्तो खाडलमा फाले।']]);
  scene('37:25-36', 'hills', { light: 'dusk>dark', props: 'camel@330,n=3,out=2.1,mv=1>2.2:560 pit@130,y=704,s=1.1,out=2', cast: 'judah@-90 levi@-160 merchant@200,out=2.1,mv=1>2.2:460 josephs@80,in=.5,out=2.1,s=.92,mv=1>2.2:380,sad israel@90,in=2.1,sad reuben@-20,in=1.3,out=2,sad' }, [
    ['judah', 'What do we gain by killing our brother? Here come traders on their way to Egypt. Let us sell him.', 'हाम्रो भाइलाई मारेर हामीलाई के फाइदा? मिश्र जाँदै गरेका व्यापारीहरू आउँदै छन्। यसलाई बेचौँ।'],
    ['They sold Joseph for twenty pieces of silver. When Reuben came back to the pit it was empty, and he tore his clothes.', 'उनीहरूले योसेफलाई बीस टुक्रा चाँदीमा बेचे। रूबेन खाडलमा फर्कंदा त्यो रित्तो थियो, र उनले आफ्ना लुगा च्याते।'],
    ['They dipped the coat in a goat\'s blood, and took it to their father. "We found this. Is it your son\'s?"', 'उनीहरूले लबेदा बोकाको रगतमा चोपे, र बाबुकहाँ लगे। "हामीले यो भेट्टायौँ। के यो तपाईंको छोरोको हो?"'],
    ['israel', 'It is my son\'s coat! A wild animal has torn him to pieces. I will go down to the grave mourning for my son.', 'यो मेरै छोरोको लबेदा हो! जङ्गली जनावरले उसलाई टुक्रा-टुक्रा पारेछ। म मेरो छोरोको शोक गर्दै चिहानमा जानेछु।'],
    ['But in Egypt the traders sold Joseph to Potiphar, the captain of Pharaoh\'s guard.', 'तर मिश्रमा ती व्यापारीहरूले योसेफलाई फारोका अङ्गरक्षकहरूका कप्तान पोतीफरलाई बेचे।']]);
  scene('38:1-11', 'town', { light: 'day>dusk', cast: 'judah@-100 man5@40,out=1 tamar@110 man2@180,in=1,out=1.9 boy@190,in=2.1,s=.85' }, [
    ['Judah went to live among the Canaanites, and had three sons: Er, Onan and Shelah. He found a wife, Tamar, for Er. But Er was wicked, and the LORD put him to death.', 'यहूदा कनानीहरूको बीचमा बस्न गए, र उनका तीन छोरा भए: एर, ओनान र शेलह। उनले एरको निम्ति तामार नाउँकी पत्नी ल्याइदिए। तर एर दुष्ट थिए, र परमप्रभुले उनलाई मार्नुभयो।'],
    ['By custom Onan had to give her a child in his brother\'s name. He took her, but made sure she had none, and he too died.', 'चलनअनुसार ओनानले दाजुको नाउँमा तिनलाई सन्तान दिनुपर्थ्यो। उनले तिनलाई ल्याए, तर जानाजानी सन्तान हुन दिएनन्, र उनी पनि मरे।'],
    ['judah', 'Live as a widow in your father\'s house until my son Shelah grows up.', 'मेरो छोरो शेलह नहुर्केसम्म तिम्रा बाबुको घरमा विधवा भएर बस।']]);
  scene('38:12-30', 'road', { light: 'day>dusk', props: 'sheep@-380,n=4', cast: 'tamar@110,out=2,hc=#8A5A8A judah@-60 tamar@110,id=t2,in=2,out=3 tamar@70,id=t3,in=3,holds=baby:1 woman2@150,in=3,holds=baby:1' }, [
    ['Shelah grew up, but Judah did not keep his word. So Tamar covered her face and sat by the road. Judah took her for a harlot, and slept with her.', 'शेलह हुर्के, तर यहूदाले आफ्नो वचन राखेनन्। त्यसैले तामारले मुख छोपिन्, र बाटोको छेउमा बसिन्। यहूदाले तिनलाई वेश्या ठाने, र तिनीसँग सुते।'],
    ['As a pledge he left his seal, his cord and his staff. Later he was told that Tamar was with child, and he ordered her to be burned.', 'बन्धकको रूपमा उनले आफ्नो छाप, डोरी र लट्ठी छोडे। पछि तामार गर्भवती छिन् भनी उनलाई बताइयो, र उनले तिनलाई जलाउने आज्ञा दिए।'],
    ['tamar', 'The father is the man who owns these. See whose seal this is, and whose staff.', 'यी थोक जसका हुन्, ती नै बाबु हुन्। यो छाप र यो लट्ठी कसका हुन्, हेर्नुहोस्।'],
    ['Judah knew them. "She is more righteous than I am," he said. And Tamar had twins, Perez and Zerah.', 'यहूदाले ती चिने। "तिनी मभन्दा धर्मी छिन्," उनले भने। अनि तामारले पेरेस र जेरह नाउँका जुम्ल्याहा जन्माइन्।'], .6]);
});

part('Dreams in prison', 'झ्यालखानाका सपना', () => {
  scene('39:1-6', 'pharaohs', { light: 'day>day', props: 'table@220 jar@-250', cast: 'potiphar@90 josephs@-30,nod servant@-170' }, [
    ['In Potiphar\'s house the LORD was with Joseph, and everything he did went well.', 'पोतीफरको घरमा परमप्रभु योसेफको साथमा हुनुहुन्थ्यो, र उनले गरेको हरेक काम सफल भयो।'],
    ['Potiphar put him in charge of all he owned. And Joseph was strong and handsome.', 'पोतीफरले आफूसँग भएको सबै थोकको जिम्मा उनलाई दिए। योसेफ बलिया र सुन्दर थिए।']]);
  scene('39:7-20', 'pharaohs', { light: 'dusk>dusk', props: 'bed@250,s=.9', cast: 'potwife@110 josephs@-30,mv=2>2.9:-420,out=2.8 potiphar@-60,in=3,mad' }, [
    ['Day after day his master\'s wife asked him to sleep with her, and he refused.', 'दिनहुँ उनका मालिककी पत्नीले उनलाई आफूसँग सुत्न भनिन्, र उनले इन्कार गरे।'],
    ['josephs', 'My master trusts me with everything. How could I do this great wrong, and sin against God?', 'मेरा मालिकले मलाई सबै कुरामा भरोसा गर्नुहुन्छ। म कसरी यस्तो ठूलो दुष्ट काम गरेर परमेश्वरको विरुद्धमा पाप गरूँ?'],
    ['One day when the house was empty she caught him by his cloak. He left it in her hand, and ran.', 'एक दिन घर रित्तो हुँदा उनले योसेफको लुगा समातिन्। योसेफले त्यो उनकै हातमा छोडे, र भागे।'],
    ['potwife', 'That Hebrew slave came in to shame me! When I screamed he left his cloak, and ran.', 'त्यो हिब्रू दास मलाई अपमान गर्न आयो! म चिच्च्याउँदा त्यसले आफ्नो लुगा छोडेर भाग्यो।']]);
  scene('39:21-23,40:1-23', 'prison', { light: 'dark>dusk', cast: 'josephs@-60 cupbearer@70,sit,out=3.4 baker@160,sit,out=3.9 man5@-220,in=.2,out=1' }, [
    ['Potiphar threw Joseph into prison. But the LORD was with him there too, and the keeper put all the prisoners in his care.', 'पोतीफरले योसेफलाई झ्यालखानामा हाले। तर त्यहाँ पनि परमप्रभु उनको साथमा हुनुहुन्थ्यो, र झ्यालखानाका हाकिमले सबै कैदीको जिम्मा उनलाई दिए।'],
    ['cupbearer', 'I dreamed of a vine with three branches. I pressed the grapes into Pharaoh\'s cup, and gave it to him.', 'मैले तीन हाँगा भएको एउटा दाखको बोट सपनामा देखेँ। मैले दाख फारोको कचौरामा निचोरेँ, र उहाँलाई दिएँ।'],
    ['josephs', 'In three days Pharaoh will give you back your place. Remember me then, and speak of me to him. I have done nothing to be put in this pit.', 'तीन दिनभित्र फारोले तपाईंलाई आफ्नो पदमा फर्काउनुहुनेछ। त्यस बेला मलाई सम्झनुहोस्, र उहाँलाई मेरो कुरा गरिदिनुहोस्। मैले यस खाडलमा हालिनुपर्ने कुनै काम गरेको छैनँ।'],
    ['baker', 'I had three baskets of bread on my head, and the birds were eating from the top one.', 'मेरो टाउकामा रोटीका तीन डाला थिए, र माथिल्लो डालाबाट चराहरूले खाँदै थिए।'],
    ['Joseph told him the truth: in three days he would be put to death. And so it happened, on Pharaoh\'s birthday. But the cupbearer forgot Joseph.', 'योसेफले उनलाई साँचो कुरा बताए: तीन दिनमा उनलाई मृत्युदण्ड दिइनेछ। फारोको जन्मदिनमा त्यस्तै भयो। तर पियाउने मानिसले योसेफलाई बिर्से।']]);
  scene('41:1-13', 'nile', { light: 'night>day', props: 'cow@-120,n=4,s=.95,y=705 cow@200,n=4,s=.8,y=712,thin=1,col=#A89A8A,in=.8 wheat@360,n=10', cast: 'pharaoh@20,sad,in=1.9 cupbearer@110,in=2.5,bow' }, [
    ['Two full years later Pharaoh dreamed. Seven fat cows came up out of the Nile.', 'पूरा दुई वर्षपछि फारोले सपना देखे। नील नदीबाट सात मोटा गाई निस्किए।'],
    ['Seven thin, ugly cows came after them, and ate them up. Then seven thin ears of grain swallowed seven full ones.', 'तिनको पछि सात दुब्ला र कुरूप गाई आए, र तिनलाई खाए। त्यसपछि सात सुकेका अन्नका बालाले सात पोटिला बाला निले।'],
    ['No wise man in Egypt could tell him what it meant. Then the cupbearer remembered the young Hebrew in the prison.', 'मिश्रका कुनै ज्ञानीले पनि त्यसको अर्थ बताउन सकेनन्। तब पियाउने मानिसले झ्यालखानामा भएका हिब्रू जवानलाई सम्झे।']]);
  scene('41:14-45', 'pharaohs', { light: 'day>gold', props: 'throne@200 gold@-60,in=5,s=.4,y=716', cast: 'pharaoh@140 josephs@-20,out=5 josephe@-20,in=5 cupbearer@320 servant@-190' }, [
    ['pharaoh', 'I have heard that you can explain dreams.', 'तँ सपनाको अर्थ खोल्न सक्छस् भनी मैले सुनेको छु।'],
    ['josephs', 'It is not in me. God will give Pharaoh an answer.', 'त्यो ममा छैन। परमेश्वरले फारोलाई जवाफ दिनुहुनेछ।'],
    ['josephs', 'The two dreams are one. Seven years of great plenty are coming, and after them seven years of famine.', 'दुवै सपना एउटै हुन्। सात वर्ष ठूलो सहकालका आउँदै छन्, र त्यसपछि सात वर्ष अनिकालका हुनेछन्।'],
    ['josephs', 'Let Pharaoh find a wise man, and store up a fifth of the grain in the good years.', 'फारोले एक जना बुद्धिमान् मानिस खोज्नुहोस्, र असल वर्षहरूमा अन्नको पाँचौँ भाग सञ्चय गर्नुहोस्।'],
    ['pharaoh', 'Can we find anyone like this, in whom is the Spirit of God? You will rule my house. Only on the throne will I be greater than you.', 'परमेश्वरका आत्मा भएको यस्तो अर्को मानिस के हामी पाउन सक्छौँ? तँ मेरो घरानामाथि हुनेछस्। सिंहासनमा मात्र म तँभन्दा ठूलो हुनेछु।'],
    ['He gave Joseph his ring, fine linen and a gold chain, a new name, Zaphenath-Paneah, and a wife, Asenath, a priest\'s daughter.', 'उनले योसेफलाई आफ्नो औँठी, मलमलका लुगा र सुनको सिक्री दिए, सापनत-पानेह भन्ने नयाँ नाउँ दिए, र पुजारीकी छोरी आसनतसित विवाह गराइदिए।']]);
  scene('41:46-57', 'egypt', { light: 'gold>noon', props: 'wheat@-330,n=26,out=2 sheaf@220,n=3,out=2 cart@330,out=2 jar@-60,in=.9,n=3', cast: 'josephe@20 woman2@90,holds=baby:1,in=1,out=2 servant@-150', front: (k, t) => { const a = seg(k, 2, 2.4); if(a > 0){ c.globalAlpha = a; crowd(-60, 744, 18, { kind: 'folk', t, seed: 5 }); c.globalAlpha = 1; } } }, [
    ['Joseph was thirty. For seven good years he gathered grain like the sand of the sea, until no one could count it.', 'योसेफ तीस वर्षका थिए। सात असल वर्षसम्म उनले समुद्रको बालुवाझैँ अन्न जम्मा गरे, यति धेरै कि कसैले गन्न सकेन।'],
    ['He had two sons: Manasseh, for God had made him forget his troubles, and Ephraim, for God had made him fruitful in the land of his sorrow.', 'उनका दुई छोरा भए: मनश्शे, किनकि परमेश्वरले उनका सबै दुःख बिर्साइदिनुभयो, र एफ्राइम, किनकि दुःखको देशमा परमेश्वरले उनलाई फलवन्त बनाउनुभयो।'],
    ['Then the famine came over all the earth. Joseph opened the storehouses, and people came from every country to buy bread.', 'त्यसपछि सारा पृथ्वीमा अनिकाल पर्यो। योसेफले भण्डारहरू खोलिदिए, र हरेक देशबाट मानिसहरू अन्न किन्न आए।'], .6]);
});

part('The brothers come', 'दाजुहरू आए', () => {
  scene('42:1-5', 'tents', { light: 'noon>noon', props: 'dead@-330 donkey@300,n=2', cast: 'israel@-60 judah@90 reuben@150 simeon@210 benjamin@-130' }, [
    ['israel', 'Why do you stand looking at each other? There is grain in Egypt. Go down and buy some, so that we may live.', 'तिमीहरू किन एकअर्काको मुख हेरेर बस्छौ? मिश्रमा अन्न छ। तल गएर किनेर ल्याओ, ताकि हामी बाँचौँ।'],
    ['So ten of the brothers went. But he kept Benjamin at home, for fear that harm might come to him.', 'त्यसैले दस दाजुभाइ गए। तर बेन्यामीनमाथि हानि होला भन्ने डरले उनले तिनलाई घरमै राखे।']]);
  scene('42:6-24', 'pharaohs', { light: 'day>day', props: 'throne@230', cast: 'josephe@160,mad=0 judah@-50,bow,out=1 reuben@-120,bow,out=1 simeon@-190,bow,out=1 judah@-50,id=u2,in=1 reuben@-120,id=r2,in=1 simeon@-190,id=s2,in=1,out=4.2 levi@-260,in=1' }, [
    ['They bowed to the ground before the governor. Joseph knew his brothers, but they did not know him. And he remembered his dreams.', 'उनीहरूले शासकको सामु भुइँसम्म निहुरिएर दण्डवत् गरे। योसेफले आफ्ना दाजुहरूलाई चिने, तर उनीहरूले उनलाई चिनेनन्। अनि उनले आफ्ना सपना सम्झे।'],
    ['josephe', 'You are spies! You have come to see where our land is weak.', 'तिमीहरू जासुस हौ! हाम्रो देश कहाँ कमजोर छ भनी हेर्न आएका हौ।'],
    ['u2', 'No, my lord. We were twelve brothers, sons of one man in Canaan. The youngest is with our father, and one is no more.', 'होइन, हजुर। हामी कनानका एउटै मानिसका बाह्र छोरा थियौँ। कान्छो हाम्रा बुबासँग छ, र एउटा अब छैन।', 'Judah', 'यहूदा'],
    ['josephe', 'Then bring me your youngest brother. One of you stays here until you do.', 'त्यसो भए तिमीहरूको कान्छो भाइलाई मकहाँ ल्याओ। नल्याउन्जेल तिमीहरूमध्ये एक जना यहीँ रहनेछ।'],
    ['r2', 'We saw how he begged us, and we would not listen. Now his blood is asked of us.', 'उसले हामीलाई बिन्ती गरेको हामीले देख्यौँ, तर सुनेनौँ। अब उसको रगतको लेखा हामीसँग लिइँदै छ।', 'Reuben', 'रूबेन'],
    ['They did not know that Joseph understood. He turned away and wept. Then he had Simeon bound before their eyes.', 'योसेफले बुझेका छन् भन्ने उनीहरूलाई थाहा थिएन। उनी अर्कोतिर फर्केर रोए। त्यसपछि उनले उनीहरूकै आँखासामु शिमियोनलाई बाँध्न लगाए।']]);
  scene('42:25-38,43:1-15', 'tents', { light: 'dusk>dawn', props: 'donkey@300,n=3 jar@60,y=716,n=2', cast: 'israel@-80,sad judah@80 reuben@150 levi@210 benjamin@-150,mv=2.6>3.6:20' }, [
    ['On the way home they opened their sacks, and there on top of the grain lay their silver. They trembled.', 'घर जाँदै गर्दा उनीहरूले आफ्ना बोरा खोले, र अन्नमाथि उनीहरूको चाँदी थियो। उनीहरू थरथर काँपे।'],
    ['israel', 'Joseph is gone, and Simeon is gone, and now you would take Benjamin. Everything is against me!', 'योसेफ छैन, शिमियोन पनि छैन, र अब तिमीहरू बेन्यामीनलाई लैजान चाहन्छौ। सबै कुरा मेरै विरुद्धमा छ!'],
    ['judah', 'Send the boy with me. I myself will answer for him. If I do not bring him back, let me bear the blame for ever.', 'केटोलाई मसँग पठाउनुहोस्। म आफैँ उसको जमानी बस्छु। मैले उसलाई फर्काएर ल्याइनँ भने दोष सधैँ मेरै होस्।'],
    ['The grain was gone, so he let them go, with balm and honey and nuts, and twice the silver. "If I must lose my children, I must."', 'अन्न सकिएको थियो, त्यसैले बाम, मह, बदाम र दोब्बर चाँदी दिएर उनले जान दिए। "मैले आफ्ना सन्तान गुमाउनैपर्छ भने गुमाउनेछु।"']]);
  scene('43:16-34', 'pharaohs', { light: 'noon>noon', props: 'table@-90 table@170,s=.8', cast: 'josephe@210 benjamin@-30 judah@-100 reuben@-170 simeon@-240 steward@300' }, [
    ['Joseph saw Benjamin, his own mother\'s son. He hurried to his room and wept there, then washed his face and came out.', 'योसेफले आफ्नै आमाका छोरा बेन्यामीनलाई देखे। उनी हतारहतार कोठामा गएर रोए, त्यसपछि मुख धोएर बाहिर आए।'],
    ['josephe', 'Serve the food.', 'खाना पस्क।'],
    ['They were seated in order of their ages, from the oldest to the youngest, and they stared at each other. Benjamin was given five times as much as anyone else.', 'उनीहरूलाई जेठोदेखि कान्छोसम्म उमेरको क्रममा बसाइयो, र उनीहरू छक्क परेर एकअर्कालाई हेरे। बेन्यामीनलाई अरूभन्दा पाँच गुणा बढी दिइयो।']]);
  scene('44:1-17', 'road', { light: 'dawn>day', props: 'donkey@-230,n=3 cup@20,y=712,in=1.9,s=1.2', cast: 'steward@150,in=.8 benjamin@-20 judah@-90 reuben@-160', stay: 0 }, [
    ['Joseph had their sacks filled, and told his steward to hide his own silver cup in Benjamin\'s. Then he sent the man after them.', 'योसेफले उनीहरूका बोरा भर्न लगाए, र आफ्नै चाँदीको कचौरा बेन्यामीनको बोरामा लुकाउन भण्डारेलाई भने। त्यसपछि उनले त्यस मानिसलाई पछ्याउन पठाए।'],
    ['steward', 'Why have you repaid good with evil? You have stolen my lord\'s cup.', 'तिमीहरूले भलाइको बदला किन खराबी गर्यौ? तिमीहरूले मेरा मालिकको कचौरा चोर्यौ।'],
    ['He searched from the oldest to the youngest, and there it was, in Benjamin\'s sack. They tore their clothes, and turned back to the city.', 'उनले जेठोदेखि कान्छोसम्म खोजे, र त्यो बेन्यामीनको बोरामा भेटियो। उनीहरूले आफ्ना लुगा च्याते, र सहरतिर फर्के।']]);
  scene('44:18-34', 'pharaohs', { light: 'day>dusk', props: 'throne@230', cast: 'josephe@160 judah@0,id=jj,kneel,sad benjamin@-100,sad reuben@-170,bow' }, [
    ['josephe', 'The man who had the cup will be my slave. The rest of you may go home in peace.', 'कचौरा जससँग भेटियो, त्यही मेरो दास हुनेछ। बाँकी तिमीहरू शान्तिसँग घर जाओ।'],
    ['jj', 'My lord, our father is old, and his life is bound up in the boy. If he does not come home, our father will die of grief.', 'हजुर, हाम्रा बुबा वृद्ध हुनुहुन्छ, र उहाँको प्राण यही केटोमा गाँसिएको छ। ऊ घर फर्केन भने हाम्रा बुबा शोकले मर्नुहुनेछ।', 'Judah', 'यहूदा'],
    ['jj', 'I gave my word for him. Please, let me stay as your slave instead, and let the boy go home with his brothers.', 'मैले उसको जमानी बसेको छु। बिन्ती छ, उसको सट्टामा म तपाईंको दास भएर रहन्छु, र केटोलाई दाजुहरूसँग घर जान दिनुहोस्।', 'Judah', 'यहूदा']]);
  scene('45:1-28', 'pharaohs', { light: 'dusk>gold', props: 'throne@260', cast: 'josephe@130,sad,mv=3>3.5:60 judah@-60 benjamin@0 reuben@-130 simeon@-200 pharaoh@330,in=4,out=5' }, [
    ['Joseph could hold back no longer. He sent everyone else out of the room, and wept so loudly that all Egypt heard.', 'योसेफले अब आफूलाई रोक्न सकेनन्। उनले अरू सबैलाई कोठाबाट बाहिर पठाए, र यति जोडले रोए कि सारा मिश्रले सुन्यो।'],
    ['josephe', 'I am Joseph! Is my father still alive?', 'म योसेफ हुँ! के मेरा बुबा अझै जीवितै हुनुहुन्छ?'],
    ['josephe', 'Come close. I am your brother, whom you sold into Egypt. Do not be angry with yourselves. God sent me ahead of you, to save many lives.', 'नजिक आउनुहोस्। म तपाईंहरूका भाइ हुँ, जसलाई तपाईंहरूले मिश्रमा बेच्नुभयो। आफैँसँग नरिसाउनुहोस्। धेरैको प्राण बचाउन परमेश्वरले मलाई तपाईंहरूभन्दा अघि पठाउनुभयो।'],
    ['He threw his arms around Benjamin and wept, and he kissed all his brothers, and then they could talk with him.', 'उनले बेन्यामीनलाई अँगालो हालेर रोए, र आफ्ना सबै दाजुलाई चुम्बन गरे, र त्यसपछि मात्र उनीहरूले उनीसँग कुरा गर्न सके।'],
    ['Pharaoh was glad, and sent wagons to bring their father and all their families, to live on the best of the land.', 'फारो खुसी भए, र देशको सबैभन्दा असल भागमा बस्न उनीहरूका बाबु र सबै परिवारलाई ल्याउन गाडाहरू पठाए।'],
    ['They told Jacob that Joseph was alive, and ruler of Egypt. His heart stood still. Then he saw the wagons. "It is enough. I will go and see him before I die."', 'उनीहरूले योसेफ जीवितै छन्, र मिश्रका शासक छन् भनी याकूबलाई बताए। उनको मुटु थामियो। त्यसपछि उनले गाडाहरू देखे। "यति भए पुग्यो। मर्नुअघि म गएर उसलाई हेर्नेछु।"'], .6]);
});

part('Down to Egypt', 'मिश्रमा', () => {
  scene('46:1-27', 'road', { light: 'night>day', props: 'cart@180,mv=1>3:330 donkey@-330,n=3,mv=1>3:-180 altar@-160,s=.7,fire=1,out=1.1 sheep@-480,n=5,mv=1>3:-330', cast: 'israel@0,pray,out=1.1 israel@60,id=i2,in=1.1,mv=1.2>3:200 judah@-20,in=1.1,mv=1.2>3:120 woman1@-90,in=1.1,mv=1.2>3:50 boy@-140,in=1.1,mv=1.2>3:0' }, [
    ['lord', 'Jacob, Jacob! Do not be afraid to go down to Egypt. I will go with you, and make you a great nation there, and I will surely bring you up again.', 'याकूब, याकूब! मिश्रमा जान नडरा। म तँसँगै जानेछु, र त्यहाँ तँलाई एउटा ठूलो जाति बनाउनेछु, र म निश्चय तँलाई फेरि फर्काएर ल्याउनेछु।'],
    ['So Israel set out with everything he had. With Joseph and his sons, the family that came to Egypt was seventy people.', 'यसरी इस्राएल आफूसँग भएका सबै थोक लिएर हिँडे। योसेफ र उनका छोराहरूसमेत गरी मिश्रमा आएको परिवार सत्तरी जनाको थियो।'],
    ['They were Reuben, Simeon, Levi, Judah, Issachar, Zebulun, Joseph, Benjamin, Dan, Naphtali, Gad and Asher, and their children.', 'तिनीहरू रूबेन, शिमियोन, लेवी, यहूदा, इस्साखार, जबूलून, योसेफ, बेन्यामीन, दान, नप्ताली, गाद र आशेर, र तिनीहरूका सन्तान थिए।']]);
  scene('46:28-34,47:1-12', 'nile', { light: 'day>gold', props: 'chariot@260,out=2 sheep@-330,n=5', cast: 'josephe@90,mv=.2>1:30 israel@-50 pharaoh@150,in=2 judah@-130' }, [
    ['Joseph drove out in his chariot to meet his father. He held him, and wept on his neck for a long time.', 'योसेफ आफ्ना बाबुलाई भेट्न रथमा चढेर गए। उनले बाबुलाई अँगालो हाले, र धेरै बेरसम्म उनको काँधमा रोए।'],
    ['israel', 'Now let me die, for I have seen your face, and you are still alive.', 'अब म मरूँ, किनकि मैले तेरो मुख देखेँ, र तँ अझै जीवितै छस्।'],
    ['Joseph brought his father before Pharaoh, and Jacob blessed the king. He was a hundred and thirty years old. Pharaoh gave the family the good land of Goshen for their flocks.', 'योसेफले आफ्ना बाबुलाई फारोसामु ल्याए, र याकूबले राजालाई आशिष् दिए। उनी एक सय तीस वर्षका थिए। फारोले परिवारलाई बगालको निम्ति गोशेनको असल भूमि दिए।']]);
  scene('47:13-31', 'egypt', { light: 'noon>dusk', props: 'dead@-330 jar@60,n=3 cow@360,n=2', cast: 'josephe@90,out=2.1 man5@-40,bow,out=2.1 woman2@-110,sad,out=2.1 israel@-30,in=2.1,sit josephe@60,id=je,in=2.1,nod' }, [
    ['The famine was so hard that the Egyptians spent all their money on grain. Then they gave their animals, and then their fields and themselves.', 'अनिकाल यति कडा थियो कि मिश्रीहरूले आफ्नो सबै पैसा अन्नमा खर्च गरे। त्यसपछि तिनीहरूले आफ्ना पशु दिए, र त्यसपछि आफ्ना खेत र आफैँलाई दिए।'],
    ['Joseph bought all the land for Pharaoh, and gave the people seed. A fifth of every harvest was Pharaoh\'s. Only the priests kept their land.', 'योसेफले सबै जमिन फारोको निम्ति किने, र मानिसहरूलाई बिउ दिए। हरेक बालीको पाँचौँ भाग फारोको भयो। पुजारीहरूको जमिन मात्र तिनीहरूकै रह्यो।'],
    ['israel', 'Swear to me that you will not bury me in Egypt. Lay me with my fathers.', 'मलाई मिश्रमा गाड्नेछैनस् भनी शपथ खा। मलाई मेरा पुर्खाहरूसँग राख्नू।']]);
  scene('48:1-22', 'room', { light: 'dusk>dusk', props: 'bed@-90,s=.9', cast: 'israel@-90,sit,y=670 boy@10,cloth=#FFF8E8 boy@70,id=b2,cloth=#E8F0E0,s=.62 josephe@150' }, [
    ['Jacob was ill, and Joseph brought his two sons, Manasseh and Ephraim. Jacob kissed them, and made them his own.', 'याकूब बिरामी थिए, र योसेफले आफ्ना दुई छोरा मनश्शे र एफ्राइमलाई ल्याए। याकूबले तिनीहरूलाई चुम्बन गरे, र आफ्नै बनाए।'],
    ['He crossed his hands, and laid the right one on Ephraim, the younger.', 'उनले आफ्ना हात अँठ्याए, र दाहिने हात कान्छो एफ्राइममाथि राखे।'],
    ['josephe', 'Not so, father. This one is the firstborn.', 'त्यसो होइन, बुबा। जेठो यो हो।'],
    ['israel', 'I know, my son, I know. He too will be great, but his younger brother will be greater.', 'मलाई थाहा छ, छोरो, मलाई थाहा छ। ऊ पनि महान् हुनेछ, तर उसको भाइ उसभन्दा महान् हुनेछ।']]);
  scene('49:1-33', 'room', { light: 'dusk>night', props: 'bed@-90,s=.9 lamp@250', cast: 'israel@-90,sit,y=670 reuben@30,sad simeon@80,sad levi@130 judah@185 josephe@240 benjamin@290' }, [
    ['israel', 'Gather round, and I will tell you what will happen to you in days to come.', 'जम्मा होओ, र आउने दिनमा तिमीहरूलाई के हुनेछ, म बताउनेछु।'],
    ['Reuben, he said, was unstable as water, and would not be first. Simeon and Levi were swords of violence, and would be scattered.', 'उनले भने, रूबेन पानीझैँ चञ्चल छन्, र पहिलो हुनेछैनन्। शिमियोन र लेवी हिंसाका तरवार हुन्, र छरपस्ट हुनेछन्।'],
    ['israel', 'Judah is a lion\'s cub. Your brothers will praise you. The sceptre will not depart from Judah, until he comes to whom it belongs.', 'यहूदा सिंहको डमरु हो। तेरा दाजुभाइले तेरो प्रशंसा गर्नेछन्। जसको हो, ऊ नआएसम्म राजदण्ड यहूदाबाट हट्नेछैन।'],
    ['Zebulun would live by the sea. Issachar was a strong donkey, Dan a snake by the road, Gad a raider, Asher rich in bread, Naphtali a running doe.', 'जबूलून समुद्र किनारमा बस्नेछन्। इस्साखार बलियो गधा हुन्, दान बाटोको सर्प, गाद आक्रमण गर्ने, आशेर धेरै रोटी हुने, नप्ताली दौडने मृग।'],
    ['israel', 'Joseph is a fruitful vine by a spring, whose branches climb over the wall. The archers shot at him, but his bow stayed strong.', 'योसेफ पानीको मूलनेरको फलवन्त लहरा हो, जसका हाँगा पर्खालमाथि चढ्छन्। धनुर्धारीहरूले उसलाई हाने, तर उसको धनु बलियो नै रह्यो।'],
    ['And Benjamin was a hungry wolf. So Jacob blessed the twelve tribes of Israel, each with his own blessing. Then he drew up his feet into the bed, and died.', 'अनि बेन्यामीन भोको ब्वाँसो हुन्। यसरी याकूबले इस्राएलका बाह्र कुललाई आ-आफ्नो आशिष् दिए। त्यसपछि उनले आफ्ना खुट्टा ओछ्यानमा ताने, र मरे।']]);
  scene('50:1-14', 'rocks', { light: 'dawn>day', props: 'tomb@240,open=1,s=1.1 chariot@-400,mv=0>1:-300', cast: 'josephe@60,sad judah@-20,sad reuben@-80,sad benjamin@-140,sad egyptian@-210 egyptian@-260,id=e2' }, [
    ['Joseph wept over his father. All Egypt mourned for seventy days. Then a great company carried him up to Canaan.', 'योसेफ आफ्ना बाबुमाथि रोए। सारा मिश्रले सत्तरी दिन शोक गर्यो। त्यसपछि एउटा ठूलो समूहले उनलाई कनानमा लग्यो।'],
    ['They laid him in the cave of Machpelah, with Abraham and Sarah, Isaac and Rebekah, and Leah.', 'तिनीहरूले उनलाई मक्पेलाको ओडारमा अब्राहाम र सारा, इसहाक र रिबेका, र लेआसँग राखे।']]);
  scene('50:15-26', 'nile', { light: 'gold>dusk', cast: 'josephe@90,out=3 judah@-40,bow,out=2.1 reuben@-110,bow,out=2.1 simeon@-180,bow,out=2.1 old@60,in=3,id=jo,mantle=#E8D8A0 judah@-40,id=j3,in=2.1 reuben@-110,id=r3,in=2.1', props: 'chest@180,in=4,s=1.1' }, [
    ['With their father gone the brothers were afraid. "What if Joseph pays us back now?" They threw themselves down before him.', 'बाबु नरहेपछि दाजुहरू डराए। "अब योसेफले हामीसँग बदला लियो भने?" उनीहरू उनको सामु घोप्टो परे।'],
    ['josephe', 'Do not be afraid. Am I in the place of God?', 'नडराउनुहोस्। के म परमेश्वरको ठाउँमा छु र?'],
    ['josephe', 'You meant evil against me, but God meant it for good, to keep many people alive. I will take care of you, and of your children.', 'तपाईंहरूले मेरो विरुद्धमा खराबी गर्ने विचार गर्नुभयो, तर धेरै मानिसलाई जीवित राख्न परमेश्वरले त्यसलाई भलाइको निम्ति प्रयोग गर्नुभयो। म तपाईंहरू र तपाईंहरूका सन्तानको हेरचाह गर्नेछु।'],
    ['jo', 'I am about to die. But God will come to you, and bring you up to the land he promised. When he does, carry my bones with you.', 'म मर्न लागेको छु। तर परमेश्वर तिमीहरूकहाँ आउनुहुनेछ, र प्रतिज्ञा गर्नुभएको देशमा तिमीहरूलाई लैजानुहुनेछ। त्यस बेला मेरा हड्डीहरू साथै लैजानू।', 'Joseph', 'योसेफ'],
    ['Joseph died at a hundred and ten. They embalmed him, and laid him in a coffin in Egypt.', 'योसेफ एक सय दस वर्षको उमेरमा मरे। तिनीहरूले उनको लाशमा मसला भरे, र मिश्रमा एउटा बाकसमा राखे।'], 1]);
});
