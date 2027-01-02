/* Obadiah. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ obadiahp: { like: 'prophet', name: ['Obadiah', 'ओबदिया'], mantle: '#8A5A3A' } });

part('The brother who stood by', 'हेरिरहने भाइ', () => {
  scene('1:1-9', 'rocks', { light: 'day>dusk', props: 'eagle@150,h=300', cast: 'obadiahp@0' }, [
    ['The shortest book of the Old Testament has one chapter. It is for Edom, the children of Esau, Jacob\'s own brother.', 'पुरानो करारको सबैभन्दा छोटो पुस्तकको एउटै अध्याय छ। यो याकूबका आफ्नै दाजु एसावका सन्तान, एदोमको निम्ति हो।'],
    ['They lived in cities cut high in the rock, and said, "Who can bring us down?"', 'तिनीहरू चट्टानमा कुँदिएका अग्ला सहरहरूमा बस्थे, र भन्थे, "हामीलाई कसले तल झार्न सक्छ?"'],
    ['"Your proud heart has fooled you," he told them.', '"तिमीहरूको घमण्डी हृदयले तिमीहरूलाई छलेको छ," उनले तिनीहरूलाई भने।'],
    ['lord', 'Though you fly as high as the eagle, and make your nest among the stars, I will bring you down from there.', 'तँ गरुडझैँ उचाइमा उडे पनि, र ताराहरूका बीचमा गुँड लगाए पनि, म तँलाई त्यहाँबाट तल झार्नेछु।'],
    ['Thieves would at least leave something behind. Edom would be searched to its last hidden treasure, and its friends would deceive it.', 'चोरहरूले त केही छोडेर जान्थे होलान्। एदोमको भने अन्तिम लुकेको धनसम्म खोजिनेछ, र त्यसका मित्रहरूले त्यसलाई छल गर्नेछन्।']]);
  scene('1:10-21', 'ruins', { light: 'ember>dawn', props: 'smoke@200,y=690,s=1,out=4 temple@250,s=.7,in=4', cast: 'obadiahp@-60 merchant@130,out=3.9 merchant@190,id=m2,out=3.9 folkw@40,sad,out=3.9 boy@80,sad,out=3.9' }, [
    ['lord', 'When strangers broke into Jerusalem, you stood by and watched. You were like one of them.', 'परदेशीहरू यरूशलेममा पस्दा तँ अलग उभिएर हेरिरहिस्। तँ तिनीहरूमध्ये एक जस्तै थिइस्।'],
    ['lord', 'You should not have laughed at your brother on the day of his trouble. You should not have stood at the crossroads, to hand over those who were running away.', 'तेरो भाइको विपत्तिको दिनमा तैँले हाँस्नु हुँदैनथ्यो। भागिरहेकाहरूलाई सुम्पिदिन तँ दोबाटोमा उभिनु हुँदैनथ्यो।'],
    ['obadiahp', 'The day of the LORD is near for all nations. What you have done will be done to you.', 'सबै जातिको निम्ति परमप्रभुको दिन नजिक छ। तैँले जे गरेको छस्, तँलाई पनि त्यही गरिनेछ।'],
    ['obadiahp', 'The house of Jacob will be a fire, and the house of Esau dry straw.', 'याकूबको घराना आगो हुनेछ, र एसावको घराना सुक्खा पराल।'],
    ['But on Mount Zion some will escape, and come home. And the last word of the small book is this: "The kingdom will be the LORD\'s."', 'तर सियोन पर्वतमा कोही उम्कनेछन्, र घर आउनेछन्। अनि यस सानो पुस्तकको अन्तिम वचन यही हो: "राज्य परमप्रभुको हुनेछ।"'], 1]);
});
