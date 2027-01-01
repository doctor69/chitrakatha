/* Habakkuk. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ habakkuk: { like: 'prophet', name: ['Habakkuk', 'हबकूक'], mantle: '#3A5A8A' } });

part('How long, LORD?', 'हे परमप्रभु, कहिलेसम्म?', () => {
  scene('1:1-17', 'street', { light: 'dusk>dark', props: 'net@200,y=640,s=.9,in=2.9', cast: 'habakkuk@0 merchant@160,mad,out=1.9 servant@210,sad,bow,out=1.9 babylonian@220,in=1.95' }, [
    ['Other prophets speak to people for God. Habakkuk speaks to God for the people.', 'अरू अगमवक्ता परमेश्वरको तर्फबाट मानिससँग बोल्छन्। हबकूक मानिसको तर्फबाट परमेश्वरसँग बोल्छन्।'],
    ['habakkuk', 'How long, LORD, must I call for help, and you do not listen? I cry "Violence!" and you do not save. The wicked surround the good.', 'हे परमप्रभु, म कहिलेसम्म सहायताको निम्ति पुकारूँ, र तपाईं सुन्नुहुन्न? म "हिंसा!" भनी कराउँछु, र तपाईं बचाउनुहुन्न। दुष्टहरूले धर्मीलाई घेर्छन्।'],
    ['lord', 'Look, and be amazed. I am raising up the Babylonians, that fierce and hasty nation.', 'हेर, र छक्क पर। म बेबिलोनीहरूलाई उठाउँदै छु, त्यो उग्र र हतारिने जाति।'],
    ['habakkuk', 'Them? They are worse than we are! They catch people in nets like fish. Your eyes are too pure to look on evil. How can you be silent?', 'तिनीहरूलाई? तिनीहरू त हामीभन्दा पनि खराब छन्! तिनीहरू मानिसलाई माछाझैँ जालमा पार्छन्। तपाईंका आँखा खराबी हेर्न नसक्ने गरी शुद्ध छन्। तपाईं कसरी चुप रहन सक्नुहुन्छ?']]);
  scene('2:1-20', 'jerusalem', { light: 'dark>dawn', props: 'tablets@90,y=700,s=.7,in=1 idol@240,s=.8,in=2.9', cast: 'habakkuk@-20' }, [
    ['habakkuk', 'I will stand at my watch on the wall, and wait to see what he will say to me.', 'म पर्खालमा मेरो पहरामा उभिनेछु, र उहाँले मलाई के भन्नुहुनेछ भनी पर्खनेछु।'],
    ['lord', 'Write it down, in letters so plain that one can read it on the run. It may seem slow, but wait for it. It will surely come.', 'यो लेख्, दौडनेले पनि पढ्न सक्ने प्रस्ट अक्षरमा। यो ढिलो लाग्न सक्छ, तर पर्ख। यो निश्चय आउनेछ।'],
    ['lord', 'The proud man is not upright. But the one who does right will live by his faith.', 'घमण्डी मानिस सोझो हुँदैन। तर धर्मी आफ्नो विश्वासले जिउनेछ।'],
    ['Five times he says woe: to those who pile up what is not theirs, who build a town with blood, who pray to a block of wood.', 'पाँच पटक उनी धिक्कार भन्छन्: अर्काको थुपार्नेलाई, रगतले सहर बनाउनेलाई, काठको मुढालाई प्रार्थना गर्नेलाई।'],
    ['The earth will be filled with the knowledge of the glory of the LORD. He is in his holy temple. Let all the earth be silent before him.', 'पृथ्वी परमप्रभुको महिमाको ज्ञानले भरिनेछ। उहाँ आफ्नो पवित्र मन्दिरमा हुनुहुन्छ। सारा पृथ्वी उहाँको सामु शान्त होओस्।']]);
  scene('3:1-19', 'hills', { light: 'storm>dawn', props: 'fig@-230,s=1 deer@220,s=1,in=1.9 glory@0,h=420,s=1.1,out=1', cast: 'habakkuk@0,up' }, [
    ['Then he prays, and it is a song. He sees God come from the south, with the light in his hands, and the old hills bow down.', 'त्यसपछि उनी प्रार्थना गर्छन्, र त्यो गीत हो। उनी परमेश्वर हातमा ज्योति लिएर दक्षिणबाट आउनुभएको, र प्राचीन पहाडहरू झुकेको देख्छन्।'],
    ['habakkuk', 'I heard, and my body trembled.', 'मैले सुनेँ, र मेरो शरीर काम्यो।'],
    ['habakkuk', 'Though the fig tree does not bud, and there are no grapes on the vines, though the fields give no food, and there are no cattle in the stalls,', 'अञ्जीरको रूखमा मुना नलागे पनि, दाखका बोटमा फल नलागे पनि, खेतले अन्न नदिए पनि, र गोठमा गाईवस्तु नभए पनि,'],
    ['habakkuk', 'yet I will be glad in the LORD. He is my strength. He makes my feet like the feet of a deer, and lets me walk on the heights.', 'तैपनि म परमप्रभुमा रमाउनेछु। उहाँ मेरो शक्ति हुनुहुन्छ। उहाँले मेरा खुट्टा हरिणका जस्तै बनाउनुहुन्छ, र मलाई उच्च ठाउँहरूमा हिँडाउनुहुन्छ।'], 1]);
});
