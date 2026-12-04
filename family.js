/* Learn together: family lessons (since 3.6).
   Each lesson has four parts that a child and a grown-up do together:
     1. 👀 See it      – an animated, read-aloud worked example that shows the idea two ways (fresh numbers every time)
     2. 🤝 Together    – a hands-on activity with things from home, ending with a "Say it" sentence
     3. ⭐ Try it       – 5 practice problems, checked by the app (new numbers every time)
     4. 🚗 Talk about it – conversation starters for the car, the market or the kitchen
   plus a 📬 family letter for the grown-up (what the child is learning, why, and words to know).
   All lessons, examples, stories and problems are original, written for Learning Gate. The format follows
   well-known family-engagement practice (a short note home, a worked example, a home activity, everyday math
   talk); no publisher's text, art or problems are used. Lessons never unlock play time. */
'use strict';

Object.assign(DEFAULT_SETTINGS, {familyOn: true, familyPin: ''});
for (const k of ['familyOn', 'familyPin']) if (S[k] === undefined) S[k] = DEFAULT_SETTINGS[k];
P.family = P.family || {};

const FL_NAMES = ['Amani', 'Leo', 'Wanjiru', 'Maya', 'Kofi', 'Sofia', 'Baraka', 'Mia', 'Juma', 'Lily'];
const flName = () => Math.random() < .3 && S.childName ? S.childName : pick(FL_NAMES);
const flNum = (skill, prompt, say, answer, hint, visual) => ({type: 'number', skill, prompt, say: say || prompt, answer, hint, visual: visual || ''});
const flChoice = (skill, prompt, say, answer, wrongs, hint, visual, extra) => Object.assign({type: 'choice', skill, prompt, say: say || prompt, answer: String(answer),
  choices: choicesFrom(answer, wrongs), hint, visual: visual || ''}, extra || {});
const flDots = (n, color = '#F2994A') => `<div class="fldots">${('<i style="background:' + color + '"></i>').repeat(n)}</div>`;
const flEq = t => `<div class="fleq">${t}</div>`;

