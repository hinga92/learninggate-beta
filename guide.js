/* In-app User guide + About (Grown-ups area). Family edition: written for any family. */
'use strict';
const APP_VERSION = '0.6.1 (family beta)';
const APP_DATE = 'November 2026';
const APP_DEVELOPER = 'a parent, for families in our community';
const MASCOT = () => (typeof S !== 'undefined' && S.mascotName) || 'Hoot';
const KID = () => esc((typeof S !== 'undefined' && S.childName) || 'your child');

const GUIDE = [
  ['What Learning Gate is', `
    <p>Learning Gate keeps __KID__'s tablet, iPad or iPhone on a friendly learning screen. __KID__ answers a few questions (Kindergarten to Grade 5) or reads a real book to <b>earn play time</b> on the apps you choose. Learning comes first, and the app rewards without punishing.</p>
    <ul><li><b>Learning Gate app</b> on the child's device: questions, Pip's Stories, the bedtime story, real-book reading, challenges, Help and study calls. The <b>lock</b> (other apps wait until learning is done) works on the <b>Android tablet app</b>; on an iPad or iPhone, use Guided Access.</li>
    <li><b>Grown-ups area</b> (this area, behind your PIN): settings, progress cards and parent controls.</li>
    <li><b>Optional, your own Google Sheet</b> ("family kit"): shares progress between devices, gives you a dashboard on your phone with remote control, and sends a weekly email. It lives in <b>your</b> Google account; nobody else, including the people who make the app, can see it.</li>
    <li><b>Optional, your own phone:</b> follow progress and send play time, a lock or a message (see "Your own phone: progress and remote control").</li></ul>
    <p>Questions follow the California standards for each grade, Kindergarten to Grade 5 (Common Core math and English, which most US states share, CA NGSS science and CA History–Social Science, plus arts and health). ${Object.keys(SKILLS).length} skills in all; each child only sees the ones for their grade. Skills your child finds hard come up more often, and each skill has its own level (see "Sight words and levels").</p>`],
  ['First-time setup', `
    <p>The first time the app opens, it asks <b>whose device is this?</b> Pick <b>👧 My child's device</b> for your child's tablet, iPad or iPhone, or <b>📱 My phone (grown-up)</b> for your own phone (see "Your own phone: progress and remote control").</p>
    <p>For a child's device, a short <b>setup wizard</b> asks for:</p>
    <ol><li>Your child's first name (or a nickname) and grade: <b>Kindergarten to Grade 5</b>.</li>
    <li>A <b>grown-up PIN</b> of 4 or 6 digits (6 is stronger). It stays on that device; each device has its own.</li>
    <li>Who your child calls with the 🆘 Help button (or <b>Skip for now</b> and add it later), and up to 3 optional <b>study-call helpers</b> (name and WhatsApp number).</li>
    <li>Play rules (questions per unlock, 3–20; minutes earned, 5–120; daily limit), <b>rest time</b> and <b>bedtime-story time</b>. A number outside the range is refused with a message, never quietly changed.</li>
    <li>An optional <b>class sight-word list</b> from the teacher.</li></ol>
    <p>All of it can be changed later here in Grown-ups. <b>👧 Child, grade and sight words</b> has a button to run the wizard again.</p>
    <p><b>On an Android tablet</b>, then tap <b>Fix</b> next to each ⚠️ in <b>Tablet setup</b> (Home app, display over other apps, microphone, usage access…) and tick the apps your child may use after learning. For <b>Don't let Android put this app to sleep</b>, Fix opens Android's battery list: find Learning Gate (you may need to switch the list to <b>All apps</b>) and choose <b>Don't optimize</b> or <b>Unrestricted</b>. The lock only works while Learning Gate is the tablet's <b>Home app</b>: a copy that isn't the Home app (for example a test copy next to another Learning Gate) never pulls itself in front of other apps. <b>On an iPad or iPhone</b> (TestFlight beta), allow the microphone and speech recognition, and use <b>Guided Access</b> to keep your child in the app: the beta can't lock other apps yet.</p>`],
  ['Web preview or tablet app?', `
    <p>The <b>web page</b> (in Safari or Chrome) has all the learning: questions, Pip's Stories, the bedtime story, real-book reading and challenges. It <b>can't lock the device</b>: a browser page can't stop a child from opening other apps.</p>
    <ul><li><b>iPhone and iPad app (beta):</b> install Apple's free TestFlight app, then open https://testflight.apple.com/join/ef1TUVPk and tap Install. It has the same learning as the web page and keeps progress in the app. It doesn't lock other apps yet: use Guided Access (below).</li>
    <li>On an iPad or iPhone, keep your child in the page with <b>Guided Access</b> (Settings → Accessibility → Guided Access, then triple-click the side button).</li>
    <li>The lock that keeps a tablet on Learning Gate until learning is done needs the <b>Android tablet app</b>, set as the tablet's Home app.</li>
    <li>On the web page the microphone starts <b>off</b> (see "Safety and privacy"); stories are read to your child instead. Turn it on in Grown-ups → Rules.</li>
    <li>Progress on the web page stays in that browser. Clearing the browser's website data erases it.</li></ul>`],
  ["A learning day", `
    <ol><li>__KID__ taps <b>🚀 Let's learn!</b> Each question is read aloud. A wrong first try gives a hint; a second miss shows the answer and brings the skill back later.</li>
    <li>The reward screen shows the score and the minutes earned. <b>Let's play!</b> opens the apps you allowed, with a countdown.</li>
    <li>When time runs out, the device comes back here and locks again.</li></ol>
    <ul><li>Defaults: 5 questions earn 20 minutes, up to 90 minutes a day (3 questions for Kindergarten; change them in Rules: 3 to 20 questions, 5 to 120 minutes). When the day's play is used up, home says "Want to keep learning? Ask a grown-up" (see "More play time today").</li>
    <li><b>Rest time</b> (default 8 pm–7 am): learning and play are closed; Help and the bedtime story still work.</li>
    <li><b>🔊☀️</b> changes volume (up to your limit) and brightness.</li>
    <li>Everything is read aloud in plain words: sums like 3/4 + 1/4 are read as "3 fourths plus 1 fourth", blanks as "blank", and a tapped answer never talks over the question.</li>
    <li><b>🆘 Help</b> works on every screen, even locked or at rest time. On an iPad it opens <b>FaceTime</b> (set the FaceTime address in the Help button card).</li>
    <li><b>⚙ Grown-ups</b> (top-right of home): hold it for about 1 second, then enter the PIN.</li>
    <li><b>🔑 Grown-up key</b> (bottom-left on questions, stories, reading, challenges and results): press and hold it, enter the PIN, then choose <b>Open Grown-ups</b>, <b>Stop and go home</b>, <b>Play now</b> (the minutes earned per unlock), <b>Parent mode 30 min</b> (the whole device, for you) or <b>Cancel, keep going</b>. Progress so far is kept.</li></ul>`],
  ['The Grown-ups area at a glance', `
    <p>Hold ⚙ for about 1 second and enter your PIN. On a child's device you'll find, from top to bottom:</p>
    <ul><li><b>📚 Let __KID__ earn more play time today</b>: extra minutes to earn (see the next topic).</li>
    <li><b>PIN</b>: change the grown-up PIN (4 or 6 digits). <b>Tablet setup</b> (Android) shows a ⚠️ and a Fix button for anything still missing.</li>
    <li><b>🆘 Help button</b>: who __KID__ calls, FaceTime for iPad/iPhone, WhatsApp, and "never block WhatsApp".</li>
    <li><b>📞 Study call</b>: up to 3 helpers. <b>📚 Reading, feelings and __MASCOT__ the owl</b>: book timer, play minutes per book, PIN check after reading, the feelings question, the owl's name, this week's reading log.</li>
    <li><b>🏆 Trophies and treats</b>, <b>📡 Progress sync</b> (your Google Sheet, and <b>📱 Pair a parent phone</b>), <b>👧 Child, grade and sight words</b> (and running the setup wizard again).</li>
    <li><b>Rules</b>: name, questions to unlock (3–20), minutes earned (5–120), daily limit, rest time, loudest volume, 🎤 microphone, read-aloud, subjects. On the Android tablet, the apps __KID__ may use after unlocking.</li>
    <li><b>Right now</b>: lock now, give 30 minutes, parent mode, practice without unlocking. Then <b>Last 7 days</b>, <b>Skills</b>, and the cards for <b>📖 Pip's Stories</b>, <b>🌙 Bedtime story</b> and <b>🏠 Home library</b>.</li></ul>
    <p>On a grown-up's own phone, Grown-ups only shows the guide, the PIN and the Sheet connection.</p>`],
  ['More play time today ("keep learning")', `
    <p>If your child wants to keep learning after the daily limit, give more minutes <b>to earn</b>, not free play:</p>
    <ul><li><b>Here:</b> the card <b>📚 Let __KID__ earn more play time today</b> at the top of Grown-ups → +30 or +60.</li>
    <li><b>From your phone's dashboard link</b> (if you set up your Sheet): Remote control → <b>📚 +30 / +60 min to earn</b> (asks your <b>remote-control PIN</b>).</li></ul>
    <p>Questions or <b>I read a book</b> then earn play again until the extra minutes are used. Today only; rest time still applies.</p>`],
  ["Pip's Stories: books for every grade", `
    <p><b>📖 Pip's Stories</b> changes with the grade you chose. The shelf shows three tabs: <b>⬇ Easier</b>, <b>📚 My grade</b> and <b>🚀 Challenge</b>, and the book that fits best has a <b>⭐ Just right</b> badge.</p>
    <ul><li><b>Kindergarten–Grade 1:</b> short sight-word books. Pip reads each page first, then your child repeats it (echo reading).</li>
    <li><b>Grades 2–3:</b> longer stories and true-fact books. Your child reads each page out loud into the microphone (Pip can read it first), with "words to know" before the book and 3–5 questions after it. Grade 3 adds a quick check-in question halfway.</li>
    <li><b>Grades 4–5:</b> chapter-style books with headings, one paragraph a page, read silently or aloud. One <b>fluency page</b> is read into the microphone to measure accuracy and words per minute. Questions include main idea, inference, theme, vocabulary and <b>"Which sentence from the book shows that?"</b> evidence questions, with a <b>🔎 Look back</b> button.</li></ul>
    <p><b>Levels:</b> a book is "just right" when about 80% of the questions are right on the first try and about 95% (Grade 2) or 90% (Grades 3–5) of the words are read correctly. Then the next level opens. After two hard books in a row, an easier book is suggested. Children can always choose any book and re-read. Grown-ups → <b>📖 Pip's Stories: reading level</b> shows the level, the last books, scores and reading speed.</p>`],
  ["Pip's sight-word books (Kindergarten–Grade 1)", `
    <p><b>📖 Pip's Stories</b> (home screen) is a series of short books, <i>Pip's Adventures</i>, with simple animations. Each book adds 2–4 new sight words.</p>
    <ol><li><b>Warm-up:</b> tap the new words (and up to 3 of your child's own learning words) to hear them.</li>
    <li><b>Read with Pip:</b> on each page Pip reads first while the words light up, then __KID__ repeats it into the microphone. Words turn green when read. Any word can be tapped to hear it. After 3 tries the story always moves on.</li>
    <li><b>After the book:</b> two story questions and a "find the word" game.</li></ol>
    <ul><li>The first finished read of each book wins a trophy (counts toward treats). The next book opens at about 85% of the words right on the first try, or after two reads.</li>
    <li><b>⭐ Read by myself</b> (after the first read): your child reads first and can tap <b>Help me</b>.</li>
    <li>Stories never unlock play time. Like challenges, they rest at bedtime unless "Allow challenges during rest time" is on.</li></ul>`],
  ['What each grade practises', `
    <ul><li><b>Kindergarten:</b> counting to 20, more and fewer, teen numbers, adding and taking away within 5, making 10, flat and solid shapes; letter sounds, rhymes, syllables, first sight words; science, social studies, arts and health questions for K.</li>
    <li><b>Grade 1:</b> adding and subtracting within 20, place value, time, shapes; phonics (short vowels, digraphs, magic e), sight words, story questions, building sentences.</li>
    <li><b>Grade 2:</b> within 100 and 1,000, even and odd, coins, arrays, skip-counting, measuring; prefixes and suffixes, synonyms and antonyms, irregular verbs and plurals, homophones, reading passages, punctuation.</li>
    <li><b>Grade 3:</b> multiplication and division facts, rounding, fractions on bars and number lines, area and perimeter, time to the minute, two-step word problems; context clues, figurative language, verb tenses, subject–verb agreement.</li>
    <li><b>Grade 4:</b> place value to a million, multi-digit multiplication, division with remainders, factors and primes, equivalent fractions, decimals, angles, unit conversions; Greek and Latin roots, progressive tenses, fragments and run-ons.</li>
    <li><b>Grade 5:</b> decimal operations, powers of 10, adding fractions with different denominators, multiplying fractions, 2-digit division, volume, the coordinate plane, order of operations; perfect tenses and longer reading passages.</li></ul>
    <p>Science, social studies, arts and health questions follow the California standards for each grade. <b>🏆 Challenges</b> only show the challenges that fit the grade. Change the grade any time in <b>👧 Child, grade and sight words</b>.</p>`],
  ['👨‍👩‍👧 Learn together: family lessons', `
    <p><b>👨‍👩‍👧 Learn together</b> (home screen) has short lessons to do <b>with</b> your child, like the family letters schools send home. There are 26 lessons from Kindergarten to Grade 5, and your child sees the ones for their grade (6 in K, 12 in Grade 1, 14 in Grade 2, 11 in Grade 3, 12 in Grade 4, 9 in Grade 5).</p>
    <ul><li><b>K–2:</b> teen numbers, make a ten, doubles, number bonds and fact families, story problems, the equal sign, tens and ones, telling time, shapes, sh/ch/th/wh, magic e, and retelling a story.</li>
    <li><b>Grades 2–5 math:</b> multiplication as equal groups and arrays, division as sharing, fractions on a number line, area and perimeter, big numbers and rounding, equivalent fractions, decimals and money, two-step word problems, and volume (Grade 5).</li>
    <li><b>Grades 2–5 reading:</b> main idea and details, context clues, prefixes and suffixes, summarizing a story (Somebody–Wanted–But–So–Then), and the author's purpose.</li>
    <li>Changing the grade in Grown-ups → 👧 Child, grade and sight words changes the lessons shown.</li></ul>
    <ol><li><b>👀 See it:</b> a worked example, read aloud, that shows the idea two ways (ten-frames, number bonds, arrays, fraction bars, number lines, area grids, place-value charts, short passages…). <b>🔄 New numbers</b> makes a fresh example (for reading lessons, a different text).</li>
    <li><b>🤝 Together:</b> a hands-on activity with things from home (beans, bottle tops, an egg tray), ending with a <b>SAY IT</b> sentence your child says out loud (🎤 checks it when the microphone is on). Tap <b>👍 We did it together</b>.</li>
    <li><b>⭐ Try it:</b> 5 practice problems, new numbers every time, checked by the app. They count as practice but never unlock play time.</li>
    <li><b>🚗 Talk:</b> conversation starters for the car, the shop or the kitchen.</li></ol>
    <ul><li><b>📬 For grown-ups</b> (top-right of a lesson) opens the family letter: what your child is learning and why, the worked example, words to know, the activity, talk ideas, bonus problems and tips. In a web browser it can be printed.</li>
    <li>Each part finished gives a star; See it + Together + Try it gives a 🏅 lesson medal.</li>
    <li>Grown-ups → <b>👨‍👩‍👧 Learn together</b>: see each lesson's progress, open any letter, turn the home button off, and pick <b>this week's lesson</b> (for example to match a letter from school). On Automatic, the app picks the lesson for the skills your child finds hardest.</li>
    <li>All lessons are original Learning Gate content: no text, pictures or problems are copied from any school publisher.</li></ul>`],
  ['Sight words and levels', `
    <p><b>Sight words</b> come from the public-domain <b>Dolch lists</b> for the grade you chose: Kindergarten starts with pre-primer words, Grade 1 with pre-primer and primer words, Grade 2 with first-grade words. If your child's teacher sends home a class word list, paste it in <b>👧 Child, grade and sight words</b>: those words come first.</p>
    <p>Every sight word is tracked: <i>new → learning → known</i>. A word is <b>known</b> after it is read without help on 3 different days, then it comes back for review after 1, 3, 7, 14 and 30 days.</p>
    <p><b>Levels:</b> each skill has level 1–3. New skills start at the level that fits the grade: level 1 for a skill from your child's own grade, higher for a skill from an earlier grade (up to level 3). A skill moves up after <b>85%</b> or more right on the first try over the last 8–10 answers, and back down below <b>60%</b>. Kindergarten leaves out clearly Grade 1 skills (adding within 20, fact families, magic e…).</p>`],
  ['🌙 Bedtime story', `
    <p>One calm, read-to-me story each night to build a bedtime routine. The <b>🌙 Bedtime story</b> button shows on home only during <b>story time</b> (set in setup; it works even during rest time).</p>
    <ul><li>Pip reads it aloud with the words lighting up, on a dark starry screen; the screen dims while it plays. Some stories use your child's name.</li>
    <li>One new story per night (14 stories in rotation). <b>Hear it again</b> is allowed but counts once. Its own <b>🌙 nights in a row</b> streak. It never unlocks play time.</li>
    <li>Change story time or turn it off in the <b>🌙 Bedtime story</b> card.</li></ul>`],
  ['📚 I read a book (real books)', `
    <p>A timer for a real paper book. The setup wizard picks the minutes for the grade: 10 (Kindergarten), 15 (Grades 1–2), 20 (Grade 3), 25 (Grade 4) or 30 (Grade 5). Change it any time in Grown-ups → <b>📚 Reading, feelings and __MASCOT__ the owl</b> (5–60 minutes).</p>
    <ol><li><b>Which book?</b> Tap a recent book, a book from your <b>home library</b>, or <b>＋ A new book</b> and type the title.</li>
    <li>When time is up, check the title and confirm with the PIN.</li></ol>
    <p><b>Finished the whole book before the timer?</b> Tap <b>✅ I finished my book</b>. A grown-up enters the PIN, the minutes actually read are filled in (you can change them), and <b>Done</b> gives the full reward without a second PIN.</p>
    <p><b>Read a book without the timer?</b> On the start screen tap <b>📝 Already read one? Log it</b>, enter the PIN, then type the title and minutes.</p>
    <p>It earns 3 stars and the play minutes set in the same card (<b>Play minutes earned per book</b>, 15 by default; 0 = log only), unless the day's play is used up or it is rest time. You can also turn off the PIN check after reading there. If nobody checked when the time was up, the timer waits at 0:00: tap <b>Which book was it?</b> or <b>✖ Start over</b>.</p>`],
  ['🏠 Home library (your paper books)', `
    <p>Your own paper books can live in the app as shelves (titles only, never the books' text). A new family starts with one <b>sample shelf of classic folk tales</b> that any library has.</p>
    <ol><li>Grown-ups → <b>🏠 Home library</b> → <b>＋ Add a book</b>: title, author, a shelf name (for example a series), and whether you read it together.</li>
    <li>In <b>📚 I read a book</b>, the next book from each shelf is shown first.</li>
    <li><b>Talk about it:</b> after reading, Pip asks 3 short questions aloud that fit the grade (Kindergarten–Grade 2: who, where, the problem, the ending; Grades 3–5: how a character changed, the lesson, which part proves it, who tells the story); a grown-up taps <b>👍 Got it</b> or <b>🤔 Needed help</b>. There is no pass or fail. Add your own question to any book with ✎.</li></ol>
    <p>Each book moves through <b>To read → 🤝 Read together → ⭐ Read on their own → 🏅 Mastered</b>.</p>`],
  ['Feelings check-in and __MASCOT__', `
    <p>Once a day the app asks "How are you feeling today?" (happy, calm, tired, sad, mad, worried). It can be skipped. Sad, mad or worried gets a kind reply and buttons to call the Help grown-up or start a study call. It never blocks learning.</p>
    <p><b>__MASCOT__</b> the owl grows with learning days: egg, hatchling, chick, baby owl, reading owl, graduate owl, star owl and royal owl. It only grows; it never gets sad or shrinks. Rename it, or turn the daily feelings question off, in Grown-ups → <b>📚 Reading, feelings and __MASCOT__ the owl</b>.</p>`],
  ['Challenges, trophies and treats', `
    <p>Challenges are 10-question rounds that win trophies; they never unlock play time. A trophy needs 8 of 10 right on the first try (9 of 10 from level 4).</p>
    <ul><li>Every 10 trophies earns a treat you choose (in <b>🏆 Trophies and treats</b>: the treat, trophies per treat 3–50, then <b>Mark 1 treat as given</b>).</li>
    <li>Limit challenges per day there (0 = no limit), and allow them during rest time for car rides if you like.</li>
    <li><b>Car mode</b> reads every question aloud and repeats it.</li></ul>`],
  ['Study calls with helpers', `
    <p>Add up to 3 helpers (a parent at work, a grandparent, an aunt abroad) with their <b>WhatsApp number including the country code</b>, in setup or in Grown-ups → 📞 Study call. A Google Meet link you reuse is optional.</p>
    <ol><li>__KID__ taps <b>📞 Study call</b>, then a helper's WhatsApp button (or Join our Google Meet), then the 🎥 video button.</li>
    <li>Share the screen. Tablet: Share screen → <b>Entire screen</b> → Start now. iPad: Share screen → Start Broadcast.</li>
    <li>Press Home to come back; the call keeps going.</li></ol>
    <ul><li>A study call keeps WhatsApp and Meet open for up to 60 minutes. While a study call or a 🆘 Help WhatsApp call is going, the tablet never pulls itself back over the call, even when locked. The study call closes itself 2 minutes after the call ends. Games stay locked.</li>
    <li><b>iPad or iPhone:</b> turn Guided Access off before a study call (triple-click), or screen sharing can't start.</li>
    <li>On the child's WhatsApp: Privacy → Calls → <b>Silence unknown callers</b>, and keep only family in the contacts.</li></ul>`],
  ['Your Google Sheet: phone dashboard and weekly email (optional)', `
    <p>Without a Sheet, everything works on the one device. With your own copy of the <b>Learning Gate Sheet</b> ("family kit") you also get:</p>
    <ul><li><b>One progress on every device</b> (tablet and iPad share stars, trophies, levels, words, books and settings).</li>
    <li>A <b>dashboard on your phone</b> with remote control: +15/+30 minutes of play, minutes to earn, lock now, and quick messages. Commands need your <b>remote-control PIN</b>, which you set once on the phone dashboard (or in the app on your phone: 📡 Progress sync → Set remote-control PIN). Use a different PIN from the one on your child's devices.</li>
    <li>A <b>weekly email</b> on Sunday afternoon to you (and anyone you add to REPORT_TO in the script). It is sent from your own Google account, and its last line gives hello@learninggate.app for questions about the app.</li></ul>
    <p>Up to 8 devices can connect to one Sheet. If your Sheet's script is older than 0.3.2, update it first (FAMILY_SETUP.md, "Updating").</p>
    <p><b>How:</b> follow <b>FAMILY_SETUP.md</b> (about 10 minutes): make a copy of the Sheet in your Google account, paste the script, set your own long SECRET, deploy it as a web app, then paste the web app URL and SECRET in <b>📡 Progress sync</b> on each child device. For your own phone, see the next topic.</p>
    <p>The data stays in your Google Drive. Keep the Sheet's sharing <b>Restricted</b>, and don't rename its tabs.</p>`],
  ['Your own phone: progress and remote control', `
    <p>You can follow __KID__'s learning on your own iPhone or Android phone, and send play time, a lock or a message, the same way from anywhere. It needs your family's Google Sheet (above). Nothing on your phone is ever locked.</p>
    <p><b>Way 1, no app needed (easiest):</b></p>
    <ol><li>On __KID__'s device, open ⚙ Grown-ups → <b>📡 Progress sync</b> and tap <b>📱 Pair a parent phone</b>. A QR code appears for 2 minutes.</li>
    <li>Point your phone's camera at it and tap the link. Your <b>dashboard</b> opens.</li>
    <li>Tap <b>Share → Add to Home Screen</b> (iPhone, Safari) or <b>⋮ → Add to Home screen</b> (Android, Chrome). It now opens like an app.</li></ol>
    <p><b>Way 2, the Learning Gate app on your phone:</b> install it (iPhone: the TestFlight link above), choose <b>📱 My phone (grown-up)</b>, then type the web app URL and secret from your Sheet. Its home screen becomes the dashboard. Already set up as a child's device? Grown-ups → 📡 Progress sync → <b>This device is: Parent's phone</b>.</p>
    <ul><li><b>Remote-control PIN:</b> sending + play time, a lock or a message needs it. Set it once, on the dashboard or in the app's setup. Use a different PIN from the one on __KID__'s devices.</li>
    <li>The dashboard link lets someone <b>see</b> progress, so scan it only on your own phone (a co-parent can scan it too). The QR code never contains your SECRET. Lost a phone? Tap <b>🔗 Make a new link</b> at the bottom of the dashboard; the old link stops working.</li>
    <li><b>iPhone and iPad:</b> a phone can send play time and messages to an Android tablet. The iPhone/iPad beta can't lock an iPad yet.</li></ul>`],
  ['Safety and privacy', `
    <p><b>What Learning Gate collects:</b> nothing by default. No ads, no tracking, no outside analytics, no account with us, and the people who make Learning Gate never see your child's data.</p>
    <ul><li><b>On the device:</b> what you type in (your child's first name, grade, Help and helper phone numbers) and your child's progress. It stays on that device.</li>
    <li><b>Your own Google Sheet (optional, off until you set it up):</b> progress, book titles and feelings go to <b>your</b> Google account only. Each device's grown-up PIN is <b>never</b> sent there.</li>
    <li><b>Microphone:</b> when your child reads out loud, speech is turned into text to check the words. Nothing is recorded or kept by Learning Gate. On the tablet app this happens on the tablet when Android has its offline English voice; otherwise Android may send it to Google. On the web page, Chrome sends it to Google and Safari to Apple. That is why the web page starts with the microphone off. Turn it on or off in Grown-ups → Rules.</li>
    <li><b>Help and study calls</b> only go to the numbers you entered.</li></ul>
    <p><b>How your Sheet is protected:</b></p>
    <ul><li>The Sheet answers only devices that know your SECRET, and refuses everyone until you change the sample SECRET. The SECRET travels inside each request, never in a web address.</li>
    <li>Remote commands need your separate <b>remote-control PIN</b>, checked by the Sheet, with a lockout after 5 wrong tries. The phone remembers it for 3 minutes and forgets it when the app is closed. At most 8 devices can connect.</li>
    <li>The weekly email only goes out on Sunday afternoon (once), and the test email only from the Apps Script editor, so nobody else can use your Sheet to send email.</li>
    <li>The app only runs its own code (a content security policy blocks anything injected), and settings shared between devices are checked before use.</li>
    <li>The grown-up PIN is stored scrambled (PBKDF2, 210,000 rounds), with a lockout after 5 wrong tries. It keeps your child out of Grown-ups; it is <b>not</b> device security. Someone who can read the device's storage could still try all the PINs, so a 6-digit PIN is safer, and a lost device should be treated as lost (below).</li>
    <li>USB debugging lets anyone with a cable read the tablet's app data: keep it off except while installing updates.</li>
    <li>If a device is lost: change the PIN on your other devices, set a new remote-control PIN, make a new dashboard link, change the SECRET in your script, deploy a new version, and enter the new SECRET on your other devices.</li>
    <li><b>Known limits of the web page:</b> it is hosted on GitHub Pages, which can't send the "don't show this page inside other websites" header, and the page allows inline styles (never inline scripts). Neither exposes your child's data, which stays in the browser.</li></ul>`],
  ['Troubleshooting', `
    <ul><li><b>Can't open Grown-ups:</b> hold ⚙ (top-right of home) for about 1 second.</li>
    <li><b>The 🔑 does nothing on an Android tablet:</b> update to 0.6.1 or later. A December 2026 Android System WebView update stopped older versions from noticing a held finger on the key. A quick tap shows a reminder; holding for about 1.5 seconds asks for the PIN.</li>
    <li><b>Forgot the PIN:</b> the PIN can't be recovered. Remove and reinstall the app (progress on this device is lost unless it was shared to your Sheet).</li>
    <li><b>Progress sync says it couldn't send:</b> check the internet, that the URL ends in <b>/exec</b>, and that the SECRET is exactly the one in your script.</li>
    <li><b>After updating to 0.3.2, sync or remote control stopped working:</b> paste the new <b>LearningGateSync.gs</b> into your Sheet's script and deploy a new version (FAMILY_SETUP.md, "Updating"). Then set a remote-control PIN on your phone.</li>
    <li><b>A number in Rules won't save:</b> questions to unlock must be 3–20 and minutes earned 5–120; the app says which one is out of range.</li>
    <li><b>A study call or Help call jumped back to the learning screen:</b> update the app to 0.3.3 or later.</li>
    <li><b>The QR code doesn't open on my phone:</b> make sure the phone has internet, then try <b>📋 Copy link</b> and send the link to yourself. If it says the script is old, update it (FAMILY_SETUP.md, "Updating").</li>
    <li><b>My phone set itself up as a child's device:</b> Grown-ups → 📡 Progress sync → This device is: <b>Parent's phone</b>, then Save.</li>
    <li><b>Dashboard shows no devices:</b> finish one learning session on a device with sync on.</li>
    <li><b>Read-aloud or stories never hear your child:</b> check that 🎤 <b>Use the microphone</b> is on in Rules, then allow the microphone in Tablet setup (iPad: Settings → Learning Gate → Microphone and Speech Recognition).</li>
    <li><b>No 🌙 button:</b> it only shows during story time, and can be switched off in the 🌙 Bedtime story card.</li>
    <li><b>You need the device yourself:</b> Right now → Parent mode.</li></ul>`]
];

