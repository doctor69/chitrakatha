/* Song of Songs. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ bride: { like: 'woman2', name: ['The bride', 'दुलही'], skin: '#9A6440' }, groom: { like: 'man3', name: ['The beloved', 'प्रिय'] } });

part('Many waters cannot put out love', 'धेरै पानीले पनि प्रेम निभाउन सक्दैन', () => {
  scene('1:1-17', 'vineyard', { light: 'dawn>day', props: 'sheep@280,n=6', cast: 'bride@-50 groom@90,in=.95' }, [
    ['The Song of Songs, which is Solomon\'s: two people who love each other, singing by turns.', 'सोलोमनको सर्वश्रेष्ठ गीत: एकअर्कालाई प्रेम गर्ने दुई जना, पालैपालो गाउँदै।'],
    ['bride', 'I am dark and lovely, like the tents of Kedar. The sun has looked on me, for my brothers made me keep the vineyards. Tell me, you whom I love, where do you feed your flock?', 'म काली छु, र सुन्दरी छु, केदारका पालहरूझैँ। घामले मलाई हेरेको छ, किनकि मेरा दाजुहरूले मलाई दाखबारी कुर्न लगाए। मैले प्रेम गर्ने तपाईं, भन्नुहोस्, आफ्नो बगाल कहाँ चराउनुहुन्छ?'],
    ['groom', 'Follow the tracks of the sheep. How beautiful you are! Your eyes are like doves.', 'भेडाहरूका पाइला पछ्याऊ। तिमी कति सुन्दर छ्यौ! तिम्रा आँखा ढुकुरझैँ छन्।']]);
  scene('2:1-17', 'garden', { light: 'rain>spring', props: 'flowers@150 dove@60,h=190,fly=1,in=2 deer@260,in=.95', cast: 'bride@-50 groom@90,in=.95' }, [
    ['bride', 'I am a rose of Sharon, a lily of the valleys. He brought me to the banquet hall, and his banner over me is love.', 'म शारोनको गुलाफ, बेँसीहरूको लिली हुँ। उहाँले मलाई भोजको घरमा ल्याउनुभयो, र ममाथि उहाँको झण्डा प्रेम हो।'],
    ['bride', 'Listen! My beloved! Here he comes, leaping over the hills like a young deer.', 'सुन! मेरा प्रिय! उहाँ आउँदै हुनुहुन्छ, जवान हरिणझैँ पहाडहरूमाथि उफ्रँदै।'],
    ['groom', 'Get up, my love, my beautiful one, and come away. The winter is past, the rain is over. Flowers appear on the earth, and the voice of the dove is heard in our land.', 'उठ, मेरी प्रिय, मेरी सुन्दरी, र आऊ। हिउँद बित्यो, झरी सकियो। पृथ्वीमा फूलहरू देखा परे, र हाम्रो देशमा ढुकुरको आवाज सुनिन्छ।'],
    ['bride', 'My beloved is mine, and I am his.', 'मेरा प्रिय मेरै हुनुहुन्छ, र म उहाँकै हुँ।']]);
  scene('3:1-11', 'street', { light: 'night>gold', props: 'lamp@-220,y=560 cart@200,s=1,in=2.9', cast: 'bride@0,sad soldier@120,out=1.9 groom@90,in=1.9,out=2.95 solomon@210,in=2.95,y=660' }, [
    ['bride', 'By night on my bed I looked for the one I love, and did not find him. I went out into the city. "Have you seen him?" I asked the watchmen.', 'राति ओछ्यानमा मैले प्रेम गर्नेलाई खोजेँ, र भेट्टाइनँ। म सहरमा निस्केँ। "के तपाईंहरूले उहाँलाई देख्नुभयो?" मैले पहरेदारहरूलाई सोधेँ।'],
    ['bride', 'I had hardly left them when I found him.', 'तिनीहरूलाई छोडेको केही बेरमै मैले उहाँलाई भेट्टाएँ।'],
    ['bride', 'I held him, and would not let him go.', 'मैले उहाँलाई समातेँ, र जान दिइनँ।'],
    ['Who is this, coming up from the desert like a pillar of smoke? It is the wedding carriage of Solomon, with sixty warriors round it.', 'धूवाँको खामोझैँ उजाड-स्थानबाट आउने यो को हो? यो सोलोमनको विवाहको रथ हो, साठी योद्धाले घेरिएको।']]);
  scene('4:1-16,5:1-1', 'garden', { light: 'gold>gold', props: 'flowers@-180 well@200,s=.9', cast: 'bride@50 groom@-50' }, [
    ['groom', 'Your hair is like a flock of goats coming down Mount Gilead. Your lips are like a scarlet thread. You have stolen my heart with one look.', 'तिम्रो कपाल गिलाद पर्वतबाट ओर्लने बाख्राको बगालझैँ छ। तिम्रा ओठ रातो धागोझैँ छन्। एकै हेराइले तिमीले मेरो हृदय चोर्यौ।'],
    ['groom', 'You are a garden locked, a spring of living water.', 'तिमी ताल्चा लगाइएको बगैँचा, जिउँदो पानीको मूल हौ।'],
    ['bride', 'Wake up, north wind! Blow on my garden, and let its fragrance spread.', 'हे उत्तरी बतास, जाग! मेरो बगैँचामा बह, र त्यसको बास्ना फैलियोस्।']]);
  scene('5:2-16,6:1-13', 'street', { light: 'night>dawn', props: 'lamp@220,y=560', cast: 'bride@0,sad soldier@-130,in=.95,out=2 woman1@100,in=1.95 woman3@150,in=1.95 girl@200,in=1.95 groom@-110,in=3.9' }, [
    ['bride', 'I slept, but my heart was awake. He knocked, and I was slow to rise. When I opened, he was gone.', 'म सुतेकी थिएँ, तर मेरो हृदय जागै थियो। उहाँले ढोका ढकढक्याउनुभयो, र म उठ्न ढिलो गरेँ। मैले खोल्दा उहाँ गइसक्नुभएको थियो।'],
    ['bride', 'The watchmen found me, and struck me, and took my cloak.', 'पहरेदारहरूले मलाई भेट्टाए, पिटे, र मेरो खास्टो लगे।'],
    ['"What is your beloved more than any other?" asked the daughters of Jerusalem.', '"तिम्रा प्रिय अरूभन्दा के विशेष छन्?" यरूशलेमका छोरीहरूले सोधे।'],
    ['bride', 'He is the best of ten thousand. This is my beloved, and this is my friend.', 'उहाँ दश हजारमा सर्वोत्तम हुनुहुन्छ। मेरा प्रिय यही हुनुहुन्छ, मेरा मित्र यही हुनुहुन्छ।'],
    ['groom', 'Who is she that looks out like the dawn, fair as the moon, bright as the sun?', 'बिहानीझैँ देखा पर्ने, चन्द्रमाझैँ सुन्दर, सूर्यझैँ चम्किलो ती को हुन्?']]);
  scene('7:1-13,8:1-14', 'vineyard', { light: 'gold>dusk', props: 'fire@240,s=.6,in=1.9 flowers@-220', cast: 'bride@-20 groom@50' }, [
    ['groom', 'How beautiful are your feet in sandals! You stand as straight as a palm tree.', 'जुत्तामा तिम्रा पाउ कति सुन्दर छन्! तिमी खजूरको रूखझैँ सोझी उभिन्छ्यौ।'],
    ['bride', 'Come, my beloved, let us go out to the fields, and see whether the vines have budded.', 'आउनुहोस्, मेरा प्रिय, खेततिर जाऔँ, र दाखका बोटमा कोपिला लागेका छन् कि हेरौँ।'],
    ['bride', 'Set me like a seal on your heart, for love is as strong as death. Its flashes are flashes of fire.', 'मलाई आफ्नो हृदयमा छापझैँ राख्नुहोस्, किनकि प्रेम मृत्युजत्तिकै बलियो हुन्छ। त्यसका ज्वाला आगोका ज्वाला हुन्।'],
    ['bride', 'Many waters cannot put out love, and floods cannot drown it. If a man offered all he owned for it, he would only be laughed at.', 'धेरै पानीले प्रेमलाई निभाउन सक्दैन, र बाढीले त्यसलाई डुबाउन सक्दैन। कसैले प्रेमको निम्ति आफ्नो सबै सम्पत्ति दियो भने पनि ऊ हाँसोको पात्र मात्र हुनेछ।'], 1]);
});