// =====================================================================
// The lessons. grades: [from, to] with 0 = Kindergarten. skills: the app skills this lesson practises.
// see() returns the slides of the worked example; together.say() the sentence the child says.
// =====================================================================
const FAMILY_LESSONS = [
  {id: 'teen', icon: '🔟', title: 'Teen numbers', kid: 'A ten and some more', subject: 'math', grades: [0, 1], skills: ['mk_teen', 'm_place'],
    letter: {learning: 'Your child is learning that every number from 11 to 19 is <b>one ten and some ones</b>. Fourteen is a full ten plus 4 more.',
      why: 'Seeing "a ten and some more" is the first step to place value. Later, 34 becomes 3 tens and 4 ones, and adding big numbers gets much easier.',
      words: [['ten', 'a group of 10 ones'], ['ones', 'single things that are not in a group of ten'], ['put together', 'join a ten and some ones to make a number'], ['take apart', 'split a number into a ten and some ones']],
      tips: ['Teen words are tricky: "fourteen" says the 4 first, but we write the 1 (one ten) first. Point this out.', 'Let your child move real objects. Touching and grouping matters more than speed.']},
    see() { const n = R(11, 19), o = n - 10; return [
      {html: `<p>Here are <b>${n}</b> beans. Counting them one by one takes a long time!</p>${flDots(n)}`, say: `Here are ${n} beans. Counting them one by one takes a long time!`},
      {html: `<p>Way 1: fill a <b>ten-frame</b>. 10 beans fit. <b>${o}</b> are left over.</p><div class="row">${tenFrame(10)}${tenFrame(o, 0, '#4C7BF3')}</div>`, say: `Way one. Fill a ten frame. Ten beans fit. ${o} are left over.`},
      {html: `<p>Way 2: a <b>number bond</b>. ${n} breaks into 10 and ${o}.</p>${bondSVG(n, 10, o)}`, say: `Way two. A number bond. ${n} breaks into 10 and ${o}.`},
      {html: `<p>So <b>${n}</b> is <b>1 ten and ${o} ones</b>.</p>${flEq(`10 + ${o} = ${n}`)}${flEq(`${o} + 10 = ${n}`)}`, say: `So ${n} is 1 ten and ${o} ones. 10 plus ${o} equals ${n}. And ${o} plus 10 equals ${n} too.`}]; },
    together: {materials: '11 to 19 small things (beans, bottle tops, buttons, pasta or stones) and an egg tray, or a 2 × 5 grid drawn on paper',
      steps: ['Your child grabs a handful and guesses: is it a teen number?', 'Put the things in the grid one by one until all 10 spaces are full.', 'Count the extras that did not fit.', 'Your child says the number as a ten and some ones (below).', 'Swap: you grab a handful and your child checks you.'],
      say: () => { const n = R(11, 19); return `${n} is 1 ten and ${n - 10} ones.`; }},
    talk: ['A pack of 10 pencils and 3 loose ones: how many pencils? How many tens and ones?', 'At the market: a bag of 10 oranges and 6 more on the table. How many oranges?', 'Hold up 10 fingers, then borrow some of your fingers. How many fingers now?', 'Count the people on the bus or in a line. Is it a teen number? How many tens and ones?'],
    tryit: [
      () => { const n = R(11, 19); return flNum('mk_teen', 'How many dots?', 'How many dots? Count the full ten first.', n, 'A full ten-frame is 10. Count on from 10.', `<div class="row">${tenFrame(10)}${tenFrame(n - 10, 0, '#4C7BF3')}</div>`); },
      () => { const o = R(1, 9); return flNum('mk_teen', `10 + ${o} = ?`, `What is 10 plus ${o}?`, 10 + o, `A ten and ${o} ones. Start at 10 and count on ${o}.`); },
      () => { const o = R(1, 9); return flNum('mk_teen', `${o} + 10 = ?`, `What is ${o} plus 10?`, 10 + o, 'Turn it around: 10 and some more.'); },
      () => { const n = R(12, 19), o = n - 10; return flChoice('m_place', `Which is the same as <b>${n}</b>?`, `Which is the same as ${n}?`, `1 ten and ${o} ones`, [`${o} tens and 1 one`, `1 ten and ${o + 1} ones`, `1 ten and ${o - 1} ones`], `The 1 in ${n} is one ten. The ${o} is ${o} ones.`, '', {wordChoices: true, speakChoices: true}); },
      () => { const n = R(11, 19); return flNum('mk_teen', 'What number is missing?', `${n} is 10 and what number?`, n - 10, `${n} is a ten and some ones. 10 + ? = ${n}`, bondSVG(n, 10, null)); }]},

  {id: 'make10', icon: '🧺', title: 'Make a ten to add', kid: 'Fill up the ten first', subject: 'math', grades: [1, 2], skills: ['m_add20', 'm_bond'],
    letter: {learning: 'Your child is learning to add numbers like 8 + 5 by <b>making a ten first</b>: 8 + 2 = 10, then 3 more is 13.',
      why: 'Adding to 10 is easy. Turning a hard fact into "10 + something" helps children add within 20 without counting on fingers, and it is the same idea they will use for 38 + 5 later.',
      words: [['make a ten', 'move some from one number to fill the other up to 10'], ['ten-frame', 'a box with 10 spaces in 2 rows of 5'], ['break apart', 'split a number into two smaller numbers']],
      tips: ['Ask "How many more to make 10?" often. Knowing the pairs that make 10 (9 and 1, 8 and 2, 7 and 3…) is the key.', 'Praise the strategy, not just the answer: "You made a ten. Smart!"']},
    see() { const a = R(7, 9), b = R(11 - a, 9), need = 10 - a, rest = b - need, sum = a + b; return [
      {html: `<p>What is <b>${a} + ${b}</b>?</p><div class="row">${tenFrame(a)}<span class="op">+</span>${tenFrame(b, 0, '#4C7BF3')}</div>`, say: `What is ${a} plus ${b}? Let's make a ten first.`},
      {html: `<p>${a} needs <b>${need}</b> more to make 10. Break ${b} into ${need} and ${rest}.</p>${bondSVG(b, need, rest)}`, say: `${a} needs ${need} more to make 10. Break ${b} into ${need} and ${rest}.`},
      {html: `<p>Move ${need} over. Now one frame is full!</p><div class="row">${tenFrame(10)}<span class="op">+</span>${tenFrame(rest, 0, '#4C7BF3')}</div>`, say: `Move ${need} over. Now one frame is full. That's 10 and ${rest}.`},
      {html: `<p>Ten and some more is easy!</p>${flEq(`${a} + ${b} = 10 + ${rest} = ${sum}`)}`, say: `${a} plus ${b} is the same as 10 plus ${rest}. That's ${sum}!`}]; },
    together: {materials: '20 small things in two colours (or two kinds, like beans and bottle tops) and two egg trays or two 2 × 5 grids on paper',
      steps: ['Each of you picks a number from 6 to 9. Fill one grid with each number, one colour per grid.', 'Ask: "How many more does the first grid need to be full?"', 'Your child moves that many from the second grid to the first.', 'Now count: a full ten and how many more?', 'Your child says the fact the "make a ten" way (below). Then pick new numbers.'],
      say: () => { const a = R(7, 9), b = R(11 - a, 9); return `${a} + ${b} is the same as 10 + ${a + b - 10}. That's ${a + b}.`; }},
    talk: ['You have 9 sweets and get 4 more. Can you move 1 to make 10? How many now?', 'Cooking: 8 spoons of flour and 5 more. Make a ten first. How many spoons?', 'Ask: "Is it easier to add to 9 or to 10? Why?"', 'Play "make 10": you say a number from 1 to 9, your child says the partner that makes 10.'],
    tryit: [
      () => { const a = R(7, 9), b = R(11 - a, 9); return flNum('m_add20', `${a} + ${b} = ?`, `What is ${a} plus ${b}? Make a ten first.`, a + b, `${a} needs ${10 - a} more to make 10. Then add the ${b - (10 - a)} left over.`, `<div class="row">${tenFrame(a)}<span class="op">+</span>${tenFrame(b, 0, '#4C7BF3')}</div>`); },
      () => { const a = R(6, 9); return flNum('m_bond', `${a} + ? = 10`, `${a} plus what number makes 10?`, 10 - a, 'Count the empty spaces in the ten-frame.', tenFrame(a)); },
      () => { const a = R(7, 9), b = R(11 - a, 9), rest = a + b - 10; return flNum('m_add20', `${a} + ${b} = 10 + ?`, `${a} plus ${b} is the same as 10 plus what?`, rest, `Move ${10 - a} from ${b} to make 10. What is left of ${b}?`); },
      () => { const a = R(7, 9), b = R(11 - a, 9), rest = a + b - 10; return flChoice('m_add20', `Which is the same as <b>${a} + ${b}</b>?`, `Which is the same as ${a} plus ${b}?`, `10 + ${rest}`, [`10 + ${rest + 1}`, `10 + ${b}`, `10 + ${Math.max(0, rest - 1)}`], `Make a ten: ${a} + ${10 - a} = 10. ${b} − ${10 - a} = ${rest} left.`, '', {wordChoices: true}); },
      () => { const a = R(6, 9), b = R(11 - a, 9); return flNum('m_add20', `${b} + ${a} = ?`, `What is ${b} plus ${a}?`, a + b, `Fill up the bigger number to 10 first.`); }]},

  {id: 'doubles', icon: '🎲', title: 'Doubles and near doubles', kid: 'Same plus same', subject: 'math', grades: [0, 2], skills: ['m_doubles'],
    letter: {learning: 'Your child is learning <b>doubles</b> (3 + 3, 6 + 6) and using them to solve <b>near doubles</b>: 6 + 7 is 6 + 6 and 1 more.',
      why: 'Doubles are easy to remember because they show up everywhere (two hands, egg trays, wheels). Once they are known, many other facts become a quick step away.',
      words: [['double', 'a number added to itself'], ['near double', 'two numbers that are 1 apart, like 4 + 5'], ['doubles plus one', 'use the double of the smaller number, then add 1']],
      tips: ['Look for doubles around the house: egg trays (6 + 6), shoes, the two sides of a domino.', 'Ask "Which double helps?" instead of giving the answer.']},
    see() { const a = R(3, 8); return [
      {html: `<p>A <b>double</b> is the same number twice. Both hands, ${a} and ${a}.</p><div class="row">${a <= 5 ? tenFrame(a) : flDots(a)}<span class="op">+</span>${a <= 5 ? tenFrame(a, 0, '#4C7BF3') : flDots(a, '#4C7BF3')}</div>${flEq(`${a} + ${a} = ${2 * a}`)}`, say: `A double is the same number twice. ${a} plus ${a} equals ${2 * a}.`},
      {html: `<p>Now <b>${a} + ${a + 1}</b>. That's a near double: one more than ${a} + ${a}.</p><div class="row">${flDots(a)}<span class="op">+</span>${flDots(a, '#4C7BF3')}${flDots(1, '#27AE60')}</div>`, say: `Now ${a} plus ${a + 1}. That's a near double. It's one more than ${a} plus ${a}.`},
      {html: `<p>Way 1: double, then add 1.</p>${flEq(`${a} + ${a} = ${2 * a}`)}${flEq(`${2 * a} + 1 = ${2 * a + 1}`)}`, say: `Way one. ${a} plus ${a} is ${2 * a}. Then add one more. ${2 * a + 1}.`},
      {html: `<p>Way 2: double the bigger number, then take 1 away.</p>${flEq(`${a + 1} + ${a + 1} = ${2 * a + 2}`)}${flEq(`${2 * a + 2} − 1 = ${2 * a + 1}`)}`, say: `Way two. ${a + 1} plus ${a + 1} is ${2 * a + 2}. Take one away. ${2 * a + 1}. Both ways work!`}]; },
    together: {materials: 'Two dice (or number cards 1–6), or an egg tray and some beans',
      steps: ['Roll one die. Your child says the double of that number ("4, double is 8").', 'Show it with beans: the same number in each row of the egg tray.', 'Now roll two dice. If the numbers are 1 apart, it is a near double: your child finds the double that helps.', 'Your child says the fact the "double plus one" way (below).', 'Take turns; the grown-up can make silly mistakes for your child to catch.'],
      say: () => { const a = R(2, 8); return `${a} + ${a + 1} is ${a} + ${a} and 1 more. That's ${2 * a + 1}.`; }},
    talk: ['How many wheels on 2 bicycles? On 2 cars? (doubles!)', 'An egg tray has 2 rows of 6. How many eggs?', 'Ask: "What is double 5? Then what is 5 + 6?"', 'Find doubles on the walk: pairs of shoes, windows, eyes.'],
    tryit: [
      () => { const a = R(2, 9); return flNum('m_doubles', `${a} + ${a} = ?`, `Double ${a}! What is ${a} plus ${a}?`, 2 * a, `Count by ${a}s twice, or think of something with ${a} on each side.`); },
      () => { const a = R(2, 8); return flNum('m_doubles', `${a} + ${a} = ${2 * a}<br>so ${a} + ${a + 1} = ?`, `${a} plus ${a} is ${2 * a}. So what is ${a} plus ${a + 1}?`, 2 * a + 1, 'It is one more than the double.'); },
      () => { const a = R(3, 8); return flChoice('m_doubles', `Which double helps with <b>${a + 1} + ${a}</b>?`, `Which double helps with ${a + 1} plus ${a}?`, `${a} + ${a}`, [`${a + 2} + ${a + 2}`, `${a} + 1`, `${a - 1} + ${a - 1}`], `Use the smaller number twice: ${a} + ${a}.`, '', {wordChoices: true}); },
      () => { const a = R(3, 8); return flNum('m_doubles', `${a + 1} + ${a} = ?`, `What is ${a + 1} plus ${a}?`, 2 * a + 1, `${a} + ${a} = ${2 * a}, and 1 more.`); },
      () => { const a = R(2, 9); return flNum('m_doubles', `? + ? = ${2 * a}`, `Which number, added to itself, makes ${2 * a}?`, a, `Split ${2 * a} into two equal parts.`); }]},

  {id: 'bonds', icon: '🔗', title: 'Number bonds and fact families', kid: 'Parts make a whole', subject: 'math', grades: [1, 2], skills: ['m_bond', 'm_factfam'],
    letter: {learning: 'Your child is learning that a number can be split into <b>two parts</b> (12 is 8 and 4), and that one set of three numbers gives <b>four facts</b>: 8 + 4 = 12, 4 + 8 = 12, 12 − 8 = 4, 12 − 4 = 8.',
      why: 'When children see that adding and subtracting use the same parts, subtraction stops being a separate thing to memorise. "12 − 8" becomes "8 and what make 12?"',
      words: [['whole', 'the total amount'], ['part', 'one of the pieces the whole is split into'], ['number bond', 'a picture showing a whole and its two parts'], ['fact family', 'the addition and subtraction facts that use the same three numbers']],
      tips: ['When your child is stuck on a take-away fact, ask "What adding fact do you know with these numbers?"', 'Hiding some objects under a cup (below) is a quick game for any time.']},
    see() { const w = R(9, 15), a = R(3, w - 3), b = w - a; return [
      {html: `<p>Here are <b>${w}</b> buttons: ${a} orange and ${b} blue.</p><div class="row">${flDots(a)}${flDots(b, '#4C7BF3')}</div>`, say: `Here are ${w} buttons. ${a} orange and ${b} blue.`},
      {html: `<p>Way 1: a <b>number bond</b>. The whole is on top. The parts are below.</p>${bondSVG(w, a, b)}`, say: `Way one. A number bond. The whole, ${w}, is on top. The parts, ${a} and ${b}, are below.`},
      {html: `<p>Way 2: a <b>fact family</b>. The same three numbers make four facts.</p><div class="flfam">${flEq(`${a} + ${b} = ${w}`)}${flEq(`${b} + ${a} = ${w}`)}${flEq(`${w} − ${a} = ${b}`)}${flEq(`${w} − ${b} = ${a}`)}</div>`, say: `Way two. A fact family. ${a} plus ${b} equals ${w}. ${b} plus ${a} equals ${w}. ${w} minus ${a} equals ${b}. ${w} minus ${b} equals ${a}.`},
      {html: `<p>Stuck on <b>${w} − ${a}</b>? Think: ${a} and <b>what</b> make ${w}?</p>${bondSVG(w, a, null)}`, say: `Stuck on ${w} minus ${a}? Think: ${a} and what number make ${w}? It's ${b}!`}]; },
    together: {materials: '10 to 15 small things and a cup or bowl',
      steps: ['Count the things together. That is the whole.', 'Your child closes their eyes. Hide some under the cup.', 'Your child counts what is left and works out how many are hiding.', 'Lift the cup to check. Then say the number bond (below).', 'Swap: your child hides and you guess. Make a wrong guess now and then so they can explain.'],
      say: () => { const w = R(9, 15), a = R(3, w - 3); return `${w} is ${a} and ${w - a}.`; }},
    talk: ['There are 10 of us at lunch and 6 have food. How many are still waiting?', 'Ask: "If 7 + 5 = 12, what is 12 − 5?"', 'Shoes by the door: how many pairs? How many are left and how many are right?', 'Pick a number for the day (say 11). How many ways can you split it?'],
    tryit: [
      () => { const w = R(9, 16), a = R(2, w - 2); return flNum('m_bond', 'What number is missing?', `${a} and what number make ${w}?`, w - a, `The whole is ${w}. ${a} + ? = ${w}`, bondSVG(w, a, null)); },
      () => { const w = R(9, 16), a = R(2, w - 2); return flNum('m_factfam', `${w} − ${a} = ?`, `What is ${w} minus ${a}?`, w - a, `Think adding: ${a} + ? = ${w}`); },
      () => { const w = R(9, 16), a = R(2, w - 2), b = w - a; const right = `${w} − ${b} = ${a}`;
        return flChoice('m_factfam', `Which fact belongs to the family<br><b>${a}, ${b}, ${w}</b>?`, `Which fact belongs to the family ${a}, ${b}, ${w}?`, right, [`${a} − ${b} = ${w}`, `${w} + ${a} = ${b}`, `${b} − ${w} = ${a}`], 'Start with the whole when you take away.', '', {wordChoices: true}); },
      () => { const w = R(9, 16), a = R(2, w - 2); return flNum('m_factfam', `${a} + ? = ${w}`, `${a} plus what number equals ${w}?`, w - a, `Count up from ${a} to ${w}.`); },
      () => { const w = R(9, 16), a = R(2, w - 2), b = w - a; return flNum('m_bond', `${b} + ${a} = ?`, `What is ${b} plus ${a}?`, w, 'Same parts, same whole, even when you turn them around.', bondSVG(null, a, b)); }]},

  {id: 'story', icon: '📖', title: 'Story problems to 20', kid: 'Act out the story', subject: 'math', grades: [0, 2], skills: ['m_word', 'm_rest'],
    letter: {learning: 'Your child is learning to solve <b>story problems</b> where things join, go away, or where the change is the missing part ("Some birds flew away. How many?").',
      why: 'Story problems connect numbers to real life. Acting them out with objects, then writing the number sentence, helps children decide whether to add or subtract instead of guessing.',
      words: [['join', 'more come, so the amount gets bigger'], ['take away', 'some leave, so the amount gets smaller'], ['equation', 'a number sentence such as 12 − 4 = 8'], ['unknown', 'the number we are trying to find']],
      tips: ['Ask your child to retell the story in their own words before solving.', 'Ask "Did it get bigger or smaller?" to decide on + or −.']},
    see() { const nm = flName(), x = R(11, 16), y = R(3, 6), left = x - y; return [
      {html: `<p><b>${esc(nm)}</b> has <b>${x}</b> bottle tops. Some roll under the bed. Now ${esc(nm)} has <b>${left}</b>. How many rolled away?</p>`, say: `${nm} has ${x} bottle tops. Some roll under the bed. Now ${nm} has ${left}. How many rolled away?`},
      {html: `<p>Way 1: act it out. Start with ${x}. Take away until ${left} are left. Count the ones you took.</p>${frames(x, y)}${flEq(`${x} − ? = ${left}`)}`, say: `Way one. Act it out. Start with ${x}. Take some away until ${left} are left. Count the ones you crossed out.`},
      {html: `<p>Way 2: think of the parts. ${x} is ${left} and how many more?</p>${bondSVG(x, left, null)}${flEq(`${left} + ? = ${x}`)}`, say: `Way two. Think of the parts. ${x} is ${left} and how many more? Count up from ${left} to ${x}.`},
      {html: `<p><b>${y}</b> bottle tops rolled away!</p>${flEq(`${x} − ${y} = ${left}`)}`, say: `${y} bottle tops rolled away. ${x} minus ${y} equals ${left}.`}]; },
    together: {materials: '20 small things and a few toy animals or paper cut-outs (birds, goats, cars)',
      steps: ['Make up a story together: "Some goats are on the hill." Your child picks how many (up to 20) and counts them out.', 'Continue: "Some more goats come" or "Some goats go home." Your child chooses the number and acts it out.', 'If there are not enough things, pick a smaller number. That is good thinking too!', 'Your child tells the whole story and the number sentence (below).', 'Next time, give the start and the end, and let your child find the change.'],
      say: () => { const x = R(5, 12), y = R(2, 7); return `There were ${x} goats. ${y} more came. Now there are ${x + y} goats.`; }},
    talk: ['Snack time: there are 12 grapes. We eat some. Now there are 7. How many did we eat?', 'Shopping: we buy 6 tomatoes and 7 onions. How many vegetables?', 'On the bus: 9 people, 4 get off, 3 get on. How many now?', 'Ask your child to make up a story problem for you to solve.'],
    tryit: [
      () => { const nm = flName(), x = R(8, 13), y = R(3, 7); return flNum('m_word', `${esc(nm)} has ${x} stickers. A friend gives ${esc(nm)} ${y} more. How many stickers now?`, `${nm} has ${x} stickers. A friend gives ${nm} ${y} more. How many stickers now?`, x + y, 'More came, so it gets bigger: add.'); },
      () => { const nm = flName(), x = R(12, 18), y = R(3, 8); return flNum('m_word', `${esc(nm)} picks ${x} mangoes. ${y} are eaten. How many are left?`, `${nm} picks ${x} mangoes. ${y} are eaten. How many are left?`, x - y, 'Some went away, so it gets smaller: subtract.'); },
      () => { const x = R(5, 10), y = R(3, 8); return flNum('m_word', `There are ${x} birds on a fence. Some more come. Now there are ${x + y}. How many came?`, `There are ${x} birds on a fence. Some more come. Now there are ${x + y}. How many came?`, y, `Count up from ${x} to ${x + y}.`); },
      () => { const x = R(12, 18), left = R(4, 9); return flNum('m_rest', `There are ${x} cars. Some drive away. Now there are ${left}. How many drove away?`, `There are ${x} cars. Some drive away. Now there are ${left}. How many drove away?`, x - left, `${left} + ? = ${x}`); },
      () => { const x = R(11, 17), y = R(3, 8); const right = `${x} − ${y} = ${x - y}`; return flChoice('m_word', `There are ${x} eggs. We cook ${y}. Which number sentence matches?`, `There are ${x} eggs. We cook ${y}. Which number sentence matches?`, right, [`${x} + ${y} = ${x + y}`, `${y} − ${x} = ?`, `${x} − ${y + 1} = ${x - y - 1}`], 'Eggs we cook are gone, so take them away from the start.', '', {wordChoices: true}); }]},

  {id: 'equal', icon: '⚖️', title: 'The equal sign means "the same as"', kid: 'Both sides balance', subject: 'math', grades: [1, 2], skills: ['m_truefalse', 'm_missing'],
    letter: {learning: 'Your child is learning that <b>=</b> means "is the same amount as", not "the answer comes next". So 4 + 3 = 5 + 2 is true, and 9 = 6 + 3 is fine too.',
      why: 'Children who think "=" means "write the answer" get stuck on 8 + ? = 10 and later in algebra. Thinking of a balance scale fixes this early.',
      words: [['equal', 'the same amount'], ['true', 'both sides are the same amount'], ['false', 'the two sides are different amounts'], ['balance', 'like a see-saw, both sides weigh the same']],
      tips: ['Write facts both ways round sometimes: 10 = 7 + 3.', 'Ask "Is it true or false? How do you know?"']},
    see() { const a = R(2, 6), b = R(2, 6), s = a + b, c = R(1, s - 1), d = s - c; return [
      {html: `<p>Is this <b>true</b>?</p>${flEq(`${a} + ${b} = ${c} + ${d}`)}`, say: `Is this true? ${a} plus ${b} equals ${c} plus ${d}.`},
      {html: `<p>Way 1: work out each side. Both sides are <b>${s}</b>.</p><div class="flbal"><div>${flDots(a)}${flDots(b, '#4C7BF3')}<b>${s}</b></div><span class="op">=</span><div>${flDots(c)}${flDots(d, '#4C7BF3')}<b>${s}</b></div></div>`, say: `Way one. Work out each side. ${a} plus ${b} is ${s}. ${c} plus ${d} is ${s}. Both sides are ${s}.`},
      {html: `<p>Way 2: picture a see-saw. Same amount on both sides, so it stays level.</p><div class="flsee"><span>${a} + ${b}</span><span>${c} + ${d}</span></div>`, say: `Way two. Picture a see-saw. The same amount on both sides keeps it level.`},
      {html: `<p>It is <b>true</b>! The = sign means <b>the same as</b>.</p>${flEq(`${s} = ${a} + ${b}`)}`, say: `It's true! The equal sign means the same as. Even ${s} equals ${a} plus ${b} is true.`}]; },
    together: {materials: 'A coat hanger with two cups on strings, or just two plates and 20 small things',
      steps: ['Put some things on each plate, like 4 + 3 on one and 5 + 2 on the other (two little piles per plate).', 'Your child counts each plate. Are they the same? Then the = sign is true.', 'Change one pile. Is it still true? What could you add to make it true again?', 'Your child says a true sentence with "is the same as" (below).', 'Swap: your child builds a true or false pair for you.'],
      say: () => { const a = R(2, 5), b = R(2, 5), c = R(1, a + b - 1); return `${a} + ${b} is the same as ${c} + ${a + b - c}.`; }},
    talk: ['Ask: "Is 10 = 10 true? Is 6 + 4 = 10 true? Is 10 = 6 + 4 true?"', 'Share food fairly: do both plates have the same amount?', 'Ask: "3 + 5 = 4 + what?"', 'Play "true or false": say a fact, your child gives a thumbs up or down.'],
    tryit: [
      () => { const a = R(2, 6), b = R(2, 6), s = a + b, c = R(1, s - 1), ok = Math.random() < .5, d = ok ? s - c : s - c + 1;
        return flChoice('m_truefalse', `True or false?<div class="eq">${a} + ${b} = ${c} + ${d}</div>`, `True or false? ${a} plus ${b} equals ${c} plus ${d}.`, ok ? 'true' : 'false', [ok ? 'false' : 'true'], 'Work out each side. Are they the same?', '', {bigChoices: true}); },
      () => { const a = R(2, 6), b = R(2, 6), c = R(1, a + b - 1); return flNum('m_missing', `${a} + ${b} = ${c} + ?`, `${a} plus ${b} equals ${c} plus what?`, a + b - c, `The left side is ${a + b}. ${c} + ? = ${a + b}`); },
      () => { const a = R(3, 9), b = R(2, 9); return flNum('m_missing', `? = ${a} + ${b}`, `What number is the same as ${a} plus ${b}?`, a + b, 'The = sign can come first. It still means "the same as".'); },
      () => { const s = R(8, 15), a = R(2, s - 2); const right = `${s} = ${a} + ${s - a}`; return flChoice('m_truefalse', 'Which one is true?', 'Which one is true?', right, [`${s} = ${a} + ${s - a + 1}`, `${s} = ${s} + ${a}`, `${a} = ${s} + ${s - a}`], 'Both sides must be the same amount.', '', {wordChoices: true}); },
      () => { const a = R(5, 12), b = R(1, 4); return flNum('m_missing', `${a} − ${b} = ? − 1`, `${a} minus ${b} equals what number minus 1?`, a - b + 1, `The left side is ${a - b}. What minus 1 makes ${a - b}?`); }]},

  {id: 'tens', icon: '🧱', title: 'Tens and ones, bigger and smaller', kid: 'Count by tens', subject: 'math', grades: [1, 2], skills: ['m_place', 'm_compare'],
    letter: {learning: 'Your child is learning that in a 2-digit number like 47, the 4 means <b>4 tens</b> (40) and the 7 means <b>7 ones</b>, and how to tell which of two numbers is bigger.',
      why: 'Place value is the foundation of all adding and subtracting with bigger numbers. Comparing by looking at the tens first is quick and reliable.',
      words: [['digit', 'one of the symbols 0–9 that make a number'], ['tens place', 'the left digit in a 2-digit number'], ['ones place', 'the right digit'], ['greater than / less than', 'more than / fewer than']],
      tips: ['Bundle sticks or straws into tens with a rubber band. Real bundles beat any screen.', 'When comparing, ask "Which has more tens?" first.']},
    see() { const t = R(2, 6), o = R(1, 9), n = 10 * t + o, t2 = t + pick([-1, 1]), m = 10 * t2 + R(0, 9); return [
      {html: `<p>Here is <b>${n}</b> made with sticks: bundles of ten and single sticks.</p>${blocks(t, o)}`, say: `Here is ${n} made with sticks. Bundles of ten and single sticks.`},
      {html: `<p>Way 1: count the bundles by tens, then the ones: ${Array.from({length: t}, (_, i) => (i + 1) * 10).join(', ')}… then ${o} more.</p>${flEq(`${t} tens and ${o} ones = ${n}`)}`, say: `Way one. Count the bundles by tens. ${Array.from({length: t}, (_, i) => (i + 1) * 10).join(', ')}. Then ${o} more. ${t} tens and ${o} ones is ${n}.`},
      {html: `<p>Way 2: read the digits. The <b>${t}</b> is in the tens place. The <b>${o}</b> is in the ones place.</p><div class="flpv"><span><b>${t}</b><small>tens</small></span><span><b>${o}</b><small>ones</small></span></div>`, say: `Way two. Read the digits. The ${t} is in the tens place. That's ${10 * t}. The ${o} is in the ones place.`},
      {html: `<p>Which is bigger, <b>${n}</b> or <b>${m}</b>? Look at the tens first.</p>${flEq(`${n} ${n > m ? '>' : '<'} ${m}`)}`, say: `Which is bigger, ${n} or ${m}? Look at the tens first. ${n > m ? n : m} has more tens, so it is bigger.`}]; },
    together: {materials: '30 to 60 sticks, straws, spoons or pencils, and some rubber bands or string',
      steps: ['Pour out a pile. Guess how many.', 'Your child bundles groups of ten with a band.', 'Count the bundles by tens (10, 20, 30…) then the loose ones.', 'Your child says the number in tens and ones (below).', 'Make a second pile. Which pile is bigger? Compare tens first.'],
      say: () => { const t = R(2, 6), o = R(1, 9); return `${10 * t + o} is ${t} tens and ${o} ones.`; }},
    talk: ['Read prices or house numbers: how many tens? how many ones?', 'Count coins of 10 and 1 (shillings, cents or rupees): 3 tens and 4 ones is how much?', 'Ask: "Which is more, 38 or 41? How do you know?"', 'Count the steps to the shop by tens: 10, 20, 30…'],
    tryit: [
      () => { const t = R(2, 6), o = R(1, 9); return flNum('m_place', 'What number is this?', 'What number is shown? Count the tens, then the ones.', 10 * t + o, 'Count the bundles by 10s, then count on the ones.', blocks(t, o)); },
      () => { const t = R(2, 9), o = R(0, 9); return flNum('m_place', `${t} tens and ${o} ones = ?`, `What number is ${t} tens and ${o} ones?`, 10 * t + o, `${t} tens is ${10 * t}. Add ${o}.`); },
      () => { const n = R(21, 98), t = Math.floor(n / 10); return flNum('m_place', `How many tens in <b>${n}</b>?`, `How many tens are in ${n}?`, t, 'The tens digit is on the left.'); },
      () => { let a = R(20, 99), b = R(20, 99); if (a === b) b = a + 1; return flChoice('m_compare', `Which is bigger?`, `Which number is bigger, ${a} or ${b}?`, Math.max(a, b), [Math.min(a, b)], 'Compare the tens first. If they match, compare the ones.', '', {bigChoices: true}); },
      () => { let a = R(20, 99), b = R(20, 99); if (a === b) b = a - 1; return flChoice('m_compare', `<div class="eq">${a} ☐ ${b}</div>Which sign goes in the box?`, `Which sign goes between ${a} and ${b}? Greater than, or less than?`, a > b ? '>' : '<', [a > b ? '<' : '>'], 'The open mouth eats the bigger number.', '', {bigChoices: true}); }]},

  {id: 'time', icon: '🕒', title: 'Time to the hour and half hour', kid: 'Read the clock', subject: 'math', grades: [1, 2], skills: ['m_time'],
    letter: {learning: 'Your child is learning to read a clock with hands at <b>o\'clock</b> and <b>half past</b>, and to match it to a digital time like 3:30.',
      why: 'Telling time builds counting by fives, fractions (half), and a sense of daily routine.',
      words: [['hour hand', 'the short hand: it shows the hour'], ['minute hand', 'the long hand: it shows the minutes'], ['o\'clock', 'the minute hand points straight up to 12'], ['half past', 'the minute hand points down to 6: 30 minutes']],
      tips: ['At half past, the hour hand sits between two numbers. That is normal: it is half way to the next hour.', 'Name times out loud during the day: "It is 7 o\'clock, time for breakfast."']},
    see() { const h = R(1, 11); return [
      {html: `<p>The <b>short hand</b> shows the hour. The <b>long hand</b> shows the minutes.</p>${clockSVG(h, 0)}`, say: `The short hand shows the hour. The long hand shows the minutes.`},
      {html: `<p>Long hand on 12, short hand on ${h}: <b>${h} o'clock</b>.</p>${clockSVG(h, 0)}${flEq(`${h}:00`)}`, say: `The long hand is on 12 and the short hand is on ${h}. It is ${h} o'clock.`},
      {html: `<p>Half an hour later the long hand points down to 6. The short hand moves half way to ${h + 1}.</p>${clockSVG(h, 30)}`, say: `Half an hour later, the long hand points down to 6. The short hand moves half way to ${h + 1}.`},
      {html: `<p>That is <b>half past ${h}</b>.</p>${flEq(`${h}:30`)}`, say: `That's half past ${h}. We write it ${h}:30.`}]; },
    together: {materials: 'A real clock or watch, or a paper plate clock with two paper hands and a pin',
      steps: ['Make or find a clock. Point to the short hand and the long hand.', 'You call out a time ("4 o\'clock"). Your child sets the hands.', 'Then your child sets a time and you read it. Make some mistakes for them to fix!', 'Your child says the time and what you do then (below).', 'Try half past times when o\'clock feels easy.'],
      say: () => { const h = R(6, 9); return `At ${h} o'clock I ${h < 8 ? 'wake up' : 'eat breakfast'}.`; }},
    talk: ['What time do we eat dinner? Is it o\'clock or half past?', 'Look at a clock in a shop or bus station and read it together.', 'Ask: "In half an hour, where will the long hand be?"', 'Bedtime: show the time on a clock, then say it together.'],
    tryit: [
      () => { const h = R(1, 12); return flChoice('m_time', 'What time is it?', 'What time is it?', `${h}:00`, [`${h}:30`, `${h % 12 + 1}:00`, `12:${String(h * 5 % 60).padStart(2, '0')}`], "Long hand on 12 means o'clock. Read the short hand.", clockSVG(h, 0), {bigChoices: true}); },
      () => { const h = R(1, 11); return flChoice('m_time', 'What time is it?', 'What time is it?', `${h}:30`, [`${h + 1}:30`, `${h}:00`, `6:${String(h * 5).padStart(2, '0')}`], 'Long hand on 6 means half past. The short hand has just passed the hour.', clockSVG(h, 30), {bigChoices: true}); },
      () => { const h = R(1, 12); return flNum('m_time', `The long hand is on 12 and the short hand is on ${h}. What hour is it?`, `The long hand is on 12 and the short hand is on ${h}. What hour is it?`, h, 'The short hand shows the hour.'); },
      () => { const h = R(1, 11); return flChoice('m_time', `Which clock shows <b>${h}:30</b>?`, `Which clock shows ${h} thirty, half past ${h}?`, 'A', ['B'], 'At half past, the long hand points down to 6.', '', {choiceHTML: null, clockPair: [h, h % 12 + 1]}); },
      () => { const h = R(1, 10); return flNum('m_time', `It is ${h}:00. What hour will it be in 1 hour?`, `It is ${h} o'clock. What hour will it be in one hour?`, h + 1, 'The short hand moves to the next number.'); }]},

  {id: 'shapes', icon: '🔺', title: 'Shapes: sides and corners', kid: 'Count sides and corners', subject: 'math', grades: [0, 2], skills: ['m_shapes'],
    letter: {learning: 'Your child is learning to name flat shapes and describe them by their <b>sides</b> (straight edges) and <b>corners</b> (where two sides meet), not by size or colour.',
      why: 'Describing shapes by their parts is the start of geometry thinking: a triangle is a triangle because it has 3 sides, whether it is big, small or upside down.',
      words: [['side', 'a straight edge of a shape'], ['corner (vertex)', 'the point where two sides meet'], ['flat (2D)', 'a shape you can draw on paper'], ['solid (3D)', 'a shape you can hold, like a ball or a box']],
      tips: ['Turn shapes upside down or sideways. A square on its corner is still a square.', 'Let your child trace the sides with a finger while counting.']},
    see() { const order = shuffle(['triangle', 'square', 'rectangle', 'hexagon']).slice(0, 2); const s1 = order[0], s2 = order[1]; return [
      {html: `<p>This is a <b>${s1}</b>.</p>${shapeSVG(s1)}`, say: `This is a ${s1}.`},
      {html: `<p>Way 1: trace the <b>sides</b> with your finger. A ${s1} has <b>${SHAPES[s1].sides}</b> sides.</p>${shapeSVG(s1, '#F2C94C')}`, say: `Way one. Trace the sides with your finger and count. A ${s1} has ${SHAPES[s1].sides} sides.`},
      {html: `<p>Way 2: touch the <b>corners</b>. A ${s1} has <b>${SHAPES[s1].corners}</b> corners.</p>${shapeSVG(s1, '#5DD39E')}`, say: `Way two. Touch the corners. A ${s1} has ${SHAPES[s1].corners} corners.`},
      {html: `<p>A <b>${s2}</b> has ${SHAPES[s2].sides} sides and ${SHAPES[s2].corners} corners. Turned around, it is still a ${s2}!</p><div style="transform:rotate(25deg);display:inline-block">${shapeSVG(s2, '#4C7BF3')}</div>`, say: `A ${s2} has ${SHAPES[s2].sides} sides and ${SHAPES[s2].corners} corners. Even turned around, it's still a ${s2}.`}]; },
    together: {materials: 'Paper, a pencil, and things from around the house (a plate, a book, a box, a roof picture)',
      steps: ['Go on a shape hunt: find a circle, a square, a rectangle and a triangle at home or outside.', 'For each one, your child counts the sides and corners with a finger.', 'Draw the shape together and colour the corners with dots.', 'Your child describes one shape (below) without saying its name. Can you guess it?', 'Swap: you describe, your child guesses.'],
      say: () => { const s = pick(['triangle', 'square', 'rectangle', 'hexagon']); return `My shape has ${SHAPES[s].sides} sides and ${SHAPES[s].corners} corners. It is a ${s}.`; }},
    talk: ['Shapes on the road: what shape is a stop sign? a wheel? a window?', 'Ask: "Is a door a square or a rectangle? How do you know?"', 'Cut a sandwich or chapati into triangles: how many corners does each piece have?', 'Ask: "Can a shape have 3 sides and 4 corners?"'],
    tryit: [
      () => { const s = pick(['triangle', 'square', 'rectangle', 'hexagon']); return flNum('m_shapes', 'How many sides?', `How many sides does this ${s} have?`, SHAPES[s].sides, 'Trace each straight side with your finger and count.', shapeSVG(s)); },
      () => { const s = pick(['triangle', 'square', 'hexagon', 'trapezoid']); return flNum('m_shapes', 'How many corners?', `How many corners does this shape have?`, SHAPES[s].corners, 'Touch each point where two sides meet.', shapeSVG(s, '#4C7BF3')); },
      () => { const s = pick(['triangle', 'square', 'circle', 'hexagon']); return flChoice('m_shapes', 'What is this shape?', 'What is this shape?', s, ['triangle', 'square', 'circle', 'hexagon', 'rectangle'].filter(x => x !== s), 'Count the sides to help you.', shapeSVG(s, '#27AE60'), {wordChoices: true, speakChoices: true}); },
      () => flChoice('m_shapes', 'Which shape has 3 sides?', 'Which shape has 3 sides?', 'triangle', ['square', 'circle', 'hexagon'], 'Tri means three.', '', {wordChoices: true, speakChoices: true}),
      () => flChoice('m_shapes', 'Which shape has no corners?', 'Which shape has no corners at all?', 'circle', ['square', 'triangle', 'rectangle'], 'It is round all the way.', '', {wordChoices: true, speakChoices: true})]},

  {id: 'digraph', icon: '🐑', title: 'sh, ch, th and wh', kid: 'Two letters, one sound', subject: 'reading', grades: [0, 2], skills: ['r_digraph', 'r_th'],
    letter: {learning: 'Your child is learning that some pairs of letters make <b>one new sound</b>: <b>sh</b> (ship), <b>ch</b> (chin), <b>th</b> (thumb) and <b>wh</b> (whale).',
      why: 'These pairs (digraphs) are in thousands of words. Hearing and seeing them as one sound lets children sound out words like "fish" or "chop" instead of guessing.',
      words: [['digraph', 'two letters that make one sound'], ['sound', 'what we hear, not the letter name'], ['beginning / end', 'where the sound is in the word']],
      tips: ['Exaggerate the sounds: "shhh" with a finger on the lips, "ch-ch" like a train.', 'Point out these letters on signs and food packets.']},
    see() { const set = pick([['sh', 'shhh, like a quiet finger on your lips', 'ship', '🚢', 'fish', '🐟'], ['ch', 'ch-ch, like a train', 'chick', '🐤', 'lunch', '🍱'], ['th', 'th, with your tongue peeking out', 'thumb', '👍', 'bath', '🛁'], ['wh', 'wh, with a puff of air', 'whale', '🐋', 'wheel', '🛞']]);
      const [d, how, w1, e1, w2, e2] = set; const hl = w => w.replace(d, `<b class="flhl">${d}</b>`); return [
      {html: `<p>These two letters stick together: <b class="flbig">${d}</b></p>`, say: `These two letters stick together. ${d[0]}, ${d[1]}.`},
      {html: `<p>Together they make one sound: ${how}.</p><div class="flbig">${d}</div>`, say: `Together they make one sound. ${how}.`},
      {html: `<p>Hear it at the beginning:</p>${big(e1)}<div class="flword">${hl(w1)}</div>`, say: `Hear it at the beginning. ${w1}.`},
      {html: `<p>${d === 'wh' ? 'And again:' : 'Or at the end:'}</p>${big(e2)}<div class="flword">${hl(w2)}</div>`, say: `${d === 'wh' ? 'And again' : 'Or at the end'}. ${w2}.`}]; },
    together: {materials: 'Paper and a pencil, or magnetic letters if you have them',
      steps: ['Write sh, ch, th and wh on four cards.', 'Say a word (shoe, cheese, three, whistle, dish, much, with). Your child holds up the card they hear.', 'Ask: is the sound at the beginning or the end?', 'Your child says a word with each sound (below).', 'Go on a hunt: find things at home that start with sh, ch, th or wh.'],
      say: () => pick(['Ship starts with sh.', 'Chair starts with ch.', 'Thumb starts with th.', 'Whale starts with wh.', 'Fish ends with sh.', 'Bath ends with th.'])},
    talk: ['In the car: "I spy something that starts with sh…"', 'At the shop: find a word on a packet with ch or sh.', 'Make up silly sentences: "Shy sheep shop for shoes."', 'Ask: "What sound do you hear at the end of lunch?"'],
    tryit: [
      () => { const [rest, e, ans] = pick([['ip', '🚢', 'sh'], ['eep', '🐑', 'sh'], ['ick', '🐤', 'ch'], ['air', '🪑', 'ch'], ['umb', '👍', 'th'], ['ale', '🐋', 'wh'], ['eel', '🛞', 'wh'], ['ell', '🐚', 'sh'], ['erry', '🍒', 'ch']]);
        return flChoice('r_digraph', `Which letters start the word?<div class="flword">__${rest}</div>`, 'Which two letters start this word?', ans, ['sh', 'ch', 'th', 'wh'].filter(x => x !== ans), 'Say the word slowly. Listen to the first sound.', big(e), {bigChoices: true}); },
      () => { const [w, e, ans] = pick([['fish', '🐟', 'sh'], ['lunch', '🍱', 'ch'], ['bath', '🛁', 'th'], ['dish', '🍽️', 'sh'], ['bench', '🪑', 'ch'], ['moth', '🦋', 'th']]);
        return flChoice('r_digraph', `Which sound is at the end of <b>${w}</b>?`, `Which sound do you hear at the end of ${w}?`, ans, ['sh', 'ch', 'th'].filter(x => x !== ans), 'Say the word and stretch the last sound.', big(e), {bigChoices: true}); },
      () => { const [d, w, wr] = pick([['sh', 'shop', ['chop', 'top']], ['ch', 'chin', ['shin', 'thin']], ['th', 'three', ['tree', 'free']], ['wh', 'when', ['hen', 'then']]]);
        return flChoice('r_digraph', `Which word starts with <b>${d}</b>?`, `Which word starts with ${d}?`, w, wr, `Look for ${d} at the very start.`, '', {wordChoices: true, speakChoices: true}); },
      () => { const [w, e, wr] = pick([['ship', '🚢', ['chip', 'sip']], ['chick', '🐤', ['thick', 'kick']], ['thumb', '👍', ['chum', 'tum']], ['whale', '🐋', ['shale', 'tale']]]);
        return flChoice('r_digraph', 'Which word matches the picture?', 'Which word matches the picture?', w, wr, 'Say the picture name. Which word starts with that sound?', big(e), {wordChoices: true}); },
      () => { const [w, n] = pick([['shop', 3], ['chin', 3], ['bath', 3], ['fish', 3], ['whip', 3], ['moth', 3], ['shell', 3]]);
        return flNum('r_digraph', `How many sounds in <b>${w}</b>?`, `How many sounds do you hear in ${w}? Remember, two letters can make one sound.`, n, `${w.length} letters but the two-letter team is one sound.`); }]},

  {id: 'magice', icon: '🪄', title: 'Magic e', kid: 'e makes the vowel say its name', subject: 'reading', grades: [1, 2], skills: ['r_silente'],
    letter: {learning: 'Your child is learning the <b>silent e</b> (magic e) pattern: an e at the end is silent but makes the vowel before it say its name. cap → cape, kit → kite, hop → hope, cub → cube.',
      why: 'This one pattern unlocks hundreds of words. Children who know it can tell "hat" from "hate" without guessing from the picture.',
      words: [['vowel', 'a, e, i, o, u'], ['short vowel', 'the sound in cat, pig, hot, cup'], ['long vowel', 'when the vowel says its own name, as in cake, bike, home, cube'], ['silent e', 'an e you do not hear']],
      tips: ['Write a short word, then add an e with a "magic wand" pencil. Read both.', 'Ask: "Does the vowel say its sound or its name?"']},
    see() { const [a, b, ea, eb] = pick([['cap', 'cape', '🧢', '🦸'], ['kit', 'kite', '🧰', '🪁'], ['hop', 'hope', '🐇', '🙏'], ['cub', 'cube', '🐻', '🧊'], ['tub', 'tube', '🛁', '🧪'], ['pin', 'pine', '📌', '🌲']]); const v = a.match(/[aeiou]/)[0]; return [
      {html: `<p>Read this word. The <b>${v}</b> makes its short sound.</p>${big(ea)}<div class="flword">${a}</div>`, say: `Read this word. ${a}. The ${v} makes its short sound.`},
      {html: `<p>Now add a magic <b>e</b> at the end. 🪄</p><div class="flword">${a}<b class="flhl">e</b></div>`, say: `Now add a magic e at the end.`},
      {html: `<p>The e is silent, but it makes the <b>${v}</b> say its name!</p>${big(eb)}<div class="flword">${b}</div>`, say: `The e is silent, but it makes the ${v} say its name. ${b}!`},
      {html: `<p>${a} → ${b}. One letter changes the whole word.</p><div class="row"><div class="flword">${a}</div><span class="op">→</span><div class="flword">${b}</div></div>`, say: `${a} becomes ${b}. One letter changes the whole word.`}]; },
    together: {materials: 'Paper and a pencil (the "magic wand"), or letter cards',
      steps: ['Write a short word: cap, kit, hop, cub, tap, pin, not, tub.', 'Your child reads it with the short sound.', 'Your child adds an e with the magic wand and reads the new word.', 'Act out or draw both words (a cap and a cape!).', 'Your child says the pair (below).'],
      say: () => { const [a, b] = pick([['cap', 'cape'], ['kit', 'kite'], ['hop', 'hope'], ['cub', 'cube'], ['tap', 'tape'], ['pin', 'pine'], ['not', 'note']]); return `${a} with a magic e is ${b}.`; }},
    talk: ['Spot magic e words on signs: "lane", "safe", "home", "time".', 'Ask: "What happens to tap if we add an e?"', 'Rhyme with magic e words: cake, lake, bake, make.', 'Make a silly sentence: "The mule rode a bike home."'],
    tryit: [
      () => { const [a, b, w] = pick([['cap', 'cape', 'cup'], ['kit', 'kite', 'kits'], ['hop', 'hope', 'hip'], ['cub', 'cube', 'cab'], ['tap', 'tape', 'top'], ['not', 'note', 'net']]);
        return flChoice('r_silente', `Add a magic e to <b>${a}</b>. What word is it?`, `Add a magic e to ${a}. What word do you get?`, b, [a, w], 'Put the e on the end. Now the vowel says its name.', '', {wordChoices: true}); },
      () => { const [w, e, wr] = pick([['cake', '🎂', ['cak', 'cuke']], ['bike', '🚲', ['bik', 'bake']], ['rope', '🪢', ['rop', 'ripe']], ['cube', '🧊', ['cub', 'cab']], ['kite', '🪁', ['kit', 'cute']], ['bone', '🦴', ['bon', 'bane']]]);
        return flChoice('r_silente', 'Which word matches the picture?', 'Which word matches the picture?', w, wr, 'The vowel says its name, so look for the silent e.', big(e), {wordChoices: true}); },
      () => { const [w, wr] = pick([['make', ['mat', 'map']], ['ride', ['rid', 'rib']], ['home', ['hot', 'hop']], ['tune', ['tub', 'tug']], ['lake', ['lap', 'lab']]]);
        return flChoice('r_silente', 'Which word has a vowel that says its name?', 'Which word has a vowel that says its name?', w, wr, 'Look for the silent e at the end.', '', {wordChoices: true, speakChoices: true}); },
      () => { const [a, b] = pick([['pin', 'pine'], ['hat', 'hate'], ['rob', 'robe'], ['us', 'use'], ['dim', 'dime']]);
        return flChoice('r_silente', `Which word says <b>long</b> ${b.match(/[aeiou]/)[0]}?`, `Which word has the long vowel sound?`, b, [a], 'The magic e makes the vowel long.', '', {bigChoices: true, speakChoices: true}); },
      () => { const [w, v] = pick([['cake', 'a'], ['bike', 'i'], ['home', 'o'], ['cube', 'u'], ['game', 'a'], ['nose', 'o']]);
        return flChoice('r_silente', `In <b>${w}</b>, which letter says its name?`, `In the word ${w}, which letter says its name?`, v, ['e', ...'aiou'.split('').filter(x => x !== v)], 'The e is silent. Which vowel comes before it?', '', {bigChoices: true}); }]},

  {id: 'retell', icon: '🗺️', title: 'Retell a story: beginning, middle, end', kid: 'First, next, last', subject: 'reading', grades: [0, 2], skills: ['r_comp'],
    letter: {learning: 'Your child is learning to <b>retell</b> a story in order: what happened at the <b>beginning</b>, in the <b>middle</b> and at the <b>end</b>, using words like first, next, then and last.',
      why: 'Retelling shows that a child understood the story, not just read the words. It builds memory, vocabulary and later writing skills.',
      words: [['beginning', 'how the story starts: who and where'], ['middle', 'the problem or the main events'], ['end', 'how the problem is solved'], ['retell', 'tell the story again in your own words']],
      tips: ['After any story or film, ask "What happened first? Then what? How did it end?"', 'Use three fingers: thumb for beginning, pointer for middle, middle finger for end.']},
    see() { const st = pick(FL_STORIES); return [
      {html: `<p>Listen to the story.</p><div class="flstory">${st.parts.map(p => `<p>${esc(p)}</p>`).join('')}</div>`, say: st.parts.join(' ')},
      {html: `<p><b>Beginning</b> (first):</p><div class="flstory"><p>${esc(st.parts[0])}</p></div>`, say: `The beginning. ${st.parts[0]}`},
      {html: `<p><b>Middle</b> (next):</p><div class="flstory"><p>${esc(st.parts[1])}</p></div>`, say: `The middle. ${st.parts[1]}`},
      {html: `<p><b>End</b> (last):</p><div class="flstory"><p>${esc(st.parts[2])}</p></div><p>Three fingers: beginning, middle, end. ✋</p>`, say: `The end. ${st.parts[2]} Use three fingers to retell it: beginning, middle, end.`}]; },
    together: {materials: 'Any picture book, a story you tell from memory, or a short cartoon',
      steps: ['Read or tell a short story together.', 'Your child holds up three fingers and tells the beginning, the middle and the end.', 'Ask: "What was the problem? How was it fixed?"', 'Your child draws three boxes: one picture for each part.', 'Your child retells using first, next and last (below).'],
      say: () => { const st = pick(FL_STORIES); return st.retell; }},
    talk: ['At dinner: "Tell me about your day: beginning, middle and end."', 'After a trip: "What did we do first, next and last?"', 'Retell a family story (how Grandma met Grandpa!) in three parts.', 'Ask: "What would change if the ending were different?"'],
    tryit: [
      () => { const st = pick(FL_STORIES); return flChoice('r_comp', `<div class="flstory small">${st.parts.map(p => `<p>${esc(p)}</p>`).join('')}</div>What happened <b>first</b>?`, st.parts.join(' ') + ' What happened first?', st.q[0], [st.q[1], st.q[2]], 'Look at the beginning of the story.', '', {wordChoices: true, speakChoices: true}); },
      () => { const st = pick(FL_STORIES); return flChoice('r_comp', `<div class="flstory small">${st.parts.map(p => `<p>${esc(p)}</p>`).join('')}</div>What happened <b>last</b>?`, st.parts.join(' ') + ' What happened last?', st.q[2], [st.q[0], st.q[1]], 'Look at the end of the story.', '', {wordChoices: true, speakChoices: true}); },
      () => { const st = pick(FL_STORIES); return flChoice('r_comp', `<div class="flstory small">${st.parts.map(p => `<p>${esc(p)}</p>`).join('')}</div>What was the <b>problem</b>?`, st.parts.join(' ') + ' What was the problem in the story?', st.problem, st.notProblem, 'The problem is what goes wrong in the middle.', '', {wordChoices: true, speakChoices: true}); },
      () => flChoice('r_comp', 'Which word tells the <b>end</b> of a story?', 'Which word tells you it is the end of a story?', 'last', ['first', 'next'], 'First, next, last.', '', {bigChoices: true, speakChoices: true}),
      () => { const st = pick(FL_STORIES); return flChoice('r_comp', `<div class="flstory small">${st.parts.map(p => `<p>${esc(p)}</p>`).join('')}</div>Where does the story happen?`, st.parts.join(' ') + ' Where does the story happen?', st.where, st.notWhere, 'The beginning tells who and where.', '', {wordChoices: true, speakChoices: true}); }]}
];

