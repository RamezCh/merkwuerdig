// 500 lines in the style of dubbed anime, in ten sections. Written for this app, not quoted from shows.
// Line: German|English|in simpler words|word to fill in|picture|tone. The picture uses the names in js/compose.js and the short forms below, = starts a word in the sky.
(() => {
const SHORT = {box: 'present', me: 'person', you: 'friend', joy: 'happy person', run: 'running person', beg: 'begging person', point: 'pointing person', shrug: 'shrugging person', hug: 'hugging person', red: 'blushing face', ears: 'face with big ears', chase: 'chasing person', brokenheart: 'broken heart', bubble: 'speech bubble', dream: 'thought cloud', check: 'check mark', arrow: 'arrow right', lines: 'speed lines'};
const TONE = {c: 'colloquial', r: 'rude', o: 'old-fashioned', s: 'solemn', l: 'literary', j: 'joking', f: 'formal', d: 'dramatic'};
const LINES = `
# Little words, big difference|doch, ja, mal, halt, eben, schon, bloß: hard to translate, but they carry the mood. Notice how the sentence changes when you leave them out.|doch, ja, mal, halt, eben, schon, bloß: Sie tragen die Stimmung. Achte darauf, wie sich der Satz ändert, wenn du sie weglässt.|blue
Das ist doch nicht dein Ernst!|You can’t be serious!|Das meinst du nicht wirklich, oder?|doch|shrug you =Ernst?
Du bist ja immer noch hier!|You’re still here!|Ich dachte, du wärst schon weg.|ja|point you clock
Was machst du denn hier?|What are you doing here?|Ich bin überrascht, dich zu sehen.|denn|shrug you door
Komm mal her.|Come here a second.|Komm bitte kurz zu mir.|mal|run arrow me
Dann ist es halt so.|Then that’s just how it is.|Ich kann es nicht ändern.|halt|shrug rain
So bin ich eben.|That’s just the way I am.|Ich bin so und bleibe so.|eben|shrug star
Das wird schon.|It’ll be fine.|Keine Sorge, das klappt.|schon|joy you sun
Pass bloß auf!|You’d better watch out!|Sei sehr vorsichtig!|bloß|point you bomb
Wo steckt er wohl?|I wonder where he is.|Ich frage mich, wo er ist.|wohl|shrug tree house
Wer bist du eigentlich?|Who are you, anyway?|Das wollte ich schon lange fragen: Wer bist du?|eigentlich|me you =Wer?
Hast du etwa Angst?|Don’t tell me you’re scared?|Du hast doch keine Angst, oder?|etwa|point you beetle
Setz dich ruhig.|Go ahead, sit down.|Du darfst dich gern setzen.|ruhig|me chair cup
Jetzt hör doch mal zu!|Just listen for once!|Hör mir endlich zu!|doch|point ears =Hör zu!
Das hättest du ja auch gleich sagen können!|You could have said so right away!|Warum sagst du das erst jetzt?|gleich|shrug you bubble clock
Wag es ja nicht!|Don’t you dare!|Tu das auf keinen Fall!|ja|point you cross
Was soll das denn heißen?|What’s that supposed to mean?|Wie meinst du das?|denn|shrug bubble =?
Ich hab’s dir doch gesagt.|I told you so.|Du wusstest es von mir.|doch|point you puddle
Du hast vielleicht Nerven!|You’ve got some nerve!|Du bist ganz schön frech!|vielleicht|shrug you =Frech!|c
Das ist aber nett von dir!|How nice of you!|Das finde ich sehr freundlich.|aber|joy present you
Lass mich bloß in Ruhe!|Just leave me alone!|Geh weg und stör mich nicht!|bloß|point arrow you
Wenn er doch nur hier wäre!|If only he were here!|Ich wünsche mir so sehr, dass er hier ist.|nur|beg dream heart
Was hast du dir nur dabei gedacht?|What on earth were you thinking?|Warum hast du so etwas Dummes gemacht?|nur|shrug you fire
Das kann doch jeder.|Anyone can do that.|Das ist nicht schwer.|doch|me you joy
Jetzt erst recht!|Now more than ever!|Gerade deshalb mache ich es!|recht|joy mountain fire
Das hat mir gerade noch gefehlt!|That’s all I needed!|Das auch noch, wie ärgerlich!|gerade|shrug rain puddle|c
Und so jemand nennt sich Held!|And he calls himself a hero!|Er ist gar kein richtiger Held.|nennt|point you crown|j
Na und?|So what?|Das ist mir egal.|und|shrug =Na und?|c
Du schon wieder!|You again!|Dich wollte ich nicht sehen.|schon|shrug door you|c
Ist ja gut, ich habe verstanden!|All right, all right, I get it!|Beruhige dich, ich weiß es jetzt.|ja|me you =Ja, ja!|c
Das ist eben der Unterschied zwischen uns.|That is precisely the difference between us.|Genau darin sind wir verschieden.|eben|me lightbulb you
Sag bloß, du hast es vergessen!|Don’t tell me you forgot!|Hast du es wirklich vergessen?|bloß|shrug you calendar|c
Ja, was denn nun?|Well, which is it?|Entscheide dich endlich.|nun|shrug check cross|c
Das glaubst du doch selbst nicht!|You don’t even believe that yourself!|Du weißt, dass das nicht stimmt.|selbst|point you bubble
Mach’s einfach!|Just do it!|Denk nicht so viel nach.|einfach|point run|c
Er wird schon wissen, was er tut.|I’m sure he knows what he’s doing.|Ich vertraue ihm.|schon|me you check
Erst mal tief durchatmen.|First, take a deep breath.|Beruhige dich zuerst.|Erst|me cloud
Nun sag schon!|Come on, tell me!|Ich will es endlich wissen.|schon|beg you bubble|c
Das ist ja wohl die Höhe!|That really is the limit!|Das ist eine Frechheit!|Höhe|shrug mountain fire
Wie heißt du noch mal?|What was your name again?|Ich habe deinen Namen vergessen.|noch|shrug you =Name?
Ist doch egal!|It doesn’t matter!|Das ist nicht wichtig.|doch|shrug me =Egal|c
Denk nicht mal dran!|Don’t even think about it!|Versuch es gar nicht erst.|mal|point you dream|c
Was kann ich denn dafür?|How is that my fault?|Ich bin nicht schuld.|dafür|shrug brokenheart|c
Wir sind ja unter uns.|It’s just us here, after all.|Niemand sonst hört uns.|unter|me you door
Das will ich auch hoffen!|I should hope so!|Das erwarte ich auch von dir.|auch|point you check
Also doch!|I knew it!|Ich hatte recht.|doch|point lightbulb star
Bitte nicht doch!|Oh no, please don’t!|Lass das bitte.|doch|beg you cross
Ausgerechnet du!|You, of all people!|Gerade von dir hätte ich das nicht erwartet.|Ausgerechnet|point you =Du?!
Ach, hör doch auf!|Oh, stop it!|Das ist Unsinn, lass das!|doch|shrug you bubble|c
Dann eben nicht!|Fine, don’t then!|Wenn du nicht willst, lassen wir es.|eben|shrug cross you|c
Das musste ja so kommen.|It was bound to happen.|Ich habe es erwartet.|ja|shrug rain umbrella
# Quick replies|Two or three words, thrown back without thinking. Learn them as one piece, because the single words don’t explain them.|Zwei, drei Wörter, ohne Nachdenken zurückgeworfen. Lern sie als Ganzes, denn die einzelnen Wörter erklären sie nicht.|yellow
Von wegen!|No way! As if!|Das stimmt überhaupt nicht!|wegen|point you cross|c
Meinetwegen.|Fine by me.|Ich habe nichts dagegen.|Meinetwegen|shrug check
Erwischt!|Caught you!|Ich habe dich entdeckt!|Erwischt|point thief
Abgemacht!|Deal!|Einverstanden, so machen wir es.|Abgemacht|me check you
Von mir aus.|I don’t mind.|Ich bin einverstanden, es ist mir egal.|aus|shrug you check|c
Vergiss es!|Forget it!|Nein, das wird nichts.|Vergiss|point cross bubble|c
Träum weiter!|Dream on!|Das wird nie passieren.|Träum|point you dream|c
Was geht dich das an?|What’s it to you?|Das ist nicht deine Sache.|geht|point ears lock|c
Das geht zu weit!|That’s going too far!|Das ist nicht mehr in Ordnung.|weit|point sign cross
Ganz im Gegenteil!|Quite the opposite!|Es ist genau andersherum.|Gegenteil|me check cross
Das kommt drauf an.|It depends.|Es ist nicht immer gleich.|drauf|shrug scale
Keine Ursache.|Don’t mention it.|Das habe ich gern gemacht.|Ursache|joy present you
Wie du willst.|As you wish.|Du darfst entscheiden.|willst|shrug you check
Das trifft sich gut.|That works out well.|Das passt mir gerade sehr.|trifft|joy calendar star
Da ist was dran.|There’s something to that.|Das ist teilweise wahr.|dran|me lightbulb you|c
Das war knapp!|That was close!|Fast wäre es schiefgegangen.|knapp|run car clock
So ein Mist!|Damn it!|Das ist sehr ärgerlich!|Mist|shrug puddle rain|c
Kein Wunder.|No wonder.|Das überrascht mich nicht.|Wunder|shrug star
Na endlich!|At last!|Darauf habe ich lange gewartet.|endlich|joy clock train
Das reicht!|That’s enough!|Jetzt ist Schluss!|reicht|point cross cup
Du hast gut reden!|Easy for you to say!|Für dich ist es leicht, so etwas zu sagen.|reden|shrug you bubble
Das lässt sich machen.|That can be arranged.|Das ist möglich.|machen|joy check gear
Nichts da!|Nothing doing!|Nein, das erlaube ich nicht.|da|point cross present|c
Kommt nicht infrage!|Out of the question!|Das erlaube ich auf keinen Fall.|infrage|point you cross
Halb so wild.|It’s not that bad.|Das ist nicht schlimm.|wild|joy puddle|c
Das sagt der Richtige!|You’re one to talk!|Du machst es selbst nicht besser.|Richtige|point you bubble|c
Wer’s glaubt, wird selig.|Pull the other one.|Das glaube ich auf keinen Fall.|selig|shrug bubble cloud|j
Ich kann nicht klagen.|I can’t complain.|Mir geht es gut.|klagen|joy sun
Das kannst du laut sagen!|You can say that again!|Du hast völlig recht.|laut|joy microphone you
Geschieht dir recht!|Serves you right!|Das hast du verdient.|recht|point you puddle
Selbst schuld!|Your own fault!|Das hast du selbst verursacht.|schuld|shrug you fire|c
Schwamm drüber.|Let’s forget about it.|Wir reden nicht mehr davon.|Schwamm|me you check|c
Pech gehabt!|Tough luck!|Das Glück war nicht auf deiner Seite.|Pech|shrug you cat|c
Noch mal Glück gehabt!|That was a lucky escape!|Es hätte schlimm enden können.|Glück|joy bomb star
Das hat gesessen.|That hit home.|Diese Worte haben genau getroffen.|gesessen|me bubble brokenheart|c
Immer mit der Ruhe!|Take it easy!|Nicht so schnell, bleib ruhig.|Ruhe|me run clock
Eins nach dem anderen.|One thing at a time.|Nicht alles gleichzeitig.|anderen|me paper paper paper
Mir reicht’s!|I’ve had it!|Ich habe genug davon.|reicht’s|point door cross|c
Das wüsste ich aber!|That’s news to me!|Das kann nicht stimmen, sonst hätte ich davon gehört.|wüsste|shrug bubble =Ach ja?|c
Was für ein Zufall!|What a coincidence!|Damit habe ich nicht gerechnet.|Zufall|me star you
Das kommt mir bekannt vor.|That seems familiar.|Ich glaube, das kenne ich.|bekannt|me dream house
Da bin ich überfragt.|You’ve got me there.|Das weiß ich leider nicht.|überfragt|shrug book =?
Nicht, dass ich wüsste.|Not that I know of.|Davon weiß ich nichts.|wüsste|shrug eye
Das wäre ja noch schöner!|That would be the last straw!|Das erlaube ich ganz sicher nicht.|schöner|point cross flower
Hoffen wir das Beste.|Let’s hope for the best.|Vielleicht geht es gut aus.|Beste|me you star
Mach keine Witze!|You’re kidding!|Ist das wirklich wahr?|Witze|shrug you bubble|c
Jetzt mal ehrlich.|Let’s be honest now.|Sag mir die Wahrheit.|ehrlich|me heart you|c
Wenn’s weiter nichts ist!|If that’s all it is!|Das ist kein Problem für mich.|weiter|joy box check|c
Wo denkst du hin?|What are you thinking? Of course not!|Natürlich nicht!|hin|shrug dream cross
Das war’s dann wohl.|Well, that’s that, then.|Jetzt ist es wohl vorbei.|war’s|me door moon
# Before the fight|Threats and challenges. Many use dir or dich: German often says who the thing is done to.|Drohungen und Herausforderungen. Viele brauchen dir oder dich: Das Deutsche sagt oft dazu, wen es trifft.|red
Das wirst du bereuen!|You’ll regret this!|Das wird dir noch leidtun.|bereuen|point you fire
Mach dich auf was gefasst!|Brace yourself!|Gleich passiert etwas Schlimmes.|gefasst|point you bomb|c
Mit dir werde ich schon fertig.|I can handle you.|Dich besiege ich leicht.|fertig|joy you trophy
Du hast keine Ahnung, mit wem du dich anlegst.|You have no idea who you’re messing with.|Du weißt nicht, wie stark dein Gegner ist.|anlegst|point you star
Leg dich nicht mit mir an!|Don’t mess with me!|Fang keinen Streit mit mir an!|an|point you cross
Das zahle ich dir heim!|I’ll get you back for this!|Dafür werde ich mich rächen.|heim|point coin you
Ich lasse dich nicht entkommen.|I won’t let you get away.|Du kannst nicht fliehen.|entkommen|chase run
Zeig, was du draufhast!|Show me what you’ve got!|Zeig mir, wie gut du bist.|draufhast|point you star|c
Ist das alles, was du kannst?|Is that all you’ve got?|Ich hatte mehr erwartet.|alles|shrug you candle
Du bist mir nicht gewachsen.|You’re no match for me.|Ich bin viel stärker als du.|gewachsen|joy tree you flower
Jetzt geht’s dir an den Kragen!|Now you’re in for it!|Jetzt bekommst du richtig Ärger.|Kragen|point shirt you|c
Bringen wir es hinter uns.|Let’s get it over with.|Wir machen es jetzt, dann ist es vorbei.|hinter|me you clock
Komm mir nicht zu nahe!|Don’t come near me!|Bleib weg von mir!|nahe|point sign you
Keinen Schritt weiter!|Not one step further!|Bleib sofort stehen!|Schritt|point shoe cross
Aus dem Weg!|Out of the way!|Geh zur Seite!|Weg|run arrow you
Lass die Waffe fallen!|Drop your weapon!|Leg die Waffe weg!|fallen|point knife you
Ergib dich, du bist umzingelt!|Surrender, you’re surrounded!|Gib auf, wir sind auf allen Seiten.|umzingelt|you you beg you
Ich mache dich fertig!|I’ll destroy you!|Ich werde dich vollständig besiegen.|fertig|point fire you|r
Dir werde ich’s zeigen!|I’ll show you!|Du wirst sehen, wie stark ich bin.|zeigen|point you star
Das lasse ich mir nicht gefallen!|I won’t put up with this!|Ich nehme das nicht einfach hin.|gefallen|point cross you
Damit kommst du nicht durch!|You won’t get away with this!|Du wirst dafür bestraft.|durch|point thief lock
Du gehst mir langsam auf die Nerven.|You’re starting to get on my nerves.|Du störst mich immer mehr.|Nerven|shrug bell you|c
Reiz mich nicht!|Don’t provoke me!|Mach mich nicht wütend!|Reiz|point fire you
Noch ein Wort, und du bist dran!|One more word and you’re done for!|Sag nichts mehr, sonst passiert etwas.|dran|point bubble bomb|c
Jetzt ist Schluss mit lustig.|Playtime is over.|Ab jetzt wird es ernst.|lustig|point ball cross|c
Hast du dein letztes Gebet gesprochen?|Have you said your last prayer?|Gleich ist es mit dir vorbei.|Gebet|point candle you|d
Stell dich mir!|Face me!|Kämpf gegen mich und lauf nicht weg!|Stell|point arrow you
Pfoten weg!|Paws off!|Fass das nicht an!|Pfoten|point cat cross|c
Ich warne dich nur einmal.|I’ll only warn you once.|Beim nächsten Mal handle ich.|warne|point sign you
Du spielst mit dem Feuer.|You’re playing with fire.|Was du tust, ist sehr gefährlich.|Feuer|you fire
Rühr sie nicht an!|Don’t touch her!|Lass sie in Ruhe!|an|point cross you
Nur über meine Leiche!|Over my dead body!|Das erlaube ich niemals!|Leiche|point door cross|d
Gleich knallt’s!|You’re about to get it!|Ich verliere gleich die Geduld.|knallt’s|point bomb|c
Ich nehme es mit euch allen auf!|I’ll take on all of you!|Ich kämpfe gegen euch alle.|auf|point you you you
Diesmal kommst du mir nicht davon.|This time you won’t get away from me.|Diesmal fange ich dich.|davon|chase thief
Das war erst der Anfang.|That was only the beginning.|Es kommt noch viel mehr.|Anfang|point candle fire
Sag Lebewohl!|Say goodbye!|Verabschiede dich, es ist vorbei.|Lebewohl|point moon you|d
Du unterschätzt mich.|You underestimate me.|Ich bin stärker, als du denkst.|unterschätzt|joy scale you
Weich mir nicht aus!|Don’t dodge me!|Bleib stehen und antworte oder kämpfe!|aus|chase arrow you
Halt dich da raus!|Stay out of this!|Das ist nicht dein Streit.|raus|point sign you|c
Ich habe noch eine Rechnung mit dir offen.|I have a score to settle with you.|Du hast mir etwas angetan, und das habe ich nicht vergessen.|Rechnung|point paper you
Wehe, du rührst dich!|Don’t you dare move!|Bleib still, sonst wird es schlimm.|Wehe|point you lock
Dein Mut wird dir nichts nützen.|Your courage won’t help you.|Du verlierst trotzdem.|nützen|point heart you
Bettle um Gnade!|Beg for mercy!|Bitte mich, dich zu verschonen!|Gnade|point beg|d
Ich gebe dir eine letzte Chance.|I’ll give you one last chance.|Danach ist es zu spät.|letzte|me ticket you
Such dir jemanden in deiner Größe!|Pick on someone your own size!|Kämpf nicht gegen Schwächere!|Größe|point ladder you
Mit so etwas kannst du mich nicht aufhalten.|You can’t stop me with something like that.|Das ist viel zu schwach gegen mich.|aufhalten|joy wall
Greif mich ruhig an!|Go ahead, attack me!|Ich habe keine Angst vor deinem Angriff.|ruhig|joy arrow you
Die Runde geht an dich.|You win this round.|Diesmal hast du gewonnen.|Runde|me trophy joy
Wir sehen uns wieder, verlass dich drauf!|We’ll meet again, count on it!|Ich komme ganz sicher zurück.|verlass|point moon you
# Insults and teasing|From silly to rude. Know them when you hear them, and think twice before you use them.|Von albern bis grob. Gut zu kennen, wenn du sie hörst. Überleg zweimal, bevor du sie benutzt.|orange
Du Angsthase!|You scaredy-cat!|Du hast vor allem Angst!|Angsthase|point you beetle|j
Du Trottel!|You idiot!|Du bist dumm!|Trottel|point you =Hä?|r
Was bist du nur für ein Tollpatsch!|What a klutz you are!|Du bist sehr ungeschickt!|Tollpatsch|point you puddle|j
Du Nervensäge!|You pain in the neck!|Du störst ständig!|Nervensäge|point bell you|c
So ein Besserwisser!|What a know-it-all!|Er glaubt, alles besser zu wissen.|Besserwisser|shrug book you|c
Du bist ein hoffnungsloser Fall.|You’re a hopeless case.|Dir kann niemand helfen.|hoffnungsloser|shrug you cross|j
Hast du nicht mehr alle Tassen im Schrank?|Have you lost your marbles?|Bist du verrückt?|Tassen|point cup cup =?|r
Bei dir piept’s wohl!|You must be out of your mind!|Du bist wohl verrückt!|piept’s|point bird you|r
Spinnst du?|Are you nuts?|Bist du verrückt geworden?|Spinnst|point you =Spinnst du?|c
Du hast ja einen Knall!|You’re crazy!|Du bist verrückt!|Knall|point bomb you|r
Du bist wohl auf den Kopf gefallen!|Were you dropped on your head?|Bist du dumm?|Kopf|point rock you|r
Halt die Klappe!|Shut up!|Sei still!|Klappe|point bubble cross|r
Halt den Mund!|Shut your mouth!|Sei endlich ruhig!|Mund|point you cross|r
Verzieh dich!|Get lost!|Geh weg!|Verzieh|point run|r
Hau ab!|Beat it!|Geh sofort weg!|ab|point run arrow|r
Scher dich zum Teufel!|Go to hell!|Verschwinde!|Teufel|point fire run|r
Mach ’ne Fliege!|Buzz off!|Geh weg!|Fliege|point beetle run|r
Du Schwächling!|You weakling!|Du hast keine Kraft!|Schwächling|joy dumbbell you|r
Du elender Feigling!|You miserable coward!|Du hast keinen Mut!|Feigling|point run|r
Du Mistkerl!|You bastard!|Du bist ein gemeiner Mensch!|Mistkerl|point thief|r
Du Schuft!|You scoundrel!|Du bist ein schlechter Mensch!|Schuft|point thief|o
So eine Frechheit!|What a cheek!|Das ist sehr unhöflich!|Frechheit|shrug you =Frech!
Du Grünschnabel!|You greenhorn!|Du bist noch jung und hast keine Erfahrung.|Grünschnabel|point leaf you|o
Das ist ja lächerlich!|That’s ridiculous!|Das kann man nicht ernst nehmen.|lächerlich|joy you cross
Stell dich nicht so an!|Don’t make such a fuss!|Es ist nicht so schlimm, wie du tust.|an|point beg drop|c
Sei kein Spielverderber!|Don’t be a spoilsport!|Mach doch mit!|Spielverderber|joy ball you|c
Du alte Petze!|You little snitch!|Du verrätst alles!|Petze|point you ears|c
Du Heulsuse!|You crybaby!|Du weinst immer gleich!|Heulsuse|point drop you|r
Bild dir bloß nichts ein!|Don’t flatter yourself!|Du bist nicht so toll, wie du glaubst.|ein|point crown you|c
Spiel dich nicht so auf!|Don’t act so important!|Tu nicht so, als wärst du der Chef.|auf|point crown you|c
Der hat doch nicht alle Latten am Zaun.|He’s got a screw loose.|Er ist verrückt.|Latten|point wall you|r
Du siehst ja aus wie eine Vogelscheuche!|You look like a scarecrow!|Deine Haare und Kleider sehen schlimm aus.|Vogelscheuche|point bird shirt|j
Bist du schwer von Begriff?|Are you slow on the uptake?|Warum verstehst du es nicht?|Begriff|point lightbulb you|r
Muss man dir alles zweimal sagen?|Do you have to be told everything twice?|Warum hörst du nicht beim ersten Mal?|zweimal|shrug bubble bubble you
Du hast wohl Tomaten auf den Augen!|Are you blind?|Warum siehst du das nicht?|Tomaten|point tomato tomato you|c
Du bist vielleicht ein Schlawiner!|You sly rascal!|Du bist schlau und ein bisschen frech.|Schlawiner|point you star|j
Alter Schwede!|Good grief!|Das ist ja unglaublich!|Schwede|shrug star star|c
Du Glückspilz!|You lucky thing!|Du hast viel Glück!|Glückspilz|point joy star|j
Du bist mir ja einer!|You’re a fine one!|Du bist schon ein besonderer Mensch.|einer|point you star|j
Kratzbürste!|Prickly thing!|Du bist immer unfreundlich!|Kratzbürste|point cat|j
Alter Geizkragen!|You old miser!|Du gibst nie Geld aus!|Geizkragen|point coin you|r
Lügner, das ist alles erlogen!|Liar, you made it all up!|Nichts davon ist wahr!|erlogen|point bubble cross
Du bist ganz schön eingebildet.|You’re pretty full of yourself.|Du hältst dich für etwas Besseres.|eingebildet|point crown you
Du gehst mir gewaltig auf den Keks.|You’re seriously getting on my nerves.|Du nervst mich sehr.|Keks|shrug plate you|c
Du hast ja zwei linke Hände!|You’re all thumbs!|Du bist beim Arbeiten sehr ungeschickt.|linke|point gear you|j
Red keinen Unsinn!|Don’t talk nonsense!|Was du sagst, stimmt nicht.|Unsinn|point bubble cross|c
Was für eine Schnapsidee!|What a harebrained idea!|Das ist eine sehr dumme Idee.|Schnapsidee|shrug lightbulb cross|c
Du tickst ja nicht mehr richtig!|You’re not right in the head!|Du bist verrückt!|tickst|point clock you|r
Dich haben sie wohl zu heiß gebadet!|Were you dropped as a baby?|Du bist wohl verrückt!|gebadet|point puddle you|r
Schäm dich!|Shame on you!|Das war sehr schlecht von dir.|Schäm|point red
# Slang verbs|The verbs a textbook leaves out. Each has a neutral twin, given below the line.|Die Verben, die im Lehrbuch fehlen. Zu jedem gibt es einen neutralen Zwilling, er steht unter dem Satz.|green
Ich penne heute bei dir.|I’m crashing at your place tonight.|Ich schlafe heute bei dir.|penne|me bed moon|c
Ich hab’s vergeigt.|I blew it.|Ich habe es schlecht gemacht.|vergeigt|shrug paper cross|c
Der Plan ist in die Hose gegangen.|The plan went wrong.|Der Plan hat nicht funktioniert.|Hose|shrug paper cross|c
Ich habe total verpennt.|I totally overslept.|Ich bin zu spät aufgewacht.|verpennt|run bed clock|c
Der haut uns übers Ohr.|He’s ripping us off.|Er betrügt uns.|Ohr|point thief coin|c
Lass uns abhauen!|Let’s get out of here!|Lass uns schnell weggehen!|abhauen|run run door|c
Er hat sich aus dem Staub gemacht.|He made a run for it.|Er ist heimlich weggelaufen.|Staub|run cloud|c
Ich hab Kohldampf.|I’m starving.|Ich habe großen Hunger.|Kohldampf|beg plate|c
Hau rein!|Dig in!|Iss ordentlich!|rein|me plate knife|c
Jetzt mampf nicht so!|Don’t stuff your face like that!|Iss langsamer und mit geschlossenem Mund!|mampf|point sausage you|c
Kannst du die Kohle auftreiben?|Can you get hold of the cash?|Kannst du das Geld besorgen?|auftreiben|me coin coin you|c
Ich bin total pleite.|I’m completely broke.|Ich habe kein Geld mehr.|pleite|shrug coin cross|c
Das kostet ein Vermögen.|That costs a fortune.|Das ist sehr teuer.|Vermögen|shrug coin coin coin
Den Kerl knöpfe ich mir vor.|I’ll have a word with that guy.|Mit ihm rede ich sehr streng.|Kerl|point shirt you|c
Er hat uns verpfiffen.|He ratted us out.|Er hat uns verraten.|verpfiffen|point you ears|c
Die haben ihn geschnappt.|They got him.|Sie haben ihn gefangen.|geschnappt|you thief you|c
Ich muss mal kurz verschnaufen.|I need to catch my breath.|Ich brauche eine kleine Pause.|verschnaufen|me chair cloud|c
Der hat was auf dem Kasten.|He’s really got it.|Er ist klug und kann viel.|Kasten|point you lightbulb|c
Ich raff das nicht.|I don’t get it.|Ich verstehe das nicht.|raff|shrug book =?|c
Kapierst du das endlich?|Do you finally get it?|Verstehst du es jetzt?|Kapierst|me lightbulb you|c
Das kannst du dir abschminken!|You can forget about that!|Das bekommst du nicht.|abschminken|point dream cross|c
Er hat sich verplappert.|He let it slip.|Er hat aus Versehen ein Geheimnis gesagt.|verplappert|red bubble lock|c
Quatsch mich nicht voll!|Stop bending my ear!|Rede nicht so viel mit mir!|voll|shrug bubble bubble you|r
Hör auf zu quengeln!|Stop whining!|Hör auf zu jammern!|quengeln|point beg|c
Du hast es verbockt.|You messed it up.|Du hast einen großen Fehler gemacht.|verbockt|point you cross|c
Jetzt bügle ich das wieder aus.|Now I’ll iron that out.|Jetzt mache ich den Fehler wieder gut.|bügle|me shirt check|c
Er hat sich totgelacht.|He laughed himself silly.|Er hat sehr viel gelacht.|totgelacht|joy =Haha|c
Mir ist zum Heulen zumute.|I feel like crying.|Ich bin sehr traurig.|Heulen|beg drop drop|c
Ich könnte platzen vor Wut!|I’m so angry I could burst!|Ich bin sehr wütend!|platzen|me bomb fire|c
Er rastet gleich aus.|He’s about to lose it.|Er wird gleich sehr wütend.|rastet|you bomb me|c
Komm mal wieder runter!|Calm down!|Beruhige dich!|runter|me ladder you|c
Ich bin fix und fertig.|I’m completely wiped out.|Ich bin sehr müde.|fix|me bed|c
Mir brummt der Schädel.|My head is pounding.|Ich habe starke Kopfschmerzen.|Schädel|me bell bomb|c
Der Typ hat gekniffen.|The guy chickened out.|Er hatte Angst und hat nicht mitgemacht.|gekniffen|point run|c
Das hat er sich aus den Fingern gesogen.|He made that up.|Er hat es einfach erfunden.|Fingern|point bubble cloud|c
Du verschaukelst mich doch!|You’re having me on!|Du nimmst mich nicht ernst!|verschaukelst|shrug you bubble|c
Schmeiß das weg!|Chuck it!|Wirf das weg!|Schmeiß|point shoe arrow|c
Hier stinkt’s gewaltig.|It really stinks in here.|Hier riecht es sehr schlecht.|stinkt’s|shrug shoe cloud|c
Da ist was faul.|Something’s fishy.|Hier stimmt etwas nicht.|faul|me eye fish|c
Wir sitzen ganz schön in der Patsche.|We’re in quite a fix.|Wir haben ein großes Problem.|Patsche|me you puddle|c
Ich hab’s satt!|I’m fed up!|Ich will das nicht mehr.|satt|point plate cross|c
Er schnallt es einfach nicht.|He just doesn’t get it.|Er versteht es nicht.|schnallt|shrug you lightbulb|c
Lass die Finger davon!|Hands off!|Nimm das nicht und mach das nicht!|Finger|point cross fire
Zieh Leine!|Scram!|Geh weg!|Leine|point run|r
Ich krieg die Krise!|I’m losing it!|Das macht mich verrückt!|Krise|shrug bomb rain|c
Das haut mich um!|That blows me away!|Das überrascht mich sehr!|haut|joy star lines|c
Der Boss tickt nicht ganz sauber.|The boss is off his rocker.|Der Chef ist verrückt.|sauber|point crown clock|r
Ich hab mich verfranzt.|I got lost.|Ich habe den Weg nicht gefunden.|verfranzt|shrug sign tree|c
Wir haben die Nacht durchgemacht.|We stayed up all night.|Wir haben die ganze Nacht nicht geschlafen.|durchgemacht|joy moon clock joy|c
Jetzt pack mal mit an!|Come on, lend a hand!|Hilf jetzt mit!|pack|me box you|c
# Friends and big feelings|Loyalty, comfort, goodbyes. Many verbs here need mir or dir, as in „Du fehlst mir“.|Treue, Trost, Abschied. Viele Verben brauchen hier mir oder dir, wie in „Du fehlst mir“.|purple
Du fehlst mir.|I miss you.|Ich bin traurig, weil du nicht da bist.|fehlst|beg dream heart
Ich lasse dich nicht im Stich.|I won’t let you down.|Ich helfe dir immer.|Stich|me heart you
Wir halten zusammen, komme, was wolle.|We stick together, come what may.|Wir bleiben Freunde, egal was passiert.|zusammen|me you rain umbrella
Du bist nicht allein.|You are not alone.|Ich bin bei dir.|allein|you me you
Auf dich ist Verlass.|You can be relied on.|Ich kann dir immer vertrauen.|Verlass|me check you
Ich stehe hinter dir.|I’ve got your back.|Ich unterstütze dich.|hinter|me you star
Dafür hat man doch Freunde.|That’s what friends are for.|Freunde helfen einander.|Freunde|hug you heart
Wir haben so viel zusammen durchgemacht.|We’ve been through so much together.|Wir haben viele schwere Zeiten gemeinsam erlebt.|durchgemacht|me mountain rain you
Du bist mir ans Herz gewachsen.|I’ve grown fond of you.|Ich habe dich mit der Zeit sehr lieb gewonnen.|gewachsen|me heart flower you
Mir fällt ein Stein vom Herzen.|That’s a weight off my mind.|Ich bin sehr erleichtert.|Stein|joy heart rock
Mach dir keine Vorwürfe.|Don’t blame yourself.|Es ist nicht deine Schuld.|Vorwürfe|me you brokenheart
Lass den Kopf nicht hängen!|Chin up!|Sei nicht traurig!|Kopf|joy beg sun
Wein dich ruhig aus.|Go on, have a good cry.|Weine, so lange du möchtest.|aus|hug drop drop
Ich drücke dir die Daumen.|I’ll keep my fingers crossed for you.|Ich wünsche dir viel Glück.|Daumen|joy star you
Pass gut auf dich auf.|Take good care of yourself.|Sei vorsichtig, wenn ich nicht da bin.|Pass|me heart you moon
Das werde ich dir nie vergessen.|I’ll never forget what you did for me.|Ich bin dir für immer dankbar.|vergessen|me heart present you
Ich stehe tief in deiner Schuld.|I’m deeply in your debt.|Du hast mir sehr geholfen, und ich möchte etwas zurückgeben.|Schuld|me coin heart you
Bei dir fühle ich mich geborgen.|I feel safe with you.|Mit dir habe ich keine Angst.|geborgen|hug house heart
Sie hat mir das Herz gebrochen.|She broke my heart.|Sie hat mich sehr traurig gemacht.|gebrochen|me brokenheart you
Ich habe mich in dich verliebt.|I’ve fallen in love with you.|Ich liebe dich jetzt.|verliebt|red heart you
Ich bin bis über beide Ohren verliebt.|I’m head over heels in love.|Ich bin sehr verliebt.|Ohren|ears heart heart
Bei seinem Anblick bekomme ich weiche Knie.|My knees go weak at the sight of him.|Wenn ich ihn sehe, werde ich ganz nervös.|Knie|red heart you
Du hast mir den Kopf verdreht.|You’ve turned my head.|Ich denke nur noch an dich.|verdreht|red dream heart
Ich kann dir nicht lange böse sein.|I can’t stay angry with you.|Ich verzeihe dir immer schnell.|böse|me heart you sun
Vertragt euch wieder!|Make up, you two!|Streitet nicht mehr und seid wieder Freunde!|Vertragt|point you hug
Sprechen wir uns aus.|Let’s clear the air.|Wir reden offen über das Problem.|aus|me bubble you
Es tut mir von Herzen leid.|I’m sorry from the bottom of my heart.|Ich entschuldige mich wirklich.|Herzen|beg heart you
Kannst du mir noch einmal verzeihen?|Can you forgive me one more time?|Bitte sei mir nicht mehr böse.|verzeihen|beg flower you
Ich will dich nicht verlieren.|I don’t want to lose you.|Bitte bleib bei mir.|verlieren|hug you heart
Geh nicht, ich brauche dich!|Don’t go, I need you!|Bleib, ohne dich schaffe ich es nicht.|brauche|beg door you
Hier trennen sich unsere Wege.|This is where we part ways.|Ab hier geht jeder allein weiter.|trennen|me sign you
Mach’s gut, alter Freund.|Take care, old friend.|Auf Wiedersehen, mein Freund.|Mach’s|me you moon
Leb wohl!|Farewell!|Auf Wiedersehen, vielleicht für immer.|wohl|me moon ship|o
Du bist wie ein Bruder für mich.|You’re like a brother to me.|Du gehörst für mich zur Familie.|Bruder|me heart you
Ich bin stolz auf dich.|I’m proud of you.|Du hast das sehr gut gemacht.|stolz|joy trophy you
Du hast dich kein bisschen verändert.|You haven’t changed a bit.|Du bist noch genauso wie früher.|verändert|joy clock you
Dein Lächeln steckt an.|Your smile is contagious.|Wenn du lachst, muss ich auch lachen.|steckt|joy sun joy
Das geht mir sehr nahe.|This affects me deeply.|Das macht mich sehr traurig.|nahe|me brokenheart drop
Ich halte das nicht mehr aus.|I can’t take it anymore.|Das ist zu viel für mich.|halte|beg rain bomb
Spuck’s aus, was bedrückt dich?|Spit it out, what’s troubling you?|Sag mir, warum du traurig bist.|bedrückt|me bubble beg|c
Du kannst mir alles anvertrauen.|You can tell me anything.|Ich erzähle dein Geheimnis niemandem.|anvertrauen|me lock heart you
Darauf gebe ich dir mein Wort.|You have my word on it.|Das verspreche ich dir.|Wort|me bubble check you
Ich habe dich falsch eingeschätzt.|I misjudged you.|Du bist anders, als ich dachte.|eingeschätzt|red scale you
Wir sind quitt.|We’re even.|Keiner schuldet dem anderen etwas.|quitt|me coin coin you|c
Schön, dass es dich gibt.|I’m glad you exist.|Ich bin froh, dich zu kennen.|gibt|joy star you
Sie gibt niemals auf.|She never gives up.|Sie macht immer weiter.|niemals|run mountain star
Trau dich!|Go for it!|Hab Mut!|Trau|joy ladder star
Glaub an dich!|Believe in yourself!|Du kannst das schaffen!|Glaub|joy star mountain
Du musst dich nicht verstellen.|You don’t have to pretend.|Du darfst so sein, wie du bist.|verstellen|me heart you
Ich bin immer für dich da.|I’m always there for you.|Du kannst jederzeit zu mir kommen.|da|me house you
# Solemn and old words|Knights, kings and oaths. You will rarely say this, but dubs, fantasy and old books are full of it.|Ritter, Könige und Schwüre. Du wirst das selten sagen, aber Synchronfassungen, Fantasy und alte Bücher sind voll davon.|yellow
Ich schwöre es bei meiner Ehre.|I swear it on my honour.|Ich verspreche es ganz fest.|Ehre|me star crown|s
Ich gelobe dir ewige Treue.|I pledge eternal loyalty to you.|Ich verspreche, immer zu dir zu halten.|gelobe|me heart crown|s
Mein Schwert gehört Euch.|My sword is yours.|Ich kämpfe für Sie.|Schwert|me knife crown|o
Erhebt Euch, Ritter!|Rise, knight!|Stehen Sie auf!|Erhebt|crown point beg|o
Wie Ihr wünscht, Majestät.|As you wish, Your Majesty.|Natürlich, ich mache es.|wünscht|me crown check|o
Seid gegrüßt, Fremder.|Greetings, stranger.|Guten Tag! Wir kennen uns noch nicht.|gegrüßt|me sign you|o
Habt Dank für Eure Hilfe.|I thank you for your help.|Vielen Dank für Ihre Hilfe.|Dank|joy present you|o
Was führt Euch hierher?|What brings you here?|Warum sind Sie hier?|führt|me sign house you|o
Tretet näher!|Step closer!|Kommen Sie zu mir!|Tretet|crown arrow you|o
Verzeiht mir meine Torheit.|Forgive my foolishness.|Entschuldigung, das war dumm von mir.|Torheit|beg crown cross|o
Es ist mir eine Ehre.|It is an honour.|Ich freue mich sehr darüber.|Ehre|joy crown star|f
So sei es.|So be it.|Gut, dann machen wir es so.|sei|me check crown|s
Möge das Glück dir hold sein.|May fortune favour you.|Ich wünsche dir viel Glück.|hold|me star you|l
Möge er in Frieden ruhen.|May he rest in peace.|Er ist tot, und wir wünschen ihm Ruhe.|ruhen|me candle flower|s
Das Schicksal hat uns zusammengeführt.|Fate has brought us together.|Es war kein Zufall, dass wir uns trafen.|Schicksal|me star you|s
Dein Opfer wird nicht vergebens sein.|Your sacrifice will not be in vain.|Was du gegeben hast, wird uns helfen.|vergebens|me candle star|s
Er fiel in der Schlacht.|He fell in battle.|Er ist im Kampf gestorben.|fiel|knife candle brokenheart|l
Sein letztes Stündlein hat geschlagen.|His last hour has come.|Er wird jetzt sterben.|Stündlein|me clock candle|o
Er weilt nicht mehr unter uns.|He is no longer with us.|Er ist gestorben.|weilt|beg candle flower|l
Die Stunde der Rache ist gekommen.|The hour of revenge has come.|Jetzt räche ich mich.|Rache|point clock fire|s
Ich werde ihn rächen.|I will avenge him.|Der Täter wird dafür bezahlen.|rächen|point candle fire|s
Hüte deine Zunge!|Watch your tongue!|Pass auf, was du sagst!|Hüte|point bubble lock|o
Hinfort mit dir!|Be gone!|Geh weg von hier!|Hinfort|crown point run|o
Welch ein Jammer!|What a pity!|Das ist sehr schade!|Jammer|beg drop flower|o
Mir schwant Böses.|I have a bad feeling about this.|Ich glaube, dass etwas Schlimmes passiert.|schwant|me cloud rain|o
Es dürstet ihn nach Macht.|He thirsts for power.|Er will unbedingt Macht haben.|dürstet|you crown fire|l
Ein Unheil naht.|Disaster is approaching.|Bald passiert etwas sehr Schlimmes.|Unheil|me cloud bomb|l
Das Reich steht am Abgrund.|The kingdom is on the brink.|Das Land ist in großer Gefahr.|Abgrund|crown fire house|l
Sie trotzten jeder Gefahr.|They defied every danger.|Sie hatten keine Angst und gaben nicht nach.|trotzten|me you fire mountain|l
Der Zauber ist gebrochen.|The spell is broken.|Die Magie wirkt nicht mehr.|gebrochen|star cross joy
Ein Fluch lastet auf diesem Dorf.|A curse lies on this village.|Dieses Dorf hat durch Magie großes Unglück.|Fluch|house cloud house|l
Ihr seid des Todes!|You are doomed!|Ihr werdet sterben!|Todes|point you candle|o
Ich bin deiner nicht würdig.|I am not worthy of you.|Du bist zu gut für mich.|würdig|beg crown you|s
Er wurde seines Amtes enthoben.|He was removed from office.|Er darf seine Arbeit als Chef nicht mehr machen.|enthoben|you crown cross|f
Niemand vermag ihn aufzuhalten.|No one is able to stop him.|Keiner kann ihn stoppen.|vermag|run wall lines|l
Es gibt kein Zurück mehr.|There is no turning back now.|Wir müssen jetzt weitermachen.|Zurück|me arrow door cross
Zückt die Schwerter!|Draw your swords!|Nehmt eure Schwerter in die Hand!|Zückt|me knife you|s
Zieht in den Kampf!|March into battle!|Geht und kämpft!|Zieht|crown run run|s
Gewährt mir eine Bitte.|Grant me a request.|Bitte erlauben Sie mir etwas.|Gewährt|beg bubble crown|o
Das ziemt sich nicht.|That is not proper.|So benimmt man sich nicht.|ziemt|crown cross you|o
Ich bin Euch zu Dank verpflichtet.|I am much obliged to you.|Ich muss mich bei Ihnen bedanken.|verpflichtet|me heart crown|f
Lasst uns aufbrechen, ehe die Sonne sinkt.|Let us set out before the sun goes down.|Wir gehen los, bevor es dunkel wird.|ehe|me you sun|l
Sein Name geriet in Vergessenheit.|His name fell into oblivion.|Niemand erinnerte sich mehr an ihn.|Vergessenheit|me paper cloud|l
Fürwahr, ein harter Gegner!|Truly, a tough opponent!|Er ist wirklich stark!|Fürwahr|me knife you|o
Gebt acht!|Take heed!|Seid vorsichtig!|acht|point sign bomb|o
Sie ist von edlem Blut.|She is of noble blood.|Ihre Familie ist adlig.|edlem|me crown heart|l
Die Legende besagt, dass er unsterblich ist.|Legend has it that he is immortal.|Man erzählt, dass er nicht sterben kann.|besagt|book you star
Der Drache erwachte aus tiefem Schlummer.|The dragon awoke from a deep slumber.|Der Drache hat lange geschlafen und ist jetzt wach.|Schlummer|bed fire moon|l
Mein Entschluss steht fest.|My decision is final.|Ich ändere meine Meinung nicht mehr.|Entschluss|me rock check
Fortan bist du einer von uns.|From now on you are one of us.|Ab heute gehörst du zu uns.|Fortan|you me you|o
# Villain talk|Power, plans and contempt. Listen for long nouns and for words like endlich, niemals and jämmerlich.|Macht, Pläne und Verachtung. Achte auf lange Nomen und auf Wörter wie endlich, niemals und jämmerlich.|night
Alles läuft nach Plan.|Everything is going according to plan.|Es passiert genau das, was ich wollte.|Plan|joy paper check
Ihr seid mir in die Falle gegangen.|You walked right into my trap.|Ich habe euch reingelegt.|Falle|point you hook
Die Welt wird vor mir niederknien.|The world will kneel before me.|Alle müssen mir gehorchen.|niederknien|crown beg beg
Widerstand ist zwecklos.|Resistance is futile.|Es bringt nichts, gegen mich zu kämpfen.|zwecklos|point you wall
Jämmerlich!|Pathetic!|Das ist sehr schwach!|Jämmerlich|point beg
Ihr Narren habt mich unterschätzt.|You fools underestimated me.|Ihr dachtet, ich wäre schwach.|Narren|joy crown you
Niemand kann mir das Wasser reichen.|No one can hold a candle to me.|Keiner ist so gut wie ich.|reichen|joy cup crown
Du hast ausgespielt.|You’re finished.|Du hast keine Möglichkeit mehr.|ausgespielt|point you cross
Du kommst mir gerade recht.|You’re just what I needed.|Es passt mir gut, dass du da bist.|recht|joy arrow you
Aus dir hätte etwas Großes werden können.|You could have become something great.|Schade, du hattest viel Talent.|Großes|point you star
Schließ dich mir an!|Join me!|Komm auf meine Seite!|Schließ|joy arrow you
Zusammen könnten wir über die Welt herrschen.|Together we could rule the world.|Wir zwei wären die mächtigsten Menschen.|herrschen|me crown you
Deine Tage sind gezählt.|Your days are numbered.|Du lebst nicht mehr lange.|gezählt|point calendar you
Menschen sind doch alle gleich.|Humans are all the same.|Alle Menschen machen dieselben Fehler.|gleich|you you you
Eure Freundschaft ist eure Schwäche.|Your friendship is your weakness.|Weil ihr Freunde seid, kann ich euch besiegen.|Schwäche|you brokenheart you
Ich habe nur mit euch gespielt.|I was only toying with you.|Ich habe noch nicht ernsthaft gekämpft.|gespielt|joy ball you
Jetzt werde ich ernst machen.|Now I’m getting serious.|Ab jetzt kämpfe ich richtig.|ernst|point fire
Seht meine wahre Gestalt!|Behold my true form!|So sehe ich wirklich aus!|Gestalt|joy star eye
Meine Macht kennt keine Grenzen.|My power knows no bounds.|Ich bin unendlich stark.|Grenzen|joy star star
Sie waren nur Mittel zum Zweck.|They were merely a means to an end.|Ich habe sie nur benutzt.|Zweck|point gear you
Opfer müssen gebracht werden.|Sacrifices must be made.|Für das Ziel muss jemand leiden.|Opfer|me candle scale
Beseitigt ihn!|Get rid of him!|Sorgt dafür, dass er verschwindet!|Beseitigt|crown point you
Lasst keinen am Leben!|Leave no one alive!|Tötet alle!|keinen|crown point fire|d
Bringt ihn mir, tot oder lebendig!|Bring him to me, dead or alive!|Ich will ihn haben, egal wie.|lebendig|crown point you
Sperrt sie in den Kerker!|Lock them in the dungeon!|Bringt sie ins Gefängnis!|Kerker|crown lock you
Du enttäuschst mich zutiefst.|You disappoint me deeply.|Ich hatte viel mehr von dir erwartet.|zutiefst|shrug you brokenheart
Versagen dulde ich nicht.|I do not tolerate failure.|Wer es nicht schafft, wird bestraft.|dulde|point cross you
Das übersteigt deinen Verstand.|That is beyond your understanding.|Du bist nicht klug genug, um es zu verstehen.|übersteigt|joy lightbulb you
Du wagst es, mir zu widersprechen?|You dare to contradict me?|Du sagst, dass ich unrecht habe?|widersprechen|crown bubble you
Knie nieder!|Kneel!|Geh vor mir auf die Knie!|nieder|crown point beg
Spürst du die Verzweiflung?|Can you feel the despair?|Merkst du, dass es keine Hoffnung gibt?|Verzweiflung|point beg cloud
Eure Hoffnung ist vergeblich.|Your hope is in vain.|Ihr hofft, aber es wird nichts nützen.|vergeblich|point star cross
Endlich ist es so weit.|The time has finally come.|Jetzt passiert, worauf ich gewartet habe.|weit|joy clock star
Niemand wird dich schreien hören.|No one will hear you scream.|Du bist ganz allein mit mir.|schreien|point house moon|d
Ich ziehe im Hintergrund die Fäden.|I pull the strings behind the scenes.|Ich bestimme heimlich, was passiert.|Fäden|joy gear you
Du bist nichts als eine Marionette.|You’re nothing but a puppet.|Du machst nur, was andere wollen.|Marionette|point you hook
Eine neue Ära bricht an.|A new era is dawning.|Eine neue Zeit beginnt.|Ära|joy sun crown
Aus der Asche entsteht eine neue Welt.|From the ashes a new world will arise.|Erst wird alles zerstört, dann beginnt etwas Neues.|Asche|fire arrow flower
Ihr habt meinen Zorn auf euch gezogen.|You have brought my wrath upon yourselves.|Ihr habt mich sehr wütend gemacht.|Zorn|point fire you
Gnade ist etwas für Schwache.|Mercy is for the weak.|Nur Schwache verzeihen.|Gnade|point heart cross
Der Zweck heiligt die Mittel.|The end justifies the means.|Für ein gutes Ziel ist alles erlaubt.|heiligt|me scale trophy
Rache ist süß.|Revenge is sweet.|Es fühlt sich gut an, sich zu rächen.|Rache|joy fire apple
Du bist mir ein Klotz am Bein.|You’re a millstone round my neck.|Du bist eine Last für mich.|Klotz|me rock you
Ich habe jeden deiner Züge vorausgesehen.|I foresaw your every move.|Ich wusste schon vorher, was du tun würdest.|vorausgesehen|joy eye paper
Wissen ist Macht.|Knowledge is power.|Wer viel weiß, ist stark.|Macht|joy book crown
Eure Zeit ist abgelaufen.|Your time is up.|Ihr habt keine Zeit mehr.|abgelaufen|point clock you
Die Schwachen dienen den Starken.|The weak serve the strong.|Wer schwach ist, muss gehorchen.|dienen|crown beg
Geh mir aus den Augen!|Get out of my sight!|Verschwinde, ich will dich nicht sehen!|Augen|point eye run
Das ist noch lange nicht vorbei!|This is far from over!|Es geht weiter!|lange|point clock fire
Verflucht, wie konnte das geschehen?|Curses, how could this happen?|Warum ist das passiert?|Verflucht|shrug bomb crown
# Verbs and their partners|The verb is easy, the small word after it is not. Learn the pair: aufkommen für, sich sträuben gegen, es ankommen auf.|Das Verb ist leicht, das kleine Wort danach nicht. Lern das Paar: aufkommen für, sich sträuben gegen, ankommen auf.|green
Es kommt auf jeden Einzelnen an.|Every single one counts.|Jeder ist wichtig.|auf|me you me you
Ich verlasse mich auf mein Gefühl.|I rely on my gut feeling.|Ich vertraue meinem Gefühl.|auf|me heart arrow
Er hat es auf dich abgesehen.|He’s after you.|Er will dir etwas tun.|auf|chase you
Worauf willst du hinaus?|What are you getting at?|Was möchtest du mir eigentlich sagen?|hinaus|shrug bubble you
Finde dich damit ab.|Come to terms with it.|Akzeptiere es, du kannst es nicht ändern.|damit|point beg rain
Ich komme nicht über seinen Tod hinweg.|I can’t get over his death.|Ich bin immer noch sehr traurig, dass er gestorben ist.|hinweg|beg candle drop
Darüber bin ich längst hinweg.|I got over that long ago.|Das tut mir nicht mehr weh.|längst|joy brokenheart check
Lass dich nicht auf ihn ein!|Don’t get involved with him!|Mach keine Geschäfte mit ihm!|auf|point thief cross
Ich habe mich an dich gewöhnt.|I’ve got used to you.|Es ist für mich normal, dass du da bist.|an|me heart you
Er steckt hinter der ganzen Sache.|He’s behind the whole thing.|Er hat alles geplant.|hinter|point thief paper
Ich gehe der Sache auf den Grund.|I’ll get to the bottom of this.|Ich finde heraus, was wirklich passiert ist.|Grund|me eye paper
Es geht um Leben und Tod.|It’s a matter of life and death.|Wenn wir verlieren, sterben wir.|um|run clock heart
Damit habe ich nichts zu tun.|I have nothing to do with it.|Ich war nicht daran beteiligt.|Damit|shrug bomb
Das liegt mir am Herzen.|That’s close to my heart.|Das ist mir sehr wichtig.|am|me heart star
Woran liegt das?|What’s the reason for that?|Was ist der Grund?|Woran|shrug gear =Warum?
Ich komme für den Schaden auf.|I’ll pay for the damage.|Ich bezahle, was kaputt ist.|für|me coin car
Du setzt dein Leben aufs Spiel.|You’re risking your life.|Was du tust, ist lebensgefährlich.|aufs|you ball heart
Ich bringe es nicht übers Herz.|I can’t bring myself to do it.|Ich kann es nicht tun, weil ich Mitleid habe.|übers|me heart cross
Sie lässt sich nicht unterkriegen.|She won’t be beaten down.|Sie verliert nie den Mut.|unterkriegen|joy rain mountain|c
Er wehrt sich mit Händen und Füßen dagegen.|He’s fighting it tooth and nail.|Er will es auf keinen Fall.|dagegen|you cross arrow
Halte dich an die Regeln!|Stick to the rules!|Tu, was erlaubt ist!|an|point book you
Darauf bin ich nicht gekommen.|That didn’t occur to me.|Diese Idee hatte ich nicht.|gekommen|shrug lightbulb
Wie kommst du darauf?|What makes you think that?|Warum glaubst du das?|darauf|shrug you lightbulb
Ich bin auf alles gefasst.|I’m ready for anything.|Ich bin auf jede Situation vorbereitet.|gefasst|me umbrella key
Er hat uns in etwas hineingezogen.|He dragged us into something.|Wegen ihm haben wir jetzt auch Probleme.|hineingezogen|you arrow me puddle
Ich habe mich in dir getäuscht.|I was wrong about you.|Du bist nicht so, wie ich dachte.|in|shrug you brokenheart
Nimm dich vor ihm in Acht!|Beware of him!|Sei vorsichtig, er ist gefährlich!|vor|point thief sign
Ich schrecke vor nichts zurück.|I’ll stop at nothing.|Ich tue alles, auch Schlimmes.|vor|point fire run
Er sehnt sich nach seiner Heimat.|He longs for his homeland.|Er möchte sehr gern wieder nach Hause.|nach|beg dream house
Du bist auf Streit aus.|You’re looking for a fight.|Du willst dich streiten.|aus|point you fire
Das lasse ich nicht auf mir sitzen.|I won’t take that lying down.|Ich wehre mich gegen diesen Vorwurf.|sitzen|point chair cross
Sie hat sich für uns geopfert.|She sacrificed herself for us.|Sie hat alles gegeben, um uns zu retten.|für|me candle you you
Darum geht es doch gar nicht.|That’s not the point at all.|Das ist nicht das eigentliche Thema.|Darum|shrug bubble cross
Ich halte nichts von Gewalt.|I don’t believe in violence.|Ich finde Gewalt schlecht.|von|me knife cross
Was hältst du davon?|What do you think of it?|Wie findest du das?|davon|me paper you =?
Wovor hast du Angst?|What are you afraid of?|Was macht dir Angst?|Wovor|me beg beetle
Ich zweifle nicht an dir.|I don’t doubt you.|Ich glaube fest an dich.|an|me check you
Er prahlt ständig mit seiner Kraft.|He’s always bragging about his strength.|Er erzählt immer, wie stark er ist.|mit|joy dumbbell bubble
Reiß dich zusammen!|Pull yourself together!|Kontrolliere deine Gefühle!|zusammen|point beg
Ich habe mich mit ihm angefreundet.|I’ve made friends with him.|Er ist jetzt mein Freund.|angefreundet|me heart you
Es läuft auf einen Kampf hinaus.|It’s going to end in a fight.|Am Ende werden wir kämpfen.|hinaus|me knife you
Ich komme mit ihr nicht klar.|I don’t get along with her.|Wir verstehen uns nicht gut.|klar|me cross you|c
Ich habe dich im Auge.|I’ve got my eye on you.|Ich beobachte dich.|Auge|point eye you
Er macht sich über mich lustig.|He’s making fun of me.|Er lacht über mich.|über|joy you beg
Kümmere dich um deinen eigenen Kram!|Mind your own business!|Das geht dich nichts an!|um|point box you|r
Sie hat ihn um den Finger gewickelt.|She’s got him wrapped around her finger.|Er tut alles, was sie will.|um|joy heart you
Ich passe auf ihn auf.|I’ll look after him.|Ich sorge dafür, dass ihm nichts passiert.|auf|me umbrella you
Das kommt nicht von ungefähr.|That’s no accident.|Dafür gibt es einen Grund.|ungefähr|me gear arrow
Setz dich endlich durch!|Assert yourself for once!|Zeig, was du willst, und gib nicht nach!|durch|point you wall
Er hat uns gegeneinander ausgespielt.|He played us off against each other.|Er wollte, dass wir uns streiten.|gegeneinander|me thief you
# If only|hätte, wäre, würde, and sentences that drop wenn: „Hätte ich das gewusst“ means „Wenn ich das gewusst hätte“.|hätte, wäre, würde und Sätze ohne wenn: „Hätte ich das gewusst“ heißt „Wenn ich das gewusst hätte“.|blue
Hätte ich das nur früher gewusst!|If only I had known sooner!|Schade, dass ich das nicht früher wusste.|Hätte|shrug clock lightbulb
Wäre ich doch bloß stärker gewesen!|If only I had been stronger!|Ich war leider zu schwach.|Wäre|beg dumbbell candle
Hättest du auf mich gehört, wäre das nicht passiert.|If you had listened to me, this wouldn’t have happened.|Du hast nicht auf mich gehört, deshalb ist es passiert.|Hättest|point ears fire
Ohne dich wäre ich längst tot.|Without you I’d be long dead.|Du hast mir das Leben gerettet.|wäre|me heart you
An deiner Stelle würde ich das lassen.|If I were you, I wouldn’t do that.|Ich rate dir: Tu das nicht.|Stelle|point you cross
Wenn du wüsstest, was ich gesehen habe!|If you only knew what I’ve seen!|Du weißt nicht, welche schlimmen Dinge ich gesehen habe.|wüsstest|me eye fire
Das hättest du nicht tun sollen.|You shouldn’t have done that.|Es war falsch, dass du das getan hast.|sollen|point you bomb
Ich hätte es wissen müssen.|I should have known.|Eigentlich war es klar, aber ich habe es nicht gemerkt.|müssen|shrug lightbulb cloud
Um ein Haar hätte er mich erwischt.|He almost got me.|Er hat mich fast gefangen.|Haar|run you hook
Ich wünschte, du wärst hier.|I wish you were here.|Leider bist du nicht hier.|wärst|beg dream heart
Und wenn schon!|So what if I did!|Das ist mir egal.|wenn|shrug me =Na und?|c
Selbst wenn ich wollte, könnte ich nicht.|Even if I wanted to, I couldn’t.|Es ist für mich nicht möglich.|Selbst|shrug lock
Es sei denn, du hast eine bessere Idee.|Unless you have a better idea.|Außer du weißt etwas Besseres.|denn|me lightbulb you
Sollte ich nicht zurückkehren, sag es ihr bitte.|Should I not return, please tell her.|Wenn ich nicht zurückkomme, sag es ihr bitte.|Sollte|me door letter|s
Greifst du ihn an, bekommst du es mit mir zu tun.|If you attack him, you’ll have me to deal with.|Wenn du ihn angreifst, kämpfe ich gegen dich.|Greifst|point you shirt
Gibst du mir dein Wort, lasse ich dich gehen.|If you give me your word, I’ll let you go.|Wenn du es versprichst, darfst du gehen.|Gibst|me bubble door you
Kommt er nicht bald, gehen wir ohne ihn.|If he doesn’t come soon, we’ll go without him.|Wenn er nicht bald kommt, warten wir nicht länger.|Kommt|me you clock
Was wäre, wenn er recht hat?|What if he’s right?|Vielleicht stimmt es, was er sagt.|wäre|me dream check
Als ob ich das nötig hätte!|As if I needed that!|Das brauche ich wirklich nicht.|ob|shrug cross coin
Du tust so, als wäre nichts gewesen.|You’re acting as if nothing had happened.|Etwas ist passiert, aber du sagst nichts dazu.|als|shrug you puddle
Er sah aus, als hätte er ein Gespenst gesehen.|He looked as if he had seen a ghost.|Sein Gesicht war vor Schreck ganz weiß.|als|you cloud eye
Beinahe hätte ich es geschafft.|I almost made it.|Es hat leider knapp nicht geklappt.|Beinahe|shrug trophy cross
Fast wäre ich draufgegangen.|I almost bit the dust.|Ich bin fast gestorben.|Fast|run bomb|c
Je stärker der Feind, desto besser.|The stronger the enemy, the better.|Ich freue mich über starke Gegner.|desto|joy tree dumbbell
Koste es, was es wolle!|Whatever it takes!|Ich mache es, egal wie schwer es ist.|wolle|point mountain fire
Wie dem auch sei, wir müssen weiter.|Be that as it may, we have to move on.|Das ist jetzt egal, wir müssen gehen.|sei|run arrow sign
Sei es, wie es sei, ich bleibe hier.|Be that as it may, I’m staying here.|Egal was passiert, ich gehe nicht weg.|Sei|me house|l
Dürfte ich Sie kurz stören?|Might I disturb you for a moment?|Haben Sie kurz Zeit für mich?|Dürfte|me door you|f
Das könnte dir so passen!|You’d like that, wouldn’t you!|Das möchtest du, aber du bekommst es nicht.|könnte|point cross present|c
Du könntest dich wenigstens bedanken.|You could at least say thank you.|Sag doch Danke!|wenigstens|point present you
Wer hätte das gedacht?|Who would have thought it?|Das überrascht wirklich alle.|gedacht|shrug star eye
Ich hätte schwören können, dass er hier war.|I could have sworn he was here.|Ich war ganz sicher, dass er hier war.|schwören|shrug chair eye
So etwas würde er nie tun.|He would never do such a thing.|Das passt nicht zu ihm.|würde|me cross you
Wärst du so nett, mir zu helfen?|Would you be so kind as to help me?|Kannst du mir bitte helfen?|Wärst|me box you
Hätten wir doch mehr Zeit gehabt!|If only we had had more time!|Leider hatten wir zu wenig Zeit.|Hätten|me clock you
Gesetzt den Fall, er lügt: Was dann?|Supposing he’s lying, what then?|Was machen wir, wenn er lügt?|Gesetzt|me dream bubble
Angenommen, es klappt nicht.|Suppose it doesn’t work.|Was machen wir, wenn es nicht funktioniert?|Angenommen|me dream cross
Ich würde alles für dich tun.|I would do anything for you.|Du bist mir sehr wichtig.|würde|me heart mountain you
Du wärst besser zu Hause geblieben.|You’d have done better to stay at home.|Es war ein Fehler, dass du gekommen bist.|geblieben|point house you
Man könnte meinen, du hättest Angst.|One might think you were scared.|Es sieht so aus, als hättest du Angst.|meinen|point beg beetle
Ich hätte da eine Idee.|I might have an idea.|Mir ist gerade etwas eingefallen.|hätte|joy lightbulb
Wäre das nicht zu auffällig?|Wouldn’t that be too obvious?|Vielleicht merken es dann alle.|auffällig|shrug eye crown
Hättest du mal was gesagt!|You should have said something!|Warum hast du nichts gesagt?|mal|shrug you bubble|c
Wärst du nicht mein Freund, hätte ich dich längst besiegt.|If you weren’t my friend, I’d have beaten you long ago.|Ich kämpfe nur deshalb nicht richtig, weil wir Freunde sind.|längst|me heart you trophy
Er tut, als könne er kein Wässerchen trüben.|He acts as if butter wouldn’t melt in his mouth.|Er tut ganz unschuldig, aber er ist es nicht.|Wässerchen|point thief star
Lieber sterbe ich, als dir zu dienen!|I’d rather die than serve you!|Ich werde dir niemals gehorchen!|Lieber|point crown cross|d
Es war, als stünde die Zeit still.|It was as if time stood still.|Alles schien sich nicht mehr zu bewegen.|stünde|me clock star|l
Ich wäre dir dankbar, wenn du gingest.|I would be grateful if you left.|Bitte geh jetzt.|gingest|me door you|f
Käme er doch endlich zurück!|If only he would come back at last!|Ich warte schon so lange auf ihn.|Käme|beg door moon|l
Dem sei, wie ihm wolle.|Be that as it may.|Es ist egal, ob es stimmt oder nicht.|Dem|shrug scale|l
`;
const groups = []; for (const l of LINES.trim().split('\n')) {
  if (l[0] === '#') { const [name, about, de, bg] = l.slice(2).split('|'); groups.push({name, about, de, bg, lines: []}); continue; }
  const [de, en, plain, gap, art, tone] = l.split('|'), g = groups[groups.length - 1], [things, word] = art.split('=');
  g.lines.push({de, en, plain, gap, tone: TONE[tone] || '', phrase: 1, scene: drawLine(g.bg, [...things.trim().split(' ').map(w => SHORT[w] || w), ...(word ? ['=' + word] : [])].join(', '))});
}
SITUATIONS.find(s => s.id === 'anime').more = groups;
})();