addScreen('guide', `<header class="playhead"><button class="small-btn" id="gdBack">⬅ Back to Grown-ups</button><span class="muted">Learning Gate ${APP_VERSION}</span></header>
  <div class="guidewrap"><h1>📖 Learning Gate user guide</h1><p class="muted">Tap a topic to open it.</p><div id="gdBody"></div>
  <div class="card aboutcard"><h3>ℹ️ About</h3><p>Learning Gate ${APP_VERSION} (${APP_DATE})<br>Made by ${APP_DEVELOPER}.</p></div></div>`);
function renderGuide() {
  const mm = esc(MASCOT()), kid = KID(), fill = t => t.replace(/__MASCOT__/g, mm).replace(/__KID__/g, kid);
  $('#gdBody').innerHTML = GUIDE.map((g, i) => `<details class="gd" ${i === 0 ? 'open' : ''}><summary>${esc(fill(g[0]))}</summary><div class="gdtext">${fill(g[1])}</div></details>`).join('');
  $('#gdBack').onclick = () => renderParent(false);
  show('guide'); $('#guide').scrollTop = 0;
}

const _renderParentGd = renderParent;
renderParent = function () {
  const r = _renderParentGd.apply(this, arguments);
  const body = $('#parentBody');
  if (body && !$('#gdCard')) {
    body.insertAdjacentHTML('afterbegin', `<div class="card" id="gdCard"><div class="row" style="justify-content:space-between;align-items:center"><span><b>📖 New here?</b> Everything the app does, step by step.</span><button class="small-btn ok" id="gdOpen">📖 User guide</button></div></div>`);
    body.insertAdjacentHTML('beforeend', `<div class="card aboutcard" id="aboutCard"><h3>ℹ️ About</h3><p>Learning Gate ${APP_VERSION} (${APP_DATE})<br>Made by ${APP_DEVELOPER}.</p><button class="small-btn" id="gdOpen2">📖 User guide</button></div>`);
    const go = () => { if (saveParent()) renderGuide(); };
    $('#gdOpen').onclick = go; $('#gdOpen2').onclick = go;
  }
  return r;
};