// Short original stories for the retelling lesson.
const FL_STORIES = [
  {parts: ['Zuri the goat lived on a green hill. She liked to climb.', 'One day Zuri climbed too high on a rock and could not get down. She called "Maa! Maa!"', 'Her friend the bird showed her a path of small steps. Zuri hopped down, one step at a time.'],
    q: ['Zuri climbed on the hill.', 'Zuri was stuck on a rock.', 'Zuri hopped down the steps.'], problem: 'Zuri could not get down.', notProblem: ['Zuri was hungry.', 'The bird was lost.'], where: 'on a hill', notWhere: ['at school', 'in a boat'],
    retell: 'First Zuri climbed. Next she got stuck. Last the bird helped her down.'},
  {parts: ['Ben and his dad planted a seed in a pot by the window.', 'Every day Ben gave it water, but nothing grew. Ben felt sad.', 'After many days a tiny green leaf popped up. Ben smiled and gave it a name.'],
    q: ['They planted a seed.', 'Ben watered it every day.', 'A green leaf popped up.'], problem: 'The seed did not grow.', notProblem: ['The pot broke.', 'Dad was sick.'], where: 'by a window at home', notWhere: ['in a forest', 'at the beach'],
    retell: 'First they planted a seed. Next nothing grew. Last a leaf popped up.'},
  {parts: ['Nia got a red ball for her birthday. She played with it in the park.', 'She kicked it hard and it rolled into the pond. Nia could not reach it.', 'A duck pushed the ball back to the edge with its beak. Nia said thank you to the duck.'],
    q: ['Nia got a red ball.', 'The ball rolled into the pond.', 'A duck pushed the ball back.'], problem: 'The ball was in the pond.', notProblem: ['Nia lost her shoe.', 'It started to rain.'], where: 'in a park', notWhere: ['in a shop', 'on a bus'],
    retell: 'First Nia played with her ball. Next it rolled into the pond. Last a duck pushed it back.'}
];

