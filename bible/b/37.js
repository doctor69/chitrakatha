/* Haggai. Each scene names its verses; together they cover the whole book. English words: retold from the World English Bible. Nepali words: shortened and simplified from the Nepali Unlocked Literal Bible (c) 2019 Door43 World Missions Community, CC BY-SA 4.0, and under the same licence. People who come back in several books are in cast.js. */
people({ haggai: { like: 'old', name: ['Haggai', 'हाग्गै'], mantle: '#7A6A3A' }, zerubbabel: { like: 'man3', name: ['Zerubbabel', 'यरुबाबेल'] }, joshuap: { like: 'highpriest', name: ['Joshua the high priest', 'प्रधान पुजारी यहोशू'] } });

part('Build the house', 'भवन बनाओ', () => {
  scene('1:1-15', 'ruins', { light: 'day>dawn', props: 'house@-280,s=1 stones@180,s=.9 cedar@290,s=.8,in=3.95', cast: 'haggai@0 zerubbabel@110 joshuap@170 folk@-120,in=3.95,up folkw@-170,in=3.95' }, [
    ['The people had been back from Babylon for eighteen years, and the temple still lay in ruins. "The time has not come yet," they said.', 'मानिसहरू बेबिलोनबाट फर्केको अठार वर्ष भइसकेको थियो, र मन्दिर अझै भग्नावशेष थियो। "अझै समय आएको छैन," तिनीहरूले भने।'],
    ['haggai', 'Is it time for you to live in panelled houses, while this house is a ruin?', 'यो भवन भग्नावशेष हुँदा के तिमीहरूको निम्ति सुन्दर घरहरूमा बस्ने समय हो?'],
    ['haggai', 'Think about it. You sow much and bring in little. You eat, and are not full. You earn your pay, and put it in a bag with holes.', 'विचार गर। तिमीहरू धेरै छर्छौ, र थोरै भित्र्याउँछौ। तिमीहरू खान्छौ, तर अघाउँदैनौ। ज्याला कमाउँछौ, र प्वाल परेको थैलीमा हाल्छौ।'],
    ['lord', 'You looked for much, and it was little, and I blew it away. That is why the sky has held back its dew.', 'तिमीहरूले धेरै खोज्यौ, र थोरै भयो, र मैले त्यो उडाइदिएँ। आकाशले आफ्नो शीत रोकेको कारण त्यही हो।'],
    ['lord', 'Go up the hills, bring wood, and build. I am with you.', 'पहाडमा उक्ल, काठ ल्याओ, र बनाओ। म तिमीहरूसँग छु।'],
    ['And in twenty-three days they were at work.', 'अनि तेइस दिनमै तिनीहरू काममा लागे।'],
    ['Zerubbabel the governor and Joshua the high priest had listened, and all the people with them.', 'बडाहाकिम यरुबाबेल र प्रधान पुजारी यहोशूले, र तिनीहरूसँगै सबै मानिसले, सुनेका थिए।']]);
  scene('2:1-23', 'ruins', { light: 'dawn>gold', props: 'stones@-200,s=1 temple@230,s=.6,in=0.95', cast: 'haggai@0 old@-90,sad,out=2.9 oldwoman@-140,sad,out=2.9 zerubbabel@80 joshuap@-60,in=.95' }, [
    ['Some of the old ones had seen Solomon\'s temple, and this new one looked like nothing to them.', 'केही वृद्धहरूले सोलोमनको मन्दिर देखेका थिए, र यो नयाँ तिनीहरूलाई केही पनि होइनझैँ लाग्यो।'],
    ['lord', 'Be strong, Zerubbabel. Be strong, Joshua. Be strong, all you people, and work. My Spirit stays with you. Do not be afraid.', 'बलियो हो, यरुबाबेल। बलियो हो, यहोशू। सबै मानिसहरू, बलियो होओ, र काम गर। मेरो आत्मा तिमीहरूसँग रहन्छ। नडराओ।'],
    ['lord', 'In a little while I will shake the heavens and the earth, and the treasures of all nations will come here. The silver is mine, and the gold is mine.', 'अलि बेरमा म आकाश र पृथ्वी हल्लाउनेछु, र सबै जातिका धन यहाँ आउनेछन्। चाँदी मेरो हो, र सुन मेरै हो।'],
    ['lord', 'The glory of this house will be greater than that of the first, and in this place I will give peace.', 'यस भवनको महिमा पहिलेकोभन्दा महान् हुनेछ, र यस ठाउँमा म शान्ति दिनेछु।'],
    ['He asked the priests: if holy meat touches bread, does the bread become holy? No. But dirt does spread. So it was with a people who worked with careless hearts. "But from this day on I will bless you."', 'उनले पुजारीहरूलाई सोधे: पवित्र मासुले रोटी छुँदा के रोटी पवित्र हुन्छ? हुँदैन। तर फोहोर त सर्छ। लापरवाह हृदयले काम गर्ने मानिसहरू त्यस्तै थिए। "तर आजदेखि म तिमीहरूलाई आशिष् दिनेछु।"'],
    ['lord', 'And you, Zerubbabel my servant, I will wear like a ring with my own seal, for I have chosen you.', 'अनि यरुबाबेल, मेरो दास, म तँलाई मेरो आफ्नै छाप भएको औँठीझैँ लगाउनेछु, किनकि मैले तँलाई चुनेको छु।'], 1]);
});
