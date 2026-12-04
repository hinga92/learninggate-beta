/* Learn together, Grades 2–5 (0.6.0). Same four parts as family.js: See it two ways, Together, Try it, Talk, plus a family letter.
   All lessons, passages, examples and problems are original, written for Learning Gate and matched to the California / Common Core
   standards named in curriculum.js (skill ids below). No publisher's text, art or problems are used. */
'use strict';

const flBig = (n, maxLen) => ({maxLen: maxLen || Math.max(3, String(n).length)});
const flNumL = (skill, prompt, say, answer, hint, visual) => Object.assign(flNum(skill, prompt, say, answer, hint, visual), flBig(answer));
const flPV = cols => `<div class="flpv">${cols.map(([d, l]) => `<span><b>${d}</b><small>${l}</small></span>`).join('')}</div>`;
const flMoney = c => '$' + (c / 100).toFixed(2);
const flLayers = (l, w, h) => `<div class="row">${Array.from({length: h}, (_, i) => `<div style="text-align:center">${gridSVG(l, w)}<div class="muted" style="font-size:18px">layer ${i + 1}</div></div>`).join('')}</div>`;

// ---------- original reading texts for Grades 2–5 ----------
const FL_INFO = [
  {t: 'Why Camels Do Well in the Desert', text: ['Camels are built for hot, dry places.', 'Their wide, flat feet stop them from sinking into soft sand.', 'Long eyelashes keep blowing sand out of their eyes.', 'A camel can go for days without drinking, because its body saves water very carefully.'],
    main: 'Camels have body parts that help them live in the desert.', details: ['Wide, flat feet stop them sinking into sand.', 'Long eyelashes keep sand out of their eyes.', 'Their bodies save water very carefully.'],
    notMain: ['Camels like to eat sweet fruit.', 'Deserts are always cold at night.'], notDetail: 'Camels can swim across wide rivers.', title: 'Made for the Desert', notTitle: ['My Pet Fish', 'A Rainy Day in Town'],
    summary: 'Camels live well in deserts because their feet, eyelashes and bodies are made for heat, sand and little water.'},
  {t: 'How Bees Help Our Food Grow', text: ['Bees fly from flower to flower to drink a sweet juice called nectar.', 'As they move, yellow pollen sticks to their fuzzy bodies.', 'When a bee lands on the next flower, some pollen rubs off.', 'This helps the plant make fruit and seeds, like apples, beans and pumpkins.'],
    main: 'Bees help plants make fruit and seeds by carrying pollen.', details: ['Bees drink nectar from flowers.', 'Pollen sticks to their fuzzy bodies.', 'Pollen rubs off on the next flower.'],
    notMain: ['Bees build houses out of mud.', 'Pumpkins grow best in the snow.'], notDetail: 'Bees sleep in the ocean at night.', title: 'Busy Helpers in the Garden', notTitle: ['The Fastest Car', 'How to Bake Bread'],
    summary: 'Bees carry pollen from flower to flower, which helps plants grow fruit and seeds we eat.'},
  {t: 'Rainwater Tanks', text: ['In many towns, people collect rain from their roofs.', 'Gutters carry the water into a big tank.', 'Families use the stored water for washing, cooking and their gardens.', 'Saving rainwater means less walking to fetch water and more water during dry months.'],
    main: 'Collecting rainwater in tanks helps families have water when they need it.', details: ['Gutters carry rain from the roof into a tank.', 'Families use the water for washing and cooking.', 'Stored water helps during dry months.'],
    notMain: ['Rain makes roads slippery.', 'Tanks are painted many colours.'], notDetail: 'Rain falls only on Mondays.', title: 'Saving Every Drop', notTitle: ['A Trip to the Zoo', 'My Best Birthday'],
    summary: 'People catch rain from their roofs in tanks so they have water for daily jobs and dry months.'},
  {t: 'The Moon Changes Shape', text: ['Some nights the moon looks round. Other nights it is a thin curve.', 'The moon does not really change shape.', 'It has no light of its own; we see the part that the sun lights up.', 'As the moon travels around Earth, we see more or less of its bright side.'],
    main: 'The moon seems to change shape because we see different amounts of its sunlit side.', details: ['The moon has no light of its own.', 'The sun lights up part of the moon.', 'The moon travels around Earth.'],
    notMain: ['The moon is made of cheese.', 'Stars are bigger than the sun.'], notDetail: 'The moon shines with its own fire.', title: 'Why the Moon Looks Different', notTitle: ['Planting Beans', 'The Lost Kitten'],
    summary: 'The moon looks like it changes shape because, as it moves around Earth, we see different amounts of the part lit by the sun.'}
];
const FL_FICTION = [
  {t: 'The Broken Kite', text: ['Imani built a kite from sticks and an old plastic bag.', 'She wanted to fly it higher than her brother\'s kite.', 'But on the first windy day, the tail ripped and the kite spun into the grass.', 'So Imani tied on a longer tail made of strips of cloth.', 'Then her kite climbed high into the sky, and her brother cheered.'],
    sw: ['Imani', 'to fly her kite higher than her brother\'s', 'the tail ripped and the kite crashed', 'she tied on a longer cloth tail', 'the kite flew high and her brother cheered'],
    summary: 'Imani wanted her kite to fly high, but the tail ripped, so she made a longer tail and then it flew.', notSummary: ['Imani\'s brother went to the shop to buy bread.', 'Imani liked sticks and plastic bags.']},
  {t: 'Dev and the Market Sum', text: ['Dev helped his aunt sell oranges at the market.', 'He wanted to give every customer the right change.', 'But the first customer paid with a big note, and Dev got confused.', 'So he counted up from the price, coin by coin, the way his aunt showed him.', 'Then he gave the right change, and his aunt let him run the stall for an hour.'],
    sw: ['Dev', 'to give every customer the right change', 'he got confused by a big note', 'he counted up from the price', 'he got it right and ran the stall'],
    summary: 'Dev wanted to give correct change, but a big note confused him, so he counted up from the price and got it right.', notSummary: ['Oranges are orange and round.', 'Dev\'s aunt has a red umbrella.']},
  {t: 'The School Garden', text: ['Ms. Otieno\'s class planted beans in the school garden.', 'They wanted a big harvest to share at the end of term.', 'But goats kept wandering in and eating the young plants.', 'So the class built a fence from sticks and old wire.', 'Then the beans grew tall, and every family took some home.'],
    sw: ['Ms. Otieno\'s class', 'a big bean harvest to share', 'goats kept eating the plants', 'they built a fence', 'the beans grew and every family took some home'],
    summary: 'A class wanted a bean harvest, but goats ate the plants, so they built a fence and the beans grew.', notSummary: ['Goats have four legs.', 'The class went on a trip to the beach.']}
];
const FL_CONTEXT = [
  ['The soup was so <b>scalding</b> that Ana waited ten minutes before taking a sip.', 'scalding', 'very hot', ['very cold', 'very salty']],
  ['Sam was <b>exhausted</b> after the long race, so he lay down and fell asleep.', 'exhausted', 'very tired', ['very hungry', 'very angry']],
  ['The path was <b>narrow</b>, not wide, so we walked in a single line.', 'narrow', 'not wide', ['very long', 'very muddy']],
  ['Please <b>discard</b> the old papers; throw them into the recycling bin.', 'discard', 'throw away', ['keep safe', 'read again']],
  ['The baby goat was <b>timid</b> and hid behind its mother whenever people came close.', 'timid', 'shy and easily scared', ['brave and loud', 'hungry and sleepy']],
  ['Lena felt <b>elated</b>, jumping and laughing when she heard she won.', 'elated', 'very happy', ['very bored', 'very worried']],
  ['The river was <b>murky</b>, so we could not see the fish under the brown water.', 'murky', 'dark and hard to see through', ['clear and clean', 'fast and loud']],
  ['Grandpa is <b>frugal</b>: he saves money and never buys things he does not need.', 'frugal', 'careful with money', ['very rich', 'very funny']],
  ['After the storm, the town was <b>deserted</b>; there was not a single person on the street.', 'deserted', 'empty of people', ['very crowded', 'very clean']],
  ['The thick book was <b>enormous</b>, much bigger than any other book on the shelf.', 'enormous', 'very big', ['very small', 'very old']]
];
const FL_PURPOSE = [
  ['Lions sleep up to 20 hours a day. They hunt mostly at night when it is cooler.', 'to inform'],
  ['Everyone should wear a helmet when riding a bike. Helmets keep your head safe, so buy one today!', 'to persuade'],
  ['Pip the frog wanted to dance, but every time he jumped, he landed in a puddle. Splash!', 'to entertain'],
  ['Water boils at 100 degrees Celsius at sea level. Steam rises as the water turns into gas.', 'to inform'],
  ['Our library needs more books. Please bring one book you have finished reading on Friday!', 'to persuade'],
  ['The moon tried to hide behind a cloud, but the stars kept giggling and gave it away.', 'to entertain'],
  ['Mangoes grow on tall trees and turn yellow or red when they are ripe.', 'to inform'],
  ['Vote for Zawadi for class captain! She listens to everyone and always keeps her promises.', 'to persuade']
];
const FL_AFFIX = {
  pre: [['un', 'not', 'happy', 'unhappy', 'not happy'], ['re', 'again', 'read', 'reread', 'read again'], ['pre', 'before', 'heat', 'preheat', 'heat before'], ['dis', 'not or opposite of', 'agree', 'disagree', 'not agree'], ['un', 'not', 'safe', 'unsafe', 'not safe'], ['re', 'again', 'build', 'rebuild', 'build again']],
  suf: [['ful', 'full of', 'joy', 'joyful', 'full of joy'], ['less', 'without', 'fear', 'fearless', 'without fear'], ['ly', 'in a way that is', 'quick', 'quickly', 'in a quick way'], ['er', 'a person who', 'teach', 'teacher', 'a person who teaches'], ['less', 'without', 'care', 'careless', 'without care'], ['ful', 'full of', 'help', 'helpful', 'full of help']]
};