// =====================================================================
// Picking the lesson for this week
// =====================================================================
const flGradeOk = l => { const n = gradeNum(); return n >= l.grades[0] && n <= l.grades[1]; };
const flLessons = () => FAMILY_LESSONS.filter(flGradeOk);
const flState = id => (P.family[id] = P.family[id] || {});
const flDone = id => { const s = P.family[id] || {}; return !!(s.see && s.together && s.tryT); };
const flParts = id => { const s = P.family[id] || {}; return ['see', 'together', 'tryT', 'talk'].filter(k => s[k]).length; };
function flSuggested() {
  const list = flLessons(); if (!list.length) return null;
  if (S.familyPin) { const p = list.find(l => l.id === S.familyPin); if (p) return p; }
  const week = typeof planWeek === 'function' && planWeek() ? PLAN_WEEKS[planWeek()].skills : [];
  const score = l => { let s = l.skills.filter(x => week.includes(x)).length * 3;
    const acc = l.skills.map(x => P.skills[x] ? recentAcc(initLvl(sk(x), x)) : null).filter(x => x != null); if (acc.length) s += (1 - Math.min(...acc)) * 2;
    if (flDone(l.id)) s -= 5; return s; };
  return list.slice().sort((a, b) => score(b) - score(a))[0];
}

