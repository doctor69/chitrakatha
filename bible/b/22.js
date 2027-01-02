/* Song of Songs. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ bride: { like: 'woman2', name: ['The bride', 'दुलही'], skin: '#9A6440' }, groom: { like: 'man3', name: ['The beloved', 'प्रिय'] } });

part('The winter is past', 'हिउँद बितिसक्यो', () => {
  scene('1:1-17', 'vineyard', { light: 'dawn>day', props: 'sheep@280,n=6,in=2.95', cast: 'bride@-50 groom@90,in=3.95 girl@-170,out=2.95 woman1@-220,out=2.95' }, [
    ['The Song of Songs, which is Solomon\'s: two people who love each other, singing by turns.', 'सोलोमनको श्रेष्ठ गीत: एकअर्कालाई प्रेम गर्ने दुई जना, पालैपालो गाउँदै।'],
    ['bride', 'Let him kiss me! Your love is better than wine, and your name is like perfume poured out.', 'उहाँले मलाई चुम्बन गर्नुभए हुन्थ्यो! तपाईंको प्रेम दाखमद्यभन्दा मीठो छ, र तपाईंको नाउँ खन्याएको अत्तरझैँ छ।'],
    ['bride', 'I am dark and lovely, like the tents of Kedar. Do not stare at me. The sun has looked on me, for my brothers made me keep the vineyards.', 'म काली र सुन्दरी छु, केदारका पालहरूझैँ। मलाई एकटक नहेर। घामले मलाई डढाएको हो, किनभने मेरा दाजुहरूले मलाई दाखबारी रुँग्न लगाए।'],
    ['bride', 'Tell me, you whom I love, where do you feed your flock? Where do they rest at noon?', 'मैले प्रेम गर्ने, मलाई भन्नुहोस्, तपाईं आफ्नो बगाल कहाँ चराउनुहुन्छ? मध्याह्नमा तिनीहरू कहाँ विश्राम गर्छन्?'],
    ['groom', 'Follow the tracks of the sheep. How beautiful you are, my love! Your eyes are like doves.', 'भेडाका पाइला पछ्याऊ। मेरी प्रिय, तिमी कति सुन्दरी छ्यौ! तिम्रा आँखा ढुकुरजस्ता छन्।'],
    ['bride', 'How beautiful you are, my beloved! Our bed is green, and the beams of our house are cedars.', 'मेरा प्रिय, तपाईं कति सुन्दर हुनुहुन्छ! हाम्रो ओछ्यान हरियो छ, र हाम्रो घरका दलिन देवदारु हुन्।']]);

  scene('2:1-17', 'garden', { light: 'rain>spring', props: 'flowers@150 dove@60,h=190,fly=1,in=3.95 deer@260,in=1.95', cast: 'bride@-50 groom@90,in=2.95' }, [
    ['bride', 'I am a rose of Sharon, a lily of the valleys. He is like an apple tree among the trees of the wood. I sat down in his shade with delight.', 'म शारोनको फूल, बेँसीको लिली हुँ। उहाँ वनका रूखहरूको माझमा स्याउको रूखझैँ हुनुहुन्छ। म आनन्दसाथ उहाँको छायामा बसेँ।'],
    ['bride', 'He brought me to the banquet hall, and his banner over me is love. Girls of Jerusalem, do not wake love up until it pleases.', 'उहाँले मलाई भोजको कोठामा ल्याउनुभयो, र ममाथि उहाँको झन्डा प्रेम हो। ए यरूशलेमका छोरीहरू, प्रेमलाई आफै नचाहुन्जेल नब्यूँझाओ।'],
    ['bride', 'Listen! My beloved! Here he comes, leaping over the hills like a young deer. He is standing behind our wall, looking in at the window.', 'सुन! मेरा प्रिय! हेर, उहाँ आउँदै हुनुहुन्छ, हरिणको पाठोझैँ पहाडहरूमाथि उफ्रँदै। उहाँ हाम्रो पर्खालपछाडि उभिएर झ्यालबाट हेर्दै हुनुहुन्छ।'],
    ['groom', 'Get up, my love, my beautiful one, and come away. The winter is past, the rain is over and gone.', 'उठ, मेरी प्रिय, मेरी सुन्दरी, र आऊ। हिउँद बितिसक्यो, वर्षा सकिएर गयो।'],
    ['groom', 'Flowers appear on the earth, the time of singing has come, and the voice of the dove is heard in our land.', 'भूमिमा फूलहरू देखिन्छन्, गाउने समय आएको छ, र हाम्रो देशमा ढुकुरको सोर सुनिन्छ।'],
    ['bride', 'Catch us the foxes, the little foxes that spoil the vineyards! My beloved is mine, and I am his.', 'हाम्रा निम्ति फ्याउराहरू समात, दाखबारी बिगार्ने ससाना फ्याउराहरू! मेरा प्रिय मेरा हुनुहुन्छ, र म उहाँकी हुँ।']]);

  scene('3:1-11', 'street', { light: 'night>gold', props: 'lamp@-220,y=560 cart@200,s=1,in=3.95', cast: 'bride@0 soldier@120,in=.95,out=1.95 groom@90,in=1.95,out=3.95 solomon@210,in=3.95,y=660' }, [
    ['bride', 'By night on my bed I looked for the one I love. I looked for him, and did not find him.', 'राति आफ्नो ओछ्यानमा मैले प्रेम गर्नेलाई खोजेँ। मैले उहाँलाई खोजेँ, र भेट्टाइनँ।'],
    ['bride', 'I got up, and went about the city, through the streets and the squares. "Have you seen him?" I asked the watchmen.', 'म उठेँ, र सहरका सडक र चोकहरूमा घुमेँ। "के तपाईंहरूले उहाँलाई देख्नुभयो?" मैले पहरेदारहरूलाई सोधेँ।'],
    ['bride', 'I had hardly left them when I found him.', 'म तिनीहरूबाट अलि पर पुग्नेबित्तिकै मैले उहाँलाई भेट्टाएँ।'],
    ['bride', 'I held him, and would not let him go, until I had brought him to my mother\'s house.', 'मैले उहाँलाई समातेँ, र आफ्नी आमाको घरमा नल्याउन्जेल छोडिनँ।'],
    ['Who is this, coming up from the desert like a pillar of smoke, sweet with myrrh and incense? It is the wedding carriage of Solomon, with sixty warriors round it.', 'मूर्र र धूपले बास्ना आउने, धुवाँको खम्बाझैँ मरुभूमिबाट आउने यो को हो? यो सोलोमनको विवाहको डोली हो, साठी योद्धाले घेरेको।'],
    ['Come out, girls of Zion, and look at the king, with the crown that his mother gave him on the day his heart was glad.', 'सियोनका छोरीहरू, बाहिर आओ, र राजालाई हेर, उनको हृदय आनन्दित भएको दिन आमाले दिएको मुकुट लगाएका।']]);

  scene('4:1-16,5:1', 'garden', { light: 'gold>gold', props: 'flowers@-180 well@200,s=.9,in=2.95', cast: 'bride@50 groom@-50' }, [
    ['groom', 'How beautiful you are, my love! Your hair is like a flock of goats coming down Mount Gilead.', 'मेरी प्रिय, तिमी कति सुन्दरी छ्यौ! तिम्रो कपाल गिलाद पहाडबाट ओर्लने बाख्राको बगालझैँ छ।'],
    ['groom', 'Your teeth are like newly washed sheep, every one with its twin. Your lips are like a scarlet thread.', 'तिम्रा दाँत भर्खरै नुहाएका भेडाझैँ छन्, हरेकको जोडी छ। तिम्रा ओठ रातो धागोझैँ छन्।'],
    ['groom', 'Come with me from Lebanon, my bride. You have stolen my heart with one look of your eyes.', 'मेरी दुलही, लेबनानबाट मसँग आऊ। तिम्रा आँखाको एकै हेराइले तिमीले मेरो हृदय चोर्यौ।'],
    ['groom', 'You are a garden locked, a spring closed up, a well of living water.', 'तिमी ताला लगाएको बगैँचा, बन्द गरेको मूल, जीवित पानीको इनार हौ।'],
    ['bride', 'Wake up, north wind! Come, south wind! Blow on my garden, and let its fragrance spread. Let my beloved come into his garden.', 'ए उत्तरको बतास, ब्यूँझ! ए दक्षिणको बतास, आइज! मेरो बगैँचामा बह्, र यसको सुगन्ध फैलिओस्। मेरा प्रिय आफ्नो बगैँचामा आऊन्।'],
    ['groom', 'I have come into my garden, my bride. I have gathered my myrrh, and eaten my honey. Eat, friends, and drink!', 'मेरी दुलही, म आफ्नो बगैँचामा आएको छु। मैले आफ्नो मूर्र बटुलेँ, र आफ्नो मह खाएँ। साथीहरू, खाओ र पिओ!'], .6]);
});

part('Many waters cannot put out love', 'धेरै पानीले प्रेमलाई निभाउन सक्दैन', () => {
  scene('5:2-16', 'street', { light: 'night>dawn', props: 'lamp@220,y=560', cast: 'bride@0 soldier@-130,in=1.95,out=2.95 woman1@100,in=2.95 woman3@150,in=2.95 girl@200,in=2.95' }, [
    ['bride', 'I slept, but my heart was awake. My beloved was knocking: "Open to me, my love. My head is wet with dew."', 'म सुतेँ, तर मेरो हृदय जागै थियो। मेरा प्रिय ढकढक्याउँदै हुनुहुन्थ्यो: "मेरी प्रिय, मेरा निम्ति खोल। मेरो टाउको शीतले भिजेको छ।"'],
    ['bride', 'I had taken off my robe. I was slow to rise. When I opened, he was gone. I called him, and he did not answer.', 'मैले आफ्नो लुगा फुकालिसकेकी थिएँ। म उठ्न ढिलो गरेँ। खोल्दा उहाँ गइसक्नुभएको थियो। मैले बोलाएँ, र उहाँले जवाफ दिनुभएन।'],
    ['bride', 'The watchmen of the city found me, and struck me, and took my cloak.', 'सहरका पहरेदारहरूले मलाई भेट्टाए, हिर्काए, र मेरो पछ्यौरा खोसे।'],
    ['"What is your beloved more than any other?" asked the daughters of Jerusalem.', '"तिम्रो प्रिय अरूभन्दा के विशेष छ?" यरूशलेमका छोरीहरूले सोधे।'],
    ['bride', 'He shines. He is the best of ten thousand. His hair is black as a raven, his eyes are like doves by the water.', 'उहाँ चम्कनुहुन्छ। दस हजारमा उहाँ सबभन्दा उत्तम हुनुहुन्छ। उहाँको कपाल कागझैँ कालो छ, र उहाँका आँखा पानीको छेउका ढुकुरझैँ छन्।'],
    ['bride', 'His mouth is sweetness itself. This is my beloved, and this is my friend.', 'उहाँको मुख मिठास नै हो। मेरा प्रिय यस्तै हुनुहुन्छ, र मेरा साथी यस्तै हुनुहुन्छ।']]);

  scene('6:1-13', 'garden', { light: 'dawn>day', props: 'flowers@-180 moon@220,y=240,s=.7', cast: 'bride@40 groom@-60,in=.95 woman1@150 girl@200' }, [
    ['"Where has he gone? We will look for him with you." "He has gone down to his garden," she said, "to gather lilies."', '"उनी कहाँ गए? हामी पनि तिमीसँग खोज्छौँ।" "उहाँ लिली बटुल्न आफ्नो बगैँचामा जानुभएको छ," उनले भनिन्।'],
    ['groom', 'You are as beautiful as Jerusalem. Turn your eyes away from me. They are too strong for me!', 'तिमी यरूशलेमजत्तिकै सुन्दरी छ्यौ। आफ्ना आँखा मबाट हटाऊ। ती मेरा निम्ति अति प्रबल छन्!'],
    ['groom', 'There are sixty queens, and girls without number, but my dove is the only one.', 'साठी रानी छन्, र अनगिन्ती युवतीहरू, तर मेरी ढुकुर एउटी मात्र छे।'],
    ['groom', 'Who is she that looks out like the dawn, fair as the moon, bright as the sun?', 'बिहानीझैँ हेर्ने, चन्द्रमाझैँ सुन्दरी, सूर्यझैँ उज्याली यो को हो?']]);

  scene('7:1-13', 'vineyard', { light: 'day>gold', props: 'palm@220,s=1 flowers@-220', cast: 'bride@-20 groom@50' }, [
    ['groom', 'How beautiful are your feet in sandals, prince\'s daughter! You stand as straight as a palm tree.', 'राजकुमारकी छोरी, चप्पलमा तिम्रा पाउ कति सुन्दर छन्! तिमी खजूरको रूखझैँ सिधा उभिन्छ्यौ।'],
    ['bride', 'I am my beloved\'s, and his desire is for me.', 'म आफ्ना प्रियकी हुँ, र उहाँको चाहना मेरै निम्ति छ।'],
    ['bride', 'Come, my beloved, let us go out to the fields. Let us get up early, and see whether the vines have budded. There I will give you my love.', 'मेरा प्रिय, आउनुहोस्, हामी खेतहरूमा जाऔँ। बिहानै उठेर दाखमा कोपिला लाग्यो कि हेरौँ। त्यहाँ म तपाईंलाई आफ्नो प्रेम दिनेछु।']]);

  scene('8:1-14', 'vineyard', { light: 'gold>dusk', props: 'fire@240,s=.6,in=.95,out=2.95 deer@260,in=4.95', cast: 'bride@-20 groom@50 man4@-180,in=2.95,out=3.95 man1@-230,in=2.95,out=3.95' }, [
    ['bride', 'If only you were like my brother! I could kiss you in the street, and no one would despise me.', 'तपाईं मेरो भाइजस्तै भए हुन्थ्यो! म तपाईंलाई सडकमै चुम्बन गर्न सक्थेँ, र कसैले मलाई हेला गर्नेथिएन।'],
    ['bride', 'Set me like a seal on your heart, for love is as strong as death. Its flashes are flashes of fire.', 'मलाई आफ्नो हृदयमा छापझैँ राख्नुहोस्, किनभने प्रेम मृत्युजत्तिकै बलियो छ। त्यसका ज्वाला आगोका ज्वाला हुन्।'],
    ['bride', 'Many waters cannot put out love, and floods cannot drown it. If a man offered all he owned for it, he would only be laughed at.', 'धेरै पानीले प्रेमलाई निभाउन सक्दैन, र बाढीले त्यसलाई डुबाउन सक्दैन। कसैले त्यसका निम्ति आफ्नो सबै थोक दियो भने पनि, ऊ हाँसोको पात्र मात्र हुनेछ।'],
    ['"Our little sister is not grown," said her brothers. "What shall we do for her?" "I am a wall," she answered them.', '"हाम्री सानी बहिनी अझै हुर्केकी छैनन्," उनका दाजुहरूले भने। "हामी उनका निम्ति के गरौँ?" "म त पर्खाल हुँ," उनले जवाफ दिइन्।'],
    ['bride', 'Solomon had a vineyard worth a thousand pieces of silver. My own vineyard is mine to give.', 'सोलोमनको हजार सिक्का पर्ने दाखबारी थियो। मेरो आफ्नै दाखबारी दिने अधिकार मेरै हो।'],
    ['bride', 'Come quickly, my beloved, like a young deer on the mountains of spices!', 'मेरा प्रिय, छिटो आउनुहोस्, सुगन्धित पहाडहरूमाथिको हरिणको पाठोझैँ!'],
    ['Some have read it as a song of God and his people, and some simply as a song of love. It never says which.', 'कसैले यसलाई परमेश्वर र उहाँका मानिसको गीत भनी पढेका छन्, र कसैले प्रेमकै गीत भनी। कुन हो, यसले कहिल्यै भन्दैन।'], 1]);
});
