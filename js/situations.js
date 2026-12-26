// Words, sentences and Redewendungen for real situations.
// Words: German|English|example|translation. Lines to say: German|English|in simpler words|tone. Redewendungen: German|English|in simpler words|example|gap|tone
(() => {
const rows = t => t.trim().split('\n').map(l => l.split('|'));
const T = (id, name, about, words, say, idioms) => ({id, name, about,
  words: rows(words).map(([de, en, example, exen]) => ({de, en, example, exen})),
  say: rows(say).map(([de, en, plain, tone]) => ({de, en, plain: plain || '', tone: tone || '', phrase: 1})),
  idioms: rows(idioms).map(([de, en, plain, example, gap, tone]) => ({de, en, plain, example, gap, tone: tone || '', phrase: 1}))});
window.SITUATIONS = [
T('alltag', 'Getting by', 'Ask, apologise, and say when you did not understand.',
`die Hilfe|help|Vielen Dank für Ihre Hilfe.|Thank you very much for your help.
die Frage|question|Ich habe eine kurze Frage.|I have a quick question.
die Antwort|answer|Ich warte noch auf eine Antwort.|I am still waiting for an answer.
das Problem|problem|Wir haben ein kleines Problem.|We have a small problem.
die Uhrzeit|time (on the clock)|Welche Uhrzeit passt dir?|What time suits you?
der Termin|appointment|Ich habe um neun einen Termin.|I have an appointment at nine.
der Ausweis|ID card|Bitte zeigen Sie Ihren Ausweis.|Please show your ID.
die Toilette|toilet|Die Toilette ist im ersten Stock.|The toilet is on the first floor.
verstehen|to understand|Ich verstehe das Wort nicht.|I don’t understand the word.
brauchen|to need|Ich brauche deine Hilfe.|I need your help.
wiederholen|to repeat|Können Sie das bitte wiederholen?|Could you repeat that, please?
suchen|to look for|Ich suche den Ausgang.|I am looking for the exit.
erklären|to explain|Kannst du mir das erklären?|Can you explain that to me?
pünktlich|on time, punctual|Der Bus ist heute pünktlich.|The bus is on time today.`,
`Entschuldigung, können Sie mir kurz helfen?|Excuse me, could you help me for a moment?
Ich habe Sie leider nicht verstanden.|I’m afraid I didn’t understand you.|Bitte noch einmal.
Könnten Sie bitte etwas langsamer sprechen?|Could you speak a bit more slowly, please?
Was bedeutet das?|What does that mean?
Wie sagt man das auf Deutsch?|How do you say that in German?
Können Sie mir das bitte aufschreiben?|Could you write that down for me, please?
Ich lerne noch Deutsch.|I’m still learning German.
Einen Moment, bitte.|One moment, please.|Bitte kurz warten.
Das macht nichts.|It doesn’t matter.|Kein Problem.
Tut mir leid, das war keine Absicht.|I’m sorry, I didn’t mean to.|Ich wollte das nicht.
Wissen Sie, wo hier die Toilette ist?|Do you know where the toilet is?
Ich habe mich verlaufen.|I’m lost.|Ich finde den Weg nicht.
Schönen Feierabend!|Have a nice evening after work!|Das sagt man, wenn jemand mit der Arbeit fertig ist.
Gern geschehen.|You’re welcome.|Das sagt man nach „Danke“.`,
`nur Bahnhof verstehen|to not understand a thing|überhaupt nichts verstehen|Sie hat so schnell gesprochen, ich habe nur Bahnhof verstanden.|Bahnhof|colloquial
die Daumen drücken|to keep your fingers crossed|jemandem Glück wünschen|Morgen ist die Prüfung? Ich drücke dir die Daumen!|Daumen|
auf dem Schlauch stehen|to be slow on the uptake|etwas gerade nicht verstehen|Erklär es noch mal, ich stehe gerade auf dem Schlauch.|Schlauch|colloquial
unter vier Augen|in private|nur zu zweit, ohne andere|Können wir kurz unter vier Augen sprechen?|Augen|
Das ist mir wurst.|I don’t care.|Das ist mir egal.|Pizza oder Pasta? Das ist mir wurst.|wurst|colloquial`),

T('gespraech', 'Small talk', 'Keep a chat going, react, and make plans.',
`das Wochenende|weekend|Schönes Wochenende!|Have a nice weekend!
der Urlaub|holiday, vacation|Im Sommer mache ich Urlaub.|I am going on holiday in summer.
das Hobby|hobby|Hast du ein Hobby?|Do you have a hobby?
die Familie|family|Meine Familie lebt im Ausland.|My family lives abroad.
der Geburtstag|birthday|Wann hast du Geburtstag?|When is your birthday?
die Einladung|invitation|Danke für die Einladung!|Thanks for the invitation!
die Feier|party, celebration|Die Feier beginnt um sieben.|The party starts at seven.
treffen|to meet|Wir treffen uns am Bahnhof.|We are meeting at the station.
erzählen|to tell|Erzähl mir von deinem Tag.|Tell me about your day.
lachen|to laugh|Wir haben viel gelacht.|We laughed a lot.
einladen|to invite|Ich möchte dich zum Essen einladen.|I would like to invite you to dinner.
gemeinsam|together, shared|Wir kochen heute gemeinsam.|We are cooking together today.
gemütlich|cosy|Euer Wohnzimmer ist gemütlich.|Your living room is cosy.
nett|nice, kind|Deine Kollegen sind sehr nett.|Your colleagues are very nice.`,
`Wie geht’s dir?|How are you?|Fragt man Freunde. Höflich: „Wie geht es Ihnen?“
Freut mich, dich kennenzulernen.|Nice to meet you.
Was machst du beruflich?|What do you do for a living?|Was arbeitest du?
Woher kommst du ursprünglich?|Where are you from originally?
Wie war dein Wochenende?|How was your weekend?
Hast du heute Abend schon etwas vor?|Do you already have plans for tonight?|Hast du heute Abend Zeit?
Hast du Lust, einen Kaffee zu trinken?|Do you feel like getting a coffee?
Da kann ich leider nicht.|I’m afraid I can’t then.|Da habe ich keine Zeit.
Wollen wir uns duzen?|Shall we use “du”?|Wollen wir „du“ sagen statt „Sie“?
Das klingt gut!|That sounds good!
Echt? Das wusste ich gar nicht.|Really? I had no idea.
Ich muss leider los.|I have to get going, I’m afraid.|Ich muss jetzt gehen.
Melde dich, wenn du Zeit hast.|Get in touch when you have time.|Schreib mir oder ruf an.
Herzlichen Glückwunsch zum Geburtstag!|Happy birthday!`,
`auf derselben Wellenlänge sein|to be on the same wavelength|sich gut verstehen und ähnlich denken|Wir haben uns sofort verstanden, wir sind auf derselben Wellenlänge.|Wellenlänge|
ins Fettnäpfchen treten|to put your foot in it|etwas Peinliches sagen, ohne es zu wollen|Mit der Frage nach ihrem Ex bin ich ins Fettnäpfchen getreten.|Fettnäpfchen|
die Kirche im Dorf lassen|to not get carried away|nicht übertreiben|Es war nur ein kleiner Streit, lassen wir die Kirche im Dorf.|Kirche|
das Eis brechen|to break the ice|die erste Unsicherheit zwischen Menschen lösen|Mit einem Witz hat sie das Eis gebrochen.|Eis|
Tomaten auf den Augen haben|to be blind to the obvious|etwas nicht sehen, obwohl es direkt vor einem ist|Der Schlüssel liegt vor dir! Hast du Tomaten auf den Augen?|Tomaten|colloquial, teasing`),

T('supermarkt', 'Supermarket', 'Find things, order at the counter, and pay.',
`der Einkaufswagen|shopping trolley, cart|Der Einkaufswagen steht draußen.|The trolley is outside.
die Kasse|checkout, till|Bitte zahlen Sie an der Kasse.|Please pay at the checkout.
die Tüte|bag|Ich nehme noch eine Tüte.|I’ll take a bag as well.
das Pfand|deposit (on bottles)|Auf der Flasche ist Pfand.|There is a deposit on the bottle.
das Angebot|special offer|Der Käse ist heute im Angebot.|The cheese is on offer today.
der Kassenbon|receipt|Ohne Kassenbon geht kein Umtausch.|No exchange without a receipt.
das Regal|shelf|Der Reis steht im Regal links.|The rice is on the shelf on the left.
das Fleisch|meat|Ich esse kein Fleisch.|I don’t eat meat.
das Obst|fruit|Das Obst ist sehr frisch.|The fruit is very fresh.
die Kartoffel|potato|Die Kartoffel ist noch hart.|The potato is still hard.
das Mehl|flour|Für den Kuchen brauche ich Mehl.|I need flour for the cake.
haltbar|keeps, long-life|Die Milch ist bis Freitag haltbar.|The milk keeps until Friday.
frisch|fresh|Das Brot ist ganz frisch.|The bread is really fresh.
wiegen|to weigh|Sie müssen das Obst selbst wiegen.|You have to weigh the fruit yourself.`,
`Entschuldigung, wo finde ich die Eier?|Excuse me, where can I find the eggs?
Haben Sie das auch in Bio?|Do you have an organic version of this?
Ich hätte gern zweihundert Gramm Käse.|I’d like two hundred grams of cheese.|So bestellt man höflich an der Theke.
Darf es sonst noch etwas sein?|Anything else?|Das fragt die Person an der Theke.
Nein danke, das ist alles.|No thanks, that’s all.
Ist da Schweinefleisch drin?|Is there pork in it?
Ich bin allergisch gegen Nüsse.|I’m allergic to nuts.
Kann ich mit Karte zahlen?|Can I pay by card?
Brauchen Sie den Kassenbon?|Do you need the receipt?|Das fragt man dich an der Kasse.
Eine Tüte, bitte.|A bag, please.
Stehen Sie an?|Are you in the queue?|Warten Sie auch hier?
Möchten Sie vor? Sie haben ja nur zwei Sachen.|Would you like to go first? You only have two things.
Wo kann ich die Flaschen zurückgeben?|Where can I return the bottles?|Man bekommt dafür das Pfand zurück.
Ich möchte das gern umtauschen.|I’d like to exchange this.`,
`für einen Apfel und ein Ei|for next to nothing|sehr billig|Das Fahrrad habe ich für einen Apfel und ein Ei bekommen.|Apfel|colloquial
die Katze im Sack kaufen|to buy a pig in a poke|etwas kaufen, ohne es vorher zu prüfen|Probier die Schuhe erst an. Du willst ja nicht die Katze im Sack kaufen.|Katze|
seinen Senf dazugeben|to put your two cents in|ungefragt seine Meinung sagen|Er muss immer seinen Senf dazugeben.|Senf|colloquial
Das ist nicht mein Bier.|That’s not my problem.|Das geht mich nichts an.|Was die Nachbarn machen, ist nicht mein Bier.|Bier|colloquial
Es geht um die Wurst.|It’s now or never.|Jetzt wird es entschieden.|Im letzten Spiel geht es um die Wurst.|Wurst|colloquial`),

T('unterwegs', 'Out and about', 'Trains, directions, cafés and restaurants.',
`die Haltestelle|stop (bus, tram)|Die Haltestelle ist um die Ecke.|The stop is round the corner.
das Gleis|platform, track|Der Zug fährt heute von Gleis drei.|The train leaves from platform three today.
die Verspätung|delay|Der Zug hat Verspätung.|The train is delayed.
die Kreuzung|crossroads, junction|An der Kreuzung gehen Sie links.|Go left at the crossroads.
der Ausgang|exit|Der Ausgang ist dort hinten.|The exit is over there at the back.
die Speisekarte|menu|Können wir die Speisekarte haben?|Can we have the menu?
das Trinkgeld|tip|Das Trinkgeld liegt auf dem Tisch.|The tip is on the table.
der Koffer|suitcase|Mein Koffer ist zu schwer.|My suitcase is too heavy.
bestellen|to order|Wir möchten gern bestellen.|We would like to order.
umsteigen|to change (trains)|Sie müssen in Köln umsteigen.|You have to change in Cologne.
aussteigen|to get off|An der nächsten Station müssen wir aussteigen.|We have to get off at the next station.
links|left|Das Café ist gleich links.|The café is just on the left.
rechts|right|Biegen Sie dann rechts ab.|Then turn right.
besetzt|taken, occupied|Dieser Platz ist leider besetzt.|This seat is taken, I’m afraid.`,
`Wie komme ich zum Bahnhof?|How do I get to the station?
Fährt dieser Bus in die Innenstadt?|Does this bus go to the city centre?
Von welchem Gleis fährt der Zug ab?|Which platform does the train leave from?
Ist dieser Platz noch frei?|Is this seat free?
Einmal nach Hamburg, bitte.|One ticket to Hamburg, please.
Ich glaube, Sie sitzen auf meinem Platz.|I think you’re sitting in my seat.
Könnten Sie mich bitte durchlassen?|Could you let me through, please?
Einen Tisch für zwei Personen, bitte.|A table for two, please.
Ich hätte gern die Tagessuppe.|I’d like the soup of the day.
Was können Sie empfehlen?|What can you recommend?
Zum Mitnehmen, bitte.|To take away, please.|Ich esse es nicht hier.
Die Rechnung, bitte.|The bill, please.
Zusammen oder getrennt?|Together or separately?|So fragt man, ob eine Person alles bezahlt.
Stimmt so.|Keep the change.|Der Rest ist Trinkgeld.`,
`auf dem Holzweg sein|to be on the wrong track|sich irren|Wenn du glaubst, das klappt, bist du auf dem Holzweg.|Holzweg|
schwarzfahren|to ride without a ticket|ohne Fahrkarte mit Bus oder Bahn fahren|Wer schwarzfährt, zahlt eine Strafe.|schwarzfährt|
einen Bärenhunger haben|to be starving|sehr großen Hunger haben|Nach der Wanderung hatten alle einen Bärenhunger.|Bärenhunger|colloquial
aus allen Wolken fallen|to be completely taken aback|sehr überrascht sein, meist unangenehm|Als er den Preis hörte, fiel er aus allen Wolken.|Wolken|`),

T('amt', 'Offices and your flat', 'Registration, forms, rent and repairs.',
`das Amt|public office|Das Amt ist heute geschlossen.|The office is closed today.
das Formular|form|Bitte füllen Sie das Formular aus.|Please fill in the form.
die Unterschrift|signature|Hier fehlt noch eine Unterschrift.|A signature is still missing here.
der Antrag|application, request|Der Antrag liegt schon beim Amt.|The application is already at the office.
die Anmeldung|registration|Für die Anmeldung brauchen Sie einen Ausweis.|You need ID for the registration.
der Vertrag|contract|Lies den Vertrag genau.|Read the contract carefully.
die Miete|rent|Die Miete ist sehr hoch.|The rent is very high.
die Kaution|deposit (for a flat)|Die Kaution bekommen Sie später zurück.|You get the deposit back later.
der Vermieter|landlord|Mein Vermieter wohnt im selben Haus.|My landlord lives in the same building.
die Heizung|heating|Die Heizung ist kaputt.|The heating is broken.
der Strom|electricity|Der Strom ist gerade weg.|The power is out right now.
die Frist|deadline|Die Frist endet am Montag.|The deadline is on Monday.
unterschreiben|to sign|Bitte unterschreiben Sie hier.|Please sign here.
kündigen|to cancel, to give notice|Ich möchte meinen Vertrag kündigen.|I would like to cancel my contract.`,
`Ich möchte einen Termin vereinbaren.|I’d like to make an appointment.
Ich möchte mich anmelden.|I’d like to register.|Das sagt man zum Beispiel im Bürgeramt nach dem Umzug.
Welche Unterlagen brauche ich?|Which documents do I need?|Welche Papiere brauche ich?
Können Sie mir beim Ausfüllen helfen?|Can you help me fill this in?
Wo muss ich unterschreiben?|Where do I have to sign?
Wie lange dauert die Bearbeitung?|How long does processing take?|Wann ist mein Antrag fertig?
Bekomme ich eine Bestätigung?|Will I get a confirmation?
Ich habe einen Brief bekommen und verstehe ihn nicht.|I’ve received a letter and don’t understand it.
Ist die Wohnung noch frei?|Is the flat still available?
Sind die Nebenkosten inklusive?|Are the extra costs included?|Nebenkosten sind zum Beispiel Wasser und Heizung.
Wann kann ich die Wohnung besichtigen?|When can I view the flat?|Wann kann ich sie ansehen?
Die Heizung funktioniert nicht.|The heating isn’t working.
Können Sie bitte jemanden vorbeischicken?|Could you please send someone round?
Bitte leiser, es ist schon nach zehn.|Quieter, please, it’s already past ten.`,
`etwas auf die lange Bank schieben|to put something off|etwas immer wieder verschieben|Schieb die Steuererklärung nicht auf die lange Bank.|Bank|
etwas schwarz auf weiß haben|to have something in writing|etwas schriftlich haben|Die Zusage habe ich jetzt schwarz auf weiß.|weiß|
von Pontius zu Pilatus laufen|to be sent from pillar to post|von einer Stelle zur nächsten geschickt werden|Für diesen Stempel bin ich von Pontius zu Pilatus gelaufen.|Pontius|
Die Sache hat einen Haken.|There’s a catch.|Es gibt dabei ein verstecktes Problem.|So eine billige Wohnung? Die Sache hat einen Haken.|Haken|`),

T('praesentation', 'Presentations', 'Open, guide people through your slides, and handle questions.',
`der Vortrag|talk, presentation|Der Vortrag dauert zwanzig Minuten.|The talk takes twenty minutes.
die Folie|slide|Auf dieser Folie sehen Sie drei Beispiele.|On this slide you see three examples.
das Thema|topic|Das Thema ist sehr aktuell.|The topic is very current.
die Gliederung|outline|Die Gliederung hat vier Punkte.|The outline has four points.
das Beispiel|example|Ich zeige Ihnen ein Beispiel.|I will show you an example.
das Ergebnis|result|Das Ergebnis hat uns überrascht.|The result surprised us.
das Diagramm|chart, diagram|Das Diagramm zeigt die letzten fünf Jahre.|The chart shows the last five years.
die Quelle|source|Die Quelle steht unten rechts.|The source is at the bottom right.
die Zusammenfassung|summary|Zum Schluss folgt eine Zusammenfassung.|A summary follows at the end.
der Überblick|overview|Zuerst gebe ich einen Überblick.|First I will give an overview.
zeigen|to show|Die Zahlen zeigen einen klaren Trend.|The numbers show a clear trend.
vergleichen|to compare|Wir vergleichen zwei Modelle.|We are comparing two models.
deutlich|clear, clearly|Der Unterschied ist deutlich.|The difference is clear.
wesentlich|essential|Drei Punkte sind wesentlich.|Three points are essential.`,
`Guten Tag und herzlich willkommen zu meinem Vortrag.|Hello and welcome to my presentation.
Mein Name ist …, und ich spreche heute über …|My name is …, and today I will talk about …
Mein Vortrag besteht aus drei Teilen.|My presentation has three parts.
Fragen können Sie gern am Ende stellen.|Feel free to ask questions at the end.
Ich beginne mit einem kurzen Überblick.|I’ll begin with a short overview.
Damit komme ich zum nächsten Punkt.|That brings me to the next point.|So wechselt man zum nächsten Thema.
Wie Sie auf dieser Folie sehen, steigt die Kurve.|As you can see on this slide, the curve is rising.
Ich möchte das an einem Beispiel zeigen.|I’d like to illustrate this with an example.
Besonders wichtig ist dieser Punkt.|This point is especially important.
Zusammenfassend lässt sich sagen, dass …|In summary, it can be said that …|So beginnt man das Fazit.
Vielen Dank für Ihre Aufmerksamkeit.|Thank you for your attention.|Das sagt man am Ende.
Das ist eine gute Frage.|That’s a good question.
Darauf komme ich später noch zurück.|I’ll come back to that later.
Das kann ich im Moment nicht genau sagen.|I can’t say exactly right now.|Eine ehrliche Antwort, wenn man etwas nicht weiß.
Habe ich Ihre Frage damit beantwortet?|Does that answer your question?`,
`etwas auf den Punkt bringen|to get to the heart of it|das Wichtigste kurz und klar sagen|Dein letzter Satz bringt es auf den Punkt.|Punkt|
den roten Faden verlieren|to lose the thread|nicht mehr wissen, was man sagen wollte|Bei der Zwischenfrage habe ich den roten Faden verloren.|Faden|
Lampenfieber haben|to have stage fright|vor einem Auftritt nervös sein|Vor jedem Vortrag habe ich Lampenfieber.|Lampenfieber|
kein Blatt vor den Mund nehmen|to not mince your words|offen und direkt sagen, was man denkt|In der Diskussion nahm sie kein Blatt vor den Mund.|Blatt|
frei von der Leber weg sprechen|to speak frankly|offen sprechen, ohne lange zu überlegen|Sprich einfach frei von der Leber weg.|Leber|colloquial`),

T('uni', 'University and school', 'Lectures, group work, deadlines and exams.',
`die Vorlesung|lecture|Die Vorlesung fällt heute aus.|The lecture is cancelled today.
die Prüfung|exam|Die Prüfung ist nächste Woche.|The exam is next week.
die Note|mark, grade|Welche Note hast du bekommen?|What mark did you get?
die Hausaufgabe|homework|Die Hausaufgabe war schwierig.|The homework was difficult.
die Abgabe|submission, hand-in|Die Abgabe ist am Freitag.|The hand-in is on Friday.
das Semester|semester, term|Das Semester beginnt im Oktober.|The semester starts in October.
der Stundenplan|timetable|Mein Stundenplan ist ziemlich voll.|My timetable is pretty full.
die Bibliothek|library|Ich lerne oft in der Bibliothek.|I often study in the library.
das Fach|subject|Mathe ist mein liebstes Fach.|Maths is my favourite subject.
der Lehrer|teacher|Der Lehrer erklärt die Aufgabe.|The teacher is explaining the task.
lernen|to learn, to study|Ich lerne heute für die Prüfung.|I am studying for the exam today.
bestehen|to pass (an exam)|Ich möchte die Prüfung bestehen.|I want to pass the exam.
abgeben|to hand in|Wann müssen wir das abgeben?|When do we have to hand this in?
schwierig|difficult|Die letzte Frage war schwierig.|The last question was difficult.`,
`Darf ich kurz etwas fragen?|May I quickly ask something?
Könnten Sie das bitte noch einmal erklären?|Could you explain that once more, please?
Bis wann müssen wir das abgeben?|When do we have to hand it in by?
Ist die Anwesenheit Pflicht?|Is attendance compulsory?|Muss man immer da sein?
Wollen wir eine Lerngruppe bilden?|Shall we form a study group?
Wie teilen wir die Arbeit auf?|How shall we split the work?|Wer macht was?
Ich übernehme den ersten Teil.|I’ll take the first part.|Den ersten Teil mache ich.
Kannst du mir deine Notizen schicken?|Can you send me your notes?
Könnte ich eine Verlängerung bekommen?|Could I get an extension?|Darf ich später abgeben?
Wann haben Sie Sprechstunde?|When are your office hours?
Kommt das in der Prüfung dran?|Will that be in the exam?
Ich bin durch die Prüfung gefallen.|I failed the exam.|Ich habe die Prüfung nicht bestanden.
Ich habe endlich bestanden!|I finally passed!
Viel Erfolg bei der Prüfung!|Good luck in the exam!`,
`die Schulbank drücken|to go to school|zur Schule gehen, lernen|Mit vierzig drückt er noch einmal die Schulbank.|Schulbank|
etwas aus dem Effeff können|to know something inside out|etwas sehr gut können|Die Formeln kann sie aus dem Effeff.|Effeff|colloquial
sich etwas hinter die Ohren schreiben|to take a lesson to heart|sich etwas gut merken|Schreib dir das hinter die Ohren!|Ohren|stern
auf den letzten Drücker|at the last minute|ganz kurz vor dem Ende der Frist|Ich habe die Arbeit auf den letzten Drücker abgegeben.|Drücker|colloquial
eine Eselsbrücke|a memory trick|ein Trick, mit dem man sich etwas merkt|Für die Planeten gibt es eine gute Eselsbrücke.|Eselsbrücke|`),

T('arbeit', 'At work', 'Meetings, emails, calls and days off.',
`der Kollege|colleague|Mein Kollege ist heute krank.|My colleague is ill today.
die Besprechung|meeting|Die Besprechung beginnt um zehn.|The meeting starts at ten.
die Aufgabe|task|Diese Aufgabe hat Zeit bis morgen.|This task can wait until tomorrow.
das Gehalt|salary|Das Gehalt kommt am Monatsende.|The salary arrives at the end of the month.
die Bewerbung|job application|Ihre Bewerbung hat uns gefallen.|We liked your application.
das Vorstellungsgespräch|job interview|Morgen habe ich ein Vorstellungsgespräch.|I have a job interview tomorrow.
die Erfahrung|experience|Sie hat viel Erfahrung.|She has a lot of experience.
der Feierabend|end of the working day|Um fünf ist Feierabend.|Work finishes at five.
die Pause|break|Wir machen jetzt eine Pause.|We are taking a break now.
der Anhang|attachment|Die Datei ist im Anhang.|The file is attached.
besprechen|to discuss|Wir müssen den Plan besprechen.|We need to discuss the plan.
verschieben|to postpone|Können wir den Termin verschieben?|Can we postpone the appointment?
erledigen|to get done|Das kann ich heute noch erledigen.|I can still get that done today.
dringend|urgent|Die E-Mail ist dringend.|The email is urgent.`,
`Haben Sie einen Moment Zeit?|Do you have a moment?
Können wir den Termin verschieben?|Can we move the appointment?
Ich kümmere mich darum.|I’ll take care of it.|Das mache ich.
Bis wann brauchen Sie das?|When do you need it by?
Ich melde mich morgen bei Ihnen.|I’ll get back to you tomorrow.
Ich bin da ganz Ihrer Meinung.|I completely agree with you.
Das sehe ich etwas anders.|I see that a bit differently.|So widerspricht man höflich.
Darf ich kurz unterbrechen?|May I interrupt for a moment?
Ich bin heute im Homeoffice.|I’m working from home today.|Ich arbeite heute zu Hause.
Ich muss mich leider krankmelden.|I’m afraid I have to call in sick.
Ich würde gern nächste Woche Urlaub nehmen.|I’d like to take next week off.
Im Anhang finden Sie die Unterlagen.|Please find the documents attached.|Ein typischer Satz in E-Mails.
Könnten Sie mir bitte Bescheid geben?|Could you please let me know?|Sagen Sie es mir bitte.
Mit freundlichen Grüßen|Kind regards|So endet eine formelle E-Mail.`,
`alle Hände voll zu tun haben|to have your hands full|sehr viel Arbeit haben|Vor Weihnachten haben wir alle Hände voll zu tun.|Hände|
unter Dach und Fach sein|to be signed and sealed|erfolgreich abgeschlossen sein|Der Vertrag ist endlich unter Dach und Fach.|Fach|
am selben Strang ziehen|to pull together|gemeinsam das gleiche Ziel verfolgen|Das klappt nur, wenn alle am selben Strang ziehen.|Strang|
ins kalte Wasser geworfen werden|to be thrown in at the deep end|ohne Vorbereitung etwas Neues tun müssen|Am ersten Tag wurde ich gleich ins kalte Wasser geworfen.|Wasser|
blaumachen|to skive off, play hooky|ohne guten Grund nicht zur Arbeit oder Schule gehen|Am Freitag hat er einfach blaugemacht.|blaugemacht|colloquial`),

T('technik', 'Tech and IT', 'Talk about code, bugs, data and releases.',
`der Rechner|computer|Mein Rechner startet nicht mehr.|My computer won’t start any more.
die Datei|file|Die Datei lässt sich nicht öffnen.|The file won’t open.
der Fehler|error, bug|Der Fehler tritt nur manchmal auf.|The error only occurs sometimes.
die Datenbank|database|Die Datenbank ist sehr groß.|The database is very large.
das Passwort|password|Ich habe mein Passwort vergessen.|I have forgotten my password.
der Bildschirm|screen|Der Bildschirm bleibt schwarz.|The screen stays black.
die Schnittstelle|interface, API|Die Schnittstelle liefert keine Daten.|The API is not returning any data.
die Anforderung|requirement|Diese Anforderung ist neu.|This requirement is new.
der Entwickler|developer|Der Entwickler prüft den Code.|The developer is checking the code.
das Netzwerk|network|Das Netzwerk ist heute langsam.|The network is slow today.
speichern|to save|Vergiss nicht, die Datei zu speichern.|Don’t forget to save the file.
löschen|to delete|Man kann die alten Daten löschen.|You can delete the old data.
herunterladen|to download|Sie können die App kostenlos herunterladen.|You can download the app for free.
verfügbar|available|Das Update ist jetzt verfügbar.|The update is available now.`,
`Bei mir funktioniert es.|It works on my machine.|Auf meinem Rechner geht es.
Hast du es schon mit einem Neustart versucht?|Have you tried restarting it?
Ich kann den Fehler nicht reproduzieren.|I can’t reproduce the bug.|Bei mir kommt der Fehler nicht.
Woran arbeitest du gerade?|What are you working on right now?
Ich komme hier nicht weiter.|I’m stuck here.|Ich weiß nicht, was ich als Nächstes tun soll.
Kannst du kurz über meinen Code schauen?|Can you take a quick look at my code?
Das müssen wir noch testen.|We still have to test that.
Der Server ist gerade nicht erreichbar.|The server can’t be reached right now.
Wir spielen das Update heute Abend ein.|We’ll roll out the update tonight.|Wir installieren es heute Abend.
Hast du die Daten gesichert?|Have you backed up the data?
Das Modell liefert schlechte Ergebnisse.|The model produces poor results.
Wir brauchen mehr Trainingsdaten.|We need more training data.
Wie aufwendig wäre das?|How much work would that be?|Wie viel Arbeit ist das?
Können Sie bitte Ihren Bildschirm teilen?|Could you share your screen, please?`,
`den Wurm drin haben|to have something wrong with it|nicht richtig funktionieren, ohne dass man weiß, warum|In diesem Programm ist der Wurm drin.|Wurm|colloquial
das Rad neu erfinden|to reinvent the wheel|etwas entwickeln, das es schon gibt|Nimm eine fertige Bibliothek, wir müssen das Rad nicht neu erfinden.|Rad|
auf Herz und Nieren prüfen|to test thoroughly|sehr gründlich prüfen|Vor dem Start wird die App auf Herz und Nieren geprüft.|Nieren|
den Stecker ziehen|to pull the plug|etwas endgültig beenden|Das Projekt war zu teuer, also hat man den Stecker gezogen.|Stecker|
die Nadel im Heuhaufen suchen|to look for a needle in a haystack|etwas suchen, das kaum zu finden ist|In so viel Code sucht man die Nadel im Heuhaufen.|Nadel|`),

T('arzt', 'Doctor and pharmacy', 'Describe what is wrong and understand the answer.',
`der Schmerz|pain|Der Schmerz kommt und geht.|The pain comes and goes.
der Kopf|head|Mir tut der Kopf weh.|My head hurts.
der Bauch|stomach, belly|Mein Bauch tut seit gestern weh.|My stomach has been hurting since yesterday.
der Rücken|back|Mein Rücken tut beim Sitzen weh.|My back hurts when I sit.
der Hals|throat, neck|Mein Hals ist ganz rot.|My throat is really red.
das Fieber|fever|Das Kind hat hohes Fieber.|The child has a high fever.
der Husten|cough|Der Husten wird nachts schlimmer.|The cough gets worse at night.
die Erkältung|cold|Meine Erkältung ist fast weg.|My cold is almost gone.
das Rezept|prescription, recipe|Für dieses Mittel brauchen Sie ein Rezept.|You need a prescription for this medicine.
die Apotheke|pharmacy|Die Apotheke hat bis acht geöffnet.|The pharmacy is open until eight.
die Tablette|tablet, pill|Nehmen Sie die Tablette nach dem Essen.|Take the tablet after eating.
die Krankenkasse|health insurance company|Das zahlt die Krankenkasse.|The health insurance pays for that.
untersuchen|to examine|Ich möchte Sie kurz untersuchen.|I would like to examine you briefly.
schwindelig|dizzy|Mir ist seit heute Morgen schwindelig.|I have been feeling dizzy since this morning.`,
`Ich hätte gern einen Termin, es ist dringend.|I’d like an appointment, it’s urgent.
Mir geht es nicht gut.|I’m not feeling well.
Hier tut es weh.|It hurts here.
Seit wann haben Sie die Beschwerden?|How long have you had the symptoms?|Seit wann tut es weh?
Seit drei Tagen.|For three days.
Mir ist schlecht.|I feel sick.|Ich glaube, ich muss mich übergeben.
Ich bekomme schlecht Luft.|I’m having trouble breathing.|Das ist ein Notfall. Der Notruf ist 112.
Rufen Sie bitte einen Krankenwagen!|Please call an ambulance!|Der Notruf ist 112.
Ich bin allergisch gegen Penicillin.|I’m allergic to penicillin.
Ich nehme regelmäßig Medikamente.|I take medication regularly.
Ich bin schwanger.|I’m pregnant.|Ich bekomme ein Kind.
Wie oft muss ich das nehmen?|How often do I have to take this?
Gibt es Nebenwirkungen?|Are there side effects?
Ich brauche eine Krankschreibung.|I need a sick note.|Ein Papier vom Arzt für die Arbeit oder die Schule.
Gute Besserung!|Get well soon!`,
`einen Frosch im Hals haben|to have a frog in your throat|heiser sein und schlecht sprechen können|Entschuldigung, ich habe einen Frosch im Hals.|Frosch|
sich den Kopf zerbrechen|to rack your brains|sehr lange über etwas nachdenken|Ich zerbreche mir den Kopf über diese Entscheidung.|Kopf|
wieder auf den Beinen sein|to be back on your feet|nach einer Krankheit wieder gesund sein|Nach einer Woche war sie wieder auf den Beinen.|Beinen|
die Nase voll haben|to be fed up|genug von etwas haben|Ich habe die Nase voll von diesem Regen.|Nase|colloquial`),

T('medizin', 'Working in medicine', 'For hospital, care and study: talking with patients and colleagues.',
`der Patient|patient|Der Patient ist wach und ansprechbar.|The patient is awake and responsive.
die Pflege|nursing, care|Sie arbeitet seit Jahren in der Pflege.|She has worked in nursing for years.
der Befund|findings, test result|Der Befund liegt noch nicht vor.|The findings are not available yet.
die Diagnose|diagnosis|Die Diagnose steht noch nicht fest.|The diagnosis is not certain yet.
die Behandlung|treatment|Die Behandlung dauert sechs Wochen.|The treatment takes six weeks.
der Blutdruck|blood pressure|Ihr Blutdruck ist etwas zu hoch.|Your blood pressure is a little too high.
die Spritze|injection, syringe|Die Spritze tut nur kurz weh.|The injection only hurts for a moment.
die Wunde|wound|Die Wunde heilt gut.|The wound is healing well.
der Verband|bandage, dressing|Der Verband muss täglich gewechselt werden.|The dressing has to be changed daily.
die Entzündung|inflammation|Die Entzündung geht langsam zurück.|The inflammation is slowly going down.
der Notfall|emergency|Rufen Sie im Notfall diese Nummer an.|Call this number in an emergency.
die Aufnahme|admission (to hospital)|Die Aufnahme ist im Erdgeschoss.|Admissions is on the ground floor.
operieren|to operate on|Wir müssen das Knie operieren.|We have to operate on the knee.
nüchtern|with an empty stomach, sober|Bitte kommen Sie nüchtern zur Untersuchung.|Please come to the examination with an empty stomach.`,
`Was führt Sie zu uns?|What brings you here?|Warum sind Sie gekommen?
Wo genau haben Sie Schmerzen?|Where exactly does it hurt?
Wie stark sind die Schmerzen von null bis zehn?|How strong is the pain from zero to ten?
Strahlen die Schmerzen aus?|Does the pain spread?|Gehen die Schmerzen auch in andere Körperteile?
Haben Sie Vorerkrankungen?|Do you have any pre-existing conditions?|Hatten Sie schon andere Krankheiten?
Nehmen Sie regelmäßig Medikamente ein?|Do you take any medication regularly?
Sind Allergien bekannt?|Any known allergies?|Haben Sie Allergien?
Machen Sie bitte den Oberkörper frei.|Please undress from the waist up.
Atmen Sie tief ein und wieder aus.|Breathe in deeply and out again.
Ich nehme Ihnen jetzt Blut ab.|I’m going to take some blood now.
Das kann kurz wehtun.|This may hurt for a moment.
Haben Sie noch Fragen?|Do you have any other questions?
Der Patient klagt über Kopfschmerzen.|The patient complains of a headache.|So sagt man es bei der Übergabe.
Wir müssen noch die Blutwerte abwarten.|We still have to wait for the blood results.
Sie können morgen entlassen werden.|You can be discharged tomorrow.|Morgen dürfen Sie nach Hause.`,
`jemandem auf den Zahn fühlen|to grill someone, sound someone out|jemanden kritisch prüfen|Im Gespräch hat man ihm auf den Zahn gefühlt.|Zahn|
eine bittere Pille schlucken|to swallow a bitter pill|etwas Unangenehmes akzeptieren müssen|Die Absage war eine bittere Pille.|Pille|
Das geht an die Nieren.|That really gets to you.|Das belastet einen sehr.|Die Nachricht ging allen an die Nieren.|Nieren|
den Finger in die Wunde legen|to touch a sore spot|offen auf ein unangenehmes Problem hinweisen|Mit dieser Frage legt sie den Finger in die Wunde.|Wunde|`),

T('gym', 'Gym', 'Share machines, ask for a spot, and talk training.',
`das Training|training, workout|Das Training war heute hart.|The workout was hard today.
der Muskel|muscle|Dieser Muskel ist noch müde.|This muscle is still tired.
der Muskelkater|sore muscles|Seit gestern habe ich Muskelkater.|I have had sore muscles since yesterday.
die Hantel|dumbbell, barbell|Die Hantel ist mir zu schwer.|The dumbbell is too heavy for me.
das Gewicht|weight|Leg das Gewicht bitte zurück.|Please put the weight back.
die Wiederholung|repetition, rep|Noch eine Wiederholung, dann Pause.|One more rep, then a break.
der Satz|set, sentence|Ich mache noch einen Satz.|I am doing one more set.
die Übung|exercise|Die Übung ist gut für den Rücken.|The exercise is good for the back.
das Handtuch|towel|Bitte legen Sie ein Handtuch auf das Gerät.|Please put a towel on the machine.
das Gerät|machine, device|Dieses Gerät ist gerade frei.|This machine is free right now.
die Umkleide|changing room|Die Umkleide ist im Keller.|The changing room is in the basement.
der Trainer|coach, trainer|Der Trainer zeigt mir die Übung.|The coach is showing me the exercise.
aufwärmen|to warm up|Vor dem Training muss man sich aufwärmen.|You have to warm up before training.
dehnen|to stretch|Nach dem Laufen dehne ich die Beine.|I stretch my legs after running.`,
`Ist das Gerät noch frei?|Is this machine free?
Wie viele Sätze hast du noch?|How many sets do you have left?
Können wir uns abwechseln?|Can we take turns?|Erst du, dann ich.
Kannst du mir kurz Hilfestellung geben?|Can you spot me for a moment?|Kannst du aufpassen und helfen, wenn es zu schwer wird?
Brauchst du die Bank noch?|Do you still need the bench?
Ich bin gleich fertig.|I’m nearly done.
Mache ich die Übung so richtig?|Am I doing this exercise right?
Halt den Rücken gerade.|Keep your back straight.
Wie oft trainierst du pro Woche?|How often do you train per week?
Heute sind die Beine dran.|It’s leg day.|Heute trainiere ich die Beine.
Ich möchte Muskeln aufbauen.|I want to build muscle.
Ich würde gern ein Probetraining machen.|I’d like to do a trial session.
Wie kann ich den Vertrag kündigen?|How can I cancel the contract?
Räum bitte die Hanteln wieder weg.|Please put the dumbbells away.
Komm, einer geht noch!|Come on, one more!|So motiviert man jemanden beim Training.`,
`am Ball bleiben|to stick with it|nicht aufgeben, weitermachen|Bleib am Ball, dann siehst du bald Fortschritte.|Ball|
den inneren Schweinehund überwinden|to overcome your weaker self|sich trotz Faulheit zu etwas zwingen|Heute habe ich den inneren Schweinehund überwunden und war joggen.|Schweinehund|colloquial
Übung macht den Meister.|Practice makes perfect.|Wer viel übt, wird gut.|Beim ersten Mal klappt es selten. Übung macht den Meister.|Meister|proverb
ohne Fleiß kein Preis|no pain, no gain|Nur wer sich anstrengt, erreicht etwas.|Steh auf und trainiere weiter: ohne Fleiß kein Preis!|Fleiß|proverb
die Zähne zusammenbeißen|to grit your teeth|etwas Schweres tapfer aushalten|Noch zehn Sekunden, beiß die Zähne zusammen!|Zähne|`),
T('anime', 'Heard in anime', 'Big feelings, threats and insults. Good to understand, but not for the office.',
`die Unverfrorenheit|impudence, nerve|Wo ist deine übliche Unverfrorenheit geblieben?|What happened to your usual nerve?
der Schwur|oath|Er hat seinen Schwur gebrochen.|He broke his oath.
der Makel|flaw|Der Plan hat nur einen kleinen Makel.|The plan has only one small flaw.
die Zuneigung|affection|War das ein Ausdruck ihrer Zuneigung?|Was that an expression of her affection?
eigensinnig|stubborn, headstrong|Sie ist klug, aber sehr eigensinnig.|She is clever but very headstrong.
unerschütterlich|unshakeable|Ihr Glaube an ihn ist unerschütterlich.|Her faith in him is unshakeable.
wohlauf|safe and well|Zum Glück sind alle wohlauf.|Luckily everyone is safe and well.
stattlich|fine, imposing|Vor dem Tor stand ein stattlicher Mann.|An imposing man stood at the gate.
empfinden|to feel|Was empfindest du für ihn?|What do you feel for him?
abnippeln|to croak, to die|Der alte Motor ist endgültig abgenippelt.|The old engine has finally died.`,
`Wie willst du dafür aufkommen?|How are you going to pay for that?|Wie willst du den Schaden bezahlen?
Wo ist deine übliche Unverfrorenheit geblieben?|What happened to your usual nerve?|Sonst bist du doch immer so frech.
Stirb mir nicht weg, du Narr!|Don’t you die on me, you fool!|Bleib am Leben!|dramatic
Hier, brav aufessen!|Here, be good and eat it all up!|Iss alles auf.|as to a child
Na los, komm schon!|Go on, come on!|Beeil dich! Trau dich!|colloquial
Halt mal!|Hold this for a second!|Halt das bitte kurz fest.|colloquial; it can also mean „Wait!“
Was laberst du denn da?|What are you babbling about?|Was redest du für einen Unsinn?|rude
der Ordensführer|the leader of the order|der Anführer eines Ordens, zum Beispiel von Rittern
Beinahe wäre ich diesem Vollhorst auch noch gefolgt.|I almost followed that complete idiot, too.|Fast wäre ich mit diesem Dummkopf gegangen.|rude
Unsinn, du wärst definitiv vor mir abgenippelt.|Nonsense, you’d definitely have croaked before me.|Quatsch, du wärst sicher vor mir gestorben.|colloquial, disrespectful
Du Flitzpiepe!|You twit!|Du Dummkopf!|a silly, fairly harmless insult
Bitte lasst mich mit euch ein ordentliches Leben führen.|Please let me lead a decent life with you.|Ich möchte bei euch bleiben und anständig leben.
Ich bin ja so froh, dass du wohlauf bist!|I’m so glad you’re safe and well!|Zum Glück geht es dir gut!
Aus dir ist ja ein richtig stattlicher Mann geworden!|You’ve grown into such a fine man!|Du bist ja groß und stark geworden!|old-fashioned, friendly
Du Depp! Das ist mein Text!|You idiot! That’s my line!|Das wollte ich doch sagen!|rude, or teasing among friends
Danke, dass ihr euch heute alle hier für mein Bürschchen zusammengefunden habt.|Thank you all for gathering here today for my little lad.|Danke, dass ihr heute alle für meinen Jungen gekommen seid.
Wie lange wollen Sie denn noch den Donnerbalken quälen?|How much longer are you going to hog the throne?|Wie lange sitzen Sie noch auf der Toilette?|crude, joking; a Donnerbalken is a beam over a pit, used as a toilet by soldiers
Aber selbst ich weiß, dass man nicht ändern kann, wie ein anderer Mensch empfindet.|But even I know that you can’t change how another person feels.|Die Gefühle anderer kann man nicht ändern.
Deshalb sollst du bitte Zeugin meines unerschütterlichen Schwurs werden!|So please be a witness to my unshakeable oath!|Du sollst hören, was ich fest verspreche.|solemn; „Zeugin“ is said to a woman, „Zeuge“ to a man
Wir werden die gesamte Menschheit ausbessern, damit auch ja nie wieder ein Makel auftritt.|We will mend all of humanity, so that no flaw ever appears again.|Wir machen alle Menschen fehlerfrei.|a villain’s words; you normally mend things (ausbessern), not people
Ich werde eben jetzt den König der Magier überflügeln.|I am going to surpass the king of the mages right now.|Ich werde jetzt besser als der beste Magier.|dramatic`,
`hopsgehen|to bite the dust, to get lost|sterben, auch: verloren gehen oder kaputtgehen|Dieses Mal gehe ich hops.|hops|very colloquial; „hops“ stands at the end: ich gehe hops
sein Leben aushauchen|to breathe one’s last|sterben|Wird ihnen nicht geholfen, hauchen sie schon bald ihr Leben aus!|Leben|literary
keine Mühen scheuen|to spare no effort|alles tun, auch wenn es sehr anstrengend ist|Ich habe keine Mühen gescheut, dich zu retten, und dann finde ich dich hier so vor?|Mühen|
etwas gebacken bekommen|to get something done|etwas schaffen|Ich mag Leute wie euch, die ihr Leben nicht selbst gebacken bekommen, nicht.|gebacken|colloquial, mostly with „nicht“
jemanden nicht ausstehen können|to be unable to stand someone|jemanden überhaupt nicht mögen|Ich kann den Vogel nicht ausstehen.|ausstehen|colloquial; „Vogel“ means an odd person here
mit jeder Faser seines Körpers|with every fibre of one’s being|ganz und gar, mit aller Kraft|Hat sie sich nicht immer mit jeder Faser ihres Körpers gegen mich gesträubt?|Faser|emphatic
jemandem zu hoch sein|to be over someone’s head|zu schwierig sein, um es zu verstehen|War ihre eigensinnige Art etwa ein Ausdruck ihrer Zuneigung? Mann, das ist mir zu hoch.|hoch|colloquial
eine Wucht sein|to be amazing|großartig sein|Du bist wirklich eine Wucht.|Wucht|colloquial, a little old-fashioned
ausgedient haben|to have had its day|nicht mehr gebraucht werden|Julius hat für mich ausgedient.|ausgedient|cold when said about a person
Die Zeit ist reif.|The time has come.|Jetzt ist der richtige Moment.|Worauf warten wir noch? Die Zeit ist reif.|reif|`)
];
})();