// =====================================================================
// Screens
// =====================================================================
addScreen('family', `<header class="playhead"><button class="small-btn" id="flBack">⬅ Back</button><span class="flhead">👨‍👩‍👧 Learn together</span><span><button class="small-btn helpOpen">🆘 Help</button><button class="small-btn ctrlBtn">🔊☀️</button></span></header>
  <div id="flTop" class="chtop"></div><div id="flGrid" class="chgrid"></div>`);
addScreen('flesson', `<header class="playhead"><button class="small-btn" id="flLBack">⬅ Lessons</button><span id="flTabs" class="fltabs"></span><span><button class="small-btn" id="flLetterBtn">📬 For grown-ups</button><button class="small-btn helpOpen">🆘</button></span></header>
  <div class="flwrap"><h2 id="flTitle"></h2><div id="flBody" class="flbody"></div><div id="flNav" class="row flnav"></div></div>`);
addScreen('flletter', `<header class="playhead noprint"><button class="small-btn" id="flLtBack">⬅ Back</button><span><button class="small-btn" id="flPrint">🖨 Print</button></span></header>
  <div class="flletter" id="flLetter"></div>`);

function renderFamily() {
  const list = flLessons(), sug = flSuggested();
  $('#flBack').onclick = renderHome;
  if (!list.length) { $('#flTop').innerHTML = '<p class="homemsg">Lessons for this grade are coming soon!</p>'; $('#flGrid').innerHTML = ''; show('family'); return; }
  $('#flTop').innerHTML = sug ? `<div class="flsug"><span class="flsugicon">${sug.icon}</span><div><small>${S.familyPin === sug.id ? '📌 Your grown-up picked' : '⭐ This week'}</small><br><b>${esc(sug.title)}</b><br><span class="muted">${esc(sug.kid)}</span></div><button class="bigbtn2" id="flSugGo">▶ Start</button></div>` : '';
  $('#flGrid').innerHTML = list.map(l => { const n = flParts(l.id); return `<button class="chcard flcard ${flDone(l.id) ? 'done' : ''}" data-l="${l.id}"><span class="chicon">${l.icon}</span><span class="chname">${esc(l.title)}</span><span class="chgot">${esc(l.kid)}</span><span class="flprog">${'●'.repeat(n)}${'○'.repeat(4 - n)}${flDone(l.id) ? ' 🏅' : ''}</span></button>`; }).join('');
  $('#flGrid').querySelectorAll('[data-l]').forEach(b => b.onclick = () => openLesson(b.dataset.l));
  if ($('#flSugGo')) $('#flSugGo').onclick = () => openLesson(sug.id);
  show('family'); Bridge.speak(sug ? `Let's learn together! This week: ${sug.title}.` : "Let's learn together!");
}

