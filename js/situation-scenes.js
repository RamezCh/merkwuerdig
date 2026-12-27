// Pictures for the situations, in the same order as the lines. Things from js/compose.js, * is big, = is a word in the sky.
(() => {
const P = {
alltag: ['blue', `person, friend, =?`, `person, begging person, =Hilfe?
shrugging person, face with big ears
person, speech bubble, clock
shrugging person, book, =?
person, speech bubble, =Deutsch?
person, paper, =ABC
happy person, book, =Deutsch
person, clock*
happy person, check mark, friend
begging person, broken heart, friend
person, door, sign, =WC
shrugging person, sign, house, =?
happy person, house, moon
happy person, present, friend`, `shrugging person, train*, =Bahnhof
happy person, star, book
shrugging person, lightbulb, cross
person, eye, eye, friend
shrugging person, sausage*`],
gespraech: ['yellow', `person, friend, heart`, `person, speech bubble, friend
happy person, friend, star
person, desk, laptop, =Beruf?
person, house, sign, =Woher?
friend, sun, calendar
person, calendar, moon
person, cup*, friend
shrugging person, calendar, cross
person, friend, =du
happy person, check mark*
blushing face, lightbulb
running person, clock
person, phone*, friend
happy person, present, candle`, `happy person, thought cloud, friend
blushing face, puddle, shoe
house, wall, tree
happy person, rock, friend, =Eis
shrugging person, key, tomato, eye, eye, tomato`],
supermarkt: ['green', `person, bag, apple, =Markt`, `shrugging person, sign, egg, egg
apple*, leaf
person, plate, butter, =200 g
friend, speech bubble, scale
happy person, check mark, bag
person, pan, cross, =Schwein?
person, plate, cross, =Nüsse
person, cash machine, passport
friend, paper*, coin
person, bag*
person, friend, sign, =Schlange?
friend, arrow, person, =2
person, bottle, bottle, coin
person, shirt, arrow, shirt`, `coin, apple*, egg
cat*, bag*
pointing person, speech bubble, bottle, =Senf
shrugging person, bottle, cross, =Bier
trophy, sausage*, happy person`],
unterwegs: ['orange', `person, bag, train`, `person, arrow, train
person, car, sign, =Zentrum?
person, train*, =Gleis ?
person, chair*, =frei?
person, ticket*, train
person, chair, friend, ticket
person, arrow, friend, door
person, chair, desk, chair, =2
person, plate*, =Suppe
friend, book, plate, star
happy person, bag, cup
person, paper, coin
friend, coin, coin, =?
happy person, coin, heart`, `person, tree, cross, tree, =Holzweg
running person, train, ticket, cross
person, plate*, =Hunger!
person, cloud, cloud, broken heart`],
amt: ['grey', `person, desk, paper`, `person, calendar*
person, house, sign, =Anmeldung
shrugging person, paper, passport
begging person, paper, friend
person, paper*, =X
person, clock, paper
person, check mark, paper
shrugging person, letter*, =?
person, house, key, =frei?
house, drop, fire, coin
person, eye, house
person, house, cross, =kalt
person, phone, gear
moon, bell, cross, =22:00`, `calendar, arrow, calendar, chair
happy person, paper*, check mark
running person, door, door, door
house, coin, hook*`],
praesentation: ['purple', `happy person, microphone, tv`, `happy person, microphone, friend, =Willkommen!
person, speech bubble, tv, =Ich bin …
tv*, =1  2  3
person, friend, clock, =? am Ende
person, tv, eye
tv, arrow, tv
pointing person, tv*, mountain
person, lightbulb*, apple
pointing person, star*
person, paper, check mark, =Fazit
happy person, heart, friend, friend
friend, speech bubble, star, =?
person, clock, arrow, =später
shrugging person, thought cloud, =?
person, check mark, friend, =?`, `person, arrow, star, =Punkt!
shrugging person, thought cloud, tv
blushing face, microphone*
person, leaf, cross, speech bubble
happy person, heart, speech bubble`],
uni: ['blue', `person, book, desk`, `person, speech bubble, desk, =?
person, book, arrow, book
person, paper, calendar, =bis wann?
person, chair, check mark, chair
person, friend, book*, friend
person, scale, friend
happy person, paper, =Teil 1
person, letter, phone, friend
begging person, calendar, arrow
person, door, clock
shrugging person, paper, =Prüfung?
person, paper, cross*
happy person, paper, check mark*
friend, star, person, =Viel Erfolg!`, `person, desk*, book
happy person, crown, book
face with big ears, book
running person, clock, paper
happy person, lightbulb, dog, =Esel?`],
arbeit: ['yellow', `person, desk, laptop`, `person, clock, friend
calendar, arrow, calendar
happy person, check mark, paper
person, paper, clock, =bis wann?
person, phone, sun, =morgen
person, check mark, friend, =Ja!
person, speech bubble, friend, =Nein …
person, speech bubble, cross, friend
person, house, laptop
person, bed*, phone
happy person, sun, ship
letter*, arrow, paper
person, phone, bell
letter*, =Grüße`, `running person, paper, phone, clock
house*, paper, check mark
person, friend, arrow, trophy
person, arrow, drop, puddle*
happy person, sun, tree, desk`],
technik: ['night', `person, laptop, gear`, `shrugging person, laptop, check mark
person, laptop, arrow, =Neustart
shrugging person, laptop, beetle, =?
person, laptop, speech bubble
person, wall*, laptop
person, laptop, eye, friend
person, scale, laptop
person, cloud, cross, laptop
moon, laptop, arrow, gear
laptop, arrow, lock
shrugging person, gear, cross
person, paper, paper, paper, gear
shrugging person, clock, gear
person, laptop, tv`, `laptop*, worm
person, gear, arrow, gear
person, heart, eye, laptop
person, tv, cross
person, eye, tree, tree`],
arzt: ['red', `person, pill, heart`, `begging person, phone, calendar
person, bed, cloud
pointing person, cross*
person, calendar, clock, =seit wann?
calendar, calendar, calendar, =3 Tage
person, cloud, puddle
person, cloud, bell, =112
person, phone*, car, =112
person, pill, cross
person, pill, calendar
happy person, heart, =Baby
person, pill, clock, =? mal
pill*, person, =?
person, bed, paper
friend, flower*, bed`, `person, microphone, drop, =Frosch
person, thought cloud, gear
bed, arrow, happy person, sun
person, rain, umbrella, =genug!`],
medizin: ['green', `person, heart, paper`, `friend, speech bubble, person, =?
friend, pointing person, cross
person, scale*, =0 … 10
person, arrow, cross, arrow
paper, heart, person
person, pill, pill, calendar
person, flower, cat, =Allergie?
person, shirt*, arrow
person, cloud, arrow, =ein … aus
person, drop*, bottle
person, cross, clock
friend, speech bubble, person, =Fragen?
person, face with big ears, bell, =Aua
drop, paper, clock
happy person, door, sun, =morgen`, `pointing person, speech bubble, friend, =Zahn
person, pill*
person, letter, broken heart
pointing person, drop*, broken heart`],
gym: ['orange', `happy person, dumbbell*`, `person, dumbbell, =frei?
person, dumbbell, friend, =noch 2?
person, arrow, dumbbell, arrow, friend
person, dumbbell*, friend
person, bed, friend
happy person, clock, check mark
person, mountain, =richtig?
person, arrow, ladder
friend, calendar, =? mal
running person, shoe*
happy person, dumbbell*, =stark
person, ticket, dumbbell
person, paper, cross
person, arrow, dumbbell, =aufräumen
friend, dumbbell, person, =einer noch!`, `happy person, ball*
running person, dog*, bed
happy person, trophy, arrow, =1  2  3 …
running person, mountain, trophy
person, mountain, clock`],
anime: ['purple', `person, crown, rocket, star`, `pointing person, shrugging person, coin*
shrugging person, crown, =frech?
begging person, bed, heart
person, plate*, =Brav!
pointing person, running person
person, present*, friend
person, speech bubble, =Bla bla
person, crown, friend, friend
person, arrow, sign, friend
shrugging person, friend, clock, =Unsinn!
pointing person, duck, =Hihi
begging person, friend, house
hugging person, heart, sun
person, trophy, happy person
person, paper, friend, =Mein Text!
friend, friend, person, candle
person, door*, clock, =WC
person, heart, lock, friend
person, star, friend, =Ich schwöre!
gear, person, gear, friend
rocket, crown, person`, `person
person
person
person
person
person
person
person
person
person`]
};
const FAR = /^(sun|moon|cloud|rain|star)$/;
const scene = (bg, line) => {
  const l = line.split(',').map(x => x.trim()), things = l.filter(x => x[0] !== '='), low = things.filter(x => !FAR.test(x)), far = things.filter(x => FAR.test(x)), word = l.find(x => x[0] === '=');
  const put = (a, on) => a.map((x, i) => ({thing: x.replace('*', '').replace(/^arrow$/, 'arrow right'), size: x.endsWith('*') ? 'big' : 'medium', on, at: (i + .5) / a.length * 100}));
  return {background: bg, items: [...put(low, 'ground'), ...far.map((x, i) => ({thing: x, size: 'small', on: 'sky', at: 88 - i * 24})), ...(word ? [{text: word.slice(1), at: far.length ? 32 : 50, on: 'sky', size: 'medium'}] : [])]};
};
window.drawLine = scene;
for (const s of SITUATIONS) { const [bg, own, say, idioms] = P[s.id]; s.scene = scene(bg, own); s.say.forEach((x, i) => x.scene = scene(bg, say.split('\n')[i])); s.idioms.forEach((x, i) => x.scene = scene(bg, idioms.split('\n')[i])); }
})();
