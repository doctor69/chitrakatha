/* Nahum. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ nahum: { like: 'prophet', name: ['Nahum', 'नहूम'], mantle: '#5A4A7A' } });

part('The end of the cruel city', 'क्रूर सहरको अन्त', () => {
  scene('1:1-15', 'mountain', { light: 'storm>dawn', props: 'lightning@230,out=1.9 cedar@-240,s=1', cast: 'nahum@0 messenger@180,in=2.9,up' }, [
    ['A hundred years and more after Jonah, Nineveh was as cruel as before, and had taken half the world. Nahum\'s name means "comfort".', 'योनाको सय वर्षभन्दा पछि, निनवे पहिलेझैँ क्रूर थियो, र त्यसले आधा संसार लिएको थियो। नहूमको नाउँको अर्थ "सान्त्वना" हो।'],
    ['nahum', 'The LORD is slow to anger, but he is great in power, and he will not let the guilty go free. His way is in the whirlwind, and the clouds are the dust of his feet.', 'परमप्रभु रिसाउनमा ढिला हुनुहुन्छ, तर उहाँ शक्तिमा महान् हुनुहुन्छ, र दोषीलाई उम्कन दिनुहुन्न। उहाँको बाटो भुमरीमा छ, र बादलहरू उहाँका पाउका धूलो हुन्।'],
    ['nahum', 'The LORD is good, a strong place in the day of trouble. He knows those who trust in him.', 'परमप्रभु असल हुनुहुन्छ, कष्टको दिनमा बलियो गढ। उहाँमा भरोसा गर्नेहरूलाई उहाँले चिन्नुहुन्छ।'],
    ['Look! On the mountains are the feet of one who brings good news, and peace.', 'हेर! पर्वतहरूमाथि सुसमाचार र शान्ति ल्याउनेका पाउ छन्।']]);
  scene('2:1-13', 'gate', { light: 'day>ember', props: 'chariot@200,s=1,mv=1>2:-160,out=2.9 crowd@340,kind=israel,n=16,in=.9 lion@-240,s=.9,out=2.9', cast: 'assyrian@-60,out=2.9 soldier@130' }, [
    ['He sees the attack as if he were on the wall: red shields, chariots racing through the streets like lightning.', 'उनी पर्खालमै भएझैँ आक्रमण देख्छन्: राता ढालहरू, सडकहरूमा बिजुलीझैँ दौडने रथहरू।'],
    ['The river gates are thrown open, and the palace melts away.', 'नदीका ढोकाहरू खोलिन्छन्, र महल पग्लिएर जान्छ।'],
    ['Where now is the lions\' den, where the lion tore his prey and no one frightened him?', 'अब त्यो सिंहको ओडार कहाँ छ, जहाँ सिंहले आफ्नो सिकार च्यात्थ्यो, र कसैले त्यसलाई डर देखाउँदैनथ्यो?']]);
  scene('3:1-19', 'ruins', { light: 'ember>dusk', props: 'smoke@-220,y=690,s=1 locusts@0,in=1.9', cast: 'nahum@0' }, [
    ['nahum', 'Woe to the city of blood, full of lies, full of robbery!', 'रगतको सहरलाई धिक्कार, झूटले भरिएको, लूटले भरिएको!'],
    ['nahum', 'Are you better than No on the Nile, with water all around her? She too was carried away.', 'के तँ नील नदीको नो सहरभन्दा असल छस्, जसको वरिपरि पानी थियो? त्यो पनि कैद भई लगियो।'],
    ['Your guards are like locusts that settle on a wall on a cold day. The sun comes up, and they are gone.', 'तेरा रक्षकहरू जाडोको दिन पर्खालमा बस्ने सलहजस्ता छन्। घाम लाग्छ, र ती हराउँछन्।'],
    ['All who hear the news clap their hands, for who has not felt your endless cruelty? The book is hard to hear. It was sung by people who had been crushed.', 'खबर सुन्ने सबैले ताली बजाउँछन्, किनकि तेरो अन्त्यहीन क्रूरता कसले भोगेको छैन? यो पुस्तक सुन्न गाह्रो छ। थिचिएका मानिसहरूले यो गाएका थिए।'], 1]);
});