const FL_TABS = [['see', '👀', 'See it'], ['together', '🤝', 'Together'], ['try', '⭐', 'Try it'], ['talk', '🚗', 'Talk']];
let FL = null;   // {lesson, tab, slides, k}
function openLesson(id, tab) {
  const l = FAMILY_LESSONS.find(x => x.id === id); if (!l) return renderFamily();
  FL = {lesson: l, tab: tab || 'see', slides: null, k: 0};
  $('#flLBack').onclick = renderFamily; $('#flLetterBtn').onclick = () => renderLetter(l, () => openLesson(l.id, FL.tab));
  drawLesson(); show('flesson'); speakLesson();
}
function drawLesson() {
  const l = FL.lesson, st = P.family[l.id] || {};
  $('#flTitle').innerHTML = `${l.icon} ${esc(l.title)}`;
  $('#flTabs').innerHTML = FL_TABS.map(([k, e, n]) => `<button class="fltab ${FL.tab === k ? 'on' : ''} ${st[k === 'try' ? 'tryT' : k] ? 'got' : ''}" data-t="${k}">${e} ${n}</button>`).join('');
  $('#flTabs').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { FL.tab = b.dataset.t; FL.k = 0; drawLesson(); speakLesson(); });
  const body = $('#flBody'), nav = $('#flNav');
  if (FL.tab === 'see') {
    if (!FL.slides) FL.slides = l.see();
    const s = FL.slides[FL.k], last = FL.k === FL.slides.length - 1;
    body.innerHTML = `<div class="flslide">${s.html}</div><div class="flsteps">${FL.slides.map((_, i) => `<i class="${i <= FL.k ? 'on' : ''}"></i>`).join('')}</div>`;
    nav.innerHTML = `<button class="small-btn" id="flPrev" ${FL.k ? '' : 'disabled'}>⬅</button><button class="small-btn" id="flAgain">🔊 Hear it</button>` +
      (last ? `<button class="small-btn" id="flNew">🔄 New numbers</button><button class="bigbtn2" id="flNext">🤝 Do it together ➡</button>` : `<button class="bigbtn2" id="flNext">Next ➡</button>`);
    $('#flPrev').onclick = () => { if (FL.k) { FL.k--; drawLesson(); speakLesson(); } };
    $('#flAgain').onclick = speakLesson;
    if ($('#flNew')) $('#flNew').onclick = () => { FL.slides = l.see(); FL.k = 0; drawLesson(); speakLesson(); };
    $('#flNext').onclick = () => { if (last) { flMark(l.id, 'see'); FL.tab = 'together'; FL.k = 0; } else FL.k++; drawLesson(); speakLesson(); };
  } else if (FL.tab === 'together') {
    const t = l.together; if (!FL.say) FL.say = t.say();
    body.innerHTML = `<div class="fltogether"><p class="flmat"><b>You need:</b> ${esc(t.materials)}</p><ol>${t.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="flsay"><span class="flsaytag">SAY IT</span><div class="readtext" id="readtext">${FL.say.split(' ').map((w, i) => `<span data-i="${i}">${esc(w)}</span>`).join(' ')}</div></div><div id="flSayFb" class="flsayfb"></div></div>`;
    nav.innerHTML = `<button class="small-btn" id="flSayNew">🔄 Another one</button><button class="small-btn" id="flHear">🔊 Hear it</button>` + (Bridge.canListen() ? '<button class="mic flmic" id="flMic">🎤 <span>Say it</span></button>' : '') +
      '<button class="bigbtn2" id="flDid">👍 We did it together!</button>';
    $('#flSayNew').onclick = () => { FL.say = t.say(); drawLesson(); Bridge.speak(FL.say); };
    $('#flHear').onclick = () => Bridge.speak(FL.say);
    if ($('#flMic')) $('#flMic').onclick = flListen;
    $('#flDid').onclick = () => { flMark(l.id, 'together'); FL.tab = 'try'; FL.say = null; drawLesson(); speakLesson(); };
  } else if (FL.tab === 'try') {
    const best = st.tryBest != null ? `<p class="muted">Best so far: ${st.tryBest} of 5 right on the first try.</p>` : '';
    body.innerHTML = `<div class="homewrap"><div class="flsugicon">⭐</div><p class="homemsg">5 practice problems about <b>${esc(l.title.toLowerCase())}</b>.<br>New numbers every time!</p>${best}</div>`;
    nav.innerHTML = '<button class="bigbtn" id="flTryGo">▶ Try it!</button>';
    $('#flTryGo').onclick = () => startFamilyTry(l);
  } else {
    body.innerHTML = `<div class="fltalk"><p class="homemsg">Math and reading are everywhere! Grown-ups, try one of these today:</p><ul>${l.talk.map(x => `<li>💬 ${esc(x)}</li>`).join('')}</ul></div>`;
    nav.innerHTML = `<button class="bigbtn2" id="flTalked">✅ We talked about it</button><button class="small-btn" id="flToList">All lessons</button>`;
    $('#flTalked').onclick = () => { flMark(l.id, 'talk'); renderFamily(); };
    $('#flToList').onclick = renderFamily;
  }
}
function speakLesson() {
  if (!FL) return; const l = FL.lesson;
  if (FL.tab === 'see' && FL.slides) setTimeout(() => Bridge.speak(FL.slides[FL.k].say), 250);
  else if (FL.tab === 'together') setTimeout(() => Bridge.speak(`Do this together with a grown-up. Then say: ${FL.say}`), 250);
  else if (FL.tab === 'try') setTimeout(() => Bridge.speak(`Now you try! 5 problems about ${l.title}.`), 250);
  else setTimeout(() => Bridge.speak('Talk about it with your grown-up, in the car, at the shop, or in the kitchen.'), 250);
}
function flListen() {
  const btn = $('#flMic'); if (!btn || btn.classList.contains('listening')) return; Bridge.stopSpeak();
  btn.classList.add('listening'); btn.querySelector('span').textContent = 'Listening…';
  Bridge.listen(alts => { btn.classList.remove('listening'); btn.querySelector('span').textContent = 'Say it again';
    const r = scoreRead(FL.say, alts); document.querySelectorAll('#flBody #readtext span').forEach((s, i) => s.className = r.hit[i] ? 'hit' : 'miss');
    if (r.score >= 0.7) { const m = pick(PRAISE) + ' You said it!'; $('#flSayFb').textContent = '⭐ ' + m; Bridge.speak(m); confetti(15); flMark(FL.lesson.id, 'said'); }
    else { $('#flSayFb').textContent = 'Good try! Listen and say it again.'; Bridge.speak('Good try! Listen: ' + FL.say); } },
  () => { btn.classList.remove('listening'); btn.querySelector('span').textContent = 'Say it'; $('#flSayFb').textContent = 'I could not hear you. A grown-up can tap "We did it together".'; });
}
function flMark(id, part) {
  const s = flState(id), was = flDone(id), first = !s[part];
  if (first) { s[part] = Date.now(); P.stars++; logEvent({type: 'family', lesson: id, part}); }
  s.t = Date.now();
  if (!was && flDone(id)) { s.done = Date.now(); confetti(40); setTimeout(() => Bridge.speak(`You finished the lesson ${FL ? FL.lesson.title : ''}! You earned a lesson medal.`), 600); }
  saveAll(); if (typeof pushProgressSoon === 'function') pushProgressSoon();
}