FAMILY_LESSONS.push(
  {id: 'groups', icon: '🥚', title: 'Multiplication: equal groups and arrays', kid: 'Groups of the same size', subject: 'math', grades: [2, 3], skills: ['m3_mult', 'm2_array'],
    letter: {learning: 'Your child is learning that multiplication means <b>equal groups</b>. 4 × 3 means 4 groups of 3, which is 3 + 3 + 3 + 3 = 12. An <b>array</b> shows the same thing as rows.',
      why: 'Seeing groups and arrays makes multiplication facts make sense instead of just being memorised, and it leads straight into division and area.',
      words: [['equal groups', 'groups that all have the same number'], ['array', 'objects in rows and columns'], ['factor', 'a number being multiplied'], ['product', 'the answer to a multiplication']],
      tips: ['Point out arrays at home: egg trays, window panes, muffin tins, seats on a bus.', 'Ask your child to say it both ways: 4 rows of 3, and 3 columns of 4.']},
    see() { const r = R(2, 5), c = R(3, 6), p = r * c; return [
      {html: `<p>There are <b>${r}</b> bags. Each bag has <b>${c}</b> mangoes. How many mangoes?</p>${arraySVG(r, c, '🥭')}`, say: `There are ${r} bags. Each bag has ${c} mangoes. How many mangoes are there?`},
      {html: `<p>Way 1: add the groups.</p>${flEq(Array(r).fill(c).join(' + ') + ' = ' + p)}`, say: `Way one. Add the groups. ${Array(r).fill(c).join(' plus ')} equals ${p}.`},
      {html: `<p>Way 2: an <b>array</b>. ${r} rows of ${c}.</p>${arraySVG(r, c)}${flEq(`${r} × ${c} = ${p}`)}`, say: `Way two. An array. ${r} rows of ${c}. ${r} times ${c} equals ${p}.`},
      {html: `<p>Turn the array around: ${c} rows of ${r}. Same total!</p>${flEq(`${c} × ${r} = ${p}`)}`, say: `Turn the array around. ${c} rows of ${r}. ${c} times ${r} is also ${p}.`}]; },
    together: {materials: '30 small things (beans, bottle tops, buttons) or an egg tray or muffin tin',
      steps: ['Pick two numbers from 2 to 6: one for the number of groups, one for how many in each.', 'Your child builds the groups, then lines them up in rows to make an array.', 'Count by the group size (3, 6, 9…) to find the total.', 'Turn the rows into columns. Is the total still the same?', 'Your child says the fact both ways (below).'],
      say: () => { const r = R(2, 5), c = R(3, 6); return `${r} groups of ${c} is ${r * c}. ${r} times ${c} equals ${r * c}.`; }},
    talk: ['How many wheels on 4 cars? On 6 bicycles?', 'An egg tray has 2 rows of 6. How many eggs in 3 trays?', 'At the shop: 5 packs of 4 juice boxes. How many boxes?', 'Ask: "Is 3 × 5 the same as 5 × 3? How do you know?"'],
    tryit: [
      () => { const r = R(2, 5), c = R(2, 6); return flNum('m2_array', 'How many in all?', `How many in all? Count the rows of ${c}.`, r * c, `${r} rows of ${c}. Count by ${c}s.`, arraySVG(r, c)); },
      () => { const a = R(2, 9), b = R(2, 9); return flNum('m3_mult', `${a} × ${b} = ?`, `What is ${a} times ${b}?`, a * b, `${a} groups of ${b}. Count by ${b}s ${a} times.`); },
      () => { const r = R(3, 5), c = R(2, 9); return flChoice('m3_mult', `Which is the same as <b>${Array(r).fill(c).join(' + ')}</b>?`, `Which is the same as adding ${c}, ${r} times?`, `${r} × ${c}`, [`${r} + ${c}`, `${c} × ${c}`, `${r} × ${r}`], `Count how many ${c}s are added.`, '', {wordChoices: true}); },
      () => { const nm = flName(), p = R(3, 6), k = R(4, 8); return flNum('m3_mult', `${esc(nm)} buys ${p} packs of pencils. Each pack has ${k} pencils. How many pencils?`, `${nm} buys ${p} packs of pencils. Each pack has ${k} pencils. How many pencils?`, p * k, `${p} equal groups of ${k}: ${p} × ${k}.`); },
      () => { const a = R(2, 9), b = R(2, 9); return flNum('m3_mult', `${a} × ${b} = ${a * b}<br>${b} × ${a} = ?`, `${a} times ${b} is ${a * b}. So what is ${b} times ${a}?`, a * b, 'Turn-around facts have the same product.'); }]},

  {id: 'share', icon: '🍬', title: 'Division: sharing into equal groups', kid: 'Share it fairly', subject: 'math', grades: [3, 4], skills: ['m3_div', 'm3_unknown'],
    letter: {learning: 'Your child is learning that division means <b>sharing into equal groups</b>. 15 ÷ 3 asks "15 shared by 3, how many each?" and the answer is 5. Every division matches a multiplication: 3 × 5 = 15.',
      why: 'Knowing that division is the opposite of multiplication turns every division fact into a times-table fact the child already knows.',
      words: [['divide', 'share into equal groups'], ['dividend', 'the amount being shared'], ['divisor', 'how many groups (or how many in each group)'], ['quotient', 'the answer to a division']],
      tips: ['Share snacks fairly with real objects: deal them out one at a time, like cards.', 'Ask: "What times-table fact helps you here?"']},
    see() { const g = R(3, 5), e = R(3, 7), n = g * e; return [
      {html: `<p><b>${n}</b> sweets are shared fairly by <b>${g}</b> friends. How many each?</p>${flDots(n)}`, say: `${n} sweets are shared fairly by ${g} friends. How many does each friend get?`},
      {html: `<p>Way 1: deal them out one at a time, like cards. Each friend gets a row.</p>${arraySVG(g, e, '🍬')}`, say: `Way one. Deal them out one at a time, like cards. Each friend gets one row of ${e}.`},
      {html: `<p>Way 2: think multiplication. ${g} times what makes ${n}?</p>${flEq(`${g} × ? = ${n}`)}`, say: `Way two. Think multiplication. ${g} times what number makes ${n}? It's ${e}.`},
      {html: `<p>Each friend gets <b>${e}</b>.</p>${flEq(`${n} ÷ ${g} = ${e}`)}`, say: `Each friend gets ${e}. ${n} divided by ${g} equals ${e}.`}]; },
    together: {materials: '12 to 30 small things (beans, nuts, bottle tops) and 2 to 5 plates or cups',
      steps: ['Count out a number of things (try 12, 18, 20 or 24).', 'Choose how many plates. Your child deals the things out one at a time.', 'Check: does every plate have the same amount? Are any left over?', 'Write the division and the multiplication that match.', 'Your child says the fact both ways (below).'],
      say: () => { const g = R(2, 5), e = R(2, 8); return `${g * e} shared into ${g} groups is ${e} each, because ${g} times ${e} is ${g * e}.`; }},
    talk: ['We have 24 biscuits and 4 people. How many each?', 'A bus has 32 seats in rows of 4. How many rows?', 'Ask: "If 6 × 7 = 42, what is 42 ÷ 6?"', 'Share a chapati or pizza into equal parts. How many pieces each?'],
    tryit: [
      () => { const g = R(2, 9), e = R(2, 9); return flNum('m3_div', `${g * e} ÷ ${g} = ?`, `What is ${g * e} divided by ${g}?`, e, `${g} times what number makes ${g * e}?`); },
      () => { const g = R(2, 9), e = R(2, 9); return flNum('m3_unknown', `${g} × ? = ${g * e}`, `${g} times what number equals ${g * e}?`, e, `Count by ${g}s until you reach ${g * e}.`); },
      () => { const nm = flName(), g = R(3, 6), e = R(3, 8); return flNum('m3_div', `${esc(nm)} has ${g * e} stickers to share equally among ${g} friends. How many does each friend get?`, `${nm} has ${g * e} stickers to share equally among ${g} friends. How many does each friend get?`, e, `${g * e} ÷ ${g}. Think: ${g} × ? = ${g * e}`); },
      () => { const g = R(3, 9), e = R(3, 9); return flChoice('m3_div', `Which fact helps with <b>${g * e} ÷ ${g}</b>?`, `Which multiplication fact helps with ${g * e} divided by ${g}?`, `${g} × ${e} = ${g * e}`, [`${g} + ${e} = ${g + e}`, `${g * e} − ${g} = ${g * e - g}`, `${g} × ${e + 1} = ${g * (e + 1)}`], 'Division and multiplication use the same three numbers.', '', {wordChoices: true}); },
      () => { const g = R(2, 5), e = R(3, 6); return flNum('m3_div', `${g * e} beans are put into ${g} equal rows. How many in each row?`, `${g * e} beans are put into ${g} equal rows. How many in each row?`, e, 'Count one row.', arraySVG(g, e, '🫘')); }]},

  {id: 'fracline', icon: '📏', title: 'Fractions on a number line', kid: 'Equal parts of one whole', subject: 'math', grades: [3, 4], skills: ['m3_frac'],
    letter: {learning: 'Your child is learning that a fraction like 3/4 means <b>3 of 4 equal parts</b> of one whole, and that fractions are numbers with their own place on a <b>number line</b> between 0 and 1.',
      why: 'Seeing fractions as numbers on a line (not just slices of pizza) prepares children to compare, add and later work with decimals.',
      words: [['fraction', 'a number that names equal parts of a whole'], ['numerator', 'the top number: how many parts we have'], ['denominator', 'the bottom number: how many equal parts the whole is cut into'], ['unit fraction', 'one part, like 1/4']],
      tips: ['The parts must be EQUAL. A cake cut into 4 uneven pieces is not quarters.', 'Fold a strip of paper into 2, 4 or 8 equal parts and mark it like a ruler.']},
    see() { const d = pick([2, 3, 4, 6, 8]), k = R(1, d - 1); return [
      {html: `<p>This bar is one whole, cut into <b>${d}</b> equal parts. <b>${k}</b> are shaded.</p>${fracBarSVG(k, d)}`, say: `This bar is one whole, cut into ${d} equal parts. ${k} parts are shaded.`},
      {html: `<p>Way 1: count the parts. ${k} of ${d} equal parts is <b>${k}/${d}</b>.</p>${flEq(`${k}/${d}`)}`, say: `Way one. Count the parts. ${k} of ${d} equal parts is ${k} over ${d}.`},
      {html: `<p>Way 2: a number line from 0 to 1, cut into ${d} equal jumps. ${k}/${d} is ${k} jumps from 0.</p>${numberLineSVG(d, k)}`, say: `Way two. A number line from 0 to 1, cut into ${d} equal jumps. ${k} over ${d} is ${k} jumps from zero.`},
      {html: `<p>${d} jumps reach 1. So <b>${d}/${d} = 1</b> whole!</p>${numberLineSVG(d, d)}${flEq(`${d}/${d} = 1`)}`, say: `${d} jumps reach one. So ${d} over ${d} equals one whole.`}]; },
    together: {materials: 'Strips of paper (or a long ribbon), a pencil and a ruler if you have one',
      steps: ['Fold a strip of paper in half. Open it and mark 0, 1/2 and 1.', 'Fold another strip into 4 equal parts. Mark 0, 1/4, 2/4, 3/4 and 1.', 'Lay the strips one above the other. Which marks line up?', 'Your child points to a fraction you call out.', 'Your child says where the fraction is (below).'],
      say: () => { const d = pick([3, 4, 6, 8]), k = R(1, d - 1); return `${k}/${d} is ${k} of ${d} equal jumps from 0 to 1.`; }},
    talk: ['Cut bread or a chapati into equal parts. What fraction did you eat?', 'Ask: "Is half of a small orange the same as half of a big one?"', 'A water bottle is 3/4 full. Is that more or less than half?', 'On a ruler or tape measure, find 1/2 and 1/4 of an inch or a centimetre.'],
    tryit: [
      () => { const d = pick([2, 3, 4, 6, 8]), k = R(1, d - 1); return flChoice('m3_frac', 'What fraction is shaded?', 'What fraction of the bar is shaded?', `${k}/${d}`, [`${d}/${k}`, `${k}/${d + 1}`, `${d - k}/${d}`], 'Top: shaded parts. Bottom: all the equal parts.', fracBarSVG(k, d), {bigChoices: true}); },
      () => { const d = pick([3, 4, 6, 8]), k = R(1, d - 1); return flChoice('m3_frac', 'Which fraction is at the red dot?', 'Which fraction is at the red dot?', `${k}/${d}`, [`${k + 1}/${d}`, `${Math.max(1, k - 1)}/${d}`, `1/${k}`], 'Count the jumps from 0 to the dot. How many equal jumps make 1?', numberLineSVG(d, k), {bigChoices: true}); },
      () => { const d = pick([2, 3, 4, 6, 8]); return flNum('m3_frac', `How many <b>1/${d}</b> parts make one whole?`, `How many one-${d === 2 ? 'half' : d === 4 ? 'quarter' : d + 'th'} parts make one whole?`, d, `The whole is cut into ${d} equal parts.`, fracBarSVG(0, d)); },
      () => { const d = pick([4, 6, 8]), a = R(1, d - 1); let b = R(1, d - 1); if (a === b) b = a === 1 ? 2 : a - 1; return flChoice('m3_frac', `Which is bigger: <b>${a}/${d}</b> or <b>${b}/${d}</b>?`, `Which is bigger, ${a} over ${d}, or ${b} over ${d}?`, `${Math.max(a, b)}/${d}`, [`${Math.min(a, b)}/${d}`], 'Same size parts, so more parts is bigger.', '', {bigChoices: true}); },
      () => { const d = pick([2, 3, 4, 5, 6, 8]); return flNum('m3_frac', `${d}/${d} = ?`, `What is ${d} over ${d}?`, 1, 'All the parts together make one whole.'); }]},

  {id: 'area', icon: '🟩', title: 'Area and perimeter', kid: 'Inside and around', subject: 'math', grades: [3, 4], skills: ['m3_area', 'm3_perim'],
    letter: {learning: 'Your child is learning the difference between <b>area</b> (how many square units cover a shape) and <b>perimeter</b> (the distance all the way around it).',
      why: 'Area connects to multiplication (rows × columns) and both ideas are used in real jobs like building a fence or tiling a floor.',
      words: [['area', 'the space inside a flat shape, counted in square units'], ['perimeter', 'the distance around the outside of a shape'], ['square unit', 'a square 1 unit long on each side'], ['length / width', 'how long and how wide a rectangle is']],
      tips: ['Area is "how much carpet"; perimeter is "how much fence".', 'Use floor tiles or a chessboard to count area, and walk around a table to feel perimeter.']},
    see() { const w = R(3, 7), h = R(2, 5); return [
      {html: `<p>A garden is <b>${w}</b> metres long and <b>${h}</b> metres wide.</p>${rectSVG(w, h, 'm')}`, say: `A garden is ${w} metres long and ${h} metres wide.`},
      {html: `<p>Area, way 1: count the square metres inside.</p>${gridSVG(w, h)}`, say: `Area, way one. Count the square metres inside. There are ${w * h}.`},
      {html: `<p>Area, way 2: ${h} rows of ${w} is a multiplication!</p>${flEq(`${w} × ${h} = ${w * h} square metres`)}`, say: `Area, way two. ${h} rows of ${w}. ${w} times ${h} equals ${w * h} square metres.`},
      {html: `<p><b>Perimeter</b> is the fence all the way around: add every side.</p>${flEq(`${w} + ${h} + ${w} + ${h} = ${2 * (w + h)} m`)}`, say: `Perimeter is the fence all the way around. Add every side. ${w} plus ${h} plus ${w} plus ${h} equals ${2 * (w + h)} metres.`}]; },
    together: {materials: 'Squared paper (or draw a grid), a ruler or a piece of string, and a table, book or rug to measure',
      steps: ['Draw a rectangle on squared paper, for example 5 squares by 3 squares.', 'Your child counts the squares inside: that is the area.', 'Your child counts the edges all the way around: that is the perimeter.', 'Measure a real table or book with string or a ruler and work out both.', 'Your child explains the difference (below).'],
      say: () => { const w = R(3, 6), h = R(2, 4); return `A ${w} by ${h} rectangle has an area of ${w * h} squares and a perimeter of ${2 * (w + h)}.`; }},
    talk: ['How many floor tiles cover the kitchen? Count the rows and columns.', 'Ask: "Is the fence around a field its area or its perimeter?"', 'Measure a window with your hands: how many hands long and wide?', 'Ask: "Can two rectangles have the same area but different perimeters?"'],
    tryit: [
      () => { const w = R(2, 6), h = R(2, 5); return flNum('m3_area', 'What is the area in square units?', 'What is the area? Count the square units inside.', w * h, `${h} rows of ${w}: ${w} × ${h}.`, gridSVG(w, h)); },
      () => { const w = R(3, 9), h = R(2, 7); return flNum('m3_area', 'What is the area?', `What is the area of a rectangle ${w} centimetres long and ${h} centimetres wide?`, w * h, `Area = length × width = ${w} × ${h}.`, rectSVG(w, h, 'cm')); },
      () => { const w = R(3, 9), h = R(2, 7); return flNum('m3_perim', 'What is the perimeter?', `What is the perimeter of a rectangle ${w} metres long and ${h} metres wide?`, 2 * (w + h), `Add all four sides: ${w} + ${h} + ${w} + ${h}.`, rectSVG(w, h, 'm')); },
      () => { const s = R(3, 9); return flNum('m3_perim', `A square has sides of <b>${s}</b> cm. What is its perimeter?`, `A square has sides of ${s} centimetres. What is its perimeter?`, 4 * s, 'A square has 4 equal sides.'); },
      () => flChoice('m3_area', 'You want to cover a floor with carpet. Do you need the area or the perimeter?', 'You want to cover a floor with carpet. Do you need the area or the perimeter?', 'area', ['perimeter'], 'Covering the inside is area.', '', {bigChoices: true, speakChoices: true})]},

  {id: 'round', icon: '🏔️', title: 'Big numbers: place value and rounding', kid: 'Which ten or hundred is closer?', subject: 'math', grades: [3, 5], skills: ['m3_round', 'm4_place'],
    letter: {learning: 'Your child is learning what each digit in a big number is worth (in 4,672 the 6 means 6 hundreds) and how to <b>round</b> to the nearest ten, hundred or thousand.',
      why: 'Rounding is how we estimate: checking if an answer makes sense, or quickly working out a shopping total. It depends on really understanding place value.',
      words: [['digit', 'one of the symbols 0–9'], ['place value', 'what a digit is worth because of where it sits'], ['round', 'change a number to a nearby "friendly" number'], ['estimate', 'a close guess using rounded numbers']],
      tips: ['Use a number line: which ten or hundred is the number closer to?', 'The rule "5 or more, round up" comes from the halfway point.']},
    see() { const n = R(121, 979), h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10, lo = Math.floor(n / 10) * 10, r10 = Math.round(n / 10) * 10, r100 = Math.round(n / 100) * 100; return [
      {html: `<p>Look at <b>${n}</b>. Each digit has a value.</p>${flPV([[h, 'hundreds'], [t, 'tens'], [o, 'ones']])}`, say: `Look at ${n}. ${h} hundreds, ${t} tens and ${o} ones.`},
      {html: `<p>Round to the nearest ten. Way 1: a number line. ${n} is between <b>${lo}</b> and <b>${lo + 10}</b>.</p>${flEq(`${lo} … ${n} … ${lo + 10}`)}`, say: `Round to the nearest ten. Way one. A number line. ${n} is between ${lo} and ${lo + 10}. It is closer to ${r10}.`},
      {html: `<p>Way 2: look at the ones digit, <b>${o}</b>. ${o >= 5 ? '5 or more: round up.' : 'Less than 5: round down.'}</p>${flEq(`${n} → ${r10}`)}`, say: `Way two. Look at the ones digit, ${o}. ${o >= 5 ? 'Five or more, so round up' : 'Less than five, so round down'}. ${n} rounds to ${r10}.`},
      {html: `<p>To the nearest hundred, look at the tens digit, <b>${t}</b>.</p>${flEq(`${n} → ${r100}`)}`, say: `To the nearest hundred, look at the tens digit, ${t}. ${n} rounds to ${r100}.`}]; },
    together: {materials: 'Paper, a pencil, and some price tags, receipts or a calendar with big numbers',
      steps: ['Draw a long line. Mark 100 at one end and 200 at the other, with 150 in the middle.', 'Pick a number, like 168. Your child marks where it goes.', 'Ask: is it closer to 100 or 200? Then round to the nearest ten too.', 'Try rounding real prices to estimate a shopping total.', 'Your child explains the rounding (below).'],
      say: () => { const n = R(121, 979); return `${n} rounds to ${Math.round(n / 10) * 10} to the nearest ten and ${Math.round(n / 100) * 100} to the nearest hundred.`; }},
    talk: ['Shopping: round each price to the nearest ten (or dollar) to estimate the total.', 'How many people fit in a stadium? Round it to the nearest thousand.', 'Ask: "Why does 250 round up to 300?"', 'Read a big number on a sign or bill and say what each digit is worth.'],
    tryit: [
      () => { const n = R(12, 989); return flNumL('m3_round', `Round <b>${n}</b> to the nearest ten.`, `Round ${n} to the nearest ten.`, Math.round(n / 10) * 10, 'Look at the ones digit. 5 or more rounds up.'); },
      () => { const n = R(110, 990); return flNumL('m3_round', `Round <b>${n}</b> to the nearest hundred.`, `Round ${n} to the nearest hundred.`, Math.round(n / 100) * 100, 'Look at the tens digit. 5 or more rounds up.'); },
      () => { const n = R(1, 9) * 1000 + R(1, 9) * 100 + R(0, 99), d = String(n)[1], v = +d * 100; return flChoice('m4_place', `In <b>${commas(n)}</b>, what is the value of the ${d} in the hundreds place?`, `In ${n}, what is the value of the digit ${d} in the hundreds place?`, String(v), [String(+d * 10), String(+d * 1000), d], 'The hundreds place is the third digit from the right.', '', {bigChoices: true}); },
      () => { const h = R(1, 9), t = R(0, 9), o = R(0, 9); return flNumL('m4_place', `${h} hundreds, ${t} tens and ${o} ones = ?`, `What number is ${h} hundreds, ${t} tens and ${o} ones?`, 100 * h + 10 * t + o, `${h * 100} + ${t * 10} + ${o}.`); },
      () => { const n = R(1100, 9899); return flNumL('m4_place', `Round <b>${commas(n)}</b> to the nearest thousand.`, `Round ${n} to the nearest thousand.`, Math.round(n / 1000) * 1000, 'Look at the hundreds digit. 5 or more rounds up.'); }]},

  {id: 'fraceq', icon: '🍕', title: 'Equivalent fractions', kid: 'Same amount, different names', subject: 'math', grades: [4, 5], skills: ['m4_fraceq'],
    letter: {learning: 'Your child is learning that different fractions can name <b>the same amount</b>: 1/2 = 2/4 = 4/8. Multiplying (or dividing) the top and bottom by the same number makes an equivalent fraction.',
      why: 'Equivalent fractions are the key to comparing fractions and to adding fractions with different denominators, which comes in Grade 5.',
      words: [['equivalent', 'equal in value'], ['numerator', 'the top number'], ['denominator', 'the bottom number'], ['simplest form', 'when the top and bottom cannot be divided by the same number any more']],
      tips: ['Fold paper: fold in half, then fold again. The half is now 2 quarters.', 'Ask "What did you multiply the bottom by? Did you do the same to the top?"']},
    see() { const b = pick([2, 3, 4]), a = R(1, b - 1), m = pick([2, 3]); return [
      {html: `<p>Here is <b>${a}/${b}</b>.</p>${fracBarSVG(a, b)}`, say: `Here is ${a} over ${b}.`},
      {html: `<p>Way 1: cut every part into ${m} smaller equal parts. The shaded amount stays the same!</p>${fracBarSVG(a, b)}${fracBarSVG(a * m, b * m, '#27AE60')}`, say: `Way one. Cut every part into ${m} smaller equal parts. The shaded amount stays the same.`},
      {html: `<p>Way 2: multiply the top and the bottom by ${m}.</p>${flEq(`${a}/${b} = ${a} × ${m} / ${b} × ${m} = ${a * m}/${b * m}`)}`, say: `Way two. Multiply the top and the bottom by ${m}. ${a} times ${m} is ${a * m}. ${b} times ${m} is ${b * m}.`},
      {html: `<p>So <b>${a}/${b} = ${a * m}/${b * m}</b>. Same amount, different name.</p>`, say: `So ${a} over ${b} equals ${a * m} over ${b * m}. Same amount, different name.`}]; },
    together: {materials: 'Three strips of paper the same length, coloured pencils',
      steps: ['Fold one strip in half, one into quarters, one into eighths. Open them and draw the fold lines.', 'Colour 1/2 of the first strip. How many quarters cover the same length? How many eighths?', 'Write the fractions that are equal: 1/2 = 2/4 = 4/8.', 'Try 3/4: how many eighths is that?', 'Your child says an equivalent fraction (below).'],
      say: () => { const b = pick([2, 3, 4]), a = R(1, b - 1), m = pick([2, 3]); return `${a}/${b} is the same as ${a * m}/${b * m}.`; }},
    talk: ['Is half a pizza the same as two quarters of the same pizza?', 'A recipe needs 2/4 cup of rice. What simpler fraction is that?', 'Ask: "Which is more, 3/6 or 1/2?"', 'Share a chocolate bar: is 2 of 8 pieces the same as 1 of 4?'],
    tryit: [
      () => { const b = pick([2, 3, 4, 5]), a = R(1, b - 1), m = pick([2, 3, 4]); return flNum('m4_fraceq', `${a}/${b} = ?/${b * m}`, `${a} over ${b} equals what over ${b * m}?`, a * m, `The bottom was multiplied by ${m}. Do the same to the top.`); },
      () => flChoice('m4_fraceq', 'Which fraction equals <b>1/2</b>?', 'Which fraction is equal to one half?', pick(['2/4', '3/6', '4/8', '5/10']), ['2/3', '3/4', '1/4'], 'Half: the top is half of the bottom.', '', {bigChoices: true}),
      () => { const [n, d, s] = pick([[2, 4, '1/2'], [3, 9, '1/3'], [4, 8, '1/2'], [6, 8, '3/4'], [2, 6, '1/3'], [4, 10, '2/5'], [6, 9, '2/3']]); return flChoice('m4_fraceq', `Write <b>${n}/${d}</b> in simplest form.`, `What is ${n} over ${d} in simplest form?`, s, ['1/4', '2/3', '3/5', '1/2', '1/3', '3/4', '2/5'].filter(x => x !== s), 'Divide the top and bottom by the same number.', '', {bigChoices: true}); },
      () => { const [a, b, c, d, big] = pick([[1, 2, 3, 8, '1/2'], [2, 3, 5, 6, '5/6'], [3, 4, 5, 8, '3/4'], [1, 3, 2, 9, '1/3'], [2, 5, 3, 10, '2/5']]); return flChoice('m4_fraceq', `Which is bigger: <b>${a}/${b}</b> or <b>${c}/${d}</b>?`, `Which is bigger, ${a} over ${b}, or ${c} over ${d}?`, big, [big === `${a}/${b}` ? `${c}/${d}` : `${a}/${b}`], 'Make the bottoms the same, then compare the tops.', '', {bigChoices: true}); },
      () => { const b = pick([2, 3, 4]), a = R(1, b - 1), m = pick([2, 3]); return flChoice('m4_fraceq', 'These bars show the same amount. Which fraction is the green bar?', 'These bars show the same amount. Which fraction is the green bar?', `${a * m}/${b * m}`, [`${a}/${b * m}`, `${a * m}/${b}`, `${a + m}/${b + m}`], 'Count the green parts and all the parts.', fracBarSVG(a, b) + fracBarSVG(a * m, b * m, '#27AE60'), {bigChoices: true}); }]},

  {id: 'decmoney', icon: '💵', title: 'Decimals and money', kid: 'Tenths, hundredths and cents', subject: 'math', grades: [4, 5], skills: ['m4_dec', 'm5_decops'],
    letter: {learning: 'Your child is learning that decimals are another way to write fractions of 10 and 100: 0.3 = 3/10 and 0.25 = 25/100. Money is a great model: $1.25 is 1 dollar and 25 cents (25 hundredths of a dollar).',
      why: 'Decimals are everywhere: prices, measurements and sports times. Connecting them to money makes them real and easy to compare.',
      words: [['decimal point', 'the dot that separates whole numbers from parts'], ['tenth', 'one of 10 equal parts: 0.1'], ['hundredth', 'one of 100 equal parts: 0.01'], ['cent', 'one hundredth of a dollar']],
      tips: ['Read prices out loud: "$3.40 is 3 dollars and 40 cents."', '0.5 and 0.50 are the same. Extra zeros at the end of a decimal do not change it.']},
    see() { const d = R(1, 9), c = pick([5, 10, 15, 20, 25, 30, 40, 45, 50, 60, 75, 80, 95]), p2 = pick([25, 50, 75, 100, 125]); return [
      {html: `<p>A book costs <b>${flMoney(d * 100 + c)}</b>.</p>${flPV([[d, 'dollars'], ['.', ''], [Math.floor(c / 10), 'dimes (tenths)'], [c % 10, 'pennies (hundredths)']])}`, say: `A book costs ${d} dollars and ${c} cents.`},
      {html: `<p>Way 1: as a fraction. ${c} cents is <b>${c}/100</b> of a dollar.</p>${flEq(`0.${String(c).padStart(2, '0')} = ${c}/100`)}`, say: `Way one. As a fraction. ${c} cents is ${c} hundredths of a dollar.`},
      {html: `<p>Way 2: count money. ${d} dollars and ${c} cents.</p>${flEq(`${d} + 0.${String(c).padStart(2, '0')} = ${flMoney(d * 100 + c)}`)}`, say: `Way two. Count money. ${d} dollars plus ${c} cents.`},
      {html: `<p>Add a pen for ${flMoney(p2)}. Line up the decimal points!</p>${flEq(`${flMoney(d * 100 + c)} + ${flMoney(p2)} = ${flMoney(d * 100 + c + p2)}`)}`, say: `Add a pen for ${flMoney(p2)}. Line up the decimal points. The total is ${flMoney(d * 100 + c + p2)}.`}]; },
    together: {materials: 'Coins and notes (or paper money you draw), a few price tags or a shop receipt',
      steps: ['Set up a pretend shop with 4 items and prices like $1.25, $0.60, $2.05.', 'Your child pays with coins and says the price in dollars and cents.', 'Buy two items. Your child adds the prices, lining up the decimal points.', 'Work out the change from $5.', 'Your child reads a price as a decimal and a fraction (below).'],
      say: () => { const c = pick([25, 50, 75, 10, 5]); return `0.${String(c).padStart(2, '0')} dollars is ${c} cents, or ${c}/100 of a dollar.`; }},
    talk: ['At the shop: which costs more, $1.09 or $1.90?', 'A runner finished in 12.5 seconds. Is that more or less than 12 and a half?', 'Ask: "How many cents in a quarter of a dollar?"', 'Round prices to the nearest dollar to estimate the bill.'],
    tryit: [
      () => { const [a, b] = pick([['0.5', '0.45'], ['0.3', '0.29'], ['1.2', '1.09'], ['0.75', '0.8'], ['2.05', '2.5']]); const big = +a > +b ? a : b; return flChoice('m4_dec', `Which is bigger: <b>${a}</b> or <b>${b}</b>?`, `Which is bigger, ${a} or ${b}?`, big, [big === a ? b : a], 'Compare tenths first. 0.5 is the same as 0.50.', '', {bigChoices: true}); },
      () => { const c = pick([5, 10, 25, 30, 45, 60, 75, 90]); return flNum('m4_dec', `How many cents is <b>$0.${String(c).padStart(2, '0')}</b>?`, `How many cents is 0.${String(c).padStart(2, '0')} dollars?`, c, 'The two digits after the point are the cents.'); },
      () => { const a = R(1, 4) * 100 + pick([25, 50, 75]), b = pick([25, 50, 75, 100]); return flChoice('m5_decops', `${flMoney(a)} + ${flMoney(b)} = ?`, `What is ${flMoney(a)} plus ${flMoney(b)}?`, flMoney(a + b), [flMoney(a + b + 10), flMoney(a + b - 25), flMoney(a + b + 100)], 'Add the dollars, add the cents. 100 cents make a dollar.', '', {bigChoices: true}); },
      () => { const [dc, f] = pick([['0.3', '3/10'], ['0.7', '7/10'], ['0.25', '25/100'], ['0.09', '9/100'], ['0.5', '5/10']]); return flChoice('m4_dec', `<b>${dc}</b> = ?`, `${dc} is the same as which fraction?`, f, ['3/10', '7/10', '25/100', '9/100', '5/10', '3/100', '7/100'].filter(x => x !== f), 'One digit after the point is tenths. Two digits are hundredths.', '', {bigChoices: true}); },
      () => { const d = R(2, 9), c = pick([5, 8, 9]); return flChoice('m4_dec', `Write <b>${d} dollars and ${c} cents</b>.`, `How do you write ${d} dollars and ${c} cents?`, `$${d}.0${c}`, [`$${d}.${c}`, `$${d}.${c}0`, `$${c}.${d}`], 'Cents always take two places after the point.', '', {bigChoices: true}); }]},

  {id: 'steps', icon: '🪜', title: 'Two-step word problems', kid: 'One step, then the next', subject: 'math', grades: [3, 5], skills: ['m3_word2'],
    letter: {learning: 'Your child is learning to solve word problems that need <b>two steps</b>, for example: "3 packs of 6 juice boxes, and 4 are drunk. How many are left?" (3 × 6 = 18, then 18 − 4 = 14).',
      why: 'Real problems rarely take one step. Planning the steps, drawing a quick picture and checking whether the answer makes sense are skills used in every grade.',
      words: [['step', 'one calculation on the way to the answer'], ['bar model', 'a drawing with bars that shows the parts and the total'], ['estimate', 'a quick check of about how big the answer should be'], ['unknown', 'the number we are looking for']],
      tips: ['Ask "What do you need to find out first?"', 'After solving, ask "Does that answer make sense?"']},
    see() { const nm = flName(), p = R(3, 6), k = R(4, 9), g = R(3, p * k - 4), tot = p * k; return [
      {html: `<p><b>${esc(nm)}</b> buys ${p} packs of stickers. Each pack has ${k} stickers. ${esc(nm)} gives ${g} stickers to friends. How many are left?</p>`, say: `${nm} buys ${p} packs of stickers. Each pack has ${k} stickers. ${nm} gives ${g} stickers to friends. How many are left?`},
      {html: `<p>Step 1: how many stickers in all?</p>${arraySVG(p, k, '⭐')}${flEq(`${p} × ${k} = ${tot}`)}`, say: `Step one. How many stickers in all? ${p} packs of ${k}. ${p} times ${k} equals ${tot}.`},
      {html: `<p>Step 2: take away the ones given away.</p>${flEq(`${tot} − ${g} = ${tot - g}`)}`, say: `Step two. Take away the ${g} given away. ${tot} minus ${g} equals ${tot - g}.`},
      {html: `<p><b>${tot - g}</b> stickers are left. Check: is it less than ${tot}? Yes, it makes sense!</p>`, say: `${tot - g} stickers are left. Check. Is it less than ${tot}? Yes. It makes sense.`}]; },
    together: {materials: 'Paper and a pencil, and any small things to act it out (beans, coins)',
      steps: ['You tell a two-step story using your family, like "We bake 3 trays of 8 buns and eat 5."', 'Your child says what to work out first.', 'Your child draws a quick picture or bar model and solves step 1, then step 2.', 'Check together: does the answer make sense?', 'Your child makes up a two-step story for you to solve (below).'],
      say: () => { const p = R(2, 5), k = R(3, 8), g = R(2, 6); return `First ${p} times ${k} is ${p * k}. Then ${p * k} minus ${g} is ${p * k - g}.`; }},
    talk: ['We buy 2 bags of 6 oranges and eat 3. How many are left?', 'A trip is 45 minutes there and 45 back. We leave at 2:00. When are we home if we stay 1 hour?', 'Ask: "What do we need to find first?"', 'Plan a party: 4 tables with 6 chairs each, and 5 more people come. How many chairs?'],
    tryit: [
      () => { const nm = flName(), p = R(3, 6), k = R(4, 9), g = R(2, 12); return flNum('m3_word2', `${esc(nm)} has ${p} boxes with ${k} crayons in each. ${g} crayons break. How many crayons are not broken?`, `${nm} has ${p} boxes with ${k} crayons in each. ${g} crayons break. How many crayons are not broken?`, p * k - g, `First ${p} × ${k}, then take away ${g}.`); },
      () => { const a = R(12, 40), b = R(12, 40), c = R(5, 20); return flNum('m3_word2', `A shop had ${a} mangoes and got ${b} more. Then it sold ${c}. How many mangoes now?`, `A shop had ${a} mangoes and got ${b} more. Then it sold ${c}. How many mangoes now?`, a + b - c, `First add ${a} + ${b}, then subtract ${c}.`); },
      () => { const g = R(3, 6), e = R(3, 8), x = R(2, 9); return flNum('m3_word2', `${g * e} children are put into ${g} equal teams. Then ${x} more children join each team. How many children are in each team now?`, `${g * e} children are put into ${g} equal teams. Then ${x} more children join each team. How many children are in each team now?`, e + x, `First ${g * e} ÷ ${g}, then add ${x}.`); },
      () => { const price = R(3, 9), n = R(2, 5), paid = Math.ceil(price * n / 10) * 10 + (price * n % 10 === 0 ? 10 : 0); return flNum('m3_word2', `Pens cost $${price} each. You buy ${n} and pay with $${paid}. How much change?`, `Pens cost ${price} dollars each. You buy ${n} and pay with ${paid} dollars. How much change do you get?`, paid - price * n, `First ${n} × ${price}, then ${paid} minus that.`); },
      () => { const p = R(3, 6), k = R(4, 9), g = R(2, 10); const right = `${p} × ${k} − ${g}`; return flChoice('m3_word2', `There are ${p} rows of ${k} chairs. ${g} chairs are taken away. Which shows how to solve it?`, `There are ${p} rows of ${k} chairs. ${g} chairs are taken away. Which shows how to solve it?`, right, [`${p} + ${k} − ${g}`, `${p} × ${k} + ${g}`, `${p} × ${g} − ${k}`], 'Rows of chairs: multiply. Taken away: subtract.', '', {wordChoices: true}); }]},

  {id: 'volume', icon: '📦', title: 'Volume: filling a box with cubes', kid: 'Layers of cubes', subject: 'math', grades: [5, 5], skills: ['m5_volume'],
    letter: {learning: 'Your child is learning that <b>volume</b> is how many unit cubes fill a solid shape. A box 4 cubes long, 3 wide and 2 high holds 4 × 3 × 2 = 24 cubes.',
      why: 'Volume connects multiplication to real 3D space: boxes, rooms, water tanks. Thinking in layers (base area × height) makes the formula make sense.',
      words: [['volume', 'the amount of space inside a solid'], ['cubic unit', 'a cube 1 unit long on each side'], ['base', 'the bottom layer of the box'], ['height', 'how many layers tall']],
      tips: ['Build boxes with dice, sugar cubes or building blocks and count them in layers.', 'Ask "How many in one layer? How many layers?"']},
    see() { const l = R(2, 5), w = R(2, 4), h = R(2, 3); return [
      {html: `<p>A box is <b>${l}</b> cubes long, <b>${w}</b> wide and <b>${h}</b> high. How many cubes fill it?</p>`, say: `A box is ${l} cubes long, ${w} cubes wide and ${h} cubes high. How many cubes fill it?`},
      {html: `<p>Way 1: one layer has ${l} × ${w} = <b>${l * w}</b> cubes.</p>${gridSVG(l, w)}`, say: `Way one. One layer has ${l} times ${w}, which is ${l * w} cubes.`},
      {html: `<p>Stack ${h} layers.</p>${flLayers(l, w, h)}${flEq(`${l * w} × ${h} = ${l * w * h}`)}`, say: `Stack ${h} layers. ${l * w} times ${h} equals ${l * w * h}.`},
      {html: `<p>Way 2: the formula.</p>${flEq(`V = ${l} × ${w} × ${h} = ${l * w * h} cubic units`)}`, say: `Way two. The formula. Volume equals length times width times height. ${l} times ${w} times ${h} equals ${l * w * h} cubic units.`}]; },
    together: {materials: 'Dice, sugar cubes, building blocks or small boxes, and an empty box',
      steps: ['Build one layer of cubes in a rectangle, like 3 by 2.', 'Count the cubes in that layer.', 'Add a second and a third layer on top. Count by the layer.', 'Write it as length × width × height.', 'Your child explains the volume (below).'],
      say: () => { const l = R(2, 4), w = R(2, 3), h = R(2, 3); return `A ${l} by ${w} by ${h} box holds ${l * w * h} cubes: ${l * w} in each layer times ${h} layers.`; }},
    talk: ['How many juice boxes fit in a carton? Count one layer, then the layers.', 'Ask: "Which holds more, a tall thin box or a short wide one?"', 'A water tank is 2 m by 1 m by 1 m. How many cubic metres of water?', 'Look at a room: what would its length, width and height be?'],
    tryit: [
      () => { const l = R(2, 6), w = R(2, 5), h = R(2, 5); return flNumL('m5_volume', `A box is ${l} × ${w} × ${h} units. What is its volume?`, `A box is ${l} by ${w} by ${h} units. What is its volume in cubic units?`, l * w * h, `Multiply length × width × height.`); },
      () => { const l = R(2, 5), w = R(2, 4); return flNumL('m5_volume', 'How many cubes in one layer?', 'How many cubes are in one layer?', l * w, `${l} rows of ${w}.`, gridSVG(l, w)); },
      () => { const l = R(2, 4), w = R(2, 3), h = R(2, 3); return flNumL('m5_volume', 'How many cubes fill this box?', `Each layer has ${l * w} cubes. There are ${h} layers. How many cubes in all?`, l * w * h, `${l * w} × ${h}.`, flLayers(l, w, h)); },
      () => flChoice('m5_volume', 'Which tells the volume of a box?', 'Which tells you the volume of a box?', 'length × width × height', ['length + width + height', 'length × width', '2 × length + 2 × width'], 'Volume counts every layer, so all three sides are multiplied.', '', {wordChoices: true}),
      () => { const l = R(2, 6), w = R(2, 5), h = R(2, 5); return flNumL('m5_volume', `A box has volume ${l * w * h} cubic units. It is ${l} long and ${w} wide. How tall is it?`, `A box has volume ${l * w * h} cubic units. It is ${l} long and ${w} wide. How tall is it?`, h, `One layer is ${l} × ${w} = ${l * w}. How many layers make ${l * w * h}?`); }]},

  {id: 'mainidea', icon: '🎯', title: 'Main idea and details', kid: 'What is it mostly about?', subject: 'reading', grades: [2, 5], skills: ['r_passage'],
    letter: {learning: 'Your child is learning to find the <b>main idea</b> of a nonfiction text (what it is mostly about) and the <b>key details</b> that support it.',
      why: 'Separating the big idea from the details is how readers understand and remember what they read, and how they later write their own reports.',
      words: [['main idea', 'what the text is mostly about'], ['detail', 'a fact or example that tells more about the main idea'], ['topic', 'the subject in one or two words'], ['nonfiction', 'writing that gives true information']],
      tips: ['Think of a table: the main idea is the tabletop; the details are the legs that hold it up.', 'The title and the first sentence often give a clue to the main idea.']},
    see() { const p = pick(FL_INFO); return [
      {html: `<p>Read: <b>${esc(p.t)}</b></p><div class="flstory">${p.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>`, say: `${p.t}. ${p.text.join(' ')}`},
      {html: `<p>Way 1: ask "What is it <b>mostly</b> about?"</p><div class="flstory"><p>🎯 ${esc(p.main)}</p></div>`, say: `Way one. Ask, what is it mostly about? ${p.main}`},
      {html: `<p>Way 2: find the details that hold it up, like the legs of a table.</p><div class="flstory">${p.details.map(d => `<p>• ${esc(d)}</p>`).join('')}</div>`, say: `Way two. Find the details that hold it up, like the legs of a table. ${p.details.join(' ')}`},
      {html: `<p>Main idea on top, details underneath. 🪑</p><div class="flstory"><p><b>${esc(p.main)}</b></p></div>`, say: `The main idea goes on top, and the details hold it up. ${p.main}`}]; },
    together: {materials: 'A short nonfiction text: a page from a school book, a newspaper article, or a label on a food packet',
      steps: ['Read the text together, or take turns reading sentences.', 'Your child says in one sentence what it is mostly about.', 'Find two or three details that tell more about it. Underline them.', 'Draw a table: the main idea on the top, one detail on each leg.', 'Your child says the main idea and one detail (below).'],
      say: () => `The main idea is: ${pick(FL_INFO).main}`},
    talk: ['After the news on the radio, ask: "What was that story mostly about?"', 'Read a food packet: what is the main idea of the writing on the back?', 'Ask: "Which detail tells us the most?"', 'Your child tells you about a class lesson: main idea first, then two details.'],
    tryit: [
      () => { const p = pick(FL_INFO); return flChoice('r_passage', `<div class="flstory small">${p.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>What is the <b>main idea</b>?`, p.text.join(' ') + ' What is the main idea?', p.main, p.notMain, 'What is it mostly about?', '', {wordChoices: true, speakChoices: true}); },
      () => { const p = pick(FL_INFO); return flChoice('r_passage', `<div class="flstory small">${p.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>Which detail is in the text?`, p.text.join(' ') + ' Which detail is in the text?', pick(p.details), [p.notDetail, pick(p.notMain)], 'Look back at the text. Is it there?', '', {wordChoices: true, speakChoices: true}); },
      () => { const p = pick(FL_INFO); return flChoice('r_passage', `<div class="flstory small">${p.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>Which is the best <b>title</b>?`, p.text.join(' ') + ' Which is the best title?', p.title, p.notTitle, 'A good title tells the main idea.', '', {wordChoices: true, speakChoices: true}); },
      () => { const p = pick(FL_INFO); return flChoice('r_passage', `<div class="flstory small">${p.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>Which sentence is <b>NOT</b> a detail from the text?`, p.text.join(' ') + ' Which sentence is not a detail from the text?', p.notDetail, p.details.slice(0, 2), 'Two of these are in the text. One is not.', '', {wordChoices: true, speakChoices: true}); },
      () => flChoice('r_passage', 'The <b>main idea</b> of a text is…', 'The main idea of a text is what?', 'what it is mostly about', ['the first word', 'the longest sentence'], 'Think of the tabletop, not the legs.', '', {wordChoices: true, speakChoices: true})]},

  {id: 'context', icon: '🔍', title: 'Context clues', kid: 'Be a word detective', subject: 'reading', grades: [3, 5], skills: ['r_context'],
    letter: {learning: 'Your child is learning to work out the meaning of a new word from the <b>words and sentences around it</b> (context clues): a definition, an example, or an opposite.',
      why: 'Children meet thousands of new words in books. Using clues to work them out builds vocabulary much faster than stopping to look up every word.',
      words: [['context', 'the words and sentences around a word'], ['clue', 'a hint that helps you work something out'], ['definition clue', 'the sentence tells you what the word means'], ['opposite clue', 'a word like "not" or "but" shows the meaning by contrast']],
      tips: ['When your child meets a new word, ask "What clues are around it?" before giving the meaning.', 'Have your child replace the word with their guess. Does the sentence still make sense?']},
    see() { const [s, w, m] = pick(FL_CONTEXT); return [
      {html: `<p>Read the sentence. Do you know the word in bold?</p><div class="flstory"><p>${s}</p></div>`, say: `Read the sentence. ${s.replace(/<[^>]+>/g, '')} Do you know the word ${w}?`},
      {html: `<p>Way 1: look for <b>clues</b> around the word. What else does the sentence tell us?</p><div class="flstory"><p>${s}</p></div>`, say: `Way one. Look for clues around the word. What else does the sentence tell us?`},
      {html: `<p>Way 2: try a guess in its place. Does it still make sense?</p><div class="flstory"><p>${s.replace(/<b>[^<]+<\/b>/, `<b class="flhl">${esc(m)}</b>`)}</p></div>`, say: `Way two. Try a guess in its place. ${s.replace(/<b>[^<]+<\/b>/, m).replace(/<[^>]+>/g, '')} Yes, it makes sense.`},
      {html: `<p><b>${esc(w)}</b> means <b>${esc(m)}</b>. Clue found! 🔍</p>`, say: `${w} means ${m}. Clue found!`}]; },
    together: {materials: 'Any chapter book or magazine, sticky notes or paper strips',
      steps: ['While reading, find a word your child does not know. Do not say what it means yet.', 'Read the sentence before and after it.', 'Your child names the clue: a definition, an example, or an opposite.', 'Your child guesses the meaning and tries it in the sentence.', 'Check in a dictionary together. Your child says the word and its meaning (below).'],
      say: () => { const [, w, m] = pick(FL_CONTEXT); return `I think ${w} means ${m}, because of the clues in the sentence.`; }},
    talk: ['Use a big word on purpose at dinner ("This stew is scrumptious!") and let your child guess it.', 'Ask: "Which words in that sentence helped you?"', 'While listening to the radio, pick one new word and work it out together.', 'Play "fake word": invent a word and use it in a sentence; your child guesses what it means.'],
    tryit: Array.from({length: 5}, () => () => { const [s, w, m, wr] = pick(FL_CONTEXT); return flChoice('r_context', `<div class="flstory small"><p>${s}</p></div>What does <b>${esc(w)}</b> mean?`, `${s.replace(/<[^>]+>/g, '')} What does ${w} mean?`, m, wr, 'Read the words around it. Which meaning fits the sentence?', '', {wordChoices: true, speakChoices: true}); })},

  {id: 'affix', icon: '🧩', title: 'Prefixes and suffixes', kid: 'Word parts change meaning', subject: 'reading', grades: [2, 4], skills: ['r_prefix', 'r_suffix'],
    letter: {learning: 'Your child is learning that a <b>prefix</b> at the start of a word (un-, re-, pre-, dis-) and a <b>suffix</b> at the end (-ful, -less, -ly, -er) change the meaning of a base word: un + happy = not happy.',
      why: 'Knowing a few common word parts lets children read and understand hundreds of longer words on their own.',
      words: [['base word', 'the main word without anything added'], ['prefix', 'a word part added at the beginning'], ['suffix', 'a word part added at the end'], ['meaning', 'what a word tells us']],
      tips: ['Cover the prefix or suffix with a finger and read the base word first.', 'Collect word families: help, helpful, helpless, helper, unhelpful.']},
    see() { const [p, pm, b, w, wm] = pick(FL_AFFIX.pre), [s, sm, b2, w2, wm2] = pick(FL_AFFIX.suf); return [
      {html: `<p>Start with a base word.</p><div class="flword">${b}</div>`, say: `Start with a base word. ${b}.`},
      {html: `<p>Way 1: add a <b>prefix</b> at the start. <b>${p}-</b> means "${esc(pm)}".</p><div class="flword"><b class="flhl">${p}</b>${b}</div>${flEq(`${w} = ${wm}`)}`, say: `Way one. Add a prefix at the start. ${p} means ${pm}. ${w} means ${wm}.`},
      {html: `<p>Way 2: add a <b>suffix</b> at the end. <b>-${s}</b> means "${esc(sm)}".</p><div class="flword">${b2}<b class="flhl">${w2.slice(b2.length)}</b></div>${flEq(`${w2} = ${wm2}`)}`, say: `Way two. Add a suffix at the end. ${s} means ${sm}. ${w2} means ${wm2}.`},
      {html: `<p>Word sums: base word + word part = new meaning!</p>${flEq(`${p} + ${b} = ${w}`)}${flEq(`${b2} + ${s} = ${w2}`)}`, say: `Word sums. ${p} plus ${b} makes ${w}. ${b2} plus ${s} makes ${w2}.`}]; },
    together: {materials: 'Paper cut into cards and a pencil',
      steps: ['Write base words on cards: happy, kind, read, play, help, care, fear, quick.', 'Write prefixes and suffixes on other cards: un, re, pre, dis, ful, less, ly, er.', 'Your child joins cards to make real words.', 'For each new word, your child says what it means.', 'Your child makes a word sum and says its meaning (below).'],
      say: () => { const [p, , b, w, wm] = pick(FL_AFFIX.pre); return `${p} plus ${b} makes ${w}, which means ${wm}.`; }},
    talk: ['Spot word parts on signs: "unsafe", "refill", "careful", "helpful".', 'Ask: "If re- means again, what does redo mean?"', 'Describe things with -ful and -less: "a joyful song", "a sleepless night".', 'Name jobs with -er: teacher, farmer, driver, baker.'],
    tryit: [
      () => { const [, , , w, wm] = pick(FL_AFFIX.pre); const others = FL_AFFIX.pre.filter(x => x[3] !== w).map(x => x[4]); return flChoice('r_prefix', `What does <b>${w}</b> mean?`, `What does ${w} mean?`, wm, others, 'Read the base word, then think about the prefix.', '', {wordChoices: true, speakChoices: true}); },
      () => { const [p, pm] = pick(FL_AFFIX.pre); return flChoice('r_prefix', `Which prefix means <b>${pm}</b>?`, `Which prefix means ${pm}?`, p, ['un', 're', 'pre', 'dis'].filter(x => x !== p && !(pm === 'not' && x === 'dis') && !(pm.startsWith('not') && x === 'un')), 'Think of a word that uses it, like unhappy or reread.', '', {bigChoices: true}); },
      () => { const [, , b, w2, wm2] = pick(FL_AFFIX.suf); const others = FL_AFFIX.suf.filter(x => x[3] !== w2).map(x => x[4]); return flChoice('r_suffix', `What does <b>${w2}</b> mean?`, `What does ${w2} mean?`, wm2, others, `Start with the base word, ${b}.`, '', {wordChoices: true, speakChoices: true}); },
      () => { const [s, , b, w2] = pick(FL_AFFIX.suf); return flChoice('r_suffix', `Add <b>-${s}</b> to <b>${b}</b>. What word do you get?`, `Add ${s} to ${b}. What word do you get?`, w2, [`${s}${b}`, `${b}s`], 'A suffix goes at the end.', '', {wordChoices: true}); },
      () => { const [, , b, w, wm] = pick(FL_AFFIX.pre); return flChoice('r_prefix', `Which word means <b>${wm}</b>?`, `Which word means ${wm}?`, w, [b, ...FL_AFFIX.pre.filter(x => x[0] !== FL_AFFIX.pre.find(y => y[3] === w)[0]).slice(0, 1).map(x => x[0] + b)], 'Find the prefix that matches the meaning.', '', {wordChoices: true}); }]},

  {id: 'summary', icon: '📝', title: 'Summarize a story', kid: 'Somebody, wanted, but, so, then', subject: 'reading', grades: [3, 5], skills: ['r_passage'],
    letter: {learning: 'Your child is learning to <b>summarize</b> a story in one or two sentences using a simple frame: <b>Somebody</b> wanted… <b>but</b>… <b>so</b>… <b>then</b>…',
      why: 'Summarizing shows real understanding: picking out the most important events and leaving out small details. It is a key skill for book reports and tests.',
      words: [['summary', 'a short retelling of only the most important parts'], ['character', 'a person or animal in a story'], ['problem', 'what goes wrong'], ['solution', 'how the problem is solved']],
      tips: ['After any story or film, ask your child to summarize it in one breath.', 'Ask: "Is that detail important enough for the summary?"']},
    see() { const st = pick(FL_FICTION), [s, w, b, so, t] = st.sw; return [
      {html: `<p>Read: <b>${esc(st.t)}</b></p><div class="flstory">${st.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>`, say: `${st.t}. ${st.text.join(' ')}`},
      {html: `<p>Way 1: fill in the frame.</p><div class="flstory"><p><b>Somebody:</b> ${esc(s)}</p><p><b>Wanted:</b> ${esc(w)}</p><p><b>But:</b> ${esc(b)}</p><p><b>So:</b> ${esc(so)}</p><p><b>Then:</b> ${esc(t)}</p></div>`, say: `Way one. Fill in the frame. Somebody, ${s}. Wanted, ${w}. But, ${b}. So, ${so}. Then, ${t}.`},
      {html: `<p>Way 2: join the frame into one or two sentences. Leave out small details.</p><div class="flstory"><p>📝 ${esc(st.summary)}</p></div>`, say: `Way two. Join the frame into one or two sentences, and leave out small details. ${st.summary}`},
      {html: `<p>A summary is <b>short</b> and tells only the most important parts. ✂️</p>`, say: 'A summary is short and tells only the most important parts.'}]; },
    together: {materials: 'A storybook, a short film, or a family story',
      steps: ['Read or watch a short story together.', 'Draw five boxes labelled Somebody, Wanted, But, So, Then.', 'Your child fills in each box with a few words.', 'Join the boxes into one or two sentences.', 'Your child says the summary out loud (below).'],
      say: () => pick(FL_FICTION).summary},
    talk: ['After a film: "Summarize it in two sentences."', 'Ask: "What was the problem, and how was it solved?"', 'Summarize your own day with Somebody–Wanted–But–So–Then.', 'Ask: "Which detail could we leave out of the summary?"'],
    tryit: [
      () => { const st = pick(FL_FICTION); return flChoice('r_passage', `<div class="flstory small">${st.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>Which is the best <b>summary</b>?`, st.text.join(' ') + ' Which is the best summary?', st.summary, st.notSummary, 'A summary tells the most important parts: who, wanted, problem, solution.', '', {wordChoices: true, speakChoices: true}); },
      () => { const st = pick(FL_FICTION), others = FL_FICTION.filter(x => x !== st).map(x => x.sw[2]); return flChoice('r_passage', `<div class="flstory small">${st.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>What was the <b>problem</b> (But…)?`, st.text.join(' ') + ' What was the problem?', st.sw[2], others, 'Look for what went wrong.', '', {wordChoices: true, speakChoices: true}); },
      () => { const st = pick(FL_FICTION), others = FL_FICTION.filter(x => x !== st).map(x => x.sw[3]); return flChoice('r_passage', `<div class="flstory small">${st.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>How was the problem solved (So…)?`, st.text.join(' ') + ' How was the problem solved?', st.sw[3], others, 'Look for what the character did about the problem.', '', {wordChoices: true, speakChoices: true}); },
      () => { const st = pick(FL_FICTION), others = FL_FICTION.filter(x => x !== st).map(x => x.sw[1]); return flChoice('r_passage', `<div class="flstory small">${st.text.map(x => `<p>${esc(x)}</p>`).join('')}</div>What did the character <b>want</b>?`, st.text.join(' ') + ' What did the character want?', st.sw[1], others, 'Look near the beginning.', '', {wordChoices: true, speakChoices: true}); },
      () => flChoice('r_passage', 'A good summary is…', 'A good summary is what?', 'short, with only the most important parts', ['every detail from the story', 'just the title'], 'Leave out the small details.', '', {wordChoices: true, speakChoices: true})]},

  {id: 'purpose', icon: '✍️', title: "Author's purpose", kid: 'Inform, entertain or persuade?', subject: 'reading', grades: [3, 5], skills: ['r_passage'],
    letter: {learning: 'Your child is learning to ask <b>why the author wrote</b> a text: to <b>inform</b> (teach facts), to <b>entertain</b> (tell a story or make us laugh) or to <b>persuade</b> (make us think or do something).',
      why: 'Knowing why something was written helps readers decide what to believe, especially with adverts and opinions online.',
      words: [['author', 'the person who wrote the text'], ['inform', 'to teach or give facts'], ['entertain', 'to amuse, tell a story'], ['persuade', 'to try to make the reader agree or act']],
      tips: ['Look at adverts together: what does the writer want you to do?', 'Ask "Is this a fact or an opinion?" when reading.']},
    see() { const [inf] = pick(FL_PURPOSE.filter(x => x[1] === 'to inform')), [ent] = pick(FL_PURPOSE.filter(x => x[1] === 'to entertain')), [per] = pick(FL_PURPOSE.filter(x => x[1] === 'to persuade')); return [
      {html: '<p>Authors write for a reason. Ask: <b>why</b> did they write this?</p><div class="flpv"><span><b>📚</b><small>inform</small></span><span><b>😄</b><small>entertain</small></span><span><b>📣</b><small>persuade</small></span></div>', say: 'Authors write for a reason. Ask, why did they write this? To inform, to entertain, or to persuade.'},
      {html: `<p><b>📚 To inform:</b> it teaches facts.</p><div class="flstory"><p>${esc(inf)}</p></div>`, say: `To inform. It teaches facts. ${inf}`},
      {html: `<p><b>😄 To entertain:</b> it tells a story or makes us smile.</p><div class="flstory"><p>${esc(ent)}</p></div>`, say: `To entertain. It tells a story or makes us smile. ${ent}`},
      {html: `<p><b>📣 To persuade:</b> it wants us to think or do something. Look for "should", "please", "buy", "vote".</p><div class="flstory"><p>${esc(per)}</p></div>`, say: `To persuade. It wants us to think or do something. Look for words like should, please, buy or vote. ${per}`}]; },
    together: {materials: 'A newspaper, a magazine, food packets, a storybook and a poster or advert',
      steps: ['Collect 5 different things to read from around the house.', 'Read a bit of each together.', 'Your child sorts them into three piles: inform, entertain, persuade.', 'For each one, your child points to the words that gave it away.', 'Your child says why one author wrote their text (below).'],
      say: () => { const [, p] = pick(FL_PURPOSE); return `The author wrote this ${p}.`; }},
    talk: ['Adverts on the bus or TV: what do they want us to do?', 'Ask: "Was that news story written to inform or to persuade?"', 'Write a tiny persuasive note together: why we should have a picnic on Saturday.', 'Ask: "Can a story teach us facts and entertain us at the same time?"'],
    tryit: Array.from({length: 5}, () => () => { const [t, p] = pick(FL_PURPOSE); return flChoice('r_passage', `<div class="flstory small"><p>${esc(t)}</p></div>Why did the author write this?`, `${t} Why did the author write this?`, p, ['to inform', 'to entertain', 'to persuade'].filter(x => x !== p), 'Facts: inform. A fun story: entertain. Wants you to act: persuade.', '', {wordChoices: true, speakChoices: true}); })}
);