// Try it: 5 problems through the normal question screen (never unlocks play time).
function startFamilyTry(l) {
  session = {plan: l.tryit.map(() => 'family'), i: 0, firstTry: 0, start: Date.now(), results: [], practice: true, family: {lesson: l, k: 0}};
  nextQuestion();
}
const _makeItemFl = makeItem;
makeItem = function (id) {
  if (id === 'family' && session && session.family) {
    const f = session.family, gens = f.lesson.tryit, g = gens[f.k++ % gens.length];
    for (let t = 0; t < 5; t++) { try { const it = g(); if (it.clockPair) flClockPair(it); return it; } catch (e) { console.error('family', e); } }
    return _makeItemFl(f.lesson.skills[0]);
  }
  return _makeItemFl.apply(this, arguments);
};
function flClockPair(it) {   // "Which clock shows h:30?" → two clocks, A is right
  const [h, h2] = it.clockPair, good = clockSVG(h, 30), bad = pick([clockSVG(h2, 30), clockSVG(h, 0), clockSVG(6, h * 5 % 60 || 15)]);
  const swap = Math.random() < .5; it.choices = ['A', 'B']; it.answer = swap ? 'B' : 'A';
  it.choiceHTML = swap ? [bad, good] : [good, bad];
}
const _renderQuestionFl = renderQuestion;
renderQuestion = function (it) {
  const r = _renderQuestionFl.apply(this, arguments);
  if (session && session.family) { $('#qbadge').innerHTML = `👨‍👩‍👧 ${esc(session.family.lesson.title)}`; $('#qbadge').style.background = '#9B51E0'; }
  return r;
};
const _finishSessionFl = finishSession;
finishSession = function () {
  if (!(session && session.family)) return _finishSessionFl.apply(this, arguments);
  const l = session.family.lesson, n = session.results.length, ok = session.firstTry, dur = Math.round((Date.now() - session.start) / 1000);
  P.sessions.push({date: todayKey(), t: Date.now(), n, ok, dur, mins: 0, skills: session.results, family: l.id}); P.sessions = P.sessions.slice(-400);
  const s = flState(l.id); s.tryBest = Math.max(s.tryBest || 0, ok); s.tryLast = {ok, n, t: Date.now()};
  flMark(l.id, 'tryT');
  $('#rewardTitle').textContent = ok === n ? 'PERFECT! 🌟' : 'You did it! 🎉';
  $('#rewardText').innerHTML = `You got <b>${ok}</b> of <b>${n}</b> right on the first try.<br>` + (flDone(l.id) ? '🏅 Lesson medal!' : 'Great practising together!');
  $('#rewardStars').textContent = '⭐'.repeat(Math.min(ok, 10));
  $('#playBtn').textContent = '🚗 Talk about it ➡';
  $('#playBtn').onclick = () => { session = null; openLesson(l.id, 'talk'); };
  show('reward'); confetti(40); Bridge.speak(`${ok === n ? 'Perfect!' : 'You did it!'} You got ${ok} of ${n} right on the first try.`);
};

// =====================================================================
// 📬 Family letter (for the grown-up; printable)
// =====================================================================
function letterHTML(l) {
  const L = l.letter, slides = l.see(), sample = l.tryit.map(g => { try { const it = g(); return it.prompt.replace(/<div class="flstory[^]*?<\/div>/, '(short story) ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); } catch (e) { return ''; } }).filter(Boolean);
  const who = esc(S.childName || 'your child');
  return `<div class="fllhead"><span class="flsugicon">${l.icon}</span><div><small>Learning Gate · Learn together</small><h1>${esc(l.title)}</h1></div></div>
    <h2>Dear family,</h2><p>${L.learning.replace(/Your child/g, who)}</p><p>${L.why}</p>
    <h3>👀 See it two ways</h3><div class="flslides">${slides.map(s => `<div class="flmini">${s.html}</div>`).join('')}</div>
    <h3>📖 Words to know</h3><ul>${L.words.map(([w, m]) => `<li><b>${esc(w)}</b>: ${esc(m)}</li>`).join('')}</ul>
    <h3>🤝 Do it together</h3><p><b>You need:</b> ${esc(l.together.materials)}</p><ol>${l.together.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <p class="flsayp"><b>SAY IT:</b> "${esc(l.together.say())}"</p>
    <h3>🚗 Talk about it on the go</h3><ul>${l.talk.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <h3>⭐ Bonus problems</h3><ol>${sample.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="muted">In the app, ⭐ Try it gives new problems every time and checks the answers.</p>
    <h3>💡 Tips</h3><ul>${L.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="muted small">An original Learning Gate lesson. Everyday objects work fine: beans, bottle tops, stones or buttons instead of counters.</p>`;
}
function renderLetter(l, back) {
  $('#flLetter').innerHTML = letterHTML(l);
  $('#flLtBack').onclick = back || renderFamily;
  $('#flPrint').style.display = Bridge.native ? 'none' : ''; $('#flPrint').onclick = () => window.print();
  show('flletter'); $('#flletter').scrollTop = 0;
}

// =====================================================================
// Home button + Grown-ups card + sync merge
// =====================================================================
(() => { const row = document.querySelector('#home .homewrap .row'); if (row) { const b = document.createElement('button'); b.className = 'bigbtn2 flbtn'; b.id = 'flHomeBtn'; b.textContent = '👨‍👩‍👧 Learn together'; b.onclick = renderFamily; row.appendChild(b); } })();
(() => { const prev = renderHome; renderHome = function () { const r = prev.apply(this, arguments);
  try { const b = $('#flHomeBtn'); if (b) b.style.display = S.familyOn && flLessons().length && !(typeof challengeAllowed === 'function' && challengeAllowed() === 'rest') ? '' : 'none'; } catch (e) { console.error(e); }
  return r; }; })();

const flCard = () => {
  const list = flLessons(), sug = flSuggested();
  return `<div class="card" id="flCard"><h3>👨‍👩‍👧 Learn together (family lessons)</h3>
    <p class="muted">Short lessons to do with ${esc(S.childName)}: a worked example (See it), a hands-on activity with things from home (Together), 5 practice problems (Try it) and conversation starters (Talk). Each has a 📬 family letter. Lessons never unlock play time.</p>
    <label class="chk"><input id="flOn" type="checkbox" ${S.familyOn ? 'checked' : ''}> Show “Learn together” on the home screen</label>
    <label>Lesson for this week <select id="flPinSel"><option value="">Automatic${sug && !S.familyPin ? ' (' + esc(sug.title) + ')' : ''}</option>${list.map(l => `<option value="${l.id}" ${S.familyPin === l.id ? 'selected' : ''}>${esc(l.title)}</option>`).join('')}</select></label>
    <p class="muted">Tip: when a family letter comes home from school, pick the matching lesson here.</p>
    ${list.length ? `<table class="skills"><tr><th>Lesson</th><th>See</th><th>Together</th><th>Try it</th><th>Talk</th><th></th></tr>${list.map(l => { const s = P.family[l.id] || {};
      return `<tr><td>${l.icon} ${esc(l.title)}${flDone(l.id) ? ' 🏅' : ''}</td><td>${s.see ? '✅' : '–'}</td><td>${s.together ? '✅' + (s.said ? '🎤' : '') : '–'}</td><td>${s.tryLast ? `${s.tryLast.ok}/${s.tryLast.n}` : '–'}</td><td>${s.talk ? '✅' : '–'}</td><td><button class="small-btn" data-fll="${l.id}">📬 Letter</button></td></tr>`; }).join('')}</table>` : '<p class="muted">No lessons for this grade yet.</p>'}</div>`;
};
(() => { const prev = renderParent; renderParent = function () { const r = prev.apply(this, arguments);
  try { const after = $('#planCard') || $('#grCard'); const body = $('#parentBody');
    if (body && !$('#flCard')) { if (after) after.insertAdjacentHTML('afterend', flCard()); else body.insertAdjacentHTML('beforeend', flCard()); }
    document.querySelectorAll('[data-fll]').forEach(b => b.onclick = () => { if (!saveParent()) return; const l = FAMILY_LESSONS.find(x => x.id === b.dataset.fll); renderLetter(l, () => renderParent(false)); });
  } catch (e) { console.error(e); }
  return r; }; })();
(() => { const prev = saveParent; saveParent = function () {
  if ($('#flCard')) { S.familyOn = $('#flOn').checked; S.familyPin = $('#flPinSel').value; }
  return prev.apply(this, arguments); }; })();

if (typeof mergeProgress === 'function') { const prevM = mergeProgress; mergeProgress = function (L, R) { const out = prevM.apply(this, arguments);
  const a = L.family || {}, b = R.family || {}; out.family = {};
  new Set(Object.keys(a).concat(Object.keys(b))).forEach(id => { const x = a[id] || {}, y = b[id] || {}, o = {};
    ['see', 'together', 'said', 'tryT', 'talk', 'done', 't'].forEach(k => { const v = Math.max(+x[k] || 0, +y[k] || 0); if (v) o[k] = v; });
    o.tryBest = Math.max(x.tryBest || 0, y.tryBest || 0); const tl = [x.tryLast, y.tryLast].filter(Boolean).sort((p, q) => q.t - p.t)[0]; if (tl) o.tryLast = tl;
    out.family[id] = o; });
  return out; }; }
