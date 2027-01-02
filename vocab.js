/* Seed vocabulary: Italian, German, German plural (when useful). */
window.VOCABULARY_UPDATED_AT = "2027-01-02";
window.VOCABULARY_UPDATED_LESSON = 43;
window.VOCABULARY = [];
const addWords = (category, rows) => {
  for (const [it, de, plural = ""] of rows) {
    window.VOCABULARY.push({ id: `w${String(window.VOCABULARY.length + 1).padStart(3, "0")}`, it, de, plural, category });
  }
};

addWords("Essenziali", [
  ["ciao", "Hallo"], ["buongiorno", "Guten Morgen"], ["buonasera", "Guten Abend"], ["buonanotte", "Gute Nacht"],
  ["arrivederci", "Auf Wiedersehen"], ["per favore", "bitte"], ["grazie", "danke"], ["prego", "gern geschehen"],
  ["scusa", "Entschuldigung"], ["sì", "ja"], ["no", "nein"], ["come stai?", "Wie geht es dir?"]
]);
addWords("Casa", [
  ["la casa", "das Haus", "die Häuser"], ["l'appartamento", "die Wohnung", "die Wohnungen"], ["la stanza", "das Zimmer", "die Zimmer"],
  ["la cucina", "die Küche", "die Küchen"], ["il bagno", "das Badezimmer", "die Badezimmer"], ["la camera da letto", "das Schlafzimmer", "die Schlafzimmer"],
  ["la porta", "die Tür", "die Türen"], ["la finestra", "das Fenster", "die Fenster"], ["il tavolo", "der Tisch", "die Tische"],
  ["la sedia", "der Stuhl", "die Stühle"], ["il letto", "das Bett", "die Betten"], ["la chiave", "der Schlüssel", "die Schlüssel"],
  ["la luce", "das Licht", "die Lichter"], ["il frigorifero", "der Kühlschrank", "die Kühlschränke"], ["il divano", "das Sofa", "die Sofas"]
]);
addWords("Cibo", [
  ["il pane", "das Brot", "die Brote"], ["l'acqua", "das Wasser"], ["il caffè", "der Kaffee", "die Kaffees"], ["il tè", "der Tee", "die Tees"],
  ["il latte", "die Milch"], ["la mela", "der Apfel", "die Äpfel"], ["la banana", "die Banane", "die Bananen"], ["l'arancia", "die Orange", "die Orangen"],
  ["la verdura", "das Gemüse"], ["la patata", "die Kartoffel", "die Kartoffeln"], ["il pomodoro", "die Tomate", "die Tomaten"], ["il formaggio", "der Käse"],
  ["la carne", "das Fleisch"], ["il pesce", "der Fisch", "die Fische"], ["il riso", "der Reis"], ["l'uovo", "das Ei", "die Eier"],
  ["la colazione", "das Frühstück", "die Frühstücke"], ["il pranzo", "das Mittagessen", "die Mittagessen"], ["la cena", "das Abendessen", "die Abendessen"],
  ["il conto, per favore", "Die Rechnung, bitte"]
]);
addWords("Persone", [
  ["la persona", "die Person", "die Personen"], ["l'uomo", "der Mann", "die Männer"], ["la donna", "die Frau", "die Frauen"],
  ["il bambino", "das Kind", "die Kinder"], ["la famiglia", "die Familie", "die Familien"], ["il padre", "der Vater", "die Väter"],
  ["la madre", "die Mutter", "die Mütter"], ["il fratello", "der Bruder", "die Brüder"], ["la sorella", "die Schwester", "die Schwestern"],
  ["l'amico", "der Freund", "die Freunde"], ["l'amica", "die Freundin", "die Freundinnen"], ["il vicino", "der Nachbar", "die Nachbarn"],
  ["il nome", "der Name", "die Namen"], ["il lavoro", "der Beruf", "die Berufe"]
]);
addWords("Viaggi", [
  ["la macchina", "das Auto", "die Autos"], ["il treno", "der Zug", "die Züge"], ["l'autobus", "der Bus", "die Busse"],
  ["la bicicletta", "das Fahrrad", "die Fahrräder"], ["l'aereo", "das Flugzeug", "die Flugzeuge"], ["la stazione", "der Bahnhof", "die Bahnhöfe"],
  ["l'aeroporto", "der Flughafen", "die Flughäfen"], ["il biglietto", "die Fahrkarte", "die Fahrkarten"], ["il viaggio", "die Reise", "die Reisen"],
  ["la valigia", "der Koffer", "die Koffer"], ["la mappa", "die Karte", "die Karten"], ["il passaporto", "der Reisepass", "die Reisepässe"],
  ["a destra", "nach rechts"], ["a sinistra", "nach links"], ["dritto", "geradeaus"]
]);
addWords("Città", [
  ["la città", "die Stadt", "die Städte"], ["la strada", "die Straße", "die Straßen"], ["la piazza", "der Platz", "die Plätze"],
  ["il negozio", "das Geschäft", "die Geschäfte"], ["il supermercato", "der Supermarkt", "die Supermärkte"], ["il ristorante", "das Restaurant", "die Restaurants"],
  ["l'albergo", "das Hotel", "die Hotels"], ["il museo", "das Museum", "die Museen"], ["la farmacia", "die Apotheke", "die Apotheken"],
  ["la banca", "die Bank", "die Banken"], ["il parco", "der Park", "die Parks"], ["la chiesa", "die Kirche", "die Kirchen"],
  ["il ponte", "die Brücke", "die Brücken"], ["il bagno pubblico", "die öffentliche Toilette", "die öffentlichen Toiletten"]
]);
addWords("Verbi", [
  ["essere", "sein"], ["avere", "haben"], ["fare", "machen"], ["andare", "gehen"], ["venire", "kommen"], ["vedere", "sehen"],
  ["parlare", "sprechen"], ["capire", "verstehen"], ["sapere", "wissen"], ["conoscere", "kennen"], ["mangiare", "essen"], ["bere", "trinken"],
  ["dormire", "schlafen"], ["leggere", "lesen"], ["scrivere", "schreiben"], ["ascoltare", "zuhören"], ["comprare", "kaufen"], ["pagare", "bezahlen"],
  ["lavorare", "arbeiten"], ["abitare", "wohnen"], ["imparare", "lernen"], ["aiutare", "helfen"], ["cercare", "suchen"], ["trovare", "finden"],
  ["prendere", "nehmen"], ["dare", "geben"], ["aspettare", "warten"], ["viaggiare", "reisen"], ["piacere", "gefallen"], ["volere", "wollen"]
]);
addWords("Aggettivi", [
  ["grande", "groß"], ["piccolo", "klein"], ["buono", "gut"], ["cattivo", "schlecht"], ["bello", "schön"], ["brutto", "hässlich"],
  ["nuovo", "neu"], ["vecchio", "alt"], ["giovane", "jung"], ["facile", "einfach"], ["difficile", "schwierig"], ["veloce", "schnell"],
  ["lento", "langsam"], ["caldo", "warm"], ["freddo", "kalt"], ["caro", "teuer"], ["economico", "billig"], ["aperto", "offen"],
  ["chiuso", "geschlossen"], ["stanco", "müde"], ["felice", "glücklich"], ["triste", "traurig"], ["importante", "wichtig"], ["pronto", "fertig"]
]);
addWords("Tempo e natura", [
  ["il giorno", "der Tag", "die Tage"], ["la settimana", "die Woche", "die Wochen"], ["il mese", "der Monat", "die Monate"], ["l'anno", "das Jahr", "die Jahre"],
  ["oggi", "heute"], ["domani", "morgen"], ["ieri", "gestern"], ["la mattina", "der Morgen", "die Morgen"], ["la sera", "der Abend", "die Abende"],
  ["il tempo (meteo)", "das Wetter"], ["la pioggia", "der Regen"], ["il sole", "die Sonne", "die Sonnen"], ["la neve", "der Schnee"],
  ["il vento", "der Wind", "die Winde"], ["l'albero", "der Baum", "die Bäume"], ["il fiore", "die Blume", "die Blumen"], ["il mare", "das Meer", "die Meere"]
]);
addWords("Lavoro", [
  ["l'ufficio", "das Büro", "die Büros"], ["il collega", "der Kollege", "die Kollegen"], ["la riunione", "die Besprechung", "die Besprechungen"],
  ["il computer", "der Computer", "die Computer"], ["il telefono", "das Telefon", "die Telefone"], ["il messaggio", "die Nachricht", "die Nachrichten"],
  ["l'appuntamento", "der Termin", "die Termine"], ["la domanda", "die Frage", "die Fragen"], ["la risposta", "die Antwort", "die Antworten"],
  ["il documento", "das Dokument", "die Dokumente"], ["la pausa", "die Pause", "die Pausen"], ["lo stipendio", "das Gehalt", "die Gehälter"],
  ["il capo", "der Chef", "die Chefs"], ["il cliente", "der Kunde", "die Kunden"]
]);
addWords("Corpo e salute", [
  ["il corpo", "der Körper", "die Körper"], ["la testa", "der Kopf", "die Köpfe"], ["l'occhio", "das Auge", "die Augen"],
  ["l'orecchio", "das Ohr", "die Ohren"], ["la bocca", "der Mund", "die Münder"], ["la mano", "die Hand", "die Hände"],
  ["il piede", "der Fuß", "die Füße"], ["il cuore", "das Herz", "die Herzen"], ["il medico", "der Arzt", "die Ärzte"],
  ["la dottoressa", "die Ärztin", "die Ärztinnen"], ["la medicina", "das Medikament", "die Medikamente"], ["il dolore", "der Schmerz", "die Schmerzen"],
  ["la salute", "die Gesundheit"], ["sono stanco", "Ich bin müde"], ["ho bisogno di aiuto", "Ich brauche Hilfe"]
]);
addWords("Tempo libero", [
  ["la musica", "die Musik"], ["il libro", "das Buch", "die Bücher"], ["il film", "der Film", "die Filme"], ["lo sport", "der Sport"],
  ["il gioco", "das Spiel", "die Spiele"], ["la passeggiata", "der Spaziergang", "die Spaziergänge"], ["la fotografia", "das Foto", "die Fotos"],
  ["la vacanza", "der Urlaub", "die Urlaube"], ["la festa", "die Party", "die Partys"], ["ballare", "tanzen"], ["cantare", "singen"],
  ["cucinare", "kochen"], ["nuotare", "schwimmen"], ["mi piace", "Das gefällt mir"], ["non mi piace", "Das gefällt mir nicht"]
]);
addWords("Numeri e colori", [
  ["uno", "eins"], ["due", "zwei"], ["tre", "drei"], ["quattro", "vier"], ["cinque", "fünf"], ["sei", "sechs"],
  ["sette", "sieben"], ["otto", "acht"], ["nove", "neun"], ["dieci", "zehn"], ["rosso", "rot"], ["blu", "blau"],
  ["verde", "grün"], ["giallo", "gelb"], ["nero", "schwarz"], ["bianco", "weiß"], ["grigio", "grau"]
]);
addWords("Abbigliamento", [
  ["i vestiti", "die Kleidung"], ["la maglietta", "das T-Shirt", "die T-Shirts"], ["i pantaloni", "die Hose", "die Hosen"],
  ["la giacca", "die Jacke", "die Jacken"], ["il cappotto", "der Mantel", "die Mäntel"], ["la scarpa", "der Schuh", "die Schuhe"],
  ["il vestito", "das Kleid", "die Kleider"], ["la gonna", "der Rock", "die Röcke"], ["il cappello", "der Hut", "die Hüte"],
  ["la borsa", "die Tasche", "die Taschen"], ["il calzino", "die Socke", "die Socken"], ["la camicia", "das Hemd", "die Hemden"]
]);
addWords("Parole utili", [
  ["perché", "warum"], ["perché (risposta)", "weil"], ["dove", "wo"], ["quando", "wann"], ["quanto", "wie viel"], ["chi", "wer"],
  ["che cosa", "was"], ["qui", "hier"], ["lì", "dort"], ["sempre", "immer"], ["spesso", "oft"], ["a volte", "manchmal"],
  ["mai", "nie"], ["molto", "sehr"], ["un po'", "ein bisschen"], ["insieme", "zusammen"], ["forse", "vielleicht"], ["subito", "sofort"]
]);

// Verbi ricavati dal materiale del corso B1. Queste nuove righe restano in fondo
// al mazzo per mantenere stabili gli ID e i progressi già salvati.
addWords("Verbi", [
  ["partire (treno, autobus)", "abfahren"], ["decollare", "abfliegen"], ["consegnare", "abgeben"], ["dipendere da", "abhängen von + Dat."],
  ["prelevare", "abheben"], ["leggere da un display", "ablesen"], ["togliersi; diminuire", "abnehmen"], ["sconsigliare", "abraten"],
  ["chiudere a chiave; concludere", "abschließen"], ["sottrarre; togliere", "abziehen"], ["offrire", "anbieten"], ["iniziare", "anfangen"],
  ["riguardare", "angehen"], ["indossare", "anhaben"], ["arrivare", "ankommen"], ["lasciare acceso", "anlassen"],
  ["accettare", "annehmen"], ["telefonare a", "anrufen"], ["collegare", "anschließen"], ["guardare", "ansehen"],
  ["rivolgersi a; affrontare", "ansprechen"], ["essere in coda", "anstehen"], ["vestirsi; indossare", "sich anziehen"],
  ["farsi notare", "auffallen"], ["arrendersi; rinunciare", "aufgeben"], ["appendere", "aufhängen"], ["fermare; trattenere", "aufhalten"],
  ["ricaricare", "aufladen"], ["aprire (un libro)", "aufschlagen"], ["annotare", "aufschreiben"], ["alzarsi", "aufstehen"],
  ["esibirsi; verificarsi", "auftreten"], ["crescere", "aufwachsen"], ["inventarsi", "sich ausdenken"], ["spendere", "ausgeben"],
  ["uscire per svago; andare fuori la sera", "ausgehen"], ["compensare", "ausgleichen"], ["sopportare", "aushalten"], ["orientarsi; conoscere bene", "sich auskennen"],
  ["scaricare", "ausladen"], ["prendere in prestito; prestare", "ausleihen"], ["dormire fino a tardi", "ausschlafen"],
  ["avere un certo aspetto", "aussehen"], ["pronunciare", "aussprechen"], ["scendere (da un mezzo)", "aussteigen"],
  ["estinguersi", "aussterben"], ["traslocare; spogliarsi", "ausziehen"], ["cuocere al forno", "backen"], ["considerare", "bedenken"],
  ["recarsi", "sich begeben"], ["cominciare", "beginnen"], ["tenere; conservare", "behalten"], ["ricevere", "bekommen"],
  ["comportarsi", "sich benehmen"], ["consigliare", "beraten"], ["descrivere", "beschreiben"], ["possedere", "besitzen"],
  ["superare (un esame); consistere", "bestehen"], ["ammontare a", "betragen"], ["gestire; praticare", "betreiben"],
  ["ingannare; truffare", "betrügen"], ["dimostrare", "beweisen"], ["candidarsi", "sich bewerben um + Akk."],
  ["riferirsi a", "sich beziehen auf + Akk."], ["offrire", "bieten"], ["legare", "binden"], ["chiedere", "bitten"], ["restare", "bleiben"],
  ["rompere", "brechen"], ["bruciare", "brennen"], ["portare", "bringen"], ["toccare a (essere il proprio turno)", "drankommen"],
  ["andare in disordine; confondersi", "durcheinandergehen"]
]);
addWords("Verbi", [
  ["apportare; contribuire", "einbringen"], ["venire in mente", "einfallen"], ["inserire o digitare dati in un computer o dispositivo", "eingeben"],
  ["arrivare (posta); affrontare un tema", "eingehen"], ["rispettare; attenersi a", "einhalten"], ["invitare", "einladen"],
  ["assumere (una medicina); incassare", "einnehmen"], ["addormentarsi", "einschlafen"], ["intraprendere; colpire", "einschlagen"],
  ["salire a bordo di un mezzo", "einsteigen"], ["inserire; registrare", "eintragen"], ["imbucare; inserire", "einwerfen"],
  ["trasferirsi", "einziehen"], ["ricevere; accogliere", "empfangen"], ["consigliare", "empfehlen"],
  ["camminare lungo", "entlanggehen"], ["estrarre; dedurre", "entnehmen"], ["decidere", "sich entscheiden für + Akk."],
  ["corrispondere a", "entsprechen"], ["nascere; sorgere", "entstehen"], ["progettare", "entwerfen"],
  ["venire a sapere; sperimentare", "erfahren"], ["inventare", "erfinden"], ["ricevere", "erhalten"],
  ["riconoscere", "erkennen"], ["indovinare", "erraten"], ["apparire; essere pubblicato", "erscheinen"],
  ["uccidere sparando", "erschießen"], ["dedurre; ricavare", "erschließen"], ["spaventarsi; spaventare", "erschrecken"],
  ["spostarsi in un veicolo", "fahren"], ["cadere", "fallen"], ["guardare la televisione", "fernsehen"],
  ["volare", "fliegen"], ["fuggire", "fliehen"], ["mangiare (detto di animali)", "fressen"],
  ["riuscire", "gelingen"], ["valere; essere valido", "gelten"], ["godersi", "genießen"], ["finire; capitare in", "geraten"],
  ["accadere", "geschehen"], ["vincere", "gewinnen"], ["versare; innaffiare", "gießen"], ["afferrare", "greifen"],
  ["accreditare", "gutschreiben"], ["tenere; fermarsi", "halten"], ["pendere; essere appeso", "hängen"], ["sollevare", "heben"],
  ["tornare a casa", "heimkommen"], ["chiamarsi; significare", "heißen"], ["avvicinarsi", "herankommen"],
  ["scoprire", "herausfinden"], ["tirare fuori", "herausnehmen"], ["entrare venendo verso chi parla; venire dentro", "hereinkommen"], ["scaricare (un file)", "herunterladen"],
  ["venire qui", "hierherkommen"], ["salire a piedi; andare su per le scale", "hinaufgehen"], ["entrare andando all'interno, allontanandosi da chi parla", "hineingehen"], ["andare in auto verso", "hinfahren"],
  ["andare lì", "hingehen"], ["guardare attentamente", "hinsehen"], ["lasciare dietro di sé", "hinterlassen"],
  ["caricare online", "hochladen"], ["tirare su", "hochziehen"]
]);
addWords("Verbi", [
  ["cavarsela", "klarkommen"], ["suonare; sembrare", "klingen"], ["caricare; invitare", "laden"],
  ["lasciare; far fare", "lassen"], ["correre; camminare", "laufen"], ["dispiacere", "leidtun"],
  ["prestare; prendere in prestito", "leihen"], ["trovarsi; essere sdraiato", "liegen"], ["partire (con un veicolo)", "losfahren"],
  ["mettersi in cammino; cominciare", "losgehen"], ["mentire", "lügen"], ["mungere", "melken"], ["misurare", "messen"],
  ["portare con sé", "mitbringen"], ["dare una mano", "mithelfen"], ["leggere insieme; seguire la lettura", "mitlesen"],
  ["portare con sé", "mitnehmen"], ["cantare insieme", "mitsingen"], ["piacere", "mögen"], ["riflettere", "nachdenken"],
  ["cedere", "nachgeben"], ["nominare; chiamare", "nennen"], ["consigliare; indovinare", "raten"], ["uscire all'aperto o da una stanza (colloquiale)", "rausgehen"],
  ["cavalcare", "reiten"], ["correre", "rennen"], ["odorare; sentire un odore", "riechen"], ["chiamare", "rufen"],
  ["brillare; sembrare", "scheinen"], ["andare storto", "schiefgehen"], ["sparare; tirare", "schießen"],
  ["colpire; battere", "schlagen"], ["chiudere", "schließen"], ["sciogliersi; fondere", "schmelzen"], ["tagliare", "schneiden"],
  ["tacere", "schweigen"], ["stare seduto", "sitzen"], ["saltare", "springen"], ["svolgersi; avere luogo", "stattfinden"],
  ["pungere", "stechen"], ["stare in piedi; trovarsi", "stehen"], ["rubare", "stehlen"], ["salire/ascendere in generale; aumentare (prezzo, livello)", "steigen"],
  ["morire", "sterben"], ["puzzare", "stinken"], ["litigare", "streiten"]
]);
addWords("Verbi", [
  ["portare; indossare", "tragen"], ["incontrare", "treffen"], ["fare", "tun"], ["assumere; prendere in carico", "übernehmen"],
  ["non notare; trascurare", "übersehen"], ["fare un bonifico", "überweisen"], ["superare", "überwinden"],
  ["guardarsi intorno", "sich umsehen"], ["cambiare mezzo", "umsteigen"], ["traslocare", "umziehen"],
  ["conversare", "sich unterhalten"], ["intraprendere; organizzare", "unternehmen"], ["firmare", "unterschreiben"],
  ["sottolineare", "unterstreichen"], ["collegare; bendare", "verbinden"], ["trascorrere", "verbringen"],
  ["passare (del tempo)", "vergehen"], ["dimenticare", "vergessen"], ["confrontare", "vergleichen"], ["seppellire", "vergraben"],
  ["comportarsi", "sich verhalten"], ["perdersi (a piedi)", "sich verlaufen"], ["perdere", "verlieren"], ["evitare", "vermeiden"],
  ["interrogare; udire", "vernehmen"], ["rivelare; tradire", "verraten"], ["spostare; rimandare", "verschieben"],
  ["dormire troppo; perdere la sveglia", "verschlafen"], ["prescrivere", "verschreiben"], ["sparire", "verschwinden"],
  ["promettere", "versprechen"], ["perdonare", "verzeihen"], ["volare oltre", "vorbeifliegen"], ["passare accanto", "vorbeigehen"],
  ["passare a trovare", "vorbeikommen"], ["procedere", "vorgehen"], ["capitare; sembrare", "vorkommen"],
  ["leggere ad alta voce", "vorlesen"], ["proporre", "vorschlagen"], ["cantare per qualcuno", "vorsingen"],
  ["esporre; recitare", "vortragen"], ["crescere", "wachsen"], ["lavare", "waschen"], ["partire; allontanarsi in veicolo", "wegfahren"],
  ["andarsene", "weggehen"], ["omettere", "weglassen"], ["buttare via", "wegwerfen"], ["trasferirsi altrove", "wegziehen"],
  ["fare male", "wehtun"], ["passare a qualcuno", "weitergeben"], ["aiutare; essere d'aiuto", "weiterhelfen"],
  ["continuare a leggere", "weiterlesen"], ["continuare a scrivere", "weiterschreiben"], ["fare pubblicità; reclutare", "werben"],
  ["diventare", "werden"], ["lanciare", "werfen"], ["contraddire", "widersprechen"], ["riavere", "wiederbekommen"],
  ["ritrovare", "wiederfinden"], ["strappare", "zerreißen"], ["tirare; spostarsi", "ziehen"],
  ["chiudersi; dirigersi verso", "zugehen"], ["aumentare; ingrassare", "zunehmen"], ["ricevere indietro", "zurückerhalten"],
  ["tornare indietro; diminuire", "zurückgehen"], ["tornare", "zurückkommen"], ["richiamare", "zurückrufen"],
  ["restare insieme", "zusammenbleiben"], ["crollare", "zusammenbrechen"], ["incontrarsi", "zusammentreffen"],
  ["andare a vivere insieme", "zusammenziehen"], ["rivolgersi a", "sich jemandem zuwenden"], ["costringere", "zwingen"]
]);
addWords("Verbi", [
  ["mancare a qualcuno", "vermissen + Akk."], ["ricordarsi di", "sich erinnern an + Akk."], ["bastare", "reichen"],
  ["sfruttare", "ausnutzen"], ["passeggiare", "spazieren gehen"], ["pianificare", "planen"], ["congratularsi con", "gratulieren zu + Dat."],
  ["rallegrarsi per; non vedere l'ora", "sich freuen über; auf + Akk."], ["visitare (una persona o un luogo)", "besuchen"],
  ["regalare", "schenken"], ["completare un esercizio", "ergänzen"],
  ["correggere", "korrigieren"], ["aggiungere", "hinzufügen"], ["collaborare", "zusammenarbeiten"],
  ["dividersi i compiti", "die Aufgaben aufteilen"], ["migrare", "migrieren"], ["emigrare", "auswandern"], ["immigrare", "einwandern"],
  ["integrarsi", "sich integrieren"], ["adattarsi a", "sich anpassen an + Akk."], ["abituarsi a", "sich gewöhnen an + Akk."],
  ["sentirsi a proprio agio", "sich wohlfühlen"], ["sentirsi estraneo", "sich fremd fühlen"], ["esprimersi", "sich ausdrücken"],
  ["sentirsi", "sich fühlen"], ["accettare", "akzeptieren"], ["visitare (un luogo turistico)", "besichtigen"],
  ["raccogliere esperienze", "Erfahrungen sammeln"], ["preparare", "vorbereiten"], ["ferirsi", "sich verletzen"],
  ["aprire; inaugurare", "eröffnen"], ["interessarsi a", "sich interessieren für + Akk."], ["protestare", "protestieren"],
  ["manifestare", "demonstrieren"], ["investire in", "investieren in + Akk."], ["realizzare; attuare", "umsetzen"],
  ["riguardare; interessare", "betreffen"], ["discutere", "besprechen"], ["prendere sul serio", "ernst nehmen"],
  ["ringraziare", "danken + Dat."], ["mostrare", "zeigen"], ["spiegare", "erklären"], ["ridere", "lachen"],
  ["vestirsi; truccarsi", "sich schminken"], ["cambiare; trasformare", "verändern"], ["sostenere; appoggiare", "unterstützen"],
  ["preoccuparsi di", "sich kümmern um + Akk."], ["occuparsi di; prendersi cura di", "sorgen für + Akk."], ["essere soddisfatto di", "zufrieden sein mit + Dat."]
]);

addWords("Scuola e formazione", [
  ["la lezione", "die Lektion", "die Lektionen"], ["l'ora (di lezione)", "die Stunde", "die Stunden"],
  ["il corso di lingua", "der Sprachkurs", "die Sprachkurse"], ["l'esercizio", "die Übung", "die Übungen"],
  ["la formazione professionale", "die Ausbildung", "die Ausbildungen"], ["l'esame", "die Prüfung", "die Prüfungen"],
  ["la prova finale", "die Abschlussprüfung", "die Abschlussprüfungen"], ["la materia scolastica", "das Fach", "die Fächer"],
  ["la metodologia", "die Methodik"], ["la scuola", "die Schule", "die Schulen"], ["la scuola di danza", "die Tanzschule", "die Tanzschulen"],
  ["l'insegnante", "der Lehrer", "die Lehrer"], ["l'insegnante (f.)", "die Lehrerin", "die Lehrerinnen"],
  ["l'alunno", "der Schüler", "die Schüler"], ["l'alunna", "die Schülerin", "die Schülerinnen"],
  ["l'istruttore", "der Ausbilder", "die Ausbilder"], ["la disciplina", "die Disziplin", "die Disziplinen"],
  ["la band scolastica", "die Schulband", "die Schulbands"], ["il provino / casting", "das Casting", "die Castings"],
  ["il colloquio", "das Interview", "die Interviews"], ["il compito a casa", "die Hausaufgabe", "die Hausaufgaben"],
  ["il risultato", "das Ergebnis", "die Ergebnisse"], ["l'indirizzo", "die Adresse", "die Adressen"],
  ["la parola chiave", "das Stichwort", "die Stichwörter"], ["il programma / piano", "der Zeitplan", "die Zeitpläne"],
  ["il professore", "der Professor", "die Professoren"], ["la professoressa", "die Professorin", "die Professorinnen"],
  ["il titolo / diploma", "der Abschluss", "die Abschlüsse"], ["l'adolescente", "der Jugendliche", "die Jugendlichen"],
  ["l'adolescente (f.)", "die Jugendliche", "die Jugendlichen"], ["la lezione di musica", "der Musikunterricht"],
  ["il liceo", "das Gymnasium", "die Gymnasien"]
]);

addWords("Lavoro", [
  ["la collega", "die Kollegin", "die Kolleginnen"], ["il ballerino", "der Tänzer", "die Tänzer"],
  ["la ballerina", "die Tänzerin", "die Tänzerinnen"], ["il dipendente", "der Angestellte", "die Angestellten"],
  ["la dipendente", "die Angestellte", "die Angestellten"], ["il commercialista", "der Steuerberater", "die Steuerberater"],
  ["l'ufficiale", "der Offizier", "die Offiziere"], ["il meccanico", "der Mechaniker", "die Mechaniker"],
  ["l'italiano", "der Italiener", "die Italiener"], ["l'ingegnere", "der Ingenieur", "die Ingenieure"],
  ["il fanatico", "der Fanatiker", "die Fanatiker"], ["l'azionista", "der Aktionär", "die Aktionäre"],
  ["il notaio", "der Notar", "die Notare"], ["il poliziotto", "der Polizist", "die Polizisten"],
  ["il pilota", "der Pilot", "die Piloten"], ["l'astronauta", "der Astronaut", "die Astronauten"],
  ["l'architetto", "der Architekt", "die Architekten"], ["il fabbricante", "der Fabrikant", "die Fabrikanten"],
  ["il liceale", "der Gymnasiast", "die Gymnasiasten"], ["il soldato", "der Soldat", "die Soldaten"],
  ["il filosofo", "der Philosoph", "die Philosophen"], ["l'atleta", "der Athlet", "die Athleten"],
  ["l'agronomo", "der Agronom", "die Agronomen"], ["il biologo", "der Biologe", "die Biologen"],
  ["il postino", "der Postbote", "die Postboten"], ["il traduttore", "der Dolmetscher", "die Dolmetscher"],
  ["la traduttrice", "die Dolmetscherin", "die Dolmetscherinnen"], ["la tariffa / tassa", "die Gebühr", "die Gebühren"],
  ["il servizio", "der Service", "die Services"]
]);

addWords("Società e identità", [
  ["il mondo", "die Welt", "die Welten"], ["la generazione", "die Generation", "die Generationen"],
  ["il conflitto generazionale", "der Generationenkonflikt", "die Generationenkonflikte"], ["la sicurezza", "die Sicherheit", "die Sicherheiten"],
  ["la carriera", "die Karriere", "die Karrieren"], ["il futuro", "die Zukunft"], ["il compito", "die Aufgabe", "die Aufgaben"],
  ["il problema", "das Problem", "die Probleme"], ["la soluzione", "die Lösung", "die Lösungen"],
  ["la manifestazione", "die Demonstration", "die Demonstrationen"], ["la protesta", "der Protest", "die Proteste"],
  ["le condizioni di vita", "die Lebensumstände"], ["la libertà di opinione", "die Meinungsfreiheit"],
  ["il diritto fondamentale", "das Grundrecht", "die Grundrechte"], ["la società", "die Gesellschaft", "die Gesellschaften"],
  ["la collaborazione", "die Zusammenarbeit"], ["la capacità", "die Fähigkeit", "die Fähigkeiten"],
  ["l'eccezione", "die Ausnahme", "die Ausnahmen"], ["la gaffe", "das Fettnäpfchen", "die Fettnäpfchen"],
  ["la tolleranza", "die Toleranz"], ["la sincerità", "die Ehrlichkeit"], ["l'amicizia", "die Freundschaft", "die Freundschaften"],
  ["la pazienza", "die Geduld"], ["la vicinanza", "die Nähe"], ["l'invito", "die Einladung", "die Einladungen"],
  ["il prezzo", "der Preis", "die Preise"], ["la maratona", "der Marathon", "die Marathons"],
  ["la squadra", "die Mannschaft", "die Mannschaften"], ["il pianeta", "der Planet", "die Planeten"],
  ["la libertà", "die Freiheit", "die Freiheiten"], ["l'istruzione", "die Bildung"], ["il luogo", "der Ort", "die Orte"],
  ["il sentimento", "das Gefühl", "die Gefühle"], ["la patria / casa d'origine", "die Heimat"],
  ["il senso di sicurezza e protezione", "die Geborgenheit"], ["l'appartenenza", "die Zugehörigkeit"],
  ["la provenienza", "die Herkunft"], ["la radice", "die Wurzel", "die Wurzeln"], ["l'identità", "die Identität", "die Identitäten"],
  ["la mancanza di patria", "die Heimatlosigkeit"], ["il nuovo inizio", "der Neubeginn", "die Neubeginne"],
  ["l'integrazione", "die Integration", "die Integrationen"], ["la fuga", "die Flucht", "die Fluchten"],
  ["la fuga di cervelli", "der Brain-Drain"], ["la nostalgia", "die Nostalgie", "die Nostalgien"],
  ["la familiarità", "die Vertrautheit"], ["il ricordo", "die Erinnerung", "die Erinnerungen"],
  ["l'emozione", "die Emotion", "die Emotionen"], ["la città natale", "die Heimatstadt", "die Heimatstädte"],
  ["la patria scelta", "die Wahlheimat", "die Wahlheimaten"], ["il senso di appartenenza a un luogo", "das Heimatgefühl", "die Heimatgefühle"],
  ["la nostalgia di viaggiare", "das Fernweh"], ["la nostalgia di casa", "das Heimweh"],
  ["il cittadino del mondo", "der Weltbürger", "die Weltbürger"], ["la cittadina del mondo", "die Weltbürgerin", "die Weltbürgerinnen"],
  ["l'esperienza", "die Erfahrung", "die Erfahrungen"], ["la stabilità", "die Stabilität"], ["il fattore", "der Faktor", "die Faktoren"],
  ["la conoscenza", "die Kenntnis", "die Kenntnisse"], ["la passione", "die Leidenschaft", "die Leidenschaften"],
  ["l'estero", "das Ausland"], ["il sinonimo", "das Synonym", "die Synonyme"], ["il sacrificio", "das Opfer", "die Opfer"],
  ["la disoccupazione", "die Arbeitslosigkeit"], ["il riposo pensionistico", "der Ruhestand"], ["la pensione", "die Rente", "die Renten"]
]);

addWords("Società e identità", [
  ["la sorpresa", "die Überraschung", "die Überraschungen"], ["la Coppa del mondo di calcio", "die Fußball-Weltmeisterschaft", "die Fußball-Weltmeisterschaften"],
  ["il paese d'origine", "das Herkunftsland", "die Herkunftsländer"], ["la conoscenza linguistica", "die Sprachkenntnis", "die Sprachkenntnisse"],
  ["la seconda patria", "die zweite Heimat"], ["il campionato mondiale", "die Weltmeisterschaft", "die Weltmeisterschaften"]
]);

addWords("Luoghi e geografia", [
  ["il paese; la campagna", "das Land", "die Länder"], ["la regione / zona", "die Gegend", "die Gegenden"],
  ["l'ambiente circostante", "die Umgebung", "die Umgebungen"], ["il quartiere", "die Nachbarschaft", "die Nachbarschaften"],
  ["il villaggio", "das Dorf", "die Dörfer"], ["il paesaggio", "die Landschaft", "die Landschaften"],
  ["il luogo preferito", "der Lieblingsort", "die Lieblingsorte"], ["il deserto", "die Wüste", "die Wüsten"],
  ["la montagna", "der Berg", "die Berge"], ["il nord", "der Norden"], ["il sud", "der Süden"],
  ["l'ovest", "der Westen"], ["l'est", "der Osten"], ["la Danimarca", "Dänemark"], ["la Puglia", "Apulien"],
  ["la Lombardia", "die Lombardei"], ["l'Abruzzo", "die Abruzzen"], ["l'Irlanda", "Irland"], ["l'Islanda", "Island"],
  ["la Norvegia", "Norwegen"], ["la Sardegna", "Sardinien"]
]);

addWords("Tempo e natura", [
  ["il lunedì", "der Montag", "die Montage"], ["l'estate", "der Sommer", "die Sommer"], ["la rosa", "die Rose", "die Rosen"],
  ["l'abete", "die Tanne", "die Tannen"], ["la bergamotta", "die Bergamotte", "die Bergamotten"],
  ["il profumo di bergamotto", "der Bergamottenduft"], ["il vichingo", "der Wikinger", "die Wikinger"],
  ["il profumo", "der Duft", "die Düfte"]
]);

addWords("Casa", [
  ["il tappeto", "der Teppich", "die Teppiche"], ["l'edificio", "das Gebäude", "die Gebäude"],
  ["il bicchiere; il vetro", "das Glas", "die Gläser"], ["la botte", "das Fass", "die Fässer"],
  ["la misura", "das Maß", "die Maße"], ["l'anello", "der Ring", "die Ringe"], ["la vita", "das Leben"]
]);

addWords("Viaggi", [
  ["la stazione centrale", "der Hauptbahnhof", "die Hauptbahnhöfe"], ["la metropolitana", "die U-Bahn", "die U-Bahnen"],
  ["la fermata dell'autobus", "die Bushaltestelle", "die Bushaltestellen"], ["la gita / escursione", "der Ausflug", "die Ausflüge"],
  ["il trasloco", "der Umzug", "die Umzüge"], ["il taxi", "das Taxi", "die Taxis"], ["il traffico", "der Verkehr"],
  ["il paese natale", "der Heimatort", "die Heimatorte"]
]);

addWords("Cibo", [
  ["la torta", "der Kuchen", "die Kuchen"], ["la pizza", "die Pizza", "die Pizzen"], ["l'insalata", "der Salat", "die Salate"],
  ["le patatine fritte", "die Pommes"], ["il panino", "das Brötchen", "die Brötchen"], ["il biscotto", "der Keks", "die Kekse"],
  ["la cotoletta", "das Schnitzel", "die Schnitzel"], ["il cibo; il pasto", "das Essen"], ["il pasto", "die Mahlzeit", "die Mahlzeiten"],
  ["la bevanda", "das Getränk", "die Getränke"], ["l'appetito", "der Appetit"], ["la marmellata", "die Marmelade", "die Marmeladen"],
  ["la maionese", "die Mayonnaise"], ["il liquore", "der Likör", "die Liköre"], ["l'alcol", "der Alkohol"],
  ["lo spumante", "der Sekt", "die Sekte"], ["il superalcolico", "der Schnaps", "die Schnäpse"], ["il vino", "der Wein", "die Weine"],
  ["la 'nduja", "die Nduja"]
]);

addWords("Città", [
  ["il caffè (locale)", "das Café", "die Cafés"], ["il garage", "die Garage", "die Garagen"], ["la toilette", "die Toilette", "die Toiletten"],
  ["la cittadella", "die Zitadelle", "die Zitadellen"], ["la cabina", "die Kabine", "die Kabinen"], ["la biblioteca", "die Bücherei", "die Büchereien"],
  ["l'aula magna", "die Aula", "die Aulen"], ["l'università", "die Universität", "die Universitäten"],
  ["l'accademia", "die Akademie", "die Akademien"], ["lo stadio", "das Stadion", "die Stadien"],
  ["il palcoscenico / la scenografia", "die Kulisse", "die Kulissen"]
]);

addWords("Abbigliamento", [
  ["il guardaroba / armadio", "der Schrank", "die Schränke"], ["il tatuaggio", "das Tattoo", "die Tattoos"],
  ["la riga / striscia", "der Streifen", "die Streifen"], ["il laccio della scarpa", "der Schnürsenkel", "die Schnürsenkel"],
  ["il mokassino", "der Mokassin", "die Mokassins"], ["l'outfit", "das Outfit", "die Outfits"], ["il look", "der Look", "die Looks"],
  ["l'accessorio", "das Accessoire", "die Accessoires"], ["il trucco", "das Make-up"], ["il vestito informale (colloquiale)", "die Klamotte", "die Klamotten"]
]);

addWords("Corpo e salute", [
  ["il viso", "das Gesicht", "die Gesichter"], ["il capello", "das Haar", "die Haare"], ["la ciglia", "die Wimper", "die Wimpern"],
  ["il braccio", "der Arm", "die Arme"], ["la caratteristica / qualità", "die Eigenschaft", "die Eigenschaften"],
  ["la determinazione", "die Entschlossenheit"],
  ["il sogno terribile", "der Albtraum", "die Albträume"], ["l'acaro della polvere", "die Hausstaubmilbe", "die Hausstaubmilben"],
  ["la muffa", "der Schimmel"], ["la polvere", "der Staub"]
]);

addWords("Persone", [
  ["il figlio", "der Sohn", "die Söhne"], ["la figlia", "die Tochter", "die Töchter"],
  ["il cugino", "der Cousin", "die Cousins"], ["la cugina", "die Cousine", "die Cousinen"],
  ["il parente", "der Verwandte", "die Verwandten"], ["la persona malata", "der Kranke", "die Kranken"],
  ["lo sconosciuto", "der Fremde", "die Fremden"], ["il cieco", "der Blinde", "die Blinden"],
  ["il tedesco", "der Deutsche", "die Deutschen"], ["il conoscente", "der Bekannte", "die Bekannten"],
  ["l'adulto", "der Erwachsene", "die Erwachsenen"], ["la persona senza casa", "der Obdachlose", "die Obdachlosen"],
  ["il detenuto", "der Gefangene", "die Gefangenen"], ["il ragazzo", "der Junge", "die Jungen"],
  ["la ragazza", "das Mädchen", "die Mädchen"], ["il re", "der König", "die Könige"],
  ["il gemello", "der Zwilling", "die Zwillinge"], ["la bionda", "die Blondine", "die Blondinen"],
  ["la studentessa universitaria", "die Studentin", "die Studentinnen"], ["lo studente universitario", "der Student", "die Studenten"]
]);

addWords("Tempo e natura", [
  ["il fine settimana", "das Wochenende", "die Wochenenden"], ["il sabato mattina", "der Samstagmorgen", "die Samstagmorgen"],
  ["il compleanno", "der Geburtstag", "die Geburtstage"], ["il regalo", "das Geschenk", "die Geschenke"],
  ["il biglietto di auguri", "die Geburtstagskarte", "die Geburtstagskarten"], ["il periodo scolastico", "die Schulzeit", "die Schulzeiten"],
  ["il momento", "der Moment", "die Momente"], ["il pomeriggio", "der Nachmittag", "die Nachmittage"],
  ["le vacanze", "die Ferien"], ["l'acquisto settimanale della spesa", "der Wocheneinkauf", "die Wocheneinkäufe"]
]);

addWords("Città", [
  ["il centro commerciale", "das Einkaufszentrum", "die Einkaufszentren"], ["il grande magazzino", "das Kaufhaus", "die Kaufhäuser"],
  ["il cameriere", "der Kellner", "die Kellner"], ["il negozio di alimentari", "der Lebensmittelladen", "die Lebensmittelläden"],
  ["la sala musica", "der Musikraum", "die Musikräume"]
]);

addWords("Casa", [
  ["la fotocamera", "die Kamera", "die Kameras"], ["il cellulare", "das Handy", "die Handys"],
  ["il giornale", "die Zeitung", "die Zeitungen"], ["la lettera", "der Brief", "die Briefe"],
  ["la scrivania", "der Schreibtisch", "die Schreibtische"], ["la cantina", "der Keller", "die Keller"],
  ["l'ombrello", "der Schirm", "die Schirme"], ["l'ingresso", "der Eingang", "die Eingänge"]
]);

addWords("Casa", [
  ["il salotto", "das Wohnzimmer", "die Wohnzimmer"], ["la lampada tascabile", "die Taschenlampe", "die Taschenlampen"],
  ["il rumore", "das Geräusch", "die Geräusche"]
]);

addWords("Scuola e formazione", [
  ["l'istruzione / lezione", "der Unterricht"], ["la lavagna", "die Tafel", "die Tafeln"], ["la matita", "der Bleistift", "die Bleistifte"],
  ["il quaderno", "das Heft", "die Hefte"]
]);

addWords("Lavoro", [
  ["il lavoro", "die Arbeit", "die Arbeiten"], ["l'orario", "die Arbeitszeit", "die Arbeitszeiten"],
  ["il commerciante", "der Händler", "die Händler"],
  ["il datore di lavoro", "der Arbeitgeber", "die Arbeitgeber"], ["il lavoro da casa", "das Homeoffice"]
]);

addWords("Parole utili", [
  ["l'occasione / opportunità", "die Gelegenheit", "die Gelegenheiten"], ["la differenza", "der Unterschied", "die Unterschiede"],
  ["la sciocchezza", "der Unsinn"], ["il significato", "die Bedeutung", "die Bedeutungen"],
  ["l'hobby", "das Hobby", "die Hobbys"], ["la relazione", "die Beziehung", "die Beziehungen"],
  ["il valore fondamentale", "der Grundwert", "die Grundwerte"], ["l'idea", "die Idee", "die Ideen"],
  ["l'ora", "die Uhrzeit", "die Uhrzeiten"], ["la data", "das Datum", "die Daten"], ["la pianificazione", "die Planung", "die Planungen"],
  ["sì e no", "jein"], ["sebbene", "obwohl"], ["tuttavia; ciononostante", "trotzdem"], ["nonostante; malgrado", "trotz + Gen."],
  ["non appena", "sobald"], ["persino", "sogar"], ["affinché; in modo che", "damit"], ["abbastanza; parecchio", "ziemlich"],
  ["al giorno d'oggi", "heutzutage"], ["in qualche modo", "irgendwie"], ["prima o poi; in un momento imprecisato", "irgendwann"],
  ["da qualche parte", "irgendwo"], ["reciprocamente", "gegenseitig"], ["soprattutto", "vor allem"], ["per niente; affatto", "überhaupt"],
  ["all'improvviso", "plötzlich"], ["infine", "schließlich"], ["perciò", "deshalb"], ["in seguito; dopo", "danach"],
  ["all'inizio", "zuerst"], ["a proposito", "übrigens"], ["in contrasto con", "im Gegensatz zu"], ["comunque; in ogni caso", "auf jeden Fall"],
  ["andare a casa", "nach Hause gehen"], ["di buon appetito", "Guten Appetit!"], ["non ne ho idea", "Ich habe keine Ahnung."],
  ["di cosa si tratta?", "Worum geht es?"], ["che ...! / che tipo di ...!", "Was für ein ...!"],
  ["fare una gaffe", "ins Fettnäpfchen treten"], ["non è scontato", "Das ist nicht selbstverständlich."],
  ["non è da tutti", "Das ist nicht jedermanns Sache."], ["la lingua", "die Sprache", "die Sprachen"],
  ["da lontano", "aus der Ferne"], ["sentirsi a casa", "sich zu Hause fühlen"],
  ["avere nostalgia di viaggiare", "Fernweh haben"], ["avere nostalgia di casa", "Heimweh haben"],
  ["avere molto da fare", "viel zu tun haben"], ["essere in pensione", "im Ruhestand sein"],
  ["all'estero", "im Ausland"], ["lasciarsi (coppia)", "Schluss machen"], ["fare sacrifici", "Opfer bringen"],
  ["essere abituato a", "gewöhnt sein an + Akk."], ["sentirsi legato a", "sich verbunden fühlen mit + Dat."]
]);

addWords("Aggettivi", [
  ["caotico", "chaotisch"], ["stressante", "stressig"], ["interessante", "interessant"], ["maleducato", "unhöflich"],
  ["timido", "schüchtern"], ["sportivo", "sportlich"], ["attivo", "aktiv"], ["allegro", "fröhlich"], ["di buon umore", "gut gelaunt"],
  ["positivo", "positiv"], ["appariscente", "auffällig"], ["carino; grazioso", "hübsch"], ["ovale", "oval"], ["biondo", "blond"],
  ["liscio", "glatt"], ["lungo", "lang"], ["corto", "kurz"], ["marrone", "braun"], ["alla moda", "modisch"],
  ["fuori moda", "altmodisch"], ["a quadri", "kariert"], ["adatto; appropriato", "passend"], ["elegante", "elegant"],
  ["stravagante", "extravagant"], ["invidioso di", "neidisch auf + Akk."], ["truccato pesantemente", "stark geschminkt"],
  ["forte", "stark"], ["severo", "streng"], ["paziente", "geduldig"], ["tollerante", "tolerant"], ["ottimista", "optimistisch"],
  ["soddisfatto", "zufrieden"], ["indispensabile", "unverzichtbar"], ["precario", "prekär"], ["depresso", "depressiv"],
  ["senza patria; senza casa", "heimatlos"], ["mentale", "mental"], ["disponibile ad aiutare", "hilfsbereit"],
  ["sensibile alle condizioni meteorologiche", "wetterfühlig"], ["numeroso", "zahlreich"], ["senza parole", "sprachlos"],
  ["emozionato; agitato", "aufgeregt"], ["sincero", "ehrlich"], ["portato; dotato", "begabt"],
  ["indipendente", "unabhängig"], ["dipendente da", "abhängig von + Dat."], ["significativo", "bedeutend"],
  ["importante; significativo", "bedeutsam"], ["femminile", "weiblich"], ["maschile", "männlich"], ["complicato", "kompliziert"],
  ["benestante", "wohlhabend"], ["incantevole", "bezaubernd"], ["aitante; di bell'aspetto", "rassig"],
  ["molto scuro", "tiefdunkel"], ["ferito", "verletzt"], ["giusto; corretto", "richtig"], ["ottimo; fantastico", "toll"],
  ["arrabbiato; irritato", "verärgert"], ["dolce", "süß"], ["buio", "dunkel"], ["gustoso", "lecker"], ["attento; prudente", "vorsichtig"]
]);

addWords("Aggettivi", [
  ["malato", "krank"], ["estraneo; sconosciuto", "fremd"], ["cieco", "blind"], ["imparentato", "verwandt"],
  ["tedesco", "deutsch"], ["conosciuto", "bekannt"], ["adulto", "erwachsen"], ["senza casa", "obdachlos"],
  ["assunto; impiegato", "angestellt"]
]);

addWords("Concetti e termini", [
  ["la bestia", "das Biest", "die Biester"]
]);

addWords("Concetti e termini", [
  ["la nazione", "die Nation", "die Nationen"], ["il Rinascimento", "die Renaissance"], ["la quarantena", "die Quarantäne", "die Quarantänen"],
  ["l'arroganza", "die Arroganz"], ["la tendenza", "die Tendenz", "die Tendenzen"], ["l'alternativa", "die Alternative", "die Alternativen"],
  ["la nevrosi", "die Neurose", "die Neurosen"], ["l'analisi", "die Analyse", "die Analysen"], ["la cultura", "die Kultur", "die Kulturen"],
  ["la brochure", "die Broschüre", "die Broschüren"], ["la riunione di lavoro", "das Meeting", "die Meetings"],
  ["il know-how", "das Know-how"], ["lo stadio (fase)", "das Stadium", "die Stadien"], ["il clima", "das Klima", "die Klimate"],
  ["il tema", "das Thema", "die Themen"], ["il sistema", "das System", "die Systeme"], ["l'argomento / l'argomentazione", "das Argument", "die Argumente"],
  ["il carburante", "das Benzin"], ["la nicotina", "das Nikotin"], ["il livello", "das Niveau", "die Niveaus"],
  ["il balletto", "das Ballett", "die Ballette"], ["il gas", "das Gas", "die Gase"], ["l'oro", "das Gold"], ["il ferro", "das Eisen"],
  ["l'aspirina", "das Aspirin"], ["un terzo", "das Drittel", "die Drittel"], ["un quarto", "das Viertel", "die Viertel"],
  ["la materia", "die Materie", "die Materien"], ["la bellezza", "die Schönheit", "die Schönheiten"],
  ["l'unità / l'accordo", "die Einigkeit"], ["il motore", "der Motor", "die Motoren"], ["il socialismo", "der Sozialismus"],
  ["la scimmia", "der Affe", "die Affen"], ["qualcosa di bello", "etwas Schönes"], ["niente di particolare", "nichts Besonderes"],
  ["qualcosa di elegante", "etwas Elegantes"], ["tutto il meglio", "Alles Gute!"], ["la cosa giusta", "das Richtige"]
]);

addWords("Tempo e natura", [
  ["agosto", "der August"], ["la direzione cardinale", "die Himmelsrichtung", "die Himmelsrichtungen"]
]);

addWords("Verbi", [
  ["mostrare (regionale)", "herzeigen"], ["andare bene; abbinarsi", "passen"], ["trattarsi di", "es geht um + Akk."],
  ["concentrarsi su", "sich konzentrieren auf + Akk."], ["starnutire", "niesen"], ["proliferare; moltiplicarsi", "sich vermehren"],
  ["piovere", "regnen"], ["nevicare", "schneien"], ["finire", "enden"], ["durare", "dauern"], ["succedere", "passieren"],
  ["mettere in posizione orizzontale", "legen"], ["mettere in posizione verticale", "stellen"], ["sedersi", "sich setzen"],
  ["incontrarsi", "sich treffen"], ["lavarsi", "sich waschen"], ["giocare; suonare uno strumento", "spielen"], ["ascoltare; sentire", "hören"],
  ["sposarsi", "heiraten"], ["svegliare", "wecken"], ["riordinare", "aufräumen"], ["ripetere", "wiederholen"],
  ["proporsi; pianificare per sé", "sich etwas vornehmen"], ["formare; addestrare", "ausbilden"]
]);

addWords("Verbi", [
  ["pensare", "denken"], ["partecipare a", "teilnehmen an + Dat."]
]);

addWords("Verbi", [
  ["raccontare", "erzählen"], ["inviare; spedire", "senden"], ["distruggere", "zerstören"], ["parlare; discutere", "reden"],
  ["fare un errore di digitazione", "sich vertippen"], ["riflettere; considerare", "überlegen"], ["girare; voltare", "wenden"]
]);

addWords("Viaggi", [
  ["il lago di Starnberg", "der Starnberger See"], ["la distanza; la lontananza", "die Ferne"]
]);

addWords("Lavoro", [
  ["il lavoro / impiego", "der Job", "die Jobs"], ["l'azienda", "die Firma", "die Firmen"]
]);

addWords("Persone", [
  ["i genitori", "die Eltern"], ["il marito", "der Ehemann", "die Ehemänner"], ["la moglie", "die Ehefrau", "die Ehefrauen"],
  ["la zia", "die Tante", "die Tanten"], ["il testimone", "der Zeuge", "die Zeugen"]
]);

addWords("Tempo libero", [
  ["la palla", "der Ball", "die Bälle"], ["la bambola", "die Puppe", "die Puppen"],
  ["la caramella / il dolcetto", "die Süßigkeit", "die Süßigkeiten"], ["la torta al cioccolato", "der Schokoladenkuchen", "die Schokoladenkuchen"],
  ["la festa / celebrazione", "die Feier", "die Feiern"], ["il tempo libero / il divertimento", "der Spaß"],
  ["il sogno", "der Traum", "die Träume"], ["la possibilità / occasione", "die Chance", "die Chancen"],
  ["lo sguardo", "der Blick", "die Blicke"], ["la classe", "die Klasse", "die Klassen"],
  ["il sogno professionale", "der Traumberuf", "die Traumberufe"], ["la discussione", "die Diskussion", "die Diskussionen"]
]);

addWords("Casa", [
  ["il televisore", "der Fernseher", "die Fernseher"], ["il contatto", "der Kontakt", "die Kontakte"],
  ["il momento / l'occasione", "der Augenblick", "die Augenblicke"], ["il giardino", "der Garten", "die Gärten"],
  ["il muro / la parete", "die Wand", "die Wände"], ["il dipinto / l'immagine", "das Bild", "die Bilder"]
]);

addWords("Lavoro", [
  ["la segretaria", "die Sekretärin", "die Sekretärinnen"], ["l'autore", "der Autor", "die Autoren"],
  ["il funzionario pubblico", "der Beamte", "die Beamten"]
]);

addWords("Città", [
  ["il cinema", "das Kino", "die Kinos"], ["il tram", "die Straßenbahn", "die Straßenbahnen"],
  ["la deviazione stradale", "die Umleitung", "die Umleitungen"]
]);

addWords("Abbigliamento", [
  ["i jeans", "die Jeans"], ["il maglione", "der Pullover", "die Pullover"], ["la scarpa sportiva", "der Sportschuh", "die Sportschuhe"],
  ["gli occhiali da sole", "die Sonnenbrille", "die Sonnenbrillen"]
]);

addWords("Lavoro", [
  ["la nota; l'osservazione", "die Bemerkung", "die Bemerkungen"], ["la citazione / dichiarazione", "die Aussage", "die Aussagen"]
]);

addWords("Grammatica", [
  ["il caso grammaticale", "der Fall", "die Fälle"], ["il nominativo", "der Nominativ"], ["l'accusativo", "der Akkusativ"],
  ["il dativo", "der Dativ"], ["il genitivo", "der Genitiv"], ["la declinazione", "die Deklination", "die Deklinationen"],
  ["la desinenza", "die Endung", "die Endungen"], ["l'articolo", "der Artikel", "die Artikel"],
  ["il pronome", "das Pronomen", "die Pronomen"], ["il pronome personale", "das Personalpronomen", "die Personalpronomen"],
  ["il pronome possessivo", "das Possessivpronomen", "die Possessivpronomen"], ["il pronome riflessivo", "das Reflexivpronomen", "die Reflexivpronomen"],
  ["l'aggettivo", "das Adjektiv", "die Adjektive"], ["il sostantivo", "das Substantiv", "die Substantive"],
  ["la preposizione", "die Präposition", "die Präpositionen"], ["la congiunzione", "die Konjunktion", "die Konjunktionen"],
  ["la proposizione principale", "der Hauptsatz", "die Hauptsätze"], ["la proposizione subordinata", "der Nebensatz", "die Nebensätze"],
  ["il verbo separabile", "das trennbare Verb", "die trennbaren Verben"], ["il verbo inseparabile", "das untrennbare Verb", "die untrennbaren Verben"],
  ["il prefisso", "das Präfix", "die Präfixe"], ["il complemento oggetto", "das Akkusativobjekt", "die Akkusativobjekte"],
  ["il complemento di termine", "das Dativobjekt", "die Dativobjekte"], ["il soggetto", "das Subjekt", "die Subjekte"],
  ["il predicato", "das Prädikat", "die Prädikate"], ["la forma verbale / il tempo verbale", "die Zeitform", "die Zeitformen"],
  ["il presente", "das Präsens"], ["il passato prossimo", "das Perfekt"], ["il participio passato", "das Partizip II"],
  ["il preterito", "das Präteritum"], ["l'infinito", "der Infinitiv", "die Infinitive"], ["l'ordine delle parole", "die Wortstellung"],
  ["il comparativo", "der Komparativ", "die Komparative"], ["il superlativo", "der Superlativ", "die Superlative"],
  ["la frase concessiva", "der Konzessivsatz", "die Konzessivsätze"], ["la coniugazione", "die Konjugation", "die Konjugationen"],
  ["l'ausiliare", "das Hilfsverb", "die Hilfsverben"], ["il genere grammaticale", "das grammatische Geschlecht", "die grammatischen Geschlechter"],
  ["la regola", "die Regel", "die Regeln"], ["l'esempio", "das Beispiel", "die Beispiele"], ["l'errore", "der Fehler", "die Fehler"]
]);

addWords("Scuola e formazione", [
  ["il collegio", "das Internat", "die Internate"], ["l'anatomia", "die Anatomie"], ["la storia", "die Geschichte", "die Geschichten"],
  ["il tamburo / la batteria", "das Schlagzeug", "die Schlagzeuge"], ["il teatro", "das Theater", "die Theater"],
  ["il musicista", "der Musiker", "die Musiker"], ["gli studi universitari", "das Studium", "die Studien"],
  ["la penna", "der Kugelschreiber", "die Kugelschreiber"], ["la pagella / il certificato", "das Zeugnis", "die Zeugnisse"]
]);

// Forme irregolari del participio passato tratte dalla tabella dei verbi B1.
const irregularParticiplePairs = `
abfahren|abgefahren abfliegen|abgeflogen abgeben|abgegeben abheben|abgehoben abhängen|abgehangen ablesen|abgelesen abnehmen|abgenommen abraten|abgeraten abschließen|abgeschlossen abziehen|abgezogen
anbieten|angeboten anfangen|angefangen angehen|angegangen anhaben|angehabt ankommen|angekommen anlassen|angelassen annehmen|angenommen anrufen|angerufen anschließen|angeschlossen ansehen|angesehen ansprechen|angesprochen anstehen|angestanden anziehen|angezogen
auffallen|aufgefallen aufgeben|aufgegeben aufhalten|aufgehalten aufhängen|aufgehängt aufladen|aufgeladen aufschlagen|aufgeschlagen aufschreiben|aufgeschrieben aufstehen|aufgestanden auftreten|aufgetreten aufwachsen|aufgewachsen
ausdenken|ausgedacht ausgeben|ausgegeben ausgehen|ausgegangen ausgleichen|ausgeglichen aushalten|ausgehalten auskennen|ausgekannt ausladen|ausgeladen ausleihen|ausgeliehen ausschlafen|ausgeschlafen aussehen|ausgesehen aussprechen|ausgesprochen aussteigen|ausgestiegen aussterben|ausgestorben ausziehen|ausgezogen
backen|gebacken bedenken|bedacht begeben|begeben beginnen|begonnen behalten|behalten bekommen|bekommen benehmen|benommen beraten|beraten beschreiben|beschrieben besitzen|besessen bestehen|bestanden betragen|betragen betreiben|betrieben betrügen|betrogen beweisen|bewiesen bewerben|beworben beziehen|bezogen bieten|geboten binden|gebunden bitten|gebeten bleiben|geblieben brechen|gebrochen brennen|gebrannt bringen|gebracht
denken|gedacht drankommen|drangekommen einbringen|eingebracht einfallen|eingefallen eingeben|eingegeben eingehen|eingegangen einhalten|eingehalten einladen|eingeladen einnehmen|eingenommen einschlafen|eingeschlafen einschlagen|eingeschlagen einsteigen|eingestiegen eintragen|eingetragen einwerfen|eingeworfen einziehen|eingezogen
empfangen|empfangen empfehlen|empfohlen entlanggehen|entlanggegangen entnehmen|entnommen entscheiden|entschieden entsprechen|entsprochen entstehen|entstanden entwerfen|entworfen erfahren|erfahren erfinden|erfunden erhalten|erhalten erkennen|erkannt erraten|erraten erscheinen|erschienen erschießen|erschossen erschließen|erschlossen erschrecken|erschrocken essen|gegessen fahren|gefahren fallen|gefallen fernsehen|ferngesehen finden|gefunden fliegen|geflogen fliehen|geflohen fressen|gefressen
geben|gegeben gefallen|gefallen gehen|gegangen gelingen|gelungen gelten|gegolten genießen|genossen geraten|geraten geschehen|geschehen gewinnen|gewonnen gießen|gegossen greifen|gegriffen gutschreiben|gutgeschrieben halten|gehalten heben|gehoben heimkommen|heimgekommen heißen|geheißen helfen|geholfen herankommen|herangekommen herausfinden|herausgefunden herausnehmen|herausgenommen herunterladen|heruntergeladen hierherkommen|hierhergekommen hinaufgehen|hinaufgegangen hineingehen|hineingegangen hinfahren|hingefahren hingehen|hingegangen hinsehen|hingesehen hinterlassen|hinterlassen hochladen|hochgeladen hochziehen|hochgezogen hängen|gehangen kennen|gekannt klarkommen|klargekommen klingen|geklungen kommen|gekommen laden|geladen lassen|gelassen laufen|gelaufen leihen|geliehen lesen|gelesen liegen|gelegen losfahren|losgefahren losgehen|losgegangen lügen|gelogen melken|gemolken messen|gemessen mitbringen|mitgebracht mithelfen|mitgeholfen mitlesen|mitgelesen mitnehmen|mitgenommen mitsingen|mitgesungen mögen|gemocht nachdenken|nachgedacht nachgeben|nachgegeben nehmen|genommen nennen|genannt raten|geraten rausgehen|rausgegangen reiten|geritten rennen|gerannt riechen|gerochen rufen|gerufen scheinen|geschienen schiefgehen|schiefgegangen schießen|geschossen schlafen|geschlafen schlagen|geschlagen schließen|geschlossen schmelzen|geschmolzen schneiden|geschnitten schreiben|geschrieben schweigen|geschwiegen schwimmen|geschwommen sehen|gesehen sein|gewesen singen|gesungen sitzen|gesessen sprechen|gesprochen springen|gesprungen stattfinden|stattgefunden stechen|gestochen stehen|gestanden stehlen|gestohlen steigen|gestiegen sterben|gestorben stinken|gestunken streiten|gestritten teilnehmen|teilgenommen tragen|getragen treffen|getroffen trinken|getrunken umsehen|umgesehen umsteigen|umgestiegen umziehen|umgezogen unterhalten|unterhalten unternehmen|unternommen unterschreiben|unterschrieben unterstreichen|unterstrichen verbinden|verbunden verbringen|verbracht vergehen|vergangen vergessen|vergessen vergleichen|verglichen vergraben|vergraben verhalten|verhalten verlaufen|verlaufen verlieren|verloren vermeiden|vermieden vernehmen|vernommen verraten|verraten verschieben|verschoben verschlafen|verschlafen verschreiben|verschrieben verschwinden|verschwunden versprechen|versprochen verstehen|verstanden verzeihen|verziehen vorbeifliegen|vorbeigeflogen vorbeigehen|vorbeigegangen vorgehen|vorgegangen vorkommen|vorgekommen vorlesen|vorgelesen vornehmen|vorgenommen vorschlagen|vorgeschlagen vorsingen|vorgesungen vortragen|vorgetragen wachsen|gewachsen waschen|gewaschen wegfahren|weggefahren weggehen|weggegangen weglassen|weggelassen wegwerfen|weggeworfen wegziehen|weggezogen weitergeben|weitergegeben weiterhelfen|weitergeholfen weiterlesen|weitergelesen weiterschreiben|weitergeschrieben werben|geworben werden|geworden werfen|geworfen widersprechen|widersprochen wiederfinden|wiedergefunden wissen|gewusst zerreißen|zerrissen ziehen|gezogen zugehen|zugegangen zunehmen|zugenommen zurückgehen|zurückgegangen zurückkommen|zurückgekommen zurückrufen|zurückgerufen zuwenden|zugewandt zwingen|gezwungen übernehmen|übernommen übersehen|übersehen überweisen|überwiesen überwinden|überwunden
`.trim();
const irregularParticipleForms = Object.fromEntries(
  irregularParticiplePairs.split(/\s+/).map((pair) => pair.split("|"))
);
Object.assign(irregularParticipleForms, {
  haben: "gehabt", tun: "getan", wollen: "gewollt", können: "gekonnt", müssen: "gemusst", dürfen: "gedurft", sollen: "gesollt", "spazieren gehen": "spazieren gegangen",
  "auswendig lernen": "auswendig gelernt", "werbung machen": "Werbung gemacht",
  wehtun: "wehgetan", leidtun: "leidgetan", wiederholen: "wiederholt", erschrecken: "erschrocken / erschreckt",
  zusammenbrechen: "zusammengebrochen", zusammentreffen: "zusammengetroffen", erbrechen: "erbrochen", biegen: "gebogen",
  zurückerhalten: "zurückerhalten", fangen: "gefangen", zerbrechen: "zerbrochen",
  antworten: "geantwortet", gebären: "geboren", widerstehen: "widerstanden",
  betreffen: "betroffen", besprechen: "besprochen", leiden: "gelitten", verlassen: "verlassen"
});

const separablePrefixes = [
  "durcheinander", "auseinander", "herein", "heraus", "herum", "heran", "hierher", "hinauf", "hinein",
  "entlang", "vorbei", "zurück", "zusammen", "weiter", "wohl", "hoch", "heim", "los", "mit", "nach",
  "weg", "hinzu", "wahr", "hin", "her", "ab", "an", "auf", "aus", "bei", "ein", "fest", "fort", "raus",
  "rein", "um", "vor", "zu", "wieder"
];
const inseparablePrefixes = ["be", "emp", "ent", "er", "ge", "miss", "ver", "zer", "über", "unter"];
const verbRowsWithParticiple = new Set(["tanzen", "singen", "kochen", "schwimmen"]);

function verbInfinitive(target) {
  const phrase = target.toLocaleLowerCase("de").split(";")[0]
    .replace(/\s+(?:an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)\s*\+\s*(?:akk\.|dat\.)\s*$/i, "")
    .replace(/\s*\+\s*(?:akk\.|dat\.)\s*$/i, "")
    .replace(/\s+(?:an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)\s*$/i, "")
    .trim();
  if (phrase.startsWith("es geht")) return "gehen";
  if (phrase === "spazieren gehen" || phrase === "auswendig lernen" || phrase === "werbung machen") return phrase;
  const tokens = phrase.match(/[a-zäöüß]+/g) || [];
  const candidates = tokens.filter((token) => token.endsWith("en") || token.endsWith("eln") || token.endsWith("ern") || token === "sein" || token === "tun");
  return candidates[candidates.length - 1] || tokens[tokens.length - 1] || phrase;
}

function weakParticiple(verb) {
  const stem = verb.endsWith("eln") || verb.endsWith("ern") ? verb.slice(0, -1) : verb.slice(0, -2);
  const needsE = /(?:[dt]|gn|fn|chn|tm|dn|kn)$/.test(stem);
  return `${stem}${needsE ? "et" : "t"}`;
}

function makeParticiple(verb) {
  if (irregularParticipleForms[verb]) return irregularParticipleForms[verb];
  if (verb.endsWith("ieren")) return `${verb.slice(0, -2)}t`;
  const prefix = separablePrefixes.find((candidate) => verb.startsWith(candidate) && verb.length > candidate.length + 2);
  if (prefix) {
    const root = verb.slice(prefix.length);
    return `${prefix}${irregularParticipleForms[root] || makeParticiple(root)}`;
  }
  const hasInseparablePrefix = inseparablePrefixes.some((candidate) => verb.startsWith(candidate));
  return `${hasInseparablePrefix ? "" : "ge"}${weakParticiple(verb)}`;
}

// Forme alla terza persona singolare, utili per confrontare Präteritum e Perfekt.
// I prefissi separabili vengono spostati in fondo alla forma coniugata.
const irregularPrateritumPairs = `
backen|backte bedenken|bedachte begeben|begab beginnen|begann behalten|behielt bekommen|bekam benehmen|benahm beraten|beriet beschreiben|beschrieb besitzen|besaß bestehen|bestand betragen|betrug betreiben|betrieb betreffen|betraf betrügen|betrog beweisen|bewies bewerben|bewarb beziehen|bezog bieten|bot binden|band bitten|bat bleiben|blieb brechen|brach brennen|brannte bringen|brachte
denken|dachte empfangen|empfing empfehlen|empfahl entscheiden|entschied entsprechen|entsprach entstehen|entstand entwerfen|entwarf erfahren|erfuhr erfinden|erfand erhalten|erhielt erkennen|erkannte erraten|erriet erscheinen|erschien erschießen|erschoss erschließen|erschloss essen|aß fahren|fuhr fallen|fiel finden|fand fliegen|flog fliehen|floh fressen|fraß geben|gab gefallen|gefiel gehen|ging gelingen|gelang gelten|galt genießen|genoss geraten|geriet geschehen|geschah gewinnen|gewann gießen|goss greifen|griff halten|hielt heben|hob heißen|hieß helfen|half
fangen|fing gebären|gebar graben|grub hängen|hing haben|hatte hauen|haute kennen|kannte klingen|klang kommen|kam laden|lud lassen|ließ laufen|lief leiden|litt leihen|lieh lesen|las liegen|lag lügen|log melken|melkte messen|maß mögen|mochte nehmen|nahm nennen|nannte raten|riet reiten|ritt rennen|rannte riechen|roch rufen|rief scheinen|schien schießen|schoss schlagen|schlug schließen|schloss schmelzen|schmolz schneiden|schnitt schreiben|schrieb schweigen|schwieg schwimmen|schwamm sehen|sah sein|war singen|sang sinken|sank sitzen|saß sprechen|sprach springen|sprang stechen|stach stehen|stand stehlen|stahl steigen|stieg sterben|starb stinken|stank streiten|stritt
tragen|trug treffen|traf trinken|trank tun|tat verderben|verdarb vergessen|vergaß vergleichen|verglich verlieren|verlor vermeiden|vermied verzeihen|verzieh wachsen|wuchs waschen|wusch weichen|wich werden|wurde werfen|warf wiegen|wog wissen|wusste wenden|wandte werben|warb widersprechen|widersprach winden|wand wiederholen|wiederholte ziehen|zog zerreißen|zerriss zwingen|zwang
aufhängen|hängte_auf beteiligen|beteiligte teilnehmen|nahm_teil verabschieden|verabschiedete verabreden|verabredete
fernsehen|sah_fern gutschreiben|schrieb_gut klarkommen|kam_klar schiefgehen|ging_schief stattfinden|fand_statt
leidtun|tat_leid wehtun|tat_weh hinterlassen|hinterließ streichen|strich
schlafen|schlief schieben|schob schwinden|schwand weisen|wies
`.trim();
const irregularPrateritumForms = Object.fromEntries(
  irregularPrateritumPairs.split(/\s+/).map((pair) => pair.split("|"))
);
Object.assign(irregularPrateritumForms, {
  können: "konnte", müssen: "musste", dürfen: "durfte", sollen: "sollte"
});

const prateritumSeparablePrefixes = [
  "durcheinander", "auseinander", "herein", "heraus", "herum", "heran", "hierher", "hinauf", "hinein",
  "entlang", "vorbei", "zurück", "zusammen", "weiter", "wohl", "hoch", "heim", "los", "mit", "nach",
  "weg", "hinzu", "dran", "fern", "gut", "klar", "schief", "wahr", "hin", "her", "ab", "an", "auf", "aus", "bei", "ein", "fest", "fort", "raus",
  "rein", "um", "vor", "zu", "wieder"
];
const prateritumInseparablePrefixes = ["be", "emp", "ent", "er", "ge", "miss", "ver", "zer", "über", "unter", "wider"];

function weakPrateritum(verb) {
  let stem = verb.endsWith("eln") || verb.endsWith("ern") ? verb.slice(0, -1) : verb.slice(0, -2);
  const needsE = /(?:[dt]|gn|fn|chn|tm|dn|kn)$/.test(stem);
  return `${stem}${needsE ? "e" : ""}te`;
}

function makePrateritumParts(verb) {
  if (irregularPrateritumForms[verb]) {
    const [finite, particle = ""] = irregularPrateritumForms[verb].split("_");
    return { finite, particle };
  }

  const separablePrefix = prateritumSeparablePrefixes
    .find((candidate) => verb.startsWith(candidate) && verb.length > candidate.length + 2);
  if (separablePrefix) {
    const root = verb.slice(separablePrefix.length);
    const rootParts = makePrateritumParts(root);
    return { finite: `${rootParts.finite}${rootParts.particle ? ` ${rootParts.particle}` : ""}`, particle: separablePrefix };
  }

  const inseparablePrefix = prateritumInseparablePrefixes
    .find((candidate) => verb.startsWith(candidate) && verb.length > candidate.length + 2);
  if (inseparablePrefix) {
    const root = verb.slice(inseparablePrefix.length);
    const rootParts = makePrateritumParts(root);
    return { finite: `${inseparablePrefix}${rootParts.finite}${rootParts.particle ? ` ${rootParts.particle}` : ""}`, particle: "" };
  }

  return { finite: irregularPrateritumForms[verb] || weakPrateritum(verb), particle: "" };
}

function cleanVerbTarget(target) {
  return target.split(";")[0]
    .replace(/\s+(?:an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)\s*\+\s*(?:akk\.|dat\.|gen\.)[\s\S]*$/i, "")
    .replace(/\s*\+\s*(?:akk\.|dat\.|gen\.)[\s\S]*$/i, "")
    .trim();
}

const fixedVerbForms = {
  "spazieren gehen": { prateritum: "ging spazieren", auxiliary: "sein" },
  "auswendig lernen": { prateritum: "lernte auswendig", auxiliary: "haben" },
  "werbung machen": { prateritum: "machte Werbung", auxiliary: "haben" },
  "ernst nehmen": { prateritum: "nahm ernst", auxiliary: "haben", participle: "ernst genommen" },
  "tipps geben": { prateritum: "gab Tipps", auxiliary: "haben", participle: "Tipps gegeben" },
  "erfahrungen sammeln": { prateritum: "sammelte Erfahrungen", auxiliary: "haben", participle: "Erfahrungen gesammelt" },
  "die aufgaben aufteilen": { prateritum: "teilte die Aufgaben auf", auxiliary: "haben", participle: "die Aufgaben aufgeteilt" },
  "sich handeln": { prateritum: "es handelte sich darum", auxiliary: "haben", perfekt: "es hat sich darum gehandelt" },
  "es geht": { prateritum: "es ging darum", auxiliary: "sein", participle: "darum gegangen" },
  "zufrieden sein": { prateritum: "war zufrieden", auxiliary: "sein", participle: "zufrieden gewesen" }
};

const seinPerfektVerbs = new Set(`
abfahren abfliegen ankommen auffallen aufgehen aufstehen aufwachen aufwachsen auftreten ausgehen aussteigen aussterben
bleiben drankommen einfallen eingehen einschlafen einsteigen einziehen entlanggehen entstehen eintreten erscheinen fallen fahren fliegen fliehen landen
gelingen geschehen gehen heimkommen herankommen hereinkommen hierherkommen hinaufgehen hineingehen hinfahren hingehen klarkommen kommen laufen
losfahren losgehen passieren rausgehen reisen schiefgehen schwimmen sein springen steigen sterben stolpern verschwinden wachsen wandern wegfahren weggehen
werden zurückgehen zurückkommen zufallen folgen vergehen umziehen reiten zusammenbrechen zusammentreffen zusammenziehen auswandern einwandern
`.trim().split(/\s+/).filter((verb) => !verb.endsWith("?")));

function verbAuxiliary(verb, reflexive, fixed) {
  if (fixed?.auxiliary) return fixed.auxiliary;
  if (reflexive) return "haben";
  if (verb === "sein" || verb === "werden") return "sein";
  if (verb === "stattfinden" || verb === "anstehen" || verb === "zunehmen") return "haben";
  if (seinPerfektVerbs.has(verb)) return "sein";
  const prefix = prateritumSeparablePrefixes.find((candidate) => verb.startsWith(candidate) && verb.length > candidate.length + 2);
  const root = prefix ? verb.slice(prefix.length) : "";
  if (root && seinPerfektVerbs.has(root)) return "sein";
  return "haben";
}

function makeVerbForms(word) {
  const target = cleanVerbTarget(word.de);
  const normalizedTarget = target.toLocaleLowerCase("de");
  const fixed = fixedVerbForms[normalizedTarget] || fixedVerbForms[word.participlePrompt?.toLocaleLowerCase("de")];
  const verb = verbInfinitive(target);
  if (normalizedTarget === "ausziehen") {
    return {
      prateritum: "zog aus (traslocare) / zog sich aus (spogliarsi)",
      perfekt: "ist ausgezogen (traslocare) / hat sich ausgezogen (spogliarsi)"
    };
  }
  if (normalizedTarget === "schmelzen") {
    return {
      prateritum: "schmolz (sciogliersi) / schmolz (fondere)",
      perfekt: "ist geschmolzen (sciogliersi) / hat geschmolzen (fondere)"
    };
  }
  if (normalizedTarget === "erschrecken") {
    return {
      prateritum: "erschrak (spaventarsi) / erschreckte (spaventare)",
      perfekt: "ist erschrocken (spaventarsi) / hat erschreckt (spaventare)"
    };
  }
  if (fixed) {
    const participle = fixed.participle || word.participle;
    return {
      prateritum: fixed.prateritum,
      perfekt: fixed.perfekt || `${fixed.auxiliary === "sein" ? "ist" : "hat"} ${participle}`
    };
  }

  const tokens = target.match(/[a-zäöüß]+/gi) || [];
  const verbIndex = tokens.map((token) => token.toLocaleLowerCase("de")).lastIndexOf(verb);
  const beforeVerb = verbIndex >= 0 ? tokens.slice(0, verbIndex) : [];
  const reflexive = beforeVerb.some((token) => token.toLocaleLowerCase("de") === "sich");
  const complements = beforeVerb.filter((token) => token.toLocaleLowerCase("de") !== "sich").join(" ");
  const parts = makePrateritumParts(verb);
  const auxiliary = verbAuxiliary(verb, reflexive);
  const reflexivePart = reflexive ? `sich${complements ? ` ${complements}` : ""}` : complements;
  const prateritum = [parts.finite, reflexivePart, parts.particle].filter(Boolean).join(" ");
  const participle = word.participle;
  const perfekt = [auxiliary === "sein" ? "ist" : "hat", reflexivePart, participle].filter(Boolean).join(" ");
  return { prateritum, perfekt };
}

const addStableWords = (category, rows, lesson = 16) => {
  for (const [slug, it, de, plural = ""] of rows) {
    window.VOCABULARY.push({ id: `l${lesson}-${slug}`, it, de, plural, category });
  }
};

addStableWords("Verbi", [
  ["verb-zerbrechen", "rompere; spezzare", "zerbrechen"], ["verb-fangen", "catturare; prendere", "fangen"],
  ["verb-gebrauchen", "usare; servirsi di", "gebrauchen"], ["verb-verschmutzen", "sporcare", "verschmutzen"],
  ["verb-festnehmen", "arrestare", "festnehmen"], ["verb-pflanzen", "piantare", "pflanzen"],
  ["verb-aufnehmen", "registrare (audio)", "aufnehmen"], ["verb-loeschen", "cancellare; eliminare", "löschen"],
  ["verb-oeffnen", "aprire", "öffnen"], ["verb-zubereiten", "preparare (un pasto)", "zubereiten"],
  ["verb-verbrauchen", "consumare", "verbrauchen"], ["verb-beeinflussen", "influenzare", "beeinflussen"],
  ["verb-foerdern", "favorire; promuovere", "fördern"], ["verb-verzichten", "rinunciare a", "verzichten auf + Akk."],
  ["verb-probieren", "assaggiare; provare", "probieren"], ["verb-kosten", "assaggiare (gustare)", "kosten"],
  ["verb-ernaehren", "alimentarsi", "sich ernähren"]
]);

addStableWords("Aggettivi", [
  ["adj-frisch", "fresco", "frisch"], ["adj-tiefgekuehlt", "surgelato", "tiefgekühlt"],
  ["adj-fettarm", "povero di grassi", "fettarm"], ["adj-fettreich", "ricco di grassi", "fettreich"],
  ["adj-gesund", "sano", "gesund"], ["adj-ungesund", "malsano", "ungesund"],
  ["adj-nachhaltig", "sostenibile", "nachhaltig"], ["adj-umweltfreundlich", "rispettoso dell'ambiente", "umweltfreundlich"],
  ["adj-lokal", "locale", "lokal"], ["adj-regional", "regionale; a chilometro zero", "regional"],
  ["adj-vegan", "vegano (aggettivo)", "vegan"], ["adj-vegetarisch", "vegetariano (aggettivo)", "vegetarisch"],
  ["adj-koestlich", "squisito", "köstlich"], ["adj-geschmacklos", "insapore", "geschmacklos"],
  ["adj-scharf", "piccante", "scharf"], ["adj-sauer", "acido", "sauer"],
  ["adj-salzig", "salato", "salzig"], ["adj-satt", "sazio", "satt"]
]);

addStableWords("Alimentazione", [
  ["food-ernaehrung", "l'alimentazione", "die Ernährung"],
  ["food-essgewohnheit", "l'abitudine alimentare", "die Essgewohnheit", "die Essgewohnheiten"],
  ["food-trend", "la tendenza", "der Trend", "die Trends"],
  ["food-veganismus", "il veganismo", "der Veganismus"], ["food-vegetarismus", "il vegetarianismo", "der Vegetarismus"],
  ["food-vegetarier", "il vegetariano", "der Vegetarier", "die Vegetarier"], ["food-veganer", "il vegano", "der Veganer", "die Veganer"],
  ["food-allesesser", "l'onnivoro", "der Allesesser", "die Allesesser"], ["food-fleischesser", "il carnivoro", "der Fleischesser", "die Fleischesser"],
  ["food-fitness-influencer", "l'influencer del fitness", "der Fitness-Influencer", "die Fitness-Influencer"],
  ["food-konsument", "il consumatore attento ai prezzi", "der preisbewusste Konsument", "die preisbewussten Konsumenten"],
  ["food-zeitmanagement", "la gestione del tempo", "das Zeitmanagement"], ["food-fast-food", "il fast food", "das Fast Food"],
  ["food-slow-food", "lo slow food", "das Slow Food"], ["food-bio-produkt", "il prodotto biologico", "das Bio-Produkt", "die Bio-Produkte"],
  ["food-insekt", "l'insetto", "das Insekt", "die Insekten"], ["food-fleischsteuer", "la tassa sulla carne", "die Fleischsteuer", "die Fleischsteuern"],
  ["food-diaet", "la dieta", "die Diät", "die Diäten"], ["food-zukunftsnahrung", "il cibo del futuro", "die Zukunftsnahrung"],
  ["food-zutat", "l'ingrediente", "die Zutat", "die Zutaten"], ["food-kalorie", "la caloria", "die Kalorie", "die Kalorien"],
  ["food-bio-bauer", "l'agricoltore biologico", "der Bio-Bauer", "die Bio-Bauern"],
  ["food-naehrstoff", "il nutriente", "der Nährstoff", "die Nährstoffe"], ["food-vitamin", "la vitamina", "das Vitamin", "die Vitamine"],
  ["food-nachhaltigkeit", "la sostenibilità", "die Nachhaltigkeit"],
  ["food-umweltbelastung", "l'impatto ambientale", "die Umweltbelastung", "die Umweltbelastungen"],
  ["food-massentierhaltung", "l'allevamento intensivo", "die Massentierhaltung"], ["food-tierschutz", "la tutela degli animali", "der Tierschutz"],
  ["food-lebensmittelverschwendung", "lo spreco alimentare", "die Lebensmittelverschwendung"],
  ["food-genuss", "il piacere del cibo", "der Genuss"], ["food-schlechtes-gewissen", "il senso di colpa", "das schlechte Gewissen"]
]);

addStableWords("Aggettivi", [
  ["adj-zu-feucht", "troppo umido", "zu feucht"]
], 17);

addStableWords("Verbi", [
  ["verb-sich-lohnen", "valere la pena", "sich lohnen"]
], 17);

addStableWords("Verbi", [
  ["verb-tipps-geben", "dare consigli", "Tipps geben"],
  ["verb-ausschliessen", "escludere; non escludere", "ausschließen"],
  ["verb-verdauen", "digerire", "verdauen"],
  ["verb-vermitteln", "trasmettere; comunicare", "vermitteln"],
  ["verb-versuchen", "tentare; provare", "versuchen"],
  ["verb-aufbauen", "basare (su); costruire", "aufbauen"],
  ["verb-wechseln", "cambiare; sostituire", "wechseln"],
  ["verb-vertrauen", "fidarsi di", "vertrauen + Dat."],
  ["verb-bewirtschaften", "coltivare; gestire un terreno", "bewirtschaften"],
  ["verb-konsumieren", "consumare", "konsumieren"],
  ["verb-wuerzen", "condire; insaporire", "würzen"],
  ["verb-kotzen", "vomitare (colloquiale)", "kotzen"],
  ["verb-erbrechen", "vomitare", "erbrechen"]
], 18);

addStableWords("Aggettivi", [
  ["adj-winzig", "minuscolo/a", "winzig"], ["adj-riesig", "enorme; gigantesco/a", "riesig"],
  ["adj-dick", "corpulento/a; grosso/a", "dick"], ["adj-duenn", "magro/a; sottile", "dünn"],
  ["adj-mollig", "paffutello/a", "mollig"], ["adj-schlank", "snello/a; slanciato/a", "schlank"],
  ["adj-fett", "grasso/a", "fett"], ["adj-duerr", "emaciato/a; molto magro/a", "dürr"],
  ["adj-mager", "magro/a; scarno/a", "mager"], ["adj-schmaechtig", "esile; mingherlino/a", "schmächtig"],
  ["adj-schmal", "stretto/a; esile", "schmal"], ["adj-attraktiv", "attraente", "attraktiv"],
  ["adj-feminin", "femminile", "feminin"], ["adj-maskulin", "mascolino", "maskulin"],
  ["adj-schwach", "debole", "schwach"], ["adj-rund", "rotondo/a", "rund"],
  ["adj-laenglich", "allungato/a", "länglich"], ["adj-blass", "pallido/a", "blass"],
  ["adj-sonnengebraeunt", "abbronzato/a", "sonnengebräunt"], ["adj-tief", "infossato/a; profondo/a", "tief"],
  ["adj-hervorstehend", "sporgente", "hervorstehend"], ["adj-hell", "chiaro/a", "hell"],
  ["adj-leuchtend", "luminoso/a; brillante", "leuchtend"], ["adj-hellblond", "biondo/a chiaro/a", "hellblond"],
  ["adj-dunkelblond", "biondo/a scuro/a", "dunkelblond"], ["adj-gestraehnt", "con mèches", "gesträhnt"],
  ["adj-bunt", "colorato/a", "bunt"], ["adj-gefaerbt", "tinto/a", "gefärbt"],
  ["adj-dicht", "folto/a; fitto/a", "dicht"], ["adj-gebunden", "legato/a", "gebunden"],
  ["adj-gestylt", "acconciato/a; pettinato/a", "gestylt"], ["adj-lockig", "riccio/a", "lockig"],
  ["adj-aufstehend", "ritto/a; che si solleva", "aufstehend"], ["adj-schuetter", "diradato/a; rado/a", "schütter"],
  ["adj-struppig", "arruffato/a; ispido/a", "struppig"], ["adj-knollig", "bitorzoluto/a", "knollig"],
  ["adj-gerade", "dritto/a", "gerade"], ["adj-leicht-gebogen", "leggermente curvo/a", "leicht gebogen"],
  ["adj-breit", "largo/a", "breit"], ["adj-voll", "pieno/a; carnoso/a", "voll"],
  ["adj-anliegend", "aderente", "anliegend"], ["adj-leicht-abstehend", "leggermente sporgente", "leicht abstehend"],
  ["adj-auffallend", "vistoso/a; appariscente", "auffallend"], ["adj-modern", "moderno/a", "modern"],
  ["adj-bequem", "comodo/a", "bequem"], ["adj-chic", "chic; elegante", "chic"],
  ["adj-cool", "cool; alla moda", "cool"], ["adj-spottbillig", "a prezzi stracciati", "spottbillig"],
  ["adj-dreckig", "sporco/a", "dreckig"], ["adj-sauber", "pulito/a", "sauber"],
  ["adj-schaebig", "trasandato/a; malridotto/a", "schäbig"], ["adj-schraeg", "strano/a; eccentrico/a", "schräg"],
  ["adj-eintoenig", "monotono/a", "eintönig"], ["adj-gepflegt", "curato/a", "gepflegt"],
  ["adj-jugendlich", "giovanile", "jugendlich"], ["adj-ordentlich", "ordinato/a", "ordentlich"],
  ["adj-professionell", "professionale", "professionell"], ["adj-schmutzig", "sporco/a", "schmutzig"],
  ["adj-serioes", "serio/a; rispettabile", "seriös"], ["adj-normal", "normale", "normal"],
  ["adj-trocken", "secco/a", "trocken"], ["adj-fettig", "grasso/a", "fettig"],
  ["adj-gemischt", "misto/a", "gemischt"], ["adj-hoch", "alto/a", "hoch"],
  ["adj-niedrig", "basso/a", "niedrig"], ["adj-eckig", "squadrato/a; spigoloso/a", "eckig"],
  ["adj-spitz", "appuntito/a", "spitz"], ["adj-vorstehend", "sporgente", "vorstehend"],
  ["adj-hellbraun", "marrone chiaro", "hellbraun"], ["adj-bruenett", "bruno/a; con capelli scuri", "brünett"],
  ["adj-ungepflegt", "trascurato/a; incolto/a", "ungepflegt"], ["adj-ausgewogen", "equilibrato/a (alimentazione)", "ausgewogen"],
  ["adj-ausgeglichen", "equilibrato/a; bilanciato/a", "ausgeglichen"], ["adj-neugierig", "curioso/a", "neugierig"],
  ["adj-negativ", "negativo/a", "negativ"], ["adj-tendenziell", "tendenzialmente", "tendenziell"],
  ["adj-proteinreich", "ricco/a di proteine", "proteinreich"], ["adj-persoenlich", "personale", "persönlich"],
  ["adj-schulterlang", "lungo/a fino alle spalle", "schulterlang"], ["adj-schneeweiss", "bianco/a come la neve", "schneeweiß"],
  ["adj-zerzaust", "arruffato/a; spettinato/a", "zerzaust"], ["adj-hochgesteckt", "raccolto/a (capelli)", "hochgesteckt"],
  ["adj-glatt-rasiert", "ben rasato/a", "glatt rasiert"]
], 18);

addStableWords("Parole utili", [
  ["word-bewusst", "essere consapevole di", "sich einer Sache bewusst sein"],
  ["word-seitdem", "da quando; da allora", "seitdem"]
], 18);

addStableWords("Cibo", [
  ["food-mensa", "la mensa", "die Mensa", "die Mensen"]
], 18);

addStableWords("Alimentazione", [
  ["food-dosenprodukt", "il prodotto in scatola", "das Dosenprodukt", "die Dosenprodukte"],
  ["food-fertiggericht", "il piatto pronto", "das Fertiggericht", "die Fertiggerichte"],
  ["food-kohlenhydrat", "il carboidrato", "das Kohlenhydrat", "die Kohlenhydrate"],
  ["food-trockenfrucht", "la frutta secca", "die Trockenfrucht", "die Trockenfrüchte"],
  ["food-schokoladenpaste", "la crema al cioccolato", "die Schokoladenpaste", "die Schokoladenpasten"],
  ["food-dessert", "il dessert", "das Dessert", "die Desserts"],
  ["food-haferflocke", "il fiocco d'avena", "die Haferflocke", "die Haferflocken"],
  ["food-protein", "la proteina", "das Protein", "die Proteine"],
  ["food-grillenmehl", "la farina di grillo", "das Grillenmehl"],
  ["food-wurm", "il verme", "der Wurm", "die Würmer"],
  ["food-rippchen", "la costina", "das Rippchen", "die Rippchen"],
  ["food-allesfresser", "l'onnivoro", "der Allesfresser", "die Allesfresser"],
  ["food-fleischfresser", "il carnivoro", "der Fleischfresser", "die Fleischfresser"],
  ["food-omnivore-ernaehrung", "l'alimentazione onnivora", "die omnivore Ernährung"]
], 18);

addStableWords("Lavoro", [
  ["work-unternehmen", "l'azienda; l'impresa", "das Unternehmen", "die Unternehmen"],
  ["work-arbeitsschicht", "il turno di lavoro", "die Arbeitsschicht", "die Arbeitsschichten"]
], 18);

addStableWords("Concetti e termini", [
  ["term-meinung", "l'opinione", "die Meinung", "die Meinungen"]
], 18);

addStableWords("Corpo e salute", [
  ["body-koerperbau", "la costituzione fisica", "der Körperbau"],
  ["body-augenbraue", "il sopracciglio", "die Augenbraue", "die Augenbrauen"],
  ["body-nase", "il naso", "die Nase", "die Nasen"],
  ["body-stirn", "la fronte", "die Stirn", "die Stirnen"],
  ["body-kinn", "il mento", "das Kinn", "die Kinne"],
  ["body-bart", "la barba", "der Bart", "die Bärte"],
  ["body-haut", "la pelle", "die Haut"],
  ["body-mittelscheitel", "la riga in mezzo", "der Mittelscheitel", "die Mittelscheitel"],
  ["body-stirnglatze", "la stempiatura; la calvizie sulla fronte", "die Stirnglatze", "die Stirnglatzen"],
  ["body-pferdeschwanz", "la coda di cavallo", "der Pferdeschwanz", "die Pferdeschwänze"],
  ["body-zopf", "la treccia", "der Zopf", "die Zöpfe"],
  ["body-stirnfranse", "la frangia", "die Stirnfranse", "die Stirnfransen"],
  ["body-straehne", "la ciocca (di capelli)", "die Strähne", "die Strähnen"],
  ["body-haarschnitt", "il taglio di capelli", "der Haarschnitt", "die Haarschnitte"],
  ["body-schnurrbart", "i baffi", "der Schnurrbart", "die Schnurrbärte"],
  ["body-kinnbart", "la barba al mento", "der Kinnbart", "die Kinnbärte"],
  ["body-stoppelbart", "la barba incolta", "der Stoppelbart", "die Stoppelbärte"],
  ["body-dreitagebart", "la barba di tre giorni", "der Dreitagebart"],
  ["body-koteletten", "le basette", "die Koteletten"],
  ["body-schnauz", "i baffi (colloquiale)", "der Schnauz", "die Schnäuze"],
  ["body-vollbart", "la barba folta", "der Vollbart", "die Vollbärte"],
  ["body-doppelkinn", "il doppio mento", "das Doppelkinn"],
  ["body-gruebchen", "la fossetta (del mento)", "das Grübchen", "die Grübchen"]
], 18);

addStableWords("Tempo e natura", [
  ["month-januar", "gennaio", "der Januar"], ["month-februar", "febbraio", "der Februar"],
  ["month-maerz", "marzo", "der März"], ["month-april", "aprile", "der April"],
  ["month-mai", "maggio", "der Mai"], ["month-juni", "giugno", "der Juni"],
  ["month-juli", "luglio", "der Juli"], ["month-september", "settembre", "der September"],
  ["month-oktober", "ottobre", "der Oktober"], ["month-november", "novembre", "der November"],
  ["month-dezember", "dicembre", "der Dezember"],
  ["term-silvesterabend", "la sera di San Silvestro", "der Silvesterabend"]
], 19);

addStableWords("Città", [
  ["place-querstrasse", "la traversa", "die Querstraße", "die Querstraßen"]
], 19);

addStableWords("Luoghi e geografia", [
  ["place-ostsee", "il Mar Baltico", "die Ostsee"]
], 19);

addStableWords("Scuola e formazione", [
  ["school-vorlesung", "la lezione universitaria", "die Vorlesung", "die Vorlesungen"],
  ["school-grammatikaufgabe", "l'esercizio di grammatica", "die Grammatikaufgabe", "die Grammatikaufgaben"]
], 19);

addStableWords("Lavoro", [
  ["work-geschaeftsleitung", "la direzione aziendale", "die Geschäftsleitung"],
  ["work-anwalt", "l'avvocato", "der Anwalt", "die Anwälte"]
], 19);

addStableWords("Persone", [
  ["person-reisende", "il/la viaggiatore/trice", "der/die Reisende", "die Reisenden"]
], 19);

addStableWords("Viaggi", [
  ["place-wartehalle", "la sala d'attesa", "die Wartehalle", "die Wartehallen"]
], 19);

addStableWords("Tempo libero", [
  ["leisure-puzzle", "il puzzle", "das Puzzle", "die Puzzles"],
  ["leisure-team", "la squadra; il team", "das Team", "die Teams"]
], 19);

addStableWords("Cibo", [
  ["food-buefett", "il buffet", "das Büfett (auch: Buffet)", "die Büfetts"]
], 19);

addStableWords("Concetti e termini", [
  ["term-grund", "il motivo; la ragione", "der Grund", "die Gründe"],
  ["term-ding", "la cosa", "das Ding", "die Dinge"],
  ["term-unfall", "l'incidente", "der Unfall", "die Unfälle"],
  ["term-vogel", "l'uccello", "der Vogel", "die Vögel"],
  ["term-streich", "lo scherzo; la marachella", "der Streich", "die Streiche"],
  ["term-teil", "il pezzo; la parte", "das Teil", "die Teile"],
  ["term-laune", "l'umore", "die Laune", "die Launen"],
  ["term-stress", "lo stress", "der Stress"], ["term-druck", "la pressione", "der Druck"],
  ["term-angelegenheit", "la faccenda; la questione", "die Angelegenheit", "die Angelegenheiten"],
  ["term-motto", "il motto", "das Motto", "die Mottos"], ["term-weile", "il tempo; un po' di tempo", "die Weile"]
], 19);

addStableWords("Parole utili", [
  ["word-inzwischen", "nel frattempo", "inzwischen"],
  ["word-eher", "piuttosto; più", "eher"],
  ["word-besonders", "specialmente; in particolare", "besonders"]
], 19);

addStableWords("Verbi", [
  ["verb-abbiegen", "svoltare", "abbiegen"],
  ["verb-nachbereiten", "rielaborare; ripassare dopo una lezione", "nachbereiten"],
  ["verb-sich-beschweren", "lamentarsi; sporgere reclamo", "sich beschweren"],
  ["verb-ausloesen", "provocare; scatenare", "auslösen"],
  ["verb-aufbleiben", "restare sveglio/a fino a tardi", "aufbleiben"]
], 19);

addStableWords("Aggettivi", [
  ["adj-gewissenhaft", "coscienzioso/a; scrupoloso/a", "gewissenhaft"],
  ["adj-gruendlich", "accurato/a; approfondito/a", "gründlich"],
  ["adj-unerwartet", "inaspettato/a", "unerwartet"],
  ["adj-heimatverbunden", "legato/a alla propria terra", "heimatverbunden"],
  ["adj-enttaeuscht", "deluso/a", "enttäuscht"],
  ["adj-hochbegabt", "molto dotato/a", "hochbegabt"],
  ["adj-anstrengend", "faticoso/a; impegnativo/a", "anstrengend"],
  ["adj-lustig", "divertente; buffo/a", "lustig"],
  ["adj-ehrgeizig", "ambizioso/a", "ehrgeizig"],
  ["adj-ruecksichtslos", "sconsiderato/a; senza riguardo", "rücksichtslos"],
  ["adj-euphorisch", "euforico/a", "euphorisch"],
  ["adj-gesellschaftlich", "sociale; relativo alla società", "gesellschaftlich"],
  ["adj-frustrierend", "frustrante", "frustrierend"],
  ["adj-deprimierend", "deprimente", "deprimierend"],
  ["adj-altbekannt", "ben noto/a da tempo", "altbekannt"],
  ["adj-gelassen", "calmo/a; sereno/a", "gelassen"],
  ["adj-freundlich", "cordiale; gentile", "freundlich"],
  ["adj-nett", "simpatico/a; gentile", "nett"],
  ["adj-gebraucht", "usato/a", "gebraucht"]
], 19);

addStableWords("Concetti e termini", [
  ["l20-feuerwerk", "i fuochi d'artificio", "das Feuerwerk", "die Feuerwerke"],
  ["l20-festmenue", "il menu delle feste", "das Festmenü", "die Festmenüs"],
  ["l20-silvestermenue", "il menu di San Silvestro", "das Silvestermenü", "die Silvestermenüs"],
  ["l20-rauch", "il fumo", "der Rauch"],
  ["l20-szenario", "lo scenario", "das Szenario", "die Szenarien"],
  ["l20-antikes-rom", "l'antica Roma", "das antike Rom"],
  ["l20-verspaetung", "il ritardo", "die Verspätung", "die Verspätungen"],
  ["l20-anschluss", "la coincidenza (treno o autobus)", "der Anschluss", "die Anschlüsse"],
  ["l20-durchsage", "l'annuncio all'altoparlante", "die Durchsage", "die Durchsagen"],
  ["l20-bordkarte", "la carta d'imbarco", "die Bordkarte", "die Bordkarten"],
  ["l20-gleisaenderung", "il cambio di binario", "die Gleisänderung", "die Gleisänderungen"],
  ["l20-unterkunft", "l'alloggio", "die Unterkunft", "die Unterkünfte"],
  ["l20-verpflegung", "il vitto; il trattamento (pensione completa o mezza pensione)", "die Verpflegung"],
  ["l20-kurtaxe", "la tassa di soggiorno", "die Kurtaxe", "die Kurtaxen"],
  ["l20-sehenswuerdigkeit", "l'attrazione turistica", "die Sehenswürdigkeit", "die Sehenswürdigkeiten"],
  ["l20-stadtfuehrung", "la visita guidata della città", "die Stadtführung", "die Stadtführungen"],
  ["l20-geheimtipp", "il consiglio da insider; il posto poco conosciuto", "der Geheimtipp", "die Geheimtipps"],
  ["l20-reiselust", "la voglia; il piacere di viaggiare", "die Reiselust"],
  ["l20-erholung", "il riposo; il recupero", "die Erholung"],
  ["l20-jugendherberge", "l'ostello della gioventù", "die Jugendherberge", "die Jugendherbergen"],
  ["l20-postkarte", "la cartolina", "die Postkarte", "die Postkarten"],
  ["l20-reisepanne", "l'imprevisto di viaggio", "die Reise-Panne", "die Reise-Pannen"],
  ["l20-kulturschock", "lo shock culturale", "der Kulturschock", "die Kulturschocks"],
  ["l20-natur", "la natura", "die Natur"],
  ["l20-staedtereise", "il viaggio in una città", "die Städtereise", "die Städtereisen"],
  ["l20-transportmittel", "il mezzo di trasporto", "das Transportmittel", "die Transportmittel"],
  ["l20-weltreise", "il giro del mondo", "die Weltreise", "die Weltreisen"],
  ["l20-smartphone", "lo smartphone", "das Smartphone", "die Smartphones"],
  ["l20-massentourismus", "il turismo di massa", "der Massentourismus"],
  ["l20-traumreise", "il viaggio dei sogni", "die Traumreise", "die Traumreisen"],
  ["l20-pass", "il passaporto", "der Pass", "die Pässe"],
  ["l20-reisebuero", "l'agenzia di viaggi", "das Reisebüro", "die Reisebüros"],
  ["l20-app", "l'applicazione; l'app", "die App", "die Apps"],
  ["l20-lotto", "la lotteria", "das Lotto"]
], 20);

addStableWords("Parole utili", [
  ["l20-mehr-oder-weniger", "più o meno", "mehr oder weniger"],
  ["l20-inbegriffen", "incluso/a; compreso/a", "inbegriffen; inklusive"],
  ["l20-ausgebucht", "tutto esaurito; al completo", "ausgebucht"],
  ["l20-ausser", "tranne; eccetto", "außer"],
  ["l20-digital-detox", "disintossicazione digitale", "Digital Detox"]
], 20);

addStableWords("Aggettivi", [
  ["l20-wohlgesonnen", "ben disposto/a verso qualcuno", "wohlgesonnen"],
  ["l20-stimmungsvoll", "suggestivo/a; dall'atmosfera coinvolgente", "stimmungsvoll"],
  ["l20-feucht", "umido/a", "feucht"],
  ["l20-atemberaubend", "mozzafiato", "atemberaubend"],
  ["l20-malerisch", "pittoresco/a", "malerisch"],
  ["l20-allein", "solo/a; da solo/a", "allein"]
], 20);

addStableWords("Verbi", [
  ["l20-verpassen", "perdere (un treno, un autobus o un'occasione)", "verpassen"],
  ["l20-stornieren", "annullare (una prenotazione)", "stornieren"],
  ["l20-einchecken", "fare il check-in", "einchecken"],
  ["l20-auschecken", "fare il check-out", "auschecken"],
  ["l20-bummeln", "gironzolare; passeggiare per negozi", "bummeln"]
], 20);

addStableWords("Verbi", [
  ["l21-sich-aergern-ueber", "arrabbiarsi per; essere infastidito/a da", "sich ärgern über + Akk."],
  ["l21-sich-bemuehen-um", "impegnarsi per; cercare di ottenere", "sich bemühen um + Akk."],
  ["l21-sich-beschaeftigen-mit", "occuparsi di; dedicarsi a", "sich beschäftigen mit + Dat."],
  ["l21-sich-beteiligen-an", "partecipare a", "sich beteiligen an + Dat."],
  ["l21-sich-erholen-von", "riprendersi da", "sich erholen von + Dat."],
  ["l21-sich-erkundigen-nach", "informarsi su", "sich erkundigen nach + Dat."],
  ["l21-sich-gewöhnen-an", "abituarsi a", "sich gewöhnen an + Akk."],
  ["l21-sich-handeln-um", "trattarsi di", "sich handeln um + Akk."],
  ["l21-leiden-an", "soffrire di (una malattia)", "leiden an + Dat."],
  ["l21-leiden-unter", "soffrire per; risentire di", "leiden unter + Dat."],
  ["l21-rechnen-mit", "fare i conti con; aspettarsi", "rechnen mit + Dat."],
  ["l21-sich-schuetzen-vor", "proteggersi da", "sich schützen vor + Dat."],
  ["l21-sich-verlassen-auf", "fare affidamento su", "sich verlassen auf + Akk."],
  ["l21-sich-verlieben-in", "innamorarsi di", "sich verlieben in + Akk."],
  ["l21-sich-verstehen-mit", "andare d'accordo con", "sich verstehen mit + Dat."],
  ["l21-sich-wenden-an", "rivolgersi a", "sich wenden an + Akk."]
], 21);

addStableWords("Concetti e termini", [
  ["term-geraet", "il dispositivo; l'apparecchio", "das Gerät", "die Geräte"],
  ["term-lage", "la situazione; la condizione", "die Lage; die Situation"],
  ["term-weg", "la strada; il percorso", "der Weg", "die Wege"],
  ["term-gedaechtnis", "la memoria", "das Gedächtnis", "die Gedächtnisse"],
  ["term-geldstrafe", "la multa", "die Geldstrafe", "die Geldstrafen"],
  ["term-disziplinarordnung", "il regolamento disciplinare", "die Disziplinarordnung", "die Disziplinarordnungen"],
  ["term-fahrplan", "l'orario dei mezzi; l'orario ferroviario", "der Fahrplan", "die Fahrpläne"],
  ["term-schuldirektor", "il preside; il direttore scolastico", "der Schuldirektor", "die Schuldirektoren"],
  ["term-passant", "il passante", "der Passant", "die Passanten"]
], 22);

addStableWords("Aggettivi", [
  ["adj-wirtschaftlich", "economico/a; relativo/a all'economia", "wirtschaftlich"]
], 22);

addStableWords("Verbi", [
  ["verb-arbeiten-an", "lavorare a (un progetto o un compito)", "arbeiten an + Dat."],
  ["verb-auswendig-lernen", "imparare a memoria", "auswendig lernen"],
  ["verb-sich-bedanken-bei-fuer", "ringraziare qualcuno per qualcosa", "sich bedanken bei + Dat. für + Akk."],
  ["verb-sich-beschweren-bei-ueber", "lamentarsi con qualcuno di qualcosa", "sich beschweren bei + Dat. über + Akk."],
  ["verb-erzaehlen-ueber", "parlare di; raccontare qualcosa (argomento)", "erzählen über + Akk."],
  ["verb-erzaehlen-von", "raccontare di; parlare di una persona o di un'esperienza", "erzählen von + Dat."],
  ["verb-fragen-nach", "chiedere a qualcuno; chiedere informazioni su", "fragen + Akk.; fragen nach + Dat."]
], 22);

addStableWords("Acquisti", [
  ["term-konsum", "il consumo", "der Konsum"],
  ["term-kundin", "la cliente", "die Kundin", "die Kundinnen"],
  ["term-produkt", "il prodotto", "das Produkt", "die Produkte"],
  ["term-werbung", "la pubblicità", "die Werbung"],
  ["term-marke", "la marca; il marchio", "die Marke", "die Marken"],
  ["term-konsumdruck", "la pressione al consumo", "der Konsumdruck"],
  ["term-konsumgesellschaft", "la società dei consumi", "die Konsumgesellschaft", "die Konsumgesellschaften"],
  ["term-kaufverhalten", "il comportamento d'acquisto", "das Kaufverhalten"],
  ["term-rabatt", "lo sconto", "der Rabatt", "die Rabatte"],
  ["term-qualitaet", "la qualità", "die Qualität", "die Qualitäten"],
  ["term-vorteil", "il vantaggio", "der Vorteil", "die Vorteile"],
  ["term-nachteil", "lo svantaggio", "der Nachteil", "die Nachteile"],
  ["term-soziale-medien", "i social media; i social network", "soziale Medien"],
  ["term-influencer", "l'influencer", "der Influencer", "die Influencer"],
  ["term-einfluss", "l'influenza; l'influsso", "der Einfluss", "die Einflüsse"],
  ["term-secondhand", "di seconda mano", "Secondhand"],
  ["term-fast-fashion", "la moda veloce (produzione di abiti a basso costo)", "Fast Fashion"]
], 24);

addStableWords("Ambiente", [
  ["term-umwelt", "l'ambiente", "die Umwelt"],
  ["term-muell", "i rifiuti; la spazzatura", "der Müll"]
], 24);

addStableWords("Lavoro", [
  ["work-jobinterview", "il colloquio di lavoro", "das Jobinterview", "die Jobinterviews"],
  ["work-arbeitsbedingung", "la condizione di lavoro", "die Arbeitsbedingung", "die Arbeitsbedingungen"],
  ["work-befoerderung", "la promozione (sul lavoro)", "die Beförderung", "die Beförderungen"],
  ["work-kundensupport", "il supporto clienti", "der Kundensupport"],
  ["work-budgetplanung", "la pianificazione del budget", "die Budgetplanung"],
  ["work-teammanagement", "la gestione del team", "das Teammanagement"],
  ["work-markttrend", "la tendenza di mercato", "der Markttrend", "die Markttrends"],
  ["work-vertragsbedingung", "la clausola contrattuale", "die Vertragsbedingung", "die Vertragsbedingungen"]
], 24);

addStableWords("Aggettivi", [
  ["adj-fair-produziert", "prodotto/a in modo equo", "fair produziert"]
], 24);

addStableWords("Parole utili", [
  ["phrase-werbung-machen", "fare pubblicità", "Werbung machen"]
], 24);

addStableWords("Verbi", [
  ["verb-einkaufen", "fare acquisti; fare la spesa", "einkaufen"],
  ["verb-sparen", "risparmiare", "sparen"],
  ["verb-verschwenden", "sprecare", "verschwenden"],
  ["verb-posten", "pubblicare un post", "posten"],
  ["verb-liken", "mettere «mi piace»", "liken"],
  ["verb-klicken", "cliccare", "klicken"],
  ["verb-folgen", "seguire (una persona o un account)", "folgen + Dat."],
  ["verb-bestellen", "ordinare (online)", "bestellen"],
  ["verb-recyceln", "riciclare", "recyceln"],
  ["verb-produzieren", "produrre (rifiuti o beni)", "produzieren"]
], 24);

addStableWords("Verbi", [
  ["verb-hoffen-auf", "sperare in", "hoffen auf + Akk."],
  ["verb-diskutieren-ueber", "discutere di qualcosa e con qualcuno", "diskutieren über + Akk.; mit + Dat."],
  ["verb-glauben-an", "credere in", "glauben an + Akk."],
  ["verb-sich-begeistern-fuer", "entusiasmarsi per", "sich begeistern für + Akk."],
  ["verb-sich-orientieren-an", "orientarsi secondo; basarsi su", "sich orientieren an + Dat."],
  ["verb-verhandeln-ueber", "negoziare su; trattare", "verhandeln über + Akk."],
  ["verb-sich-verabschieden-von", "congedarsi da", "sich verabschieden von + Dat."]
], 24);

addStableWords("Concetti e termini", [
  ["term-mundpropaganda", "il passaparola", "die Mundpropaganda"],
  ["term-wirtschaft", "l'economia", "die Wirtschaft"],
  ["term-offroad-reifen", "lo pneumatico da fuoristrada", "der Offroad-Reifen", "die Offroad-Reifen"],
  ["term-fuenf-sterne-hotel", "l'hotel a cinque stelle", "das Fünf-Sterne-Hotel", "die Fünf-Sterne-Hotels"],
  ["term-hotelkette", "la catena alberghiera", "die Hotelkette", "die Hotelketten"],
  ["term-beitragsjahr", "l'anno di contribuzione previdenziale", "das Beitragsjahr", "die Beitragsjahre"],
  ["term-beitrag", "il contributo previdenziale", "der Beitrag", "die Beiträge"],
  ["term-arbeitskosten", "i costi del lavoro", "die Arbeitskosten"]
], 25);

addStableWords("Lavoro", [
  ["work-traumjob", "il lavoro dei sogni", "der Traumjob", "die Traumjobs"]
], 25);

addStableWords("Scuola e formazione", [
  ["school-hotelfachschule", "l'istituto alberghiero", "die Hotelfachschule", "die Hotelfachschulen"],
  ["school-berufsschule", "la scuola professionale", "die Berufsschule", "die Berufsschulen"]
], 25);

addStableWords("Persone", [
  ["person-araber", "l'arabo", "der Araber", "die Araber"],
  ["person-rumaene", "il rumeno", "der Rumäne", "die Rumänen"]
], 25);

addStableWords("Aggettivi", [
  ["adj-hoeflich", "educato/a; cortese", "höflich"],
  ["adj-anspruchsvoll", "impegnativo/a; esigente", "anspruchsvoll"],
  ["adj-kompetent", "competente; qualificato/a", "kompetent"],
  ["adj-inkompetent", "incompetente", "inkompetent"],
  ["adj-freiwillig", "volontario/a; di propria volontà", "freiwillig"],
  ["adj-ruhig", "calmo/a; tranquillo/a", "ruhig"]
], 25);

addStableWords("Parole utili", [
  ["phrase-schwarz-arbeiten", "lavorare in nero", "schwarz arbeiten"],
  ["phrase-in-rente-gehen", "andare in pensione", "in Rente gehen"],
  ["phrase-in-der-stadt-herumgehen", "andare in giro per la città", "in der Stadt herumgehen"],
  ["phrase-bummeln-durch-die-stadt", "passeggiare per la città", "durch die Stadt bummeln"],
  ["phrase-gelegenheit-nutzen", "cogliere; sfruttare l'occasione", "die Gelegenheit nutzen"],
  ["word-waere", "sarebbe (Konjunktiv II di sein)", "wäre"]
], 25);

addStableWords("Verbi", [
  ["verb-weitersagen", "riferire; passare parola", "weitersagen"],
  ["verb-verdienen", "guadagnare (denaro); meritare", "verdienen"],
  ["verb-sich-zurueckziehen", "ritirarsi; appartarsi", "sich zurückziehen"],
  ["verb-einzahlen", "versare (denaro o contributi)", "einzahlen"],
  ["verb-nutzen", "usare; sfruttare un'occasione", "nutzen"]
], 25);

addStableWords("Cibo", [
  ["term-lebensmittel", "i generi alimentari; gli alimenti", "das Lebensmittel", "die Lebensmittel"],
  ["term-tierfutter", "il cibo per animali", "das Tierfutter"]
], 26);

addStableWords("Acquisti", [
  ["term-paket", "il pacco", "das Paket", "die Pakete"],
  ["term-abo", "l'abbonamento", "das Abo", "die Abos"],
  ["term-website", "il sito web", "die Website; die Webseite", "die Websites; die Webseiten"],
  ["term-groesse", "la taglia; la dimensione", "die Größe", "die Größen"],
  ["term-kompromiss", "il compromesso", "der Kompromiss", "die Kompromisse"],
  ["term-rezension-bewertung", "la recensione; la valutazione", "die Rezension; die Bewertung", "die Rezensionen; die Bewertungen"],
  ["term-kundenportfolio", "il portafoglio clienti", "das Kundenportfolio", "die Kundenportfolios"],
  ["term-online-plattform", "la piattaforma online", "die Online-Plattform", "die Online-Plattformen"]
], 26);

addStableWords("Abbigliamento", [
  ["term-schuheinlage", "la soletta per le scarpe", "die Schuheinlage", "die Schuheinlagen"],
  ["term-springerstiefel", "lo stivale da paracadutista; lo stivale anfibio", "der Springerstiefel", "die Springerstiefel"]
], 26);

addStableWords("Corpo e salute", [
  ["term-blut", "il sangue", "das Blut"]
], 26);

addStableWords("Lavoro", [
  ["work-ueberweisung", "il bonifico", "die Überweisung", "die Überweisungen"],
  ["work-vertrag", "il contratto", "der Vertrag", "die Verträge"],
  ["work-finanzamt", "l'ufficio delle imposte (Finanzamt)", "das Finanzamt", "die Finanzämter"],
  ["work-prozentsatz", "la percentuale; il tasso percentuale", "der Prozentsatz", "die Prozentsätze"],
  ["work-arbeitskultur", "la cultura del lavoro", "die Arbeitskultur", "die Arbeitskulturen"],
  ["work-mitarbeiter", "il dipendente; la dipendente", "der Mitarbeiter; die Mitarbeiterin", "die Mitarbeiter; die Mitarbeiterinnen"],
  ["work-arbeitsstress", "lo stress lavorativo", "der Arbeitsstress"]
], 26);

addStableWords("Concetti e termini", [
  ["term-anfang", "l'inizio", "der Anfang", "die Anfänge"],
  ["term-moeglichkeit", "la possibilità", "die Möglichkeit", "die Möglichkeiten"],
  ["term-praktikum", "il tirocinio; lo stage", "das Praktikum", "die Praktika"],
  ["term-marketing", "il marketing", "das Marketing"],
  ["term-veranstaltung", "l'evento; la manifestazione", "die Veranstaltung", "die Veranstaltungen"],
  ["term-puenktlichkeit", "la puntualità", "die Pünktlichkeit"],
  ["term-professionalitaet", "la professionalità", "die Professionalität"],
  ["term-entscheidung", "la decisione", "die Entscheidung", "die Entscheidungen"],
  ["term-organisation", "l'organizzazione", "die Organisation", "die Organisationen"],
  ["term-massnahme", "la misura; il provvedimento", "die Maßnahme", "die Maßnahmen"]
], 26);

addStableWords("Parole utili", [
  ["phrase-ab-und-zu", "ogni tanto; di tanto in tanto", "ab und zu"],
  ["phrase-auf-der-grundlage", "sulla base di + dativo", "auf der Grundlage von + Dat."],
  ["phrase-eine-rolle-spielen", "avere un ruolo; svolgere una funzione", "eine Rolle spielen"],
  ["phrase-im-angebot", "in offerta; in saldo", "im Angebot"],
  ["phrase-wohin-gehen", "andare da qualche parte", "irgendwohin gehen"],
  ["phrase-schmerzen-weg", "i dolori sono passati", "Die Schmerzen sind weg"],
  ["phrase-schnelles-geldverdienen", "guadagnare soldi in fretta", "zum schnellen Geldverdienen"],
  ["word-wie", "come; in che modo", "wie"]
], 26);

addStableWords("Aggettivi", [
  ["adj-griffbereit", "a portata di mano", "griffbereit"],
  ["adj-konsumorientiert", "orientato/a al consumo", "konsumorientiert"],
  ["adj-elektronisch", "elettronico/a", "elektronisch"],
  ["adj-nuetzlich", "utile", "nützlich"],
  ["adj-gemuetlich", "confortevole; accogliente", "gemütlich"],
  ["adj-haltbar-langlebig", "resistente; durevole", "haltbar; langlebig"],
  ["adj-legendaer", "leggendario/a", "legendär"],
  ["adj-nervoes", "nervoso/a", "nervös"],
  ["adj-international", "internazionale", "international"],
  ["adj-beruflich", "professionale; relativo/a al lavoro", "beruflich"],
  ["adj-verantwortlich-fuer", "responsabile di + accusativo", "verantwortlich für + Akk."],
  ["adj-beeindruckt-von", "colpito/a; impressionato/a da + dativo", "beeindruckt von + Dat."],
  ["adj-ueberrascht-ueber", "sorpreso/a da + accusativo", "überrascht über + Akk."]
], 26);

addStableWords("Verbi", [
  ["verb-shoppen", "fare shopping; acquistare", "shoppen"],
  ["verb-anfassen", "toccare; maneggiare", "anfassen"],
  ["verb-regulieren", "regolare", "regulieren"],
  ["verb-verleiten-zu", "indurre; tentare qualcuno a fare qualcosa", "verleiten zu + Dat."],
  ["verb-fuehren-zu", "portare a; causare", "führen zu + Dat."],
  ["verb-veranlassen", "indurre; spingere a fare qualcosa", "veranlassen"],
  ["verb-aufpassen", "fare attenzione; stare attento/a", "aufpassen"],
  ["verb-traeumen-von", "sognare; sognare di", "träumen von + Dat."]
], 26);

addStableWords("Tempo e natura", [
  ["time-nacht", "la notte", "die Nacht", "die Nächte"],
  ["time-vormittag", "la mattinata (prima di mezzogiorno)", "der Vormittag", "die Vormittage"]
], 27);

addStableWords("Parole utili", [
  ["phrase-in-der-nacht", "di notte; durante la notte", "in der Nacht"],
  ["phrase-am-vormittag", "di mattina; nella mattinata", "am Vormittag"],
  ["phrase-deswegen", "per questo motivo; perciò", "aus diesem Grund; deswegen"]
], 27);

addStableWords("Persone", [
  ["person-gastfamilie", "la famiglia ospitante", "die Gastfamilie", "die Gastfamilien"]
], 27);

addStableWords("Cibo", [
  ["term-futter", "il mangime; il cibo per animali", "das Futter"]
], 27);

addStableWords("Concetti e termini", [
  ["term-glueck", "la fortuna; la felicità", "das Glück"]
], 27);

addStableWords("Aggettivi", [
  ["adj-aufgeschlossen", "aperto/a; socievole", "aufgeschlossen"],
  ["adj-verliebt-in", "innamorato/a di + accusativo", "verliebt in + Akk."]
], 27);

addStableWords("Verbi", [
  ["verb-sich-verabreden-mit", "darsi appuntamento con; accordarsi con", "sich verabreden mit + Dat."]
], 27);

addStableWords("Concetti e termini", [
  ["term-kuenstliche-intelligenz", "l'intelligenza artificiale", "die künstliche Intelligenz (KI)"],
  ["term-datenschutz", "la protezione dei dati", "der Datenschutz"],
  ["term-daten", "i dati (informatici)", "die Daten"],
  ["term-information", "l'informazione", "die Information", "die Informationen"],
  ["term-vertrauen", "la fiducia", "das Vertrauen"],
  ["term-privatsphaere", "la privacy; la sfera privata", "die Privatsphäre"],
  ["term-kreativitaet", "la creatività", "die Kreativität"],
  ["term-arbeitswelt", "il mondo del lavoro", "die Arbeitswelt", "die Arbeitswelten"],
  ["term-erfindung", "l'invenzione", "die Erfindung", "die Erfindungen"],
  ["term-gefahr", "il pericolo", "die Gefahr", "die Gefahren"],
  ["term-grenze", "il limite; il confine", "die Grenze", "die Grenzen"],
  ["term-wahrheit", "la verità", "die Wahrheit"],
  ["term-arbeitsplatz", "il posto di lavoro", "der Arbeitsplatz", "die Arbeitsplätze"]
], 28);

addStableWords("Tecnologia", [
  ["term-email", "l'email; il messaggio di posta elettronica", "die E-Mail", "die E-Mails"],
  ["term-roboter", "il robot", "der Roboter", "die Roboter"],
  ["term-chatbot", "il chatbot", "der Chatbot", "die Chatbots"],
  ["term-technologie", "la tecnologia", "die Technologie", "die Technologien"],
  ["term-uebersetzer", "il traduttore automatico; il traduttore", "der Übersetzer", "die Übersetzer"],
  ["term-uebersetzung", "la traduzione", "die Übersetzung", "die Übersetzungen"]
], 28);

addStableWords("Aggettivi", [
  ["adj-hilfreich", "utile; d'aiuto", "hilfreich"],
  ["adj-gefaehrlich", "pericoloso/a", "gefährlich"],
  ["adj-unheimlich", "inquietante; che fa paura", "unheimlich"],
  ["adj-verfuegbar", "disponibile", "verfügbar"]
], 28);

addStableWords("Verbi", [
  ["verb-uebersetzen", "tradurre", "übersetzen"],
  ["verb-ersetzen", "sostituire", "ersetzen"]
], 28);

addStableWords("Concetti e termini", [
  ["term-maerchen", "la fiaba", "das Märchen", "die Märchen"],
  ["term-mitleid", "la compassione; la pietà", "das Mitleid"],
  ["term-neid", "l'invidia", "der Neid"],
  ["term-beweis", "la prova", "der Beweis", "die Beweise"],
  ["term-bissen", "il boccone", "der Bissen", "die Bissen"],
  ["term-sarg", "la bara", "der Sarg", "die Särge"],
  ["term-hals", "il collo; la gola", "der Hals", "die Hälse"],
  ["term-freude", "la gioia", "die Freude"]
], 35);

addStableWords("Persone", [
  ["person-koenigin", "la regina", "die Königin", "die Königinnen"],
  ["person-jaeger", "il cacciatore", "der Jäger", "die Jäger"],
  ["person-zwerg", "il nano", "der Zwerg", "die Zwerge"],
  ["person-koenigsohn", "il principe; il figlio del re", "der Königssohn"],
  ["person-diener", "il servitore", "der Diener", "die Diener"]
], 35);

addStableWords("Casa", [
  ["term-spiegel", "lo specchio", "der Spiegel", "die Spiegel"],
  ["term-schloss", "il castello", "das Schloss", "die Schlösser"]
], 35);

addStableWords("Animali", [
  ["animal-wildschwein", "il cinghiale", "das Wildschwein", "die Wildschweine"]
], 35);

addStableWords("Verbi", [
  ["verb-antworten", "rispondere", "antworten"],
  ["verb-betrachten", "osservare; guardare attentamente", "betrachten"],
  ["verb-befragen", "interrogare; fare domande a qualcuno", "befragen"],
  ["verb-gebaeren", "dare alla luce; partorire", "gebären"],
  ["verb-heranwachsen", "crescere; diventare adulti", "heranwachsen"],
  ["verb-aufwachen", "svegliarsi", "aufwachen"],
  ["verb-sich-ausruhen", "riposarsi", "sich ausruhen"],
  ["verb-entdecken", "scoprire", "entdecken"],
  ["verb-merken", "notare; accorgersi", "merken"],
  ["verb-klopfen", "bussare; picchiettare", "klopfen"],
  ["verb-stolpern", "inciampare", "stolpern"],
  ["verb-widerstehen", "resistere a + dativo", "widerstehen + Dat."],
  ["verb-vergiften", "avvelenare", "vergiften"],
  ["verb-sagen", "dire", "sagen"],
  ["verb-mieten", "affittare; prendere in affitto", "mieten"],
  ["verb-hinausfuehren", "condurre fuori", "hinausführen"]
], 35);

addStableWords("Parole utili", [
  ["word-bevor", "prima che", "bevor"],
  ["word-nachdem", "dopo che", "nachdem"],
  ["word-waehrend", "mentre; durante + genitivo", "während"],
  ["word-vorher", "prima; in precedenza", "vorher"],
  ["word-nachher", "dopo; in seguito", "nachher"],
  ["word-zunaechst", "dapprima; innanzitutto", "zunächst"],
  ["word-anstatt", "invece di + genitivo", "statt / anstatt + Gen."],
  ["word-ohne", "senza + accusativo", "ohne + Akk."],
  ["phrase-entfernt-sein", "essere distante", "entfernt sein"],
  ["phrase-wie-weit", "quanto dista?; a che distanza?", "Wie weit?"]
], 35);

addStableWords("Lavoro", [
  ["job-ki-entwickler", "lo sviluppatore di intelligenza artificiale", "der KI-Entwickler", "die KI-Entwickler"],
  ["job-umweltberater", "il consulente ambientale", "der Umweltberater", "die Umweltberater"],
  ["job-telemediziner", "lo specialista in telemedicina", "der Telemediziner", "die Telemediziner"],
  ["job-3d-drucker-spezialist", "lo specialista di stampa 3D", "der 3D-Drucker-Spezialist", "die 3D-Drucker-Spezialisten"],
  ["job-kassierer", "il cassiere", "der Kassierer", "die Kassierer"],
  ["job-reisebuero-mitarbeiter", "l'addetto/a di un'agenzia viaggi", "der Reisebüromitarbeiter", "die Reisebüromitarbeiter"],
  ["job-lkw-fahrer", "l'autista di camion", "der LKW-Fahrer", "die LKW-Fahrer"],
  ["job-sekretaer", "il segretario", "der Sekretär", "die Sekretäre"],
  ["job-verkaeufer", "il commesso; il venditore", "der Verkäufer", "die Verkäufer"],
  ["job-arbeitsmarkt", "il mercato del lavoro", "der Arbeitsmarkt", "die Arbeitsmärkte"],
  ["job-teamarbeit", "il lavoro di squadra", "die Teamarbeit"],
  ["job-arbeitsmittel", "lo strumento di lavoro; il materiale da lavoro", "das Arbeitsmittel", "die Arbeitsmittel"],
  ["job-vier-tage-woche", "la settimana lavorativa di quattro giorni", "die Vier-Tage-Woche", "die Vier-Tage-Wochen"],
  ["job-flexibilitaet", "la flessibilità", "die Flexibilität"],
  ["job-digitale-kompetenz", "la competenza digitale", "die digitale Kompetenz"],
  ["job-handarbeit", "il lavoro manuale; il lavoro artigianale", "die Handarbeit"],
  ["job-verbesserung", "il miglioramento", "die Verbesserung", "die Verbesserungen"],
  ["job-dienst", "il servizio", "der Dienst", "die Dienste"]
], 32);

addStableWords("Concetti e termini", [
  ["term-behandlung", "il trattamento; la terapia", "die Behandlung", "die Behandlungen"],
  ["term-denkweise", "il modo di pensare", "die Denkweise", "die Denkweisen"],
  ["term-gehirn", "il cervello", "das Gehirn", "die Gehirne"],
  ["term-raumfahrt", "l'astronautica; l'esplorazione spaziale", "die Raumfahrt"],
  ["term-regierung", "il governo", "die Regierung", "die Regierungen"],
  ["term-vergangenheit", "il passato", "die Vergangenheit"],
  ["term-gegenwart", "il presente", "die Gegenwart"]
], 32);

addStableWords("Tecnologia", [
  ["term-schreibmaschine", "la macchina da scrivere", "die Schreibmaschine", "die Schreibmaschinen"],
  ["term-laptop", "il computer portatile", "der Laptop", "die Laptops"],
  ["term-papier", "la carta", "das Papier"],
  ["term-stift", "la penna; la matita", "der Stift", "die Stifte"],
  ["term-werkzeug", "l'attrezzo; lo strumento", "das Werkzeug", "die Werkzeuge"]
], 32);

addStableWords("Persone", [
  ["person-grosseltern", "i nonni", "die Großeltern"]
], 32);

addStableWords("Aggettivi", [
  ["adj-flexibel", "flessibile", "flexibel"],
  ["adj-sicher", "sicuro/a", "sicher"],
  ["adj-digital", "digitale", "digital"],
  ["adj-koerperlich", "fisico/a; corporeo/a", "körperlich"]
], 32);

addStableWords("Tempo e natura", [
  ["time-frueher", "prima; in passato", "früher"]
], 32);

addStableWords("Verbi", [
  ["verb-entwickeln", "sviluppare", "entwickeln"],
  ["verb-schonen", "tutelare; preservare", "schonen"]
], 32);

addStableWords("Redemittel", [
  ["phrase-meiner-meinung-nach", "Secondo me, in futuro ... sarà molto importante.", "Meiner Meinung nach wird in Zukunft ... sehr wichtig sein."],
  ["phrase-denke-glaube-dass", "Penso / credo che ...", "Ich denke / glaube, dass ..."],
  ["phrase-fuer-mich-ist-klar", "Per me è chiaro che ...", "Für mich ist klar, dass ..."],
  ["phrase-finde-es-wichtig", "Trovo importante che oggi si possa ...", "Ich finde es wichtig, dass man heute ... kann."],
  ["phrase-recht-haben", "Hai perfettamente ragione!", "Da hast du völlig recht!"],
  ["phrase-das-sehe-auch-so", "La penso allo stesso modo.", "Das sehe ich auch so."],
  ["phrase-das-sehe-anders", "La vedo un po' diversamente.", "Das sehe ich ein bisschen anders."],
  ["phrase-nicht-sicher-ob", "Non sono sicuro/a se ...", "Ich bin mir nicht sicher, ob ..."],
  ["phrase-einerseits-andererseits", "Da un lato ..., dall'altro ...", "Einerseits ..., andererseits ..."],
  ["phrase-frueher-heute", "Prima si faceva ..., ma oggi ...", "Früher hat man ..., aber heute ..."],
  ["phrase-im-vergleich-zu-frueher", "Rispetto al passato, oggi il lavoro è ...", "Im Vergleich zu früher ist die Arbeit heute ..."],
  ["phrase-vor-20-jahren", "20 anni fa non c'era ancora nessun/a ...", "Vor 20 Jahren gab es noch kein / keine ..."]
], 32);

addStableWords("Concetti e termini", [
  ["term-klischee", "lo stereotipo", "das Klischee", "die Klischees"],
  ["term-vorurteil", "il pregiudizio", "das Vorurteil", "die Vorurteile"],
  ["term-nationalitaet", "la nazionalità", "die Nationalität", "die Nationalitäten"],
  ["term-erwartung", "l'aspettativa", "die Erwartung", "die Erwartungen"],
  ["term-diskriminierung", "la discriminazione", "die Diskriminierung"],
  ["term-rassismus", "il razzismo", "der Rassismus"],
  ["term-witz", "la battuta; la barzelletta", "der Witz", "die Witze"],
  ["term-humor", "l'umorismo", "der Humor"],
  ["term-abenteuer", "l'avventura", "das Abenteuer", "die Abenteuer"],
  ["term-art", "il tipo; il modo", "die Art", "die Arten"],
  ["term-charakter", "il carattere", "der Charakter", "die Charaktere"],
  ["term-fan", "il/la fan; il/la tifoso/a", "der Fan", "die Fans"],
  ["term-form", "la forma", "die Form", "die Formen"],
  ["term-fernsehsender", "l'emittente televisiva", "der Fernsehsender", "die Fernsehsender"],
  ["term-fernsehstar", "la star della televisione", "der Fernsehstar", "die Fernsehstars"],
  ["term-jury", "la giuria", "die Jury", "die Jurys"],
  ["term-sendung", "il programma televisivo; la trasmissione", "die Sendung", "die Sendungen"],
  ["term-tagesprogramm", "la programmazione diurna", "das Tagesprogramm", "die Tagesprogramme"],
  ["term-publikum", "il pubblico", "das Publikum"],
  ["term-satz", "la frase", "der Satz", "die Sätze"],
  ["term-figur", "il personaggio; la figura", "die Figur", "die Figuren"],
  ["term-spruch", "la battuta; il detto", "der Spruch", "die Sprüche"],
  ["term-ruhe", "la calma; la tranquillità", "die Ruhe"],
  ["term-wiederholung", "la replica; la ripetizione", "die Wiederholung", "die Wiederholungen"],
  ["term-hoelle", "l'inferno", "die Hölle", "die Höllen"],
  ["term-zuschauer", "lo spettatore", "der Zuschauer", "die Zuschauer"],
  ["term-talkshow", "il talk show", "die Talkshow", "die Talkshows"]
], 37);

addStableWords("Aggettivi", [
  ["adj-temperamentvoll", "passionale; temperamentale", "temperamentvoll"],
  ["adj-herzlich", "caloroso/a; affettuoso/a", "herzlich"],
  ["adj-unpuenktlich", "non puntuale; ritardatario/a", "unpünktlich"],
  ["adj-emotional", "emotivo/a", "emotional"],
  ["adj-gastfreundlich", "ospitale", "gastfreundlich"],
  ["adj-laut", "rumoroso/a; forte (di un suono)", "laut"],
  ["adj-miesepetrig", "musone; scontroso/a", "miesepetrig"],
  ["adj-pessimistisch", "pessimista (detto di persona); pessimistico/a", "pessimistisch"],
  ["adj-schlecht-gelaunt", "di cattivo umore", "schlecht gelaunt"],
  ["adj-beliebt", "popolare; benvoluto/a", "beliebt"],
  ["adj-humorlos", "senza senso dell'umorismo", "humorlos"],
  ["adj-nervig", "fastidioso/a; irritante", "nervig"],
  ["adj-aufmerksam", "attento/a; premuroso/a", "aufmerksam"],
  ["adj-grell", "sgargiante; abbagliante", "grell"]
], 37);

addStableWords("Verbi", [
  ["verb-sich-lustig-machen", "prendere in giro qualcuno", "sich über jemanden lustig machen"],
  ["verb-beleidigen", "offendere qualcuno", "jemanden beleidigen"],
  ["verb-sich-ausgeschlossen-fuehlen", "sentirsi escluso/a", "sich ausgeschlossen fühlen"],
  ["verb-respektieren", "rispettare", "respektieren"],
  ["verb-starren", "fissare; stare a guardare", "starren"],
  ["verb-nerven", "dare fastidio; irritare", "nerven"],
  ["verb-kommentieren", "commentare", "kommentieren"],
  ["verb-erleben", "vivere; fare esperienza di", "erleben"],
  ["verb-begruenden", "motivare; giustificare", "begründen"],
  ["verb-klischee-bedienen", "assecondare; riproporre uno stereotipo", "ein Klischee bedienen"],
  ["verb-herummeckern", "brontolare; lamentarsi continuamente", "herummeckern"],
  ["verb-begeistern", "entusiasmare; appassionare", "begeistern"],
  ["verb-aufmerksam-werden", "accorgersi di; diventare consapevole", "aufmerksam werden auf + Akk."],
  ["verb-auf-sendung-gehen", "andare in onda", "auf Sendung gehen"],
  ["verb-gut-ankommen", "essere ben accolto/a; essere apprezzato/a", "gut ankommen"]
], 37);

addStableWords("Parole utili", [
  ["word-staendig", "continuamente; costantemente", "ständig"],
  ["word-offenbar", "a quanto pare; apparentemente", "offenbar"],
  ["word-jede-menge", "un sacco di; una gran quantità di", "jede Menge"]
], 37);

addStableWords("Redemittel", [
  ["phrase-da-stimme-zu", "Sono d'accordo con te.", "Da stimme ich dir zu."],
  ["phrase-kommt-darauf-an", "Dipende.", "Das kommt darauf an."],
  ["phrase-einmal-erlebt-dass", "Mi è capitato una volta che ...", "Ich habe einmal erlebt, dass ..."],
  ["phrase-schon-einmal-passiert", "Mi è già successo che ...", "Mir ist schon einmal passiert, dass ..."],
  ["phrase-dabei-gefuehlt", "In quel momento mi sono sentito/a ...", "Ich habe mich dabei ... gefühlt."],
  ["phrase-stimmt-nicht-immer", "Non è sempre vero.", "Das stimmt nicht immer."],
  ["phrase-nicht-alle-in-einen-topf", "Non si può fare di tutta l'erba un fascio.", "Man kann nicht alle in einen Topf werfen."],
  ["phrase-das-finde-ich-lustig", "Lo trovo divertente.", "Das finde ich lustig."],
  ["phrase-das-stoert-mich", "Mi dà fastidio.", "Das stört mich."],
  ["phrase-unangenehm", "Mi mette a disagio.", "Das ist mir unangenehm."],
  ["phrase-mit-humor", "La prendo con umorismo.", "Ich nehme das mit Humor."],
  ["phrase-geht-zu-weit", "Questo va troppo oltre; mi sembra eccessivo.", "Das geht mir zu weit."],
  ["phrase-darueber-lachen", "Riesco a riderci sopra.", "Ich kann darüber lachen."]
], 37);

// In questa lezione “ankommen” è usato nel senso di essere apprezzato.
const ankommenCard = window.VOCABULARY.find((word) => word.de === "ankommen");
if (ankommenCard) ankommenCard.it = "arrivare; essere ben accolto/a o apprezzato/a";

addStableWords("Concetti e termini", [
  ["climate-klimawandel", "il cambiamento climatico", "der Klimawandel"],
  ["climate-erde", "la Terra", "die Erde"],
  ["climate-million", "il milione", "die Million", "die Millionen"],
  ["climate-temperatur", "la temperatura", "die Temperatur", "die Temperaturen"],
  ["climate-temperaturschwankung", "la variazione di temperatura", "die Temperaturschwankung", "die Temperaturschwankungen"],
  ["climate-anstieg", "l'aumento; la crescita", "der Anstieg", "die Anstiege"],
  ["climate-treibhausgas", "il gas serra", "das Treibhausgas", "die Treibhausgase"],
  ["climate-mensch", "l'essere umano", "der Mensch", "die Menschen"],
  ["climate-co2-ausstoss", "le emissioni di CO₂", "der CO₂-Ausstoß"],
  ["climate-atmosphaere", "l'atmosfera", "die Atmosphäre", "die Atmosphären"],
  ["climate-folge", "la conseguenza", "die Folge", "die Folgen"],
  ["climate-forscher", "il ricercatore", "der Forscher", "die Forscher"],
  ["climate-temperaturfenster", "l'intervallo di temperatura", "das Temperaturfenster", "die Temperaturfenster"],
  ["climate-hitze", "il caldo; la calura", "die Hitze"],
  ["climate-hunger", "la fame", "der Hunger"],
  ["climate-hochwasser", "la piena; l'acqua alta", "das Hochwasser"],
  ["climate-wassermangel", "la carenza d'acqua", "der Wassermangel"],
  ["climate-getreide", "i cereali; il grano", "das Getreide"],
  ["climate-nahrungsmittel", "l'alimento; il genere alimentare", "das Nahrungsmittel", "die Nahrungsmittel"],
  ["climate-produktion", "la produzione", "die Produktion", "die Produktionen"],
  ["climate-meeresspiegel", "il livello del mare", "der Meeresspiegel", "die Meeresspiegel"],
  ["climate-kuestenbewohner", "l'abitante della costa", "der Küstenbewohner", "die Küstenbewohner"],
  ["climate-ueberschwemmung", "l'inondazione; l'alluvione", "die Überschwemmung", "die Überschwemmungen"],
  ["climate-trinkwasser", "l'acqua potabile", "das Trinkwasser"],
  ["climate-trinkwassermangel", "la carenza di acqua potabile", "der Trinkwassermangel"],
  ["climate-bereich", "la zona; l'ambito", "der Bereich", "die Bereiche"],
  ["climate-gut", "il bene; la risorsa", "das Gut", "die Güter"],
  ["climate-situation", "la situazione", "die Situation", "die Situationen"],
  ["climate-milliarde", "il miliardo", "die Milliarde", "die Milliarden"],
  ["climate-jahrzehnt", "il decennio", "das Jahrzehnt", "die Jahrzehnte"],
  ["climate-extremwetterlage", "la condizione meteorologica estrema", "die Extremwetterlage", "die Extremwetterlagen"],
  ["climate-phaenomen", "il fenomeno", "das Phänomen", "die Phänomene"],
  ["climate-naturkatastrophe", "la catastrofe naturale", "die Naturkatastrophe", "die Naturkatastrophen"],
  ["climate-duerre", "la siccità", "die Dürre", "die Dürren"],
  ["climate-waldbrand", "l'incendio boschivo", "der Waldbrand", "die Waldbrände"],
  ["climate-erdrutsch", "la frana", "der Erdrutsch", "die Erdrutsche"],
  ["climate-lawine", "la valanga", "die Lawine", "die Lawinen"],
  ["climate-tropensturm", "la tempesta tropicale", "der Tropensturm", "die Tropenstürme"],
  ["climate-klimaschutz", "la protezione del clima", "der Klimaschutz"],
  ["climate-extremes-wetter", "condizioni meteorologiche estreme", "extremes Wetter"]
], 37);

addStableWords("Aggettivi", [
  ["climate-global", "globale; mondiale", "global"],
  ["climate-unnatuerlich", "innaturale; innaturalmente", "unnatürlich"],
  ["climate-unbewohnbar", "inabitabile", "unbewohnbar"],
  ["climate-selten", "raro/a", "selten"],
  ["climate-katastrophal", "catastrofico/a; disastroso/a", "katastrophal"],
  ["climate-schlimm", "grave; brutto/a", "schlimm"],
  ["climate-extrem", "estremo/a", "extrem"]
], 37);

addStableWords("Verbi", [
  ["climate-verursachen", "causare", "verursachen"],
  ["climate-erwaermen", "riscaldare; riscaldarsi", "erwärmen"],
  ["climate-sich-verschlimmern", "peggiorare", "sich verschlimmern"],
  ["climate-wahrnehmen", "percepire; avvertire", "wahrnehmen"],
  ["climate-ueberleben", "sopravvivere", "überleben"],
  ["climate-drohen", "minacciare", "drohen"]
], 37);

addStableWords("Parole utili", [
  ["climate-ungefaehr", "circa; approssimativamente", "ungefähr"]
], 37);

addStableWords("Concetti e termini", [
  ["hilfe", "l'aiuto", "die Hilfe", "die Hilfen"],
  ["fuehrerschein", "la patente di guida", "der Führerschein", "die Führerscheine"],
  ["unterstuetzung", "il sostegno; l'appoggio", "die Unterstützung", "die Unterstützungen"],
  ["panne", "il guasto; l'inconveniente", "die Panne", "die Pannen"],
  ["geld", "il denaro; i soldi", "das Geld"],
  ["zeit", "il tempo", "die Zeit", "die Zeiten"],
  ["sprachgenie", "il genio delle lingue", "das Sprachgenie", "die Sprachgenies"],
  ["wort", "la parola", "das Wort", "die Wörter"],
  ["lust", "la voglia; il desiderio", "die Lust"],
  ["zentrum", "il centro", "das Zentrum", "die Zentren"]
], 38);

addStableWords("Aggettivi", [
  ["reich", "ricco/a", "reich"]
], 38);

addStableWords("Verbi", [
  ["modal-koennen", "potere; essere in grado di", "können"],
  ["modal-muessen", "dovere; essere necessario", "müssen"],
  ["modal-duerfen", "potere; avere il permesso di", "dürfen"],
  ["modal-sollen", "dovere; essere tenuto/a a", "sollen"],
  ["verb-mitspielen", "giocare nella squadra; partecipare", "mitspielen"],
  ["verb-mitlaufen", "correre insieme; partecipare a una corsa", "mitlaufen"],
  ["verb-landen", "atterrare", "landen"]
], 38);

addStableWords("Lavoro", [
  ["work-arbeitsmoeglichkeit", "la possibilità di lavoro", "die Arbeitsmöglichkeit", "die Arbeitsmöglichkeiten"],
  ["work-fachkraft", "il/la professionista qualificato/a", "die Fachkraft", "die Fachkräfte"],
  ["work-gesundheitswesen", "il sistema sanitario", "das Gesundheitswesen"],
  ["work-handwerk", "l'artigianato; il mestiere artigiano", "das Handwerk", "die Handwerke"],
  ["work-bauwesen", "il settore edilizio", "das Bauwesen"],
  ["work-gastronomie", "la ristorazione; la gastronomia", "die Gastronomie"],
  ["work-krankenpfleger", "l'infermiere / l'infermiera", "der Krankenpfleger / die Krankenpflegerin", "die Krankenpfleger / die Krankenpflegerinnen"],
  ["work-elektriker", "l'elettricista", "der Elektriker / die Elektrikerin", "die Elektriker / die Elektrikerinnen"],
  ["work-informatiker", "l'informatico / l'informatica", "der Informatiker / die Informatikerin", "die Informatiker / die Informatikerinnen"],
  ["work-koch", "il cuoco / la cuoca", "der Koch / die Köchin", "die Köche / die Köchinnen"],
  ["work-deutschkenntnisse", "le conoscenze del tedesco", "die Deutschkenntnisse"],
  ["work-arbeitssuche", "la ricerca di lavoro", "die Arbeitssuche"],
  ["work-anerkennung", "il riconoscimento", "die Anerkennung", "die Anerkennungen"],
  ["work-berufsabschluss", "il titolo professionale", "der Berufsabschluss", "die Berufsabschlüsse"],
  ["work-krankenpflege", "l'assistenza infermieristica", "die Krankenpflege"],
  ["work-qualifikation", "la qualifica", "die Qualifikation", "die Qualifikationen"],
  ["work-behoerde", "l'autorità; l'ente pubblico", "die Behörde", "die Behörden"],
  ["work-betrieb", "l'azienda", "der Betrieb", "die Betriebe"],
  ["work-berufserfahrung", "l'esperienza professionale", "die Berufserfahrung"],
  ["work-herausforderung", "la sfida", "die Herausforderung", "die Herausforderungen"],
  ["work-bewerbung", "la candidatura", "die Bewerbung", "die Bewerbungen"],
  ["work-stelle", "il posto di lavoro", "die Stelle", "die Stellen"]
], 39);

addStableWords("Concetti e termini", [
  ["term-auslaender", "lo straniero / la straniera", "der Ausländer / die Ausländerin", "die Ausländer / die Ausländerinnen"],
  ["term-alltag", "la vita quotidiana", "der Alltag"],
  ["term-schwierigkeit", "la difficoltà", "die Schwierigkeit", "die Schwierigkeiten"],
  ["term-motivation", "la motivazione", "die Motivation", "die Motivationen"],
  ["term-standpunkt", "il punto di vista", "der Standpunkt", "die Standpunkte"],
  ["term-diplom", "il diploma", "das Diplom", "die Diplome"],
  ["term-fuehrerscheinpruefung", "l'esame di guida", "die Führerscheinprüfung", "die Führerscheinprüfungen"],
  ["term-saustall", "il porcile; un gran disordine (colloquiale)", "der Saustall", "die Sauställe"],
  ["term-all", "lo spazio (cosmico)", "das All"],
  ["term-boden", "il pavimento; il suolo", "der Boden", "die Böden"],
  ["term-punkt", "il punto", "der Punkt", "die Punkte"]
], 39);

addStableWords("Verbi", [
  ["verb-erobern", "conquistare", "erobern"],
  ["verb-behandeln", "trattare", "behandeln"],
  ["verb-anerkennen", "riconoscere (un titolo o una qualifica)", "anerkennen"],
  ["verb-ausreichen", "bastare; essere sufficiente", "ausreichen"],
  ["verb-erlernen", "imparare (un mestiere o una competenza)", "erlernen"],
  ["verb-studieren", "studiare all'università", "studieren"],
  ["verb-telefonieren", "telefonare", "telefonieren"]
], 39);

addStableWords("Redemittel", [
  ["phrase-ich-sehe-das-anders", "la vedo diversamente", "Ich sehe das anders."],
  ["phrase-anderer-meinung", "ho un'opinione diversa", "Ich bin anderer Meinung."],
  ["phrase-das-stimmt-aber", "è vero, ma ...", "Das stimmt, aber ..."],
  ["phrase-ein-vorteil-ist", "un vantaggio è ...", "Ein Vorteil ist ..."],
  ["phrase-ein-nachteil-ist", "uno svantaggio è ...", "Ein Nachteil ist ..."],
  ["phrase-besser-als", "meglio di ...", "besser als ..."],
  ["phrase-genauso-wichtig-wie", "importante quanto ...", "genauso wichtig wie ..."],
  ["phrase-stelle-finden", "trovare un posto di lavoro", "eine Stelle finden"],
  ["phrase-ausbildung-machen", "fare una formazione professionale", "eine Ausbildung machen"],
  ["phrase-gut-bezahlt", "ben retribuito/a", "gut bezahlt"],
  ["phrase-an-deiner-stelle", "al tuo posto", "an deiner Stelle"],
  ["phrase-als-ob", "come se ...", "als ob ..."],
  ["phrase-in-wirklichkeit", "in realtà", "in Wirklichkeit"]
], 39);

addStableWords("Concetti e termini", [
  ["term-zeitmaschine", "la macchina del tempo", "die Zeitmaschine", "die Zeitmaschinen"],
  ["term-missverstaendnis", "il malinteso", "das Missverständnis", "die Missverständnisse"],
  ["term-aufgabenverteilung", "la distribuzione dei compiti", "die Aufgabenverteilung", "die Aufgabenverteilungen"],
  ["term-rolle", "il ruolo", "die Rolle", "die Rollen"]
], 40);

addStableWords("Verbi", [
  ["verb-beimessen", "attribuire (importanza) a", "beimessen + Dat."]
], 40);

addStableWords("Redemittel", [
  ["phrase-keine-rolle-spielen", "non avere importanza; non contare", "keine Rolle spielen"],
  ["phrase-fragen-stellen", "porre domande", "Fragen stellen"],
  ["phrase-weniger-bedeutung-beimessen", "dare meno importanza a", "weniger Bedeutung beimessen"]
], 40);

addStableWords("Concetti e termini", [
  ["term-aktivsatz", "la frase attiva", "der Aktivsatz", "die Aktivsätze"],
  ["term-passivsatz", "la frase passiva", "der Passivsatz", "die Passivsätze"],
  ["term-vorgangspassiv", "il passivo di processo", "das Vorgangspassiv"],
  ["term-zustandspassiv", "il passivo di stato", "das Zustandspassiv"],
  ["term-modalverb", "il verbo modale", "das Modalverb", "die Modalverben"],
  ["term-liebesroman", "il romanzo d'amore", "der Liebesroman", "die Liebesromane"],
  ["term-ernte", "il raccolto", "die Ernte", "die Ernten"],
  ["term-patent", "il brevetto", "das Patent", "die Patente"],
  ["term-theorie", "la teoria", "die Theorie", "die Theorien"],
  ["term-experiment", "l'esperimento", "das Experiment", "die Experimente"],
  ["term-bibliothek", "la biblioteca", "die Bibliothek", "die Bibliotheken"],
  ["term-fachabteilung", "il reparto specializzato", "die Fachabteilung", "die Fachabteilungen"],
  ["term-gewitter", "il temporale", "das Gewitter", "die Gewitter"],
  ["term-pinakothek", "la pinacoteca", "die Pinakothek", "die Pinakotheken"],
  ["term-kamillentee", "la tisana alla camomilla", "der Kamillentee"],
  ["term-handballmannschaft", "la squadra di pallamano", "die Handballmannschaft", "die Handballmannschaften"],
  ["term-erfolg", "il successo", "der Erfolg", "die Erfolge"],
  ["term-butter", "il burro", "die Butter"],
  ["term-haustuer", "la porta di casa", "die Haustür", "die Haustüren"],
  ["term-anweisung", "l'istruzione", "die Anweisung", "die Anweisungen"],
  ["term-muttertag", "la festa della mamma", "der Muttertag"],
  ["term-objekt", "l'oggetto", "das Objekt", "die Objekte"],
  ["term-waschmaschine", "la lavatrice", "die Waschmaschine", "die Waschmaschinen"],
  ["term-techniker", "il tecnico / la tecnica", "der Techniker / die Technikerin", "die Techniker / die Technikerinnen"],
  ["term-maler", "il pittore / la pittrice", "der Maler / die Malerin", "die Maler / die Malerinnen"],
  ["term-sektor", "il settore", "der Sektor", "die Sektoren"],
  ["term-physiker", "il fisico / la fisica", "der Physiker / die Physikerin", "die Physiker / die Physikerinnen"],
  ["term-wissenschaftler", "lo scienziato / la scienziata", "der Wissenschaftler / die Wissenschaftlerin", "die Wissenschaftler / die Wissenschaftlerinnen"],
  ["term-patient", "il paziente / la paziente", "der Patient / die Patientin", "die Patienten / die Patientinnen"],
  ["term-wanderer", "l'escursionista", "der Wanderer / die Wanderin", "die Wanderer / die Wanderinnen"]
], 42);

addStableWords("Aggettivi", [
  ["adj-technisch", "tecnico/a", "technisch"],
  ["adj-historisch", "storico/a", "historisch"],
  ["adj-spannend", "avvincente", "spannend"],
  ["adj-alliiert", "alleato/a", "alliiert"]
], 42);

addStableWords("Verbi", [
  ["verb-retten", "salvare", "retten"],
  ["verb-einfuehren", "introdurre", "einführen"],
  ["verb-feststellen", "constatare; accertare", "feststellen"],
  ["verb-anmelden", "registrare; presentare una domanda", "anmelden"],
  ["verb-operieren", "operare", "operieren"],
  ["verb-zurueckbringen", "riportare", "zurückbringen"],
  ["verb-zumachen", "chiudere", "zumachen"],
  ["verb-organisieren", "organizzare", "organisieren"],
  ["verb-feiern", "festeggiare", "feiern"],
  ["verb-praegen", "plasmare; segnare", "prägen"],
  ["verb-gruenden", "fondare", "gründen"],
  ["verb-sammeln", "raccogliere", "sammeln"],
  ["verb-einteilen", "dividere; ripartire", "einteilen"],
  ["verb-reparieren", "riparare", "reparieren"],
  ["verb-ausstellen", "esporre", "ausstellen"],
  ["verb-besiegen", "sconfiggere", "besiegen"],
  ["verb-ueberraschen", "sorprendere", "überraschen"]
], 42);

addStableWords("Verbi", [
  ["verb-applaudieren", "applaudire a", "applaudieren + Dat."],
  ["verb-kuendigen", "licenziare qualcuno (con il dativo)", "kündigen + Dat."],
  ["verb-zustimmen", "approvare; dare il proprio assenso a", "zustimmen + Dat."],
  ["verb-gehorchen", "obbedire a", "gehorchen + Dat."],
  ["verb-misstrauen", "diffidare di", "misstrauen + Dat."],
  ["verb-schaden", "nuocere a; danneggiare", "schaden + Dat."],
  ["verb-nuetzen", "giovare a; essere utile a", "nützen + Dat."],
  ["verb-glauben-dativ", "credere a qualcuno", "glauben + Dat."],
  ["verb-weiterleiten", "inoltrare", "weiterleiten"],
  ["verb-kontrollieren", "controllare", "kontrollieren"],
  ["verb-untersuchen", "esaminare; visitare", "untersuchen"]
], 43);

addStableWords("Parole utili", [
  ["term-redner", "l'oratore / l'oratrice", "der Redner / die Rednerin", "die Redner / die Rednerinnen"],
  ["term-journalist", "il giornalista / la giornalista", "der Journalist / die Journalistin", "die Journalisten / die Journalistinnen"],
  ["term-politiker", "il politico / la politica", "der Politiker / die Politikerin", "die Politiker / die Politikerinnen"],
  ["term-gesetz", "la legge", "das Gesetz", "die Gesetze"],
  ["term-lunge", "il polmone", "die Lunge", "die Lungen"],
  ["term-bremse", "il freno", "die Bremse", "die Bremsen"],
  ["term-anruf", "la telefonata", "der Anruf", "die Anrufe"]
], 43);

for (const word of window.VOCABULARY) {
  if (word.category !== "Verbi" && !verbRowsWithParticiple.has(word.de)) continue;
  word.category = "Verbi";
  word.participlePrompt = word.de.toLocaleLowerCase("de").split(";")[0]
    .replace(/\s+(?:an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)\s*\+\s*(?:akk\.|dat\.)\s*$/i, "")
    .replace(/\s*\+\s*(?:akk\.|dat\.)\s*$/i, "")
    .replace(/\s+(?:an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)\s*$/i, "")
    .trim();
  word.participle = makeParticiple(verbInfinitive(word.de));
  const verbForms = makeVerbForms(word);
  word.prateritum = verbForms.prateritum;
  word.perfekt = verbForms.perfekt;
  word.combinedPastForms = `${verbForms.prateritum}\n${verbForms.perfekt}`;
}

// "Erfahren" è anche aggettivo (esperto/a) oltre che verbo (venire a sapere).
window.VOCABULARY.push({
  id: "l19-adj-erfahren",
  it: "esperto/a; con esperienza",
  de: "erfahren",
  plural: "",
  category: "Aggettivi"
});

const addGrammarQuestions = (rows) => {
  for (const [id, instruction, prompt, answer, explanation] of rows) {
    window.VOCABULARY.push({
      id: `g-${id}`,
      it: prompt,
      de: answer,
      plural: "",
      category: "Grammatica",
      grammarQuestion: true,
      grammarInstruction: instruction,
      grammarPrompt: prompt,
      grammarAnswer: answer,
      grammarExplanation: explanation
    });
  }
};

addGrammarQuestions([
  ["case-nominative", "RICONOSCI IL CASO", "Chi compie l'azione?", "Nominativ", "Il nominativo indica il soggetto della frase."],
  ["case-accusative", "RICONOSCI IL CASO", "Chi o che cosa subisce direttamente l'azione?", "Akkusativ", "L'accusativo indica il complemento oggetto diretto."],
  ["case-dative", "RICONOSCI IL CASO", "A chi o a che cosa è destinata un'azione?", "Dativ", "Il dativo indica spesso il complemento di termine o il destinatario."],
  ["case-genitive", "RICONOSCI IL CASO", "A quale domanda risponde il complemento che indica possesso o appartenenza?", "Genitiv — Wessen?", "Il genitivo indica di chi o di che cosa si parla."],
  ["case-example-nominative", "RICONOSCI IL CASO", "In «Der Mann schenkt der Frau einen Ring», qual è il caso di «der Mann»?", "Nominativ", "Der Mann è il soggetto: compie l'azione."],
  ["case-example-dative", "RICONOSCI IL CASO", "In «Der Mann schenkt der Frau einen Ring», qual è il caso di «der Frau»?", "Dativ", "Der Frau è la destinataria del regalo: a chi?"],
  ["case-example-accusative", "RICONOSCI IL CASO", "In «Der Mann schenkt der Frau einen Ring», qual è il caso di «einen Ring»?", "Akkusativ", "Einen Ring è l'oggetto regalato: che cosa?"],
  ["case-example-genitive", "RICONOSCI IL CASO", "In «Das ist das Auto des Mannes», qual è il caso di «des Mannes»?", "Genitiv", "Des Mannes indica a chi appartiene l'auto: di chi?"],
  ["article-acc-m", "COMPLETA L'ARTICOLO", "Ich habe ___ Tisch gekauft. (der Tisch · accusativo maschile)", "den", "L'articolo determinativo maschile passa da der a den all'accusativo."],
  ["article-dat-m", "COMPLETA L'ARTICOLO", "Ich spreche mit ___ Mann. (der Mann · dativo maschile)", "dem", "L'articolo determinativo maschile al dativo è dem."],
  ["article-dat-f", "COMPLETA L'ARTICOLO", "Ich spreche mit ___ Frau. (die Frau · dativo femminile)", "der", "L'articolo determinativo femminile al dativo è der."],
  ["article-dat-p", "COMPLETA L'ARTICOLO", "Ich spiele mit ___ Kindern. (die Kinder · dativo plurale)", "den", "L'articolo determinativo al dativo plurale è den; al sostantivo si aggiunge spesso -n, se non la possiede già."],
  ["article-gen-m", "COMPLETA L'ARTICOLO", "Die Farbe ___ Tisches. (der Tisch · genitivo maschile)", "des", "L'articolo maschile al genitivo è des; il sostantivo prende -(e)s."],
  ["article-gen-f", "COMPLETA L'ARTICOLO", "Das Auto ___ Frau. (die Frau · genitivo femminile)", "der", "L'articolo femminile al genitivo è der."],
  ["declension-weak-choice", "SCEGLI LA DECLINAZIONE", "Dopo «der/die/das» o «dieser/diese/dieses», quale declinazione dell'aggettivo si usa?", "Debole — schwache Deklination", "Gli articoli determinativi e dimostrativi precedono la declinazione debole."],
  ["declension-mixed-choice", "SCEGLI LA DECLINAZIONE", "Dopo «ein», «kein» o un aggettivo possessivo, quale declinazione si usa?", "Mista — gemischte Deklination", "Ein-, kein- e i possessivi hanno desinenze proprie; l'aggettivo completa le informazioni mancanti."],
  ["declension-strong-choice", "SCEGLI LA DECLINAZIONE", "Se l'aggettivo precede il nome senza articolo, quale declinazione si usa?", "Forte — starke Deklination", "Senza articolo, l'aggettivo porta le desinenze che indicano genere, numero e caso."],
  ["adjective-predicative", "RICORDA LA REGOLA", "In «Die Tasche ist rot», quale desinenza prende «rot»?", "Nessuna: «rot» resta invariato", "L'aggettivo è predicativo, dopo il verbo: non si declina. Davanti al nome sarebbe «die rote Tasche»."],
  ["comparative-formation", "RICORDA LA REGOLA", "Come si forma di solito il comparativo di un aggettivo?", "Radice dell'aggettivo + -er (klein → kleiner)", "La lezione presenta il suffisso -er per il comparativo."],
  ["comparative-as", "COMPLETA LA REGOLA", "Per dire «più ... di» si usa il comparativo seguito da quale parola?", "als", "Esempio della lezione: Deine Tasche ist schöner als meine."],
  ["comparative-umlaut", "COMPLETA LA FRASE", "Mein ___ Bruder lebt in Deutschland. (jung · comparativo)", "jüngerer", "Jung forma il comparativo jünger; dopo mein, al nominativo maschile, l'aggettivo aggiunge -er."],
  ["comparative-weak-ending", "COMPLETA LA DESINENZA", "Deine ___ Tasche ist teuer. (schön · comparativo, nominativo femminile)", "schönere", "Il comparativo schöner riceve anche la desinenza mista -e dopo deine."],
  ["comparative-mixed-ending", "COMPLETA LA DESINENZA", "Ich habe einen ___ Pullover gekauft. (billig · comparativo, accusativo maschile)", "billigeren", "Billig diventa billiger; dopo einen l'aggettivo attributivo prende -en."],
  ["comparative-gut", "RICORDA LA FORMA IRREGOLARE", "Qual è il comparativo di «gut»?", "besser", "Gut forma il comparativo in modo irregolare: besser."],
  ["comparative-gern", "RICORDA LA FORMA IRREGOLARE", "Qual è il comparativo di «gern»?", "lieber", "Gern forma il comparativo in modo irregolare: lieber."],
  ["comparative-viel", "RICORDA LA FORMA IRREGOLARE", "Qual è il comparativo di «viel»?", "mehr", "Viel forma il comparativo in modo irregolare: mehr."],
  ["superlative-formation", "RICORDA LA REGOLA", "Come si forma di solito il superlativo predicativo?", "am + aggettivo + -(e)sten (am schönsten)", "La lezione usa am più la forma in -sten; in alcuni casi si inserisce una e."],
  ["superlative-am", "RICORDA LA REGOLA", "Che cosa significa la forma contratta «am» nel superlativo?", "an dem", "La slide spiega am come contrazione di an dem."],
  ["superlative-attributive", "COMPLETA LA DESINENZA", "Der ___ Zug der Welt fährt sehr schnell. (schnell · superlativo, nominativo maschile)", "schnellste", "Il superlativo attributivo è seguito dalla normale desinenza aggettivale: dopo der, -e."],
  ["superlative-gut", "RICORDA LA FORMA IRREGOLARE", "Qual è il superlativo di «gut» nella forma con am?", "am besten", "La forma è irregolare: gut – besser – am besten."],
  ["superlative-gern", "RICORDA LA FORMA IRREGOLARE", "Qual è il superlativo di «gern» nella forma con am?", "am liebsten", "La forma è irregolare: gern – lieber – am liebsten."],
  ["superlative-viel", "RICORDA LA FORMA IRREGOLARE", "Qual è il superlativo di «viel» nella forma con am?", "am meisten", "La forma è irregolare: viel – mehr – am meisten."],
  ["participle-attribute-rule", "RICORDA LA REGOLA", "Come si declina un participio passato usato prima di un sostantivo?", "Come un aggettivo attributivo", "Il participio II attributivo riceve la desinenza richiesta da articolo, caso, genere e numero."],
  ["participle-attribute-weak-f", "COMPLETA LA DESINENZA", "Die ___ Pasta ist auf dem Tisch. (kochen → Partizip II · nominativo femminile)", "gekochte", "Dopo die al nominativo femminile, il participio attributivo prende -e."],
  ["participle-attribute-mixed-m", "COMPLETA LA DESINENZA", "Ein ___ Mann ist bei der Polizei. (festnehmen → Partizip II · nominativo maschile)", "festgenommener", "Dopo ein al nominativo maschile, il participio attributivo prende -er."],
  ["participle-attribute-weak-pl", "COMPLETA LA DESINENZA", "Die ___ Hausaufgaben waren schwierig. (korrigieren → Partizip II · plurale)", "korrigierten", "Dopo die al plurale, il participio attributivo prende -en."],
  ["participle-attribute-weak-n", "COMPLETA LA DESINENZA", "Das ___ Handy gehört dem Mann. (stehlen → Partizip II · nominativo neutro)", "gestohlene", "Dopo das al nominativo neutro, il participio attributivo prende -e."],
  ["participle-attribute-dative-m", "COMPLETA LA DESINENZA", "Das Kind spielt mit dem ___ Hund. (fangen → Partizip II · dativo maschile)", "gefangenen", "Nel dativo dopo dem, l'aggettivo attributivo prende -en."],
  ["participle-attribute-dative-f", "COMPLETA LA DESINENZA", "Sie trinkt aus der ___ Tasse. (zerbrechen → Partizip II · dativo femminile)", "zerbrochenen", "Nel dativo dopo der, l'aggettivo attributivo prende -en."],
  ["participle-attribute-mixed-n", "COMPLETA LA DESINENZA", "Er kauft ein ___ Handy. (gebrauchen → Partizip II · accusativo neutro)", "gebrauchtes", "Dopo ein all'accusativo neutro, il participio attributivo prende -es."],
  ["participle-attribute-mixed-pl", "COMPLETA LA DESINENZA", "Deine ___ Kleider sind in der Waschmaschine. (waschen → Partizip II · plurale)", "gewaschenen", "Al plurale dopo deine, il participio attributivo prende -en."],
  ["participle-attribute-acc-m", "COMPLETA LA DESINENZA", "Wir suchen den ___ Schlüssel. (verlieren → Partizip II · accusativo maschile)", "verlorenen", "Dopo den all'accusativo maschile, il participio attributivo prende -en."],

  ["weak-nom-m", "COMPLETA LA DESINENZA", "Der ___ Tisch ist billig. (klein · nominativo maschile)", "kleine", "Declinazione debole dopo der: nominativo maschile in -e."],
  ["weak-nom-f", "COMPLETA LA DESINENZA", "Die ___ Tasche ist teuer. (rot · nominativo femminile)", "rote", "Declinazione debole dopo die: nominativo femminile in -e."],
  ["weak-nom-n", "COMPLETA LA DESINENZA", "Das ___ Kind spielt im Garten. (süß · nominativo neutro)", "süße", "Declinazione debole dopo das: nominativo neutro in -e."],
  ["weak-nom-p", "COMPLETA LA DESINENZA", "Diese ___ Studenten haben die Prüfung bestanden. (gut · nominativo plurale)", "guten", "Con un articolo dimostrativo al plurale, l'aggettivo prende -en."],
  ["weak-acc-m", "COMPLETA LA DESINENZA", "Ich habe den ___ Tisch gekauft. (klein · accusativo maschile)", "kleinen", "Nell'accusativo maschile dopo den, l'aggettivo debole prende -en."],
  ["weak-acc-f", "COMPLETA LA DESINENZA", "Wie findest du die ___ Tasche? (rot · accusativo femminile)", "rote", "L'accusativo femminile dopo die è una delle cinque forme deboli in -e."],
  ["weak-acc-p", "COMPLETA LA DESINENZA", "Der Professor hat diese ___ Studenten getroffen. (gut · accusativo plurale)", "guten", "Al plurale, dopo diese, l'aggettivo debole prende -en."],
  ["weak-dat-n", "COMPLETA LA DESINENZA", "Ich habe mit dem ___ Kind gespielt. (süß · dativo neutro)", "süßen", "Nel dativo, dopo un articolo determinativo, l'aggettivo debole prende sempre -en."],
  ["weak-gen-p", "COMPLETA LA DESINENZA", "Die hohen Noten dieser ___ Studenten. (gut · genitivo plurale)", "guten", "Nel genitivo dopo dieser, l'aggettivo debole prende -en."],

  ["mixed-nom-m", "COMPLETA LA DESINENZA", "Ein ___ Tisch kostet zu viel. (klein · nominativo maschile)", "kleiner", "Dopo ein al nominativo maschile, l'aggettivo aggiunge -er per segnalare il genere."],
  ["mixed-nom-f", "COMPLETA LA DESINENZA", "Eine ___ Frau wohnt auf dem Land. (alt · nominativo femminile)", "alte", "Dopo eine al nominativo femminile, l'aggettivo prende -e."],
  ["mixed-nom-n", "COMPLETA LA DESINENZA", "Mein ___ Kind wird fünf Jahre alt. (süß · nominativo neutro)", "süßes", "Il possessivo mein non mostra la desinenza del neutro: l'aggettivo prende -es."],
  ["mixed-nom-p", "COMPLETA LA DESINENZA", "Das sind keine ___ Eltern. (streng · nominativo plurale)", "strengen", "Al plurale, dopo keine, l'aggettivo misto prende -en."],
  ["mixed-acc-m", "COMPLETA LA DESINENZA", "Ich habe einen ___ Tisch gekauft. (klein · accusativo maschile)", "kleinen", "Dopo einen all'accusativo maschile, l'aggettivo prende -en."],
  ["mixed-acc-f", "COMPLETA LA DESINENZA", "Heute habe ich eine ___ Tasche weggeworfen. (alt · accusativo femminile)", "alte", "Dopo eine all'accusativo femminile, l'aggettivo prende -e."],
  ["mixed-acc-n", "COMPLETA LA DESINENZA", "Ich habe ein ___ Auto gekauft. (sportlich · accusativo neutro)", "sportliches", "Ein non mostra la desinenza del neutro: l'aggettivo prende -es."],
  ["mixed-acc-p", "COMPLETA LA DESINENZA", "Ich verkaufe meine ___ Kuchen. (lecker · accusativo plurale)", "leckeren", "Al plurale dopo meine, l'aggettivo misto prende -en."],
  ["mixed-dat-f", "COMPLETA LA DESINENZA", "Ich habe deiner ___ Freundin einen Brief geschrieben. (nett · dativo femminile)", "netten", "Nel dativo, dopo un possessivo, l'aggettivo misto prende sempre -en."],
  ["mixed-dat-p", "COMPLETA LA DESINENZA", "Ich habe vor deinen ___ Eltern Angst. (streng · dativo plurale)", "strengen", "Nel dativo plurale, dopo deinen, l'aggettivo prende -en."],
  ["mixed-gen-m", "COMPLETA LA DESINENZA", "Die Farbe eines ___ Pullovers. (neu · genitivo maschile)", "neuen", "Nel genitivo dopo eines, l'aggettivo misto prende -en."],
  ["mixed-gen-f", "COMPLETA LA DESINENZA", "Das ist der Sohn einer ___ Mutter. (streng · genitivo femminile)", "strengen", "Nel genitivo dopo einer, l'aggettivo misto prende -en."],
  ["mixed-gen-n", "COMPLETA LA DESINENZA", "Die Wände meines ___ Hauses sind weiß. (alt · genitivo neutro)", "alten", "Nel genitivo dopo meines, l'aggettivo misto prende -en."],
  ["mixed-gen-p", "COMPLETA LA DESINENZA", "Die Prüfungen keiner ___ Studenten. (gut · genitivo plurale)", "guten", "Nel genitivo plurale dopo keiner, l'aggettivo misto prende -en."],

  ["strong-nom-m", "COMPLETA LA DESINENZA", "___ Mann infolge eines Unfalls. (verletzt · nominativo maschile)", "Verletzter", "Senza articolo, il nominativo maschile forte prende -er."],
  ["strong-nom-f", "COMPLETA LA DESINENZA", "___ Sängerin im Theater. (toll · nominativo femminile)", "Tolle", "Senza articolo, il nominativo femminile forte prende -e."],
  ["strong-nom-n", "COMPLETA LA DESINENZA", "___ Haus mit Pool. (groß · nominativo neutro)", "Großes", "Senza articolo, il nominativo neutro forte prende -es."],
  ["strong-nom-p", "COMPLETA LA DESINENZA", "___ Bauern protestieren auf dem Platz. (verärgert · nominativo plurale)", "Verärgerte", "Senza articolo, il nominativo plurale forte prende -e."],
  ["strong-acc-m", "COMPLETA LA DESINENZA", "Er bekam einen Preis für ___ Film. (best · accusativo maschile, senza articolo)", "besten", "Senza articolo, l'accusativo maschile forte prende -en."],
  ["strong-acc-f", "COMPLETA LA DESINENZA", "Eine Abstimmung für ___ Straße. (neu · accusativo femminile)", "neue", "Senza articolo, l'accusativo femminile forte prende -e."],
  ["strong-acc-n", "COMPLETA LA DESINENZA", "Es gibt ___ Wetter in Italien. (schön · accusativo neutro)", "schönes", "Senza articolo, l'accusativo neutro forte prende -es."],
  ["strong-acc-p", "COMPLETA LA DESINENZA", "Es gab ___ Stürme in Deutschland. (stark · accusativo plurale)", "starke", "Senza articolo, l'accusativo plurale forte prende -e."],
  ["strong-dat-m", "COMPLETA LA DESINENZA", "Ich habe ein Haus mit ___ Garten gekauft. (groß · dativo maschile)", "großem", "Senza articolo, il dativo maschile forte prende -em."],
  ["strong-dat-f", "COMPLETA LA DESINENZA", "Demonstrationen auf ___ Straße. (neu · dativo femminile)", "neuer", "Senza articolo, il dativo femminile forte prende -er."],
  ["strong-dat-n", "COMPLETA LA DESINENZA", "Ein Film mit ___ Bühnenbild. (best · dativo neutro)", "bestem", "Senza articolo, il dativo neutro forte prende -em."],
  ["strong-dat-p", "COMPLETA LA DESINENZA", "Es ist schwierig, mit ___ Eltern zu sprechen. (streng · dativo plurale)", "strengen", "Senza articolo, il dativo plurale forte prende -en."],
  ["strong-gen-m", "COMPLETA LA DESINENZA", "Die Blumen ___ Gartens. (neu · genitivo maschile)", "neuen", "Senza articolo, il genitivo maschile forte prende -en; il nome prende -(e)s."],
  ["strong-gen-f", "COMPLETA LA DESINENZA", "Die Kinder ___ Mutter sind erzogen. (streng · genitivo femminile)", "strenger", "Senza articolo, il genitivo femminile forte prende -er."],
  ["strong-gen-n", "COMPLETA LA DESINENZA", "Die Fenster ___ Hauses. (groß · genitivo neutro)", "großen", "Senza articolo, il genitivo neutro forte prende -en; il nome prende -(e)s."],
  ["strong-gen-p", "COMPLETA LA DESINENZA", "Die Sprache ___ Blumen ist die Liebe. (rot · genitivo plurale)", "roter", "Senza articolo, il genitivo plurale forte prende -er."],

  ["l17-word-wenige", "ARTIKELWÖRTER", "Come si dice «pochi/e»?", "wenige", "Wenig- si declina come un aggettivo senza articolo."],
  ["l17-word-ein-paar", "ARTIKELWÖRTER", "Come si dice «alcuni/e; un paio di»?", "ein paar", "Ein paar è un quantificatore plurale; l'aggettivo che segue usa la declinazione forte."],
  ["l17-word-solche", "ARTIKELWÖRTER", "Come si dice «tali; di questo tipo»?", "solche", "Solch- segue la declinazione dell'articolo determinativo."],
  ["l17-word-manche", "ARTIKELWÖRTER", "Come si dice «alcuni/e; certi/e»?", "manche", "Manch- compare, per esempio, in «Manche Menschen sind hochbegabt»."],
  ["l17-word-genug", "ARTIKELWÖRTER", "Come si dice «abbastanza; a sufficienza»?", "genug", "Esempio della lezione: «Hast du genug Geld?»."],
  ["l17-word-verschiedene", "ARTIKELWÖRTER", "Come si dice «diversi/e; vari/e»?", "verschiedene", "Verschieden- è tra gli articoli/parole determinanti della lezione."],
  ["l17-word-etwas", "ARTIKELWÖRTER", "Come si dice «qualcosa; un po' di»?", "etwas", "Etwas può indicare una cosa non precisata o una quantità non precisata."],
  ["l17-word-einige", "ARTIKELWÖRTER", "Come si dice «alcuni/e; parecchi/e»?", "einige", "Einig- è usato come quantificatore."],
  ["l17-word-weitere", "ARTIKELWÖRTER", "Come si dice «ulteriori; altri/e»?", "weitere", "Weiter- è tra le parole determinanti della lezione."],
  ["l17-word-viele", "ARTIKELWÖRTER", "Come si dice «molti/e»?", "viele", "Esempio della lezione: «Viele ausländische Facharbeiter ...»."],
  ["l17-word-sonstige", "ARTIKELWÖRTER", "Come si dice «altri/e; rimanenti»?", "sonstige", "Sonstig- è tra le parole determinanti presentate nella panoramica."],
  ["l17-word-etliche", "ARTIKELWÖRTER", "Come si dice «parecchi/e»?", "etliche", "Esempio della lezione: «etliche DDR-Bürger»."],
  ["l17-word-alle", "ARTIKELWÖRTER", "Come si dice «tutti/e»?", "alle", "Alle segue la declinazione dell'articolo determinativo al plurale."],
  ["l17-word-saemtliche", "ARTIKELWÖRTER", "Come si dice «tutti/e; l'intero insieme»?", "sämtliche", "Sämtliche segue la declinazione dell'articolo determinativo al plurale."],
  ["l17-word-andere", "ARTIKELWÖRTER", "Come si dice «altri/e»?", "andere", "Ander- è tra i quantificatori plurali che seguono la declinazione forte."],
  ["l17-word-mehrere", "ARTIKELWÖRTER", "Come si dice «diversi/e; numerosi/e»?", "mehrere", "Mehrere è un quantificatore plurale."],
  ["l17-word-beide", "ARTIKELWÖRTER", "Come si dice «entrambi/e»?", "beide", "Beid- segue la declinazione dell'articolo determinativo al plurale."],
  ["l17-word-jeder", "ARTIKELWÖRTER", "Come si dice «ogni; ciascuno/a»?", "jeder / jede / jedes", "Jed- segue la declinazione dell'articolo determinativo al singolare."],
  ["l17-word-dieser", "ARTIKELWÖRTER", "Come si dice «questo/a»?", "dieser / diese / dieses", "Dies- segue la declinazione dell'articolo determinativo."],
  ["l17-word-jener", "ARTIKELWÖRTER", "Come si dice «quello/a»?", "jener / jene / jenes", "Jen- segue la declinazione dell'articolo determinativo."],
  ["l17-word-folgende", "ARTIKELWÖRTER", "Come si dice «seguente»?", "folgend", "Esempio della lezione: «am folgenden Tag»."],
  ["l17-word-welcher", "ARTIKELWÖRTER", "Come si dice «quale»?", "welcher / welche / welches", "Welch- segue la declinazione dell'articolo determinativo."],
  ["l17-word-manch-ein", "ARTIKELWÖRTER", "Come si dice «più di un; un certo»?", "manch ein", "Manch ein segue la declinazione dell'articolo indeterminativo."],
  ["l17-word-irgendein", "ARTIKELWÖRTER", "Come si dice «un qualsiasi; un qualche»?", "irgendein", "Irgendein segue la declinazione dell'articolo indeterminativo."],
  ["l17-word-irgendwelche", "ARTIKELWÖRTER", "Come si dice «qualche; alcuni/e; qualsiasi»?", "irgendwelche", "Irgendwelch- segue la declinazione dell'articolo determinativo al plurale."],
  ["l17-word-kein", "ARTIKELWÖRTER", "Come si dice «nessun; nessuna»?", "kein", "Kein- segue la declinazione dell'articolo indeterminativo."],
  ["l17-word-viel", "ARTIKELWÖRTER", "Come si dice «molto/a; molti/e»?", "viel", "Con viel l'aggettivo che segue usa la declinazione forte: «viel leerem Geschwätz»."],
  ["l17-word-derjenige", "ARTIKELWÖRTER", "Come si dice «colui/colei/ciò che»?", "derjenige / diejenige / dasjenige", "Le forme concordano con ciò a cui si riferiscono; al plurale: diejenigen."],
  ["l17-term-artikelwort", "VOCABOLARIO GRAMMATICALE", "Come si dice «parola articolo; determinante»?", "das Artikelwort; plurale: die Artikelwörter", "È il termine usato nelle slide per parole come manch-, welch- e sämtliche."],
  ["l17-term-nullartikel", "VOCABOLARIO GRAMMATICALE", "Come si dice «articolo zero; assenza di articolo»?", "der Nullartikel", "Nullartikel indica che davanti al sostantivo non c'è un articolo determinativo o indeterminativo."],

  ["l17-singular-definite-pattern", "RICONOSCI LA DECLINAZIONE", "Quali parole determinanti seguono al singolare lo schema dell'articolo determinativo?", "manch-, jen-, folgend-, dies-, welch-, jed-", "L'aggettivo che segue usa la declinazione debole, come dopo der/die/das."],
  ["l17-singular-indefinite-pattern", "RICONOSCI LA DECLINAZIONE", "Quali parole determinanti seguono al singolare lo schema dell'articolo indeterminativo?", "manch ein-, kein-, irgendein-", "L'aggettivo che segue usa la declinazione mista, come dopo ein."],
  ["l17-singular-zero-pattern", "RICONOSCI LA DECLINAZIONE", "Dopo etwas, genug, viel e mehr, quale declinazione dell'aggettivo si usa?", "Forte, come con il Nullartikel", "Esempi della lezione: «genug schwierige Grammatikaufgaben» e «viel leerem Geschwätz»."],
  ["l17-plural-definite-pattern", "RICONOSCI LA DECLINAZIONE", "Quali parole determinanti plurali seguono lo schema dell'articolo determinativo?", "diejenigen-, dies-, irgendwelch-, jen-, solch-, beid-, alle, sämtliche, verschiedene", "L'aggettivo che segue usa la declinazione debole."],
  ["l17-plural-zero-pattern", "RICONOSCI LA DECLINAZIONE", "Quali quantificatori plurali seguono lo schema senza articolo?", "wenig-, ander-, einig-, ein paar, etlich-, zahlreich-, viele, mehrere", "L'aggettivo che segue usa la declinazione forte."],
  ["l17-example-mancher", "COMPLETA LA DESINENZA", "Mancher ___ Arbeitnehmer hat heutzutage Angst. (fleißig)", "fleißige", "Manch- segue la declinazione dell'articolo determinativo: al nominativo maschile l'aggettivo prende -e."],
  ["l17-example-kein", "COMPLETA LA DESINENZA", "Kein ___ Mensch würde mit dem Auto rasen. (vorsichtig)", "vorsichtiger", "Kein- segue la declinazione mista: al nominativo maschile l'aggettivo prende -er."],
  ["l17-example-alle", "COMPLETA LA DESINENZA", "Fast alle ___ Menschen müssen Steuern zahlen. (berufstätig)", "berufstätigen", "Alle segue la declinazione dell'articolo determinativo al plurale: l'aggettivo prende -en."],

  ["l18-case-trust", "RICORDA IL CASO", "Quale caso regge «vertrauen»?", "Dativ", "Vertrauen regge il dativo: «Ich vertraue meinem Freund»."],
  ["l18-case-erinnern", "RICORDA IL CASO", "Quale caso segue «sich erinnern an»?", "Akkusativ", "La preposizione an regge l'accusativo in «Ich erinnere mich an den Urlaub»."],
  ["l18-case-abhaengen", "RICORDA IL CASO", "Quale caso segue «abhängen von»?", "Dativ", "Von regge il dativo: «Das hängt von den Arbeitszeiten ab»."],
  ["l18-since-word-order", "RICORDA L'ORDINE DELLE PAROLE", "Dove va il verbo coniugato nella subordinata introdotta da «seitdem»?", "Alla fine della subordinata", "Esempio: «Seitdem ich im Homeoffice arbeite, ...». Il verbo arbeite chiude la subordinata."],

  ["l19-ordinal-forms", "NUMERI ORDINALI", "Come si formano normalmente i numeri ordinali tedeschi?", "Da 1 a 19: -te; dal 20 in poi: -ste", "Esempi della lezione: neunte, elfte, dreiundzwanzigste. Gli ordinali si declinano come aggettivi."],
  ["l19-date-cases", "SCRIVI LA DATA", "Che differenza c'è tra «Der wievielte ist heute?» e «Den wievielten haben wir heute?»", "Nominativ: der neunte; Akkusativ: den neunten", "Il caso dipende dalla funzione nella frase; la desinenza dell'ordinale cambia come quella di un aggettivo."],
  ["l19-date-am", "SCRIVI LA DATA", "Come si legge «Wir treffen uns am 23.12.2026»?", "Wir treffen uns am dreiundzwanzigsten zwölften zweitausendsechsundzwanzig.", "Nella data numerica si leggono come ordinali sia il giorno sia il mese; dopo am l'ordinale prende -en."],
  ["l19-date-letter", "SCRIVI LA DATA", "Come si scrive la data dopo il nome di una città in una lettera?", "Rom, den 9.11.2026", "Nella formula vista a lezione si usa den: «Rom, den ...»."],
  ["l19-comparative-colleague", "KOMPARATIV UND SUPERLATIV", "Completa: einen erfahren__ Kollegen → einen erfahren__ Kollegen → den erfahren__ Kollegen", "erfahrenen → erfahreneren → erfahrensten", "Il comparativo aggiunge -er e il superlativo -st; poi si applicano le desinenze dell'aggettivo richieste dall'articolo e dal caso."],
  ["l19-comparative-team", "KOMPARATIV UND SUPERLATIV", "Quali sono le tre forme per «un team colorato; un team più colorato; il team più colorato»?", "ein buntes Team → ein bunteres Team → das bunteste Team", "Nel neutro nominativo/accusativo, ein richiede -es; nel superlativo con das si usa -e."],
  ["l19-comparative-experience", "KOMPARATIV UND SUPERLATIV", "Come si completa: viel Erfahrung → ___ Erfahrung → die ___ Erfahrung?", "mehr Erfahrung → die meiste Erfahrung", "Con un nome non numerabile si usa mehr al comparativo e die meiste al superlativo determinato."],

  ["l20-konjunktiv-wuerde", "KONJUNKTIV II", "Come si forma spesso il Konjunktiv II per esprimere un desiderio o un'ipotesi?", "würde + infinito", "Esempio della lezione: «Welches Land würdest du besuchen?»"],
  ["l20-konjunktiv-wenn", "ORDINE DELLE PAROLE", "Dove si trova il verbo coniugato nella subordinata introdotta da «wenn»?", "Alla fine della subordinata", "Esempio: «Wenn du ein Jahr Zeit hättest, ...»; hättest chiude la subordinata."],
  ["l20-konjunktiv-haben", "KONJUNKTIV II", "Completa: Wenn du ein Jahr Zeit ___, wohin würdest du fahren?", "hättest", "Haben usa la forma irregolare hättest alla seconda persona singolare."],
  ["l20-konjunktiv-sein", "KONJUNKTIV II", "Qual è la forma Konjunktiv II di «sein» alla seconda persona singolare?", "wärst", "Esempio: «Wenn du allein wärst, ...». La forma è irregolare."],

  ["l21-verb-prep-case", "VERBI CON PREPOSIZIONE", "Quando studi un verbo seguito da una preposizione, quali informazioni conviene imparare insieme?", "Verbo + preposizione + caso", "Impara insieme verbo, preposizione, caso e significato: warten auf («aspettare») + Akkusativ; helfen bei («aiutare con») + Dativ."],
  ["l21-verb-abhaengen", "COMPLETA LA PREPOSIZIONE", "Ob wir fahren, hängt ___ Wetter ab. (von + caso)", "vom — von dem; Dativ", "Abhängen von significa «dipendere da»; von richiede il dativo."],
  ["l21-verb-achten", "COMPLETA LA PREPOSIZIONE", "Bitte achte ___ den neuen Mantel. (auf + caso)", "auf; Akkusativ", "Achten auf significa «fare attenzione a»; regge l'accusativo."],
  ["l21-verb-anfangen", "COMPLETA LA PREPOSIZIONE", "Ich fange ___ der Übung an. (mit + caso)", "mit; Dativ", "Anfangen mit significa «cominciare con»; regge il dativo."],
  ["l21-verb-aergern", "COMPLETA LA PREPOSIZIONE", "Wir ärgern uns ___ den Regen. (über + caso)", "über; Akkusativ", "Sich ärgern über significa «arrabbiarsi per»; regge l'accusativo."],
  ["l21-verb-bedanken", "COMPLETA LA PREPOSIZIONE", "Ich bedanke mich ___ dir. (bei + caso)", "bei; Dativ", "Sich bei jemandem bedanken significa «ringraziare qualcuno»; bei regge il dativo."],
  ["l21-verb-bemuehen", "COMPLETA LA PREPOSIZIONE", "Karla bemüht sich ___ eine Arbeit. (um + caso)", "um; Akkusativ", "Sich bemühen um significa «impegnarsi per» o «cercare di ottenere»; regge l'accusativo."],
  ["l21-verb-bewerben", "COMPLETA LA PREPOSIZIONE", "Er bewirbt sich ___ einer Bäckerei. (bei + caso)", "bei; Dativ", "Sich bei einer Stelle bewerben significa «candidarsi presso»; bei regge il dativo."],
  ["l21-verb-erkundigen", "COMPLETA LA PREPOSIZIONE", "Oma erkundigt sich ___ ihren Plänen. (nach + caso)", "nach; Dativ", "Sich erkundigen nach significa «informarsi su»; regge il dativo."],
  ["l21-verb-freuen-auf", "COMPLETA LA PREPOSIZIONE", "Kinder freuen sich ___ die Ferien. (auf + caso)", "auf; Akkusativ", "Sich freuen auf significa «non vedere l'ora di»; esprime attesa per il futuro e regge l'accusativo."],
  ["l21-verb-freuen-ueber", "COMPLETA LA PREPOSIZIONE", "Jeder freut sich ___ eine Gehaltserhöhung. (über + caso)", "über; Akkusativ", "Sich freuen über significa «essere felice per»; regge l'accusativo."],
  ["l21-verb-gewoehnen", "COMPLETA LA PREPOSIZIONE", "Ich kann mich nicht ___ die Zeitumstellung gewöhnen. (an + caso)", "an; Akkusativ", "Sich gewöhnen an significa «abituarsi a»; regge l'accusativo."],
  ["l21-verb-interessieren", "COMPLETA LA PREPOSIZIONE", "Monika interessiert sich ___ ein Smartphone. (für + caso)", "für; Akkusativ", "Sich interessieren für significa «interessarsi a»; regge l'accusativo."],
  ["l21-verb-teilnehmen", "COMPLETA LA PREPOSIZIONE", "Nordkorea nimmt ___ der Fußball-WM teil. (an + caso)", "an; Dativ", "Teilnehmen an significa «partecipare a»; regge il dativo."],
  ["l21-verb-warten", "COMPLETA LA PREPOSIZIONE", "Hier wartet man lange ___ einen Bus. (auf + caso)", "auf; Akkusativ", "Warten auf significa «aspettare»; regge l'accusativo."],

  ["l21-noun-angst", "SOSTANTIVI CON PREPOSIZIONE", "Peter hatte keine Angst ___ Spinnen. (vor + caso)", "vor; Dativ", "La frase significa «Peter non aveva paura dei ragni». Angst vor regge il dativo."],
  ["l21-noun-frage", "SOSTANTIVI CON PREPOSIZIONE", "Es stellt sich die Frage ___ dem Sinn des Bauprojekts. (nach + caso)", "nach; Dativ", "La frase significa «si pone la domanda sul senso del progetto». Frage nach regge il dativo."],
  ["l21-noun-gedanke", "SOSTANTIVI CON PREPOSIZIONE", "Der Gedanke ___ den Abschied macht mich traurig. (an + caso)", "an; Akkusativ", "La frase significa «il pensiero della partenza mi rende triste». Gedanke an regge l'accusativo."],
  ["l21-noun-hoffnung", "SOSTANTIVI CON PREPOSIZIONE", "Sie gaben die Hoffnung ___ ein eigenes Baby nicht auf. (auf + caso)", "auf; Akkusativ", "La frase significa «non rinunciarono alla speranza di avere un bambino». Hoffnung auf regge l'accusativo."],
  ["l21-noun-interesse", "SOSTANTIVI CON PREPOSIZIONE", "Wir haben Interesse ___ diesem Wagen. (an + caso)", "an; Dativ", "La frase significa «siamo interessati a quest'auto». Interesse an regge il dativo."],
  ["l21-noun-wunsch", "SOSTANTIVI CON PREPOSIZIONE", "Nach einem stressigen Tag habe ich den Wunsch ___ absoluter Ruhe. (nach + caso)", "nach; Dativ", "La frase significa «dopo una giornata stressante, desidero tranquillità assoluta». Wunsch nach regge il dativo."],

  ["l21-adj-abhaengig", "AGGETTIVI CON PREPOSIZIONE", "Liza Minelli war vom Alkohol abhängig. Quale caso regge «abhängig von»?", "Dativ", "La frase significa «Liza Minelli era dipendente dall'alcol». Von regge il dativo; vom è la contrazione di von dem."],
  ["l21-adj-stolz", "AGGETTIVI CON PREPOSIZIONE", "Lothar ist stolz ___ seine Arbeit. (auf + caso)", "auf; Akkusativ", "La frase significa «Lothar è orgoglioso del suo lavoro». Stolz auf regge l'accusativo."],
  ["l21-adj-freundlich", "AGGETTIVI CON PREPOSIZIONE", "Ein Chef sollte freundlich ___ Kunden sein. (zu + caso)", "zu; Dativ", "La frase significa «un capo dovrebbe essere gentile con i clienti». Freundlich zu regge il dativo."],
  ["l21-adj-interessiert", "AGGETTIVI CON PREPOSIZIONE", "Christian Wulf war interessiert ___ der Position. (an + caso)", "an; Dativ", "La frase significa «Christian Wulf era interessato alla posizione». Interessiert an regge il dativo."],
  ["l21-adj-zufrieden", "AGGETTIVI CON PREPOSIZIONE", "Das Nationalteam war zufrieden ___ dem Ergebnis. (mit + caso)", "mit; Dativ", "La frase significa «la nazionale era soddisfatta del risultato». Zufrieden mit regge il dativo."],
  ["l21-adj-wuetend", "AGGETTIVI CON PREPOSIZIONE", "Viele Kunden sind wütend ___ den schlechten Service. (über + caso)", "über; Akkusativ", "La frase significa «molti clienti sono arrabbiati per il cattivo servizio». Wütend über regge l'accusativo."],

  ["l22-wo-preposition", "PRONOMINALADVERBI", "Come si forma la domanda su una cosa inanimata con una preposizione?", "wo(r) + preposizione", "Per riferirsi a cose o argomenti si usa wo(r) più la preposizione: worüber = «su che cosa?»; wonach = «che cosa?» / «di che cosa?»."],
  ["l22-animate-question", "DOMANDE SU PERSONE", "Come si chiede di una persona dopo una preposizione?", "preposizione + wen (Akkusativ) oppure wem (Dativ)", "Con le persone non si usa wo(r)-: per esempio «Von wem erzählst du?» («Di chi racconti?»)."],
  ["l22-da-preposition", "PRONOMINALADVERBI", "Come si riprende una cosa inanimata già nominata dopo una preposizione?", "da(r) + preposizione", "Esempi: «Worüber?» — «Darüber.»; «Wonach?» — «Danach.» In italiano: «Su che cosa?» — «Su questo.»"],
  ["l22-animate-pronoun", "PRONOMI PERSONALI CON PREPOSIZIONE", "Come si riprende una persona dopo una preposizione?", "preposizione + pronome personale al caso richiesto", "Per esempio: «Von meiner Chefin» diventa «von ihr»; von regge il dativo."],
  ["l22-r-linker", "PRONOMINALADVERBI", "Quando si inserisce una «r» tra wo/da e la preposizione?", "Quando la preposizione inizia per vocale", "An, auf e über formano woran/daran, worauf/darauf, worüber/darüber. Con nach non si inserisce la r: wonach/danach."],
  ["l22-worueber-darueber", "COMPLETA DOMANDA E RISPOSTA", "Riferendoti a un argomento: ___ erzählst du? — Ich erzähle ___. (über)", "Worüber — darüber", "Worüber chiede «su che cosa?»; darüber riprende un argomento già nominato."],
  ["l22-von-wem-von-ihr", "COMPLETA DOMANDA E RISPOSTA", "Riferendoti alla tua direttrice: ___ erzählst du? — Ich erzähle ___. (von)", "Von wem — von ihr", "Per una persona si usa von + caso/pronome: von meiner Chefin → von ihr."],
  ["l22-nach-danach", "COMPLETA IL PRONOME AVVERBIALE", "«Fragst du nach dem Weg?» — «Ja, ich frage ___.»", "danach", "Nach dem Weg («sulla strada») è una cosa: nach + da- diventa danach."],
  ["l22-nach-ihr", "COMPLETA IL PRONOME PERSONALE", "«Fragst du nach der Chefin?» — «Ja, ich frage nach ___.»", "ihr", "La Chefin è una persona; nach regge il dativo, quindi si usa ihr."],
  ["l22-arbeiten-an", "COMPLETA LA PREPOSIZIONE E IL CASO", "Ich habe ___ einem Projekt gearbeitet. (arbeiten an)", "an; Dativ", "Arbeiten an significa «lavorare a»; an regge il dativo in questa costruzione. Esempio: «Ho lavorato a un progetto»."],
  ["l22-bedanken-cases", "COMPLETA LE PREPOSIZIONI", "Ich bedanke mich ___ dir ___ das Geschenk. (bei / für)", "bei + Dativ; für + Akkusativ", "La frase significa «ti ringrazio per il regalo»: bei dir indica la persona, für das Geschenk il motivo."],
  ["l22-beschweren-cases", "COMPLETA LE PREPOSIZIONI", "Sie beschwert sich ___ dem Chef ___ die Verspätung. (bei / über)", "bei + Dativ; über + Akkusativ", "Sich bei jemandem über etwas beschweren significa «lamentarsi con qualcuno di qualcosa»."],
  ["l22-erzaehlen-cases", "SCEGLI LA PREPOSIZIONE E IL CASO", "Per raccontare un argomento si usa erzählen ___ + ___; per parlare di una persona, erzählen ___ + ___.", "über + Akkusativ; von + Dativ", "Esempi: «über die Situation» (sull'argomento) e «von meiner Chefin» (di una persona)."],
  ["l22-aus-von", "ORIGINE E PROVENIENZA", "Nel foglio, quale preposizione indica l'origine in «Ich komme ___ Rom»?", "aus; Dativ", "Aus indica l'origine («vengo da Roma»); von può indicare una provenienza occasionale. Entrambe reggono il dativo."],
  ["l22-gewoehnt-daran", "COMPLETA IL PRONOME AVVERBIALE", "«Wir sind an die Zeitumstellung gewöhnt.» Come sostituisci «an die Zeitumstellung»?", "daran", "Gewöhnt sein an significa «essere abituato a»; an die Zeitumstellung si riprende con daran."],

  ["l24-wo-mit", "COMPLETA LA DOMANDA", "Ich habe mit der Übung angefangen. Per chiedere di una cosa: ___ hast du angefangen?", "Womit", "Mit der Übung indica una cosa: si usa wo(r) + preposizione. Per una persona si chiede «Mit wem?»."],
  ["l24-da-mit", "COMPLETA IL PRONOME AVVERBIALE", "«Hast du mit der Übung begonnen?» — «Ja, ___.»", "damit", "Mit der Übung è una cosa: mit regge il dativo e mit + da- diventa damit («con questo»)."],
  ["l24-worauf-darauf", "COMPLETA DOMANDA E RISPOSTA", "Ich hoffe auf eine bessere Zukunft. ___ hoffst du? — Ich hoffe ___.", "Worauf — darauf", "Hoffen auf regge l'accusativo. Per una cosa si usa worauf nella domanda e darauf nella risposta."],
  ["l24-auf-wen", "DOMANDA SU UNA PERSONA", "Per chiedere «su chi speri?» con hoffen auf, quale domanda usi?", "Auf wen hoffst du?", "Per una persona si usa preposizione + wen, non worauf."],
  ["l24-wozu-dazu", "COMPLETA DOMANDA E RISPOSTA", "Er hat mich zur Party eingeladen. ___ hat er dich eingeladen? — Ja, ___.", "Wozu — dazu", "Einladen zu regge il dativo. Per riferirsi alla festa si usano wozu e dazu."],
  ["l24-worueber-mit-wem", "DISTINGUI LE DUE PREPOSIZIONI", "Worüber hast du mit deinen Kindern diskutiert? Quale parte indica l'argomento e quale le persone?", "über die Hausaufgaben = argomento; mit deinen Kindern = persone", "Über regge l'accusativo e introduce l'argomento; mit regge il dativo e introduce le persone."],
  ["l24-an-wen-denken", "DOMANDA SU UNA PERSONA", "An ___ denkst du oft? — An meinen Sohn.", "wen", "Denken an regge l'accusativo. Per la persona si chiede «An wen?»."],
  ["l24-daran-denken", "COMPLETA IL PRONOME AVVERBIALE", "«Denkst du oft an deine Schulzeit?» — «Ja, ich denke oft ___.»", "daran", "An deine Schulzeit indica una cosa/esperienza: an + da- diventa daran."],
  ["l24-an-ihn-glauben", "COMPLETA IL PRONOME PERSONALE", "«Glaubst du an Gott?» — «Ja, ich glaube an ___.»", "ihn", "Glauben an regge l'accusativo; per una persona si usa il pronome personale, non daran."],
  ["l24-dafuer-interessieren", "COMPLETA IL PRONOME AVVERBIALE", "«Interessierst du dich für Politik?» — «Ja, ___.»", "dafür", "Für Politik è un argomento: für + da- diventa dafür."],
  ["l24-interessieren-korrekt", "SCEGLI LA COSTRUZIONE CORRETTA", "Come si dice «sono interessato alle nuove tecnologie»?", "Ich interessiere mich für neue Technologien. / Ich bin an neuen Technologien interessiert.", "Sich interessieren regge für + Akkusativ; «interessiert sein» usa an + Dativ. Nel foglio compare una volta la forma errata «sich interessieren an»."],
  ["l24-arbeiten-praepositionen", "SCEGLI LA PREPOSIZIONE", "Completa: lavorare ___ un progetto; lavorare ___ un'azienda; lavorare ___ il computer.", "an + Dativ; bei + Dativ; mit + Dativ", "An indica il progetto su cui si lavora, bei l'azienda presso cui si lavora, mit lo strumento o la persona con cui si lavora."],
  ["l24-bewerben-um-bei", "COMPLETA LE PREPOSIZIONI", "Er bewirbt sich ___ eine Stelle ___ einem Unternehmen.", "um + Akkusativ; bei + Dativ", "Sich bewerben um indica la posizione richiesta; sich bewerben bei indica l'azienda o l'ente."],
  ["l24-vorbereiten-auf", "COMPLETA LA PREPOSIZIONE E IL CASO", "Ich bereite mich ___ das Meeting vor.", "auf + Akkusativ", "Sich vorbereiten auf significa «prepararsi per» e regge l'accusativo."],
  ["l24-erfahren-von", "COMPLETA LA PREPOSIZIONE E IL CASO", "Ich habe ___ der neuen Regelung im Unternehmen erfahren.", "von + Dativ", "Erfahren von significa «venire a sapere di» e regge il dativo."],
  ["l24-sprechen-mit-ueber", "COMPLETA LE PREPOSIZIONI", "Ich habe ___ meinem Kollegen ___ das neue Projekt gesprochen.", "mit + Dativ; über + Akkusativ", "Sprechen mit significa «parlare con»; sprechen über significa «parlare di»."],
  ["l24-verantwortlich-fuer", "COMPLETA LA PREPOSIZIONE E IL CASO", "Ich bin ___ die Budgetplanung verantwortlich.", "für + Akkusativ", "Verantwortlich für regge l'accusativo."],
  ["l24-verpflichtet-zu", "COMPLETA LA PREPOSIZIONE E IL CASO", "Wir sind ___ einer transparenten Kommunikation verpflichtet.", "zu + Dativ", "Verpflichtet zu regge il dativo."],
  ["l24-mit-meinem-job", "CORREGGI LA DESINENZA", "Ich bin mit ___ Job zufrieden. (mein)", "meinem", "Mit regge il dativo; Job è maschile, quindi mein diventa meinem. Nel foglio la forma «meinen Job» è un refuso."]
]);

addGrammarQuestions([
  ["l27-relative-terms-satz", "TERMINI GRAMMATICALI", "Come si dice «proposizione relativa» in tedesco?", "Relativsatz", "Una proposizione relativa è una subordinata introdotta da un pronome relativo."],
  ["l27-relative-terms-pronomen", "TERMINI GRAMMATICALI", "Come si dice «pronome relativo» in tedesco?", "Relativpronomen", "Il pronome relativo si riferisce a un nome della frase principale e introduce la relativa."],
  ["l27-relative-rule", "REGOLA DEI PRONOMI RELATIVI", "Da cosa dipendono genere e numero del pronome relativo? E il suo caso?", "Genere e numero dall'antecedente; caso dalla funzione nella proposizione relativa.", "Il pronome concorda per genere e numero con il nome a cui si riferisce, ma il caso dipende dal ruolo che svolge nella subordinata."],
  ["l27-relative-word-order", "ORDINE DELLE PAROLE", "Dove va il verbo coniugato in una proposizione relativa tedesca?", "Alla fine della subordinata", "La relativa è una subordinata: il verbo coniugato occupa l'ultima posizione."],
  ["l27-relative-nominative-table", "PRONOMI RELATIVI · NOMINATIVO", "Quali pronomi relativi si usano al nominativo per maschile, femminile, neutro e plurale?", "der; die; das; die", "Al nominativo il pronome relativo svolge la funzione di soggetto della subordinata."],
  ["l27-relative-accusative-table", "PRONOMI RELATIVI · ACCUSATIVO", "Quali pronomi relativi si usano all'accusativo per maschile, femminile, neutro e plurale?", "den; die; das; die", "La forma cambia rispetto al nominativo solo al maschile singolare: der diventa den."],
  ["l27-relative-dative-table", "PRONOMI RELATIVI · DATIVO", "Quali pronomi relativi si usano al dativo per maschile, femminile, neutro e plurale?", "dem; der; dem; denen", "Al dativo plurale si usa denen; gli altri casi riprendono le forme dem, der, dem."],
  ["l27-relative-genitive-table", "PRONOMI RELATIVI · GENITIVO", "Quali pronomi relativi indicano possesso al genitivo per maschile, femminile, neutro e plurale?", "dessen; deren; dessen; deren", "Dessen si usa per antecedenti maschili e neutri; deren per femminili e plurali."],
  ["l27-relative-nominative-m", "COMPLETA IL PRONOME RELATIVO", "Das ist der Mann, ___ neben mir lebt.", "der", "Mann è maschile singolare; nella relativa è il soggetto, quindi si usa il nominativo der."],
  ["l27-relative-nominative-f", "COMPLETA IL PRONOME RELATIVO", "Das ist die Lehrerin, ___ sehr nett ist.", "die", "Lehrerin è femminile singolare e il pronome è soggetto della relativa: nominativo die."],
  ["l27-relative-accusative-m", "COMPLETA IL PRONOME RELATIVO", "Das ist der Mann, auf ___ ich lange gewartet habe.", "den", "L'antecedente è maschile singolare; warten auf regge l'accusativo, quindi den."],
  ["l27-relative-accusative-n", "COMPLETA IL PRONOME RELATIVO", "Ich habe ein Buch gelesen, ___ ich auf dem Markt gekauft habe.", "das", "Buch è neutro singolare e nella relativa è complemento oggetto: accusativo das."],
  ["l27-relative-accusative-pl", "COMPLETA IL PRONOME RELATIVO", "Ich habe mit den Eltern gesprochen, über ___ ich diskutiert habe.", "die", "Eltern è plurale; diskutieren über regge l'accusativo, che al plurale è die."],
  ["l27-relative-dative-m", "COMPLETA IL PRONOME RELATIVO", "Das ist der Mann, mit ___ ich gestern gesprochen habe.", "dem", "Mit regge il dativo; Mann è maschile singolare, quindi si usa dem."],
  ["l27-relative-dative-f", "COMPLETA IL PRONOME RELATIVO", "Das ist die Lehrerin, ___ ich die Situation erklärt habe.", "der", "La Lehrerin è la destinataria di ciò che ho spiegato: dativo femminile der."],
  ["l27-relative-dative-pl", "COMPLETA IL PRONOME RELATIVO", "Ich habe mit den Eltern gesprochen, mit ___ ich schon letztes Jahr geredet habe.", "denen", "Mit regge il dativo; al plurale il pronome relativo è denen."],
  ["l27-relative-genitive-m", "COMPLETA IL PRONOME RELATIVO", "Der Freund, ___ Sohn Arzt ist, kommt zu mir.", "dessen", "Sohn appartiene al Freund: il genitivo relativo maschile è dessen."],
  ["l27-relative-genitive-f", "COMPLETA IL PRONOME RELATIVO", "Erika, in ___ Schwester Max verliebt ist, will heiraten.", "deren", "L'antecedente Erika è femminile; il genitivo relativo femminile è deren."],
  ["l27-relative-genitive-n", "COMPLETA IL PRONOME RELATIVO", "Das ist das kleine Kind, ___ Mutter Karin heißt.", "dessen", "L'antecedente Kind è neutro; il genitivo relativo neutro è dessen."],
  ["l27-relative-genitive-pl", "COMPLETA IL PRONOME RELATIVO", "Menschen, ___ Träume wahr werden, haben viel Glück.", "deren", "L'antecedente Menschen è plurale; il genitivo relativo plurale è deren."],
  ["l27-relative-dative-preposition", "COMPLETA IL PRONOME RELATIVO", "Das ist der Film, vor ___ ich Angst hatte.", "dem", "In Angst haben vor, vor regge il dativo. Film è maschile singolare: vor dem."],
  ["l27-ob-wenn", "DOMANDE INDIRETTE E CONDIZIONI", "Per una domanda indiretta con «se» si usa «ob» o «wenn»? E quando si usa «wenn»?", "ob per «se» nelle domande indirette; wenn per «se» nelle condizioni e «quando».", "Esempio: «Ich weiß nicht, ob er kommt» (non so se viene); «Wenn er kommt, ruf mich an» (se/quando viene, chiamami)."]
]);

addGrammarQuestions([
  ["l28-relative-welch-rule", "PRONOME RELATIVO WELCH-", "Quando si può usare welch- al posto di der/die/das come pronome relativo?", "Quando evita la ripetizione della stessa forma davanti all'articolo seguente: per esempio «der der» → «welcher der».", "Welch- si declina secondo genere, numero e caso del pronome relativo. È una variante utile per evitare sequenze come «der der»."],
  ["l28-relative-welch-example", "COMPLETA IL PRONOME RELATIVO", "Der Mann, ___ der Frau Blumen geschenkt hat, ist sehr nett.", "welcher", "Il relativo è maschile nominativo e precede l'articolo der: welcher evita la sequenza «der der»."],
  ["l28-relative-wo", "RELATIVO DI LUOGO", "«Das ist die Stadt, in der ich geboren bin.» Come si può sostituire «in der»?", "wo", "Wo può introdurre una relativa di luogo: «Das ist die Stadt, wo ich geboren bin»."],
  ["l28-relative-wohin", "RELATIVO DI LUOGO", "«Die kleine Stadt, in die ich umgezogen bin...» Come si può sostituire «in die»?", "wohin", "Wohin indica la direzione o la destinazione: «Die kleine Stadt, wohin ich umgezogen bin...»"],
  ["l28-relative-woher", "RELATIVO DI LUOGO", "«Die Stadt, aus der ich komme, ist Rom.» Come si può sostituire «aus der»?", "woher", "Woher indica la provenienza: «Die Stadt, woher ich komme, ist Rom»."],
  ["l28-relative-was-rule", "PRONOME RELATIVO WAS", "Quando una relativa che riprende l'intera frase principale è introdotta da was?", "Quando si riferisce a tutta l'azione o all'intera idea espressa nella principale.", "Was non riprende un singolo sostantivo: riprende ciò che è stato detto nella frase principale."],
  ["l28-relative-was-example", "COMPLETA IL PRONOME RELATIVO", "Meine Freunde gehen oft ans Meer zusammen, ___ mir sehr gefällt.", "was", "Was riprende l'intera situazione descritta nella frase principale."],
  ["l28-relative-wo-preposition", "RELATIVI CON PREPOSIZIONE", "Se la relativa riprende un'intera idea e contiene un verbo con preposizione, quale forma si usa?", "wo(r) + preposizione: worüber, worauf, ...", "Per riferirsi a un'idea o a una situazione si usa wo(r)- più la preposizione richiesta; per una persona si mantiene preposizione + pronome personale."],
  ["l28-relative-worauf-example", "COMPLETA IL PRONOME RELATIVO", "Er wird mich morgen besuchen, ___ ich mich sehr freue. (sich freuen auf)", "worauf", "Worauf riprende l'intera visita futura; sich freuen auf regge auf + Akkusativ."],
  ["l28-relative-worueber-example", "COMPLETA IL PRONOME RELATIVO", "Meine Freunde gehen oft ans Meer zusammen, ___ ich mich ärgere. (sich ärgern über)", "worüber", "Worüber riprende l'intera situazione; sich ärgern über regge über + Akkusativ."]
]);

addGrammarQuestions([
  ["l29-relative-genitive-preposition", "PRONOME RELATIVO AL GENITIVO", "Das ist das Kind, mit ___ Mutter ich befreundet bin.", "dessen", "Dessen concorda con l'antecedente neutro Kind e resta al genitivo. Mit regge il dativo di Mutter, non modifica dessen."],
  ["l29-relative-was-indefinite", "PRONOME RELATIVO WAS", "Dopo quali pronomi indefiniti si usa was per introdurre una relativa?", "Dopo parole come alles, etwas, manches, vieles e nichts.", "Was riprende un pronome indefinito, invece di concordare con un nome specifico."],
  ["l29-relative-was-indefinite-example", "COMPLETA IL PRONOME RELATIVO", "Alles, ___ du gesagt hast, ist richtig.", "was", "Dopo alles, la relativa è introdotta da was."],
  ["l29-relative-was-superlative", "PRONOME RELATIVO WAS", "Quale pronome introduce una relativa dopo un superlativo neutro sostantivato?", "was", "Esempio: «Das Schönste, was ich erlebt habe, war meine Hochzeit»."],
  ["l29-relative-wor-rule", "FORMA WO(R)+PREPOSIZIONE", "Quando si inserisce la r tra wo e la preposizione?", "Quando la preposizione comincia per vocale: worauf, worüber, woran.", "Con una preposizione che comincia per consonante non si usa r: womit, wovon."],
  ["l29-relative-wor-indefinite", "COMPLETA IL PRONOME RELATIVO", "Es gibt nichts, ___ ich mich ärgere. (sich ärgern über)", "worüber", "Anche dopo l'indefinito nichts si usa wo(r)+preposizione per riprendere una cosa o un'idea."],
  ["l29-relative-wer-der", "RELATIVA SENZA ANTECEDENTE", "Wer nicht verliebt ist, ___ kann das nicht verstehen.", "der", "Wer introduce una relativa senza antecedente espresso; der riprende la persona come soggetto della frase principale e può essere omesso perché ha lo stesso caso."],
  ["l29-relative-wen-den", "RELATIVA SENZA ANTECEDENTE", "Wen ich liebe, ___ vergesse ich nie.", "den", "Wen è accusativo nella relativa; den è accusativo nella principale e riprende la stessa persona."],
  ["l29-relative-wem-der", "RELATIVA SENZA ANTECEDENTE", "Wem meine Wohnung nicht gefällt, ___ kann nicht zu mir kommen.", "der", "Wem è dativo nella relativa, mentre der è nominativo e soggetto della principale: i casi sono diversi, quindi der non si omette."],
  ["l29-relative-correlative-omission", "PRONOME DIMOSTRATIVO DI RIPRESA", "Quando si può omettere der/den/dem dopo wer/wen/wem?", "Quando il pronome relativo e quello di ripresa hanno lo stesso caso; se i casi differiscono, quello di ripresa resta.", "Per esempio, in «Wem meine Wohnung nicht gefällt, der kann ...» wem è dativo e der nominativo: der è necessario."],
  ["l29-relative-derjenige-rule", "DERJENIGE + PROPOSIZIONE RELATIVA", "In «derjenige, der ...», quali parti si declinano?", "Entrambe: der- segue le desinenze dell'articolo; -jenig- prende la declinazione debole. Il pronome relativo ha caso proprio.", "Le forme dipendono dalla funzione di ogni parte nella rispettiva frase."],
  ["l29-relative-derjenige-example", "ANALIZZA LA RELATIVA", "In «Ich helfe denjenigen, die Hilfe brauchen», quali casi hanno «denjenigen» e «die»?", "denjenigen: Dativ Plural; die: Nominativ Plural", "Denjenigen è il complemento di helfen; die è il soggetto di brauchen. Ogni parte ha il proprio caso."],
  ["l29-relative-wer-derjenige", "RIFORMULA LA RELATIVA", "Riscrivi con «derjenige»: «Wer nicht verliebt ist, kann das nicht verstehen.»", "Derjenige, der nicht verliebt ist, kann das nicht verstehen.", "Derjenige, der ... esprime lo stesso significato di wer ... der: «colui che ...»." ]
]);

addGrammarQuestions([
  ["l32-verb-beraten-forms", "FORME DEL VERBO", "Quali sono le forme di «beraten» per er/sie/es al presente, al Präteritum e al Perfekt?", "berät; beriet; hat beraten", "Beraten cambia la vocale al presente (er berät); il Präteritum è beriet e il participio è beraten."]
]);

addGrammarQuestions([
  ["l35-prateritum-weak-rule", "PRÄTERITUM · VERBI DEBOLI", "Come si forma di norma il Präteritum dei verbi deboli?", "Radice dell'infinito + -te + desinenza personale.", "Esempi: kaufen → kaufte; arbeiten → arbeitete. Dopo alcune radici si inserisce una e per facilitare la pronuncia."],
  ["l35-prateritum-weak-endings", "PRÄTERITUM · DESINENZE", "Quali sono le desinenze dei verbi deboli al Präteritum, nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie?", "-te; -test; -te; -ten; -tet; -ten", "Per esempio: ich mietete, du mietetest, er mietete, wir mieteten, ihr mietetet, sie mieteten."],
  ["l35-prateritum-strong-rule", "PRÄTERITUM · VERBI FORTI", "Come si forma di norma il Präteritum dei verbi forti?", "La radice cambia, spesso la vocale; non si aggiunge -te.", "Esempi: gehen → ging; fahren → fuhr. Le forme vanno imparate con il verbo."],
  ["l35-prateritum-mixed-rule", "PRÄTERITUM · VERBI MISTI", "Come si forma il Präteritum dei verbi misti?", "La radice cambia e si aggiunge la desinenza regolare -te.", "Esempi della lezione: bringen → brachte; denken → dachte; kennen → kannte."],
  ["l35-prateritum-sein", "PRÄTERITUM · SEIN", "Quali sono le forme di sein al Präteritum per ich, du, er/sie/es/man, wir, ihr, sie/Sie?", "war; warst; war; waren; wart; waren", "Sein è irregolare; le forme non seguono il modello dei verbi deboli."],
  ["l35-prateritum-haben", "PRÄTERITUM · HABEN", "Quali sono le forme di haben al Präteritum per ich, du, er/sie/es/man, wir, ihr, sie/Sie?", "hatte; hattest; hatte; hatten; hattet; hatten", "Haben usa le desinenze regolari del Präteritum debole."],
  ["l35-prateritum-strong-examples", "COMPLETA AL PRÄTERITUM", "gehen, fahren, sehen e anfangen: quali sono le forme al Präteritum?", "ging; fuhr; sah; fing an", "Anfangen è separabile: nella frase principale il prefisso an va in fondo, come in «Der Kurs fing um 8 Uhr an»."],
  ["l35-prateritum-note-forms", "COMPLETA AL PRÄTERITUM", "Quali forme del Präteritum corrispondono a eintreten, verbringen e mieten?", "trat ein; verbrachte(n); mietete(n)", "Eintreten è separabile; verbringen è misto/irregolare; mieten è debole."],
  ["l35-prateritum-story-strong", "COMPLETA AL PRÄTERITUM", "gebären, heranwachsen, aufwachen, schlafen e widerstehen: quali forme hanno al Präteritum?", "gebar; wuchs heran; wachte auf; schlief; widerstand", "I prefissi separabili restano in fondo: wuchs heran, wachte auf."],
  ["l35-prateritum-story-weak", "COMPLETA AL PRÄTERITUM", "antworten, betrachten, befragen, klopfen e stolpern: quali forme hanno al Präteritum?", "antwortete; betrachtete; befragte; klopfte; stolperte", "Sono forme deboli: si aggiunge -te, con una e d'appoggio quando serve."],
  ["l35-bevor-vor", "ESPRIMERE ANTERIORITÀ", "Qual è la differenza tra bevor e vor + Dativ?", "Bevor introduce una subordinata con il verbo in fondo; vor + Dativ precede un nome.", "«Bevor ich zu Mittag esse, ...»; «Vor dem Mittagessen ...»."],
  ["l35-nachdem-nach", "ESPRIMERE POSTERIORITÀ", "Qual è la differenza tra nachdem e nach + Dativ?", "Nachdem introduce una subordinata con il verbo in fondo; nach + Dativ precede un nome.", "«Nachdem ich gelernt habe, gehe ich aus»; «Nach dem Lernen gehe ich aus»."],
  ["l35-waehrend-conj-prep", "WÄHREND · CONGIUNZIONE O PREPOSIZIONE", "Come si distingue während usato come congiunzione da während usato come preposizione?", "Congiunzione: significa «mentre» e manda il verbo in fondo. Preposizione: significa «durante» e regge il Genitiv.", "«Während ich lerne, höre ich Musik»; «Während des Lernens höre ich Musik»."],
  ["l35-temporal-adverbs-order", "ORDINE DELLE PAROLE", "Dopo un avverbio iniziale come vorher, nachher, dann o zunächst, dove va il verbo coniugato?", "Subito dopo l'avverbio, in seconda posizione.", "«Vorher lerne ich Deutsch, nachher gehe ich aus.»"],
  ["l35-preposition-cases", "PREPOSIZIONI E CASI", "Quali casi reggono statt/anstatt, ohne e trotz?", "statt/anstatt + Genitiv; ohne + Akkusativ; trotz + Genitiv", "Per esempio: «anstatt eines Autos», «ohne Regenschirm», «trotz des Regens»."],
  ["l35-n-deklination-rule", "N-DEKLINATION", "Che cosa succede ai sostantivi maschili della N-Deklination?", "Prendono -(e)n in tutti i casi tranne il nominativo singolare; il plurale prende -(e)n.", "Esempio: der Student, den Studenten, dem Studenten, des Studenten; plurale die Studenten."],
  ["l35-fragen-cases", "FRAGEN · CASI", "Quale caso si usa in fragen + persona e quale in fragen nach + informazione?", "Persona: Akkusativ; fragen nach + cosa: Dativ.", "«Ich frage den Lehrer»; «Ich frage nach dem Weg»." ]
]);

addGrammarQuestions([
  ["l38-konjunktiv-two-forms", "KONJUNKTIV II · FORMAZIONE", "Quali due forme si usano per costruire il Konjunktiv II dei verbi?", "Forma sintetica sul modello del Präteritum; oppure würden + infinito.", "Esempi: ich äße einen Apfel / ich würde einen Apfel essen."],
  ["l38-konjunktiv-endings", "KONJUNKTIV II · DESINENZE", "Quali desinenze si aggiungono alla radice per le forme sintetiche, nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie?", "-e; -est; -e; -en; -et; -en", "Per esempio: ich wäre, du wärst, er wäre, wir wären, ihr wäret, sie wären."],
  ["l38-konjunktiv-weak-verbs", "KONJUNKTIV II · VERBI DEBOLI", "Come si forma il Konjunktiv II dei verbi deboli?", "Radice + -te, -test, -te, -ten, -tet, -ten.", "Esempi: machen → machte; sagen → sagte. Dopo radici in -t o -d si inserisce una e per facilitare la pronuncia: arbeiten → arbeitete. La forma può coincidere con il Präteritum indicativo."],
  ["l38-konjunktiv-strong-verbs", "KONJUNKTIV II · VERBI FORTI", "Come si forma di norma la forma sintetica dei verbi forti?", "Si parte dalla radice del Präteritum; se possibile, a, o, u prendono l'Umlaut; poi si aggiungono le desinenze del Konjunktiv II.", "Esempi: fahren → führe; gehen → ginge; essen → äße."],
  ["l38-konjunktiv-strong-examples", "KONJUNKTIV II · FORME IRREGOLARI", "Quali forme sintetiche corrispondono a beginnen, fahren, gehen ed essen alla prima o terza persona singolare?", "begänne; führe; ginge; äße", "Le forme si basano sul Präteritum irregolare e applicano l'Umlaut quando possibile."],
  ["l38-konjunktiv-weak-examples", "KONJUNKTIV II · VERBI DEBOLI", "Quali forme sintetiche corrispondono a machen, sagen e arbeiten alla prima o terza persona singolare?", "machte; sagte; arbeitete", "Nei verbi deboli il Konjunktiv II coincide spesso con il Präteritum indicativo; per questo si usa spesso la forma con würde."],
  ["l38-konjunktiv-sein-paradigm", "KONJUNKTIV II · SEIN", "Coniuga sein al Konjunktiv II nell'ordine ich, du, er/sie/es/man, wir, ihr, sie/Sie.", "wäre; wärst; wäre; wären; wärt; wären", "La forma singolare e la seconda persona plurale prendono l'Umlaut: wäre, wärst, wärt."],
  ["l38-konjunktiv-haben-paradigm", "KONJUNKTIV II · HABEN", "Coniuga haben al Konjunktiv II nell'ordine ich, du, er/sie/es/man, wir, ihr, sie/Sie.", "hätte; hättest; hätte; hätten; hättet; hätten", "La radice Präteritum hatt- prende l'Umlaut: hätt-."],
  ["l38-konjunktiv-wuerde-paradigm", "KONJUNKTIV II · WÜRDEN", "Coniuga werden nella costruzione würde + infinito nell'ordine ich, du, er/sie/es/man, wir, ihr, sie/Sie.", "würde; würdest; würde; würden; würdet; würden", "L'infinito del verbo principale va alla fine: «Ich würde einen Apfel essen»."],
  ["l38-konjunktiv-wuerde-order", "KONJUNKTIV II · ORDINE DELLE PAROLE", "Nella costruzione würde + infinito, dove va l'infinito del verbo principale?", "Alla fine della frase o della proposizione.", "Esempio: «Ich würde einen Apfel essen»; nella subordinata: «Wenn ich Zeit hätte, würde ich kommen»."],
  ["l38-konjunktiv-modals-rule", "KONJUNKTIV II · MODALI E AUSILIARI", "Come si usano gli ausiliari e i verbi modali al Konjunktiv II secondo la lezione?", "Con la loro forma sintetica; non con la perifrasi würden + infinito.", "Esempi: «Wenn ich Zeit hätte» e «Wenn ich reich wäre»; con un modale: «Er könnte mitspielen»."],
  ["l38-konjunktiv-modal-koennen", "KONJUNKTIV II · KÖNNEN", "Coniuga können al Konjunktiv II nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie.", "könnte; könntest; könnte; könnten; könntet; könnten", "La forma si ottiene da konnte con Umlaut sulla o."],
  ["l38-konjunktiv-modal-muessen", "KONJUNKTIV II · MÜSSEN", "Coniuga müssen al Konjunktiv II nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie.", "müsste; müsstest; müsste; müssten; müsstet; müssten", "La forma si ottiene da musste con Umlaut sulla u."],
  ["l38-konjunktiv-modal-duerfen", "KONJUNKTIV II · DÜRFEN", "Coniuga dürfen al Konjunktiv II nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie.", "dürfte; dürftest; dürfte; dürften; dürftet; dürften", "La forma si ottiene da durfte con Umlaut sulla u."],
  ["l38-konjunktiv-modal-sollen", "KONJUNKTIV II · SOLLEN", "Coniuga sollen al Konjunktiv II nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie.", "sollte; solltest; sollte; sollten; solltet; sollten", "Sollen non prende l'Umlaut."],
  ["l38-konjunktiv-modal-wollen", "KONJUNKTIV II · WOLLEN", "Coniuga wollen al Konjunktiv II nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie.", "wollte; wolltest; wollte; wollten; wolltet; wollten", "Wollen non prende l'Umlaut."],
  ["l38-konjunktiv-modal-moegen", "KONJUNKTIV II · MÖGEN", "Coniuga mögen al Konjunktiv II nell'ordine ich, du, er/sie/es, wir, ihr, sie/Sie.", "möchte; möchtest; möchte; möchten; möchtet; möchten", "La tabella della lezione usa möchte come forma di Konjunktiv II di mögen."],
  ["l38-konjunktiv-past", "KONJUNKTIV II · IPOTESI PASSATE", "Come si forma il Konjunktiv II per parlare di un'ipotesi non realizzata nel passato?", "hätte o wäre + Partizip II", "Si usa l'ausiliare al Konjunktiv II e il participio del verbo: «Wenn ich Zeit gehabt hätte, wäre ich zu dir gekommen»."],
  ["l38-konjunktiv-past-example", "KONJUNKTIV II · TRADUZIONE", "Come si dice «Se avessi avuto tempo, sarei venuta da te»?", "Wenn ich Zeit gehabt hätte, wäre ich zu dir gekommen.", "Haben forma l'ipotesi passata con hätte gehabt; kommen usa sein: wäre gekommen."],
  ["l38-konjunktiv-wenn", "KONJUNKTIV II · FRASE IPOTETICA", "In «Wenn ich reich wäre, müsste ich nicht mehr arbeiten», quali forme esprimono l'ipotesi e come si dispone il verbo nella subordinata con wenn?", "wäre e müsste sono forme di Konjunktiv II; nella subordinata con wenn il verbo va in fondo.", "La frase significa «Se fossi ricco/a, non dovrei più lavorare»." ]
]);

addGrammarQuestions([
  ["l39-past-auxiliary", "KONJUNKTIV II · PASSATO", "Come scegli l'ausiliare per il Konjunktiv II passato?", "Usa haben o sein al Konjunktiv II, secondo l'ausiliare del Perfekt, con il Partizip II.", "«Ich hätte gelernt» e «ich wäre gegangen»."],
  ["l39-past-order", "KONJUNKTIV II · ORDINE", "Completa «Wenn ich mehr Geld ___, ___ ich ein Auto gekauft». (avere, ipotesi passata)", "gehabt hätte, hätte", "Nella subordinata il participio precede l'ausiliare. La frase completa è «Wenn ich mehr Geld gehabt hätte, hätte ich ein Auto gekauft»."],
  ["l39-mixed-times", "KONJUNKTIV II · TEMPI MISTI", "Come esprimi una condizione passata non realizzata con una conseguenza nel presente?", "Konjunktiv II passato nella condizione e Konjunktiv II presente nella conseguenza.", "«Wenn ich gestern gelernt hätte, wüsste ich jetzt die Antwort»."],
  ["l39-double-infinitive-rule", "KONJUNKTIV II · DOPPIO INFINITO", "Come si forma il Perfekt con un verbo modale che accompagna un altro infinito?", "Ausiliare haben + infinito del verbo principale + infinito del modale.", "«Ich habe ihn anrufen müssen». Al Konjunktiv II passato si usa hätte: «Ich hätte ihn anrufen müssen»."],
  ["l39-double-infinitive-alone", "VERBI MODALI · DOPPIO INFINITO", "Che cosa cambia nel Perfekt di müssen quando il modale è usato da solo?", "Senza un altro infinito può usare il participio gemusst. Con un altro infinito si usa müssen.", "Confronta «Ich habe das gemusst» con «Ich habe gehen müssen»."],
  ["l39-double-infinitive-order", "KONJUNKTIV II · SUBORDINATA", "Completa «Wenn ich ihn doch nur ___!» (hätte, anrufen, können)", "hätte anrufen können", "Con il doppio infinito nella subordinata, l'ausiliare precede i due infiniti."],
  ["l39-als-ob", "KONJUNKTIV II · ALS OB", "Come costruisci una frase con als ob per dire «come se»?", "Als ob introduce una subordinata con il verbo coniugato alla fine.", "«Er tut so, als ob er reich wäre». È possibile anche «als wäre er reich»."],
  ["l39-an-deiner-stelle", "KONJUNKTIV II · CONSIGLIO", "Come diresti «Al tuo posto non gli avrei telefonato»?", "An deiner Stelle hätte ich ihn nicht angerufen.", "Per un consiglio riferito al passato si usa qui hätte + Partizip II."],
  ["l39-translation-study", "TRADUCI · IPOTESI PASSATA", "Traduci «Se avessi studiato di più, avrei preso un bel voto».", "Wenn ich mehr gelernt hätte, hätte ich eine gute Note bekommen.", "L'ipotesi e il risultato si riferiscono entrambi al passato."],
  ["l39-translation-child", "TRADUCI · ALS OB", "Traduci «I miei genitori mi trattano come se fossi un bambino».", "Meine Eltern behandeln mich, als ob ich ein Kind wäre.", "Wäre chiude la subordinata introdotta da als ob."],
  ["l39-translation-help", "TRADUCI · IPOTESI PASSATA", "Traduci «Ti avrei aiutato se avessi potuto».", "Ich hätte dir geholfen, wenn ich gekonnt hätte.", "Helfen regge il dativo: dir. Qui können è usato senza un altro infinito espresso."],
  ["l39-translation-train", "TRADUCI · IPOTESI PASSATA", "Traduci «Se mi fossi alzato prima, non avrei perso il treno».", "Wenn ich früher aufgestanden wäre, hätte ich den Zug nicht verpasst.", "Aufstehen usa sein nel Perfekt, verpassen usa haben."],
  ["l39-translation-should", "TRADUCI · VERBO MODALE", "Traduci «Non avresti dovuto venire».", "Du hättest nicht kommen sollen.", "Con kommen e sollen al passato ipotetico si usa il doppio infinito."],
  ["l39-translation-question", "TRADUCI · VERBO MODALE", "Traduci «Potrei farti una domanda?».", "Könnte ich dir eine Frage stellen?", "Könnte è il Konjunktiv II di können e rende la richiesta più cortese."],
  ["l39-mixed-exercise", "COMPLETA · TEMPI MISTI", "Completa «Wenn ich gestern fleißig ___, ___ ich jetzt die Antwort». (lernen, wissen)", "gelernt hätte, wüsste", "La condizione riguarda ieri e la conseguenza riguarda il presente."],
  ["l39-modal-exercise", "COMPLETA · VERBO MODALE", "Completa «Wenn das Kind früher nach Hause gekommen wäre, ___ es jetzt noch fernsehen». (dürfen)", "dürfte", "Dürfte esprime una possibilità o un permesso ipotetico nel presente."],
  ["l39-exercise-license", "COMPLETA · IPOTESI", "Completa «Wenn Edith die Führerscheinprüfung bestanden hätte, ___ sie jetzt ein Auto kaufen». (werden)", "würde", "La condizione è passata e il risultato è presentato come attuale."]
]);

addGrammarQuestions([
  ["l40-kein-nicht-rule", "NICHT O KEIN", "Quando si usa kein e quando si usa nicht per negare?", "Kein si usa al posto di ein per negare un nome, oppure davanti a un nome normalmente senza articolo. Nicht nega gli altri elementi della frase o l'intera affermazione.", "Esempi: «Ich habe keinen Hund» e «Ich lese das Buch nicht»."],
  ["l40-kein-declension", "DECLINAZIONE DI KEIN", "Come si declina kein quando nega un nome?", "Come ein, adattandosi al genere, al numero e al caso del nome.", "Al maschile accusativo: «Ich habe keinen Hund». Al plurale: «Ich habe keine Bücher»."],
  ["l40-kein-hunger", "COMPLETA CON KEIN", "Completa «Ich habe ___ Hunger». (nessuna fame)", "keinen", "Hunger è maschile e qui è accusativo. Kein prende la desinenza -en."],
  ["l40-kein-deutsch", "COMPLETA CON KEIN", "Come si dice «Non so il tedesco» usando kein?", "Ich kann kein Deutsch.", "Deutsch è usato senza articolo e viene negato con kein."],
  ["l40-nicht-focus", "POSIZIONE DI NICHT", "Da che cosa dipende la posizione di nicht nella frase?", "Da quale parola o parte della frase si vuole negare o mettere in contrasto.", "Il contrasto può riguardare il soggetto, l'oggetto o l'azione."],
  ["l40-nicht-object", "NICHT · OGGETTO", "In «Ich lese nicht das Buch, sondern die Zeitung», che cosa è negato?", "L'oggetto das Buch. La persona legge il giornale, non il libro.", "Nicht precede l'elemento messo in contrasto con quello introdotto da sondern."],
  ["l40-nicht-subject", "NICHT · SOGGETTO", "In «Nicht ich lese das Buch, sondern meine Frau», che cosa è negato?", "Il soggetto ich. È mia moglie a leggere il libro.", "Nicht precede il soggetto quando è quello l'elemento in contrasto."],
  ["l40-nicht-action", "NICHT · AZIONE", "Completa «Ich lese das Buch nicht, sondern ___ Musik». (ascoltare)", "höre", "Qui il contrasto è tra le azioni: leggere il libro e ascoltare musica."],
  ["l40-no-role", "KONJUNKTIV II · KEINE ROLLE SPIELEN", "Completa «Welchen Beruf würdest du wählen, wenn Geld überhaupt keine Rolle ___?». (spielen)", "spielen würde", "Il verbo coniugato della subordinata con wenn va in fondo. La frase usa anche il Konjunktiv II würde."],
  ["l40-time-machine", "KONJUNKTIV II · IPOTESI", "Traduci «In quale epoca viaggeresti, se avessi una macchina del tempo?».", "In welche Zeit würdest du reisen, wenn du eine Zeitmaschine hättest.", "La subordinata con wenn chiude con hättest."],
  ["l40-smartphones", "KONJUNKTIV II · IPOTESI", "Completa «Wie wäre dein Alltag, wenn es keine Smartphones ___?». (geben)", "gäbe", "Nel costrutto es gibt, il Konjunktiv II di geben è gäbe."],
  ["l40-beimessen-dative", "BEIMESSEN · DATIV", "Quale caso regge «jemandem oder etwas Bedeutung beimessen»?", "Dativ", "Nell'espressione «der Arbeit weniger Bedeutung beimessen», der Arbeit è al dativo."]
]);

addGrammarQuestions([
  ["l42-passive-types", "PASSIV · DUE TIPI", "Qual è la differenza tra Vorgangspassiv e Zustandspassiv?", "Il Vorgangspassiv presenta il processo. Il Zustandspassiv presenta lo stato risultante.", "«Das Auto wird repariert» descrive la riparazione. «Das Auto ist repariert» descrive il risultato."],
  ["l42-vorgang-form", "VORGANGSPASSIV · FORMAZIONE", "Come si forma il Vorgangspassiv?", "Werden al tempo richiesto + Partizip II.", "«Das Auto wird repariert» e «Das Auto wurde repariert»."],
  ["l42-zustand-form", "ZUSTANDSPASSIV · FORMAZIONE", "Come si forma lo Zustandspassiv?", "Sein al tempo richiesto + Partizip II.", "«Das Auto ist repariert» descrive lo stato risultante."],
  ["l42-active-object", "PASSIV · CASI", "Nel passaggio dall'attivo al passivo, che cosa diventa l'oggetto all'accusativo?", "Diventa il soggetto al nominativo, se il verbo ammette questa trasformazione.", "«Der Mechaniker repariert das Auto» diventa «Das Auto wird vom Mechaniker repariert»."],
  ["l42-dative", "PASSIV · DATIV", "Che cosa succede all'oggetto al dativo quando trasformi una frase al passivo?", "Resta al dativo.", "«Der Vater bringt der kranken Tochter einen Kamillentee» diventa «Ein Kamillentee wird der kranken Tochter vom Vater gebracht»."],
  ["l42-agent", "PASSIV · VON E DURCH", "Come puoi indicare l'agente o la causa nel passivo?", "Spesso von + Dativ per l'agente e durch + Akkusativ per la causa o il mezzo.", "«Vom Mechaniker» indica chi ripara. «Durch den Regen» indica la causa. Anche von può introdurre una causa."],
  ["l42-state-agent", "ZUSTANDSPASSIV · AGENTE", "Perché nello Zustandspassiv spesso si omette chi ha compiuto l'azione?", "L'attenzione è sullo stato risultante. L'agente, soprattutto se umano, è poco comune.", "Per descrivere il risultato basta «Das Auto ist repariert». Per indicare il meccanico è naturale «Das Auto wurde vom Mechaniker repariert»."],
  ["l42-worden", "VORGANGSPASSIV · PERFEKT", "Quale forma di werden si usa nel Perfekt del passivo?", "Worden, senza ge-.", "«Das Auto ist repariert worden». Geworden si usa invece con werden come verbo principale."],
  ["l42-impersonal", "PASSIV · IMPERSONALE", "Come si trasforma «Man feiert die ganze Nacht» al passivo?", "Es wird die ganze Nacht gefeiert. Oppure «Die ganze Nacht wird gefeiert».", "Man scompare. Es non serve se un altro elemento occupa la prima posizione."],
  ["l42-present", "PASSIV · PRÄSENS", "Completa le due forme di «Ein Liebesroman … schreiben» al Präsens, prima processo e poi stato.", "wird geschrieben / ist geschrieben", "La prima forma descrive il processo, la seconda il risultato."],
  ["l42-preterite", "PASSIV · PRÄTERITUM", "Quali sono le forme al Präteritum di «Ein Liebesroman … schreiben», prima processo e poi stato?", "wurde geschrieben / war geschrieben", "Wurde viene da werden e war da sein."],
  ["l42-perfect", "PASSIV · PERFEKT", "Quali sono le forme al Perfekt di «Ein Liebesroman … schreiben», prima processo e poi stato?", "ist geschrieben worden / ist geschrieben gewesen", "Il Perfekt dello stato è meno comune. Spesso si preferisce «war geschrieben»."],
  ["l42-pluperfect", "PASSIV · PLUSQUAMPERFEKT", "Quali sono le forme al Plusquamperfekt di «Ein Liebesroman … schreiben», prima processo e poi stato?", "war geschrieben worden / war geschrieben gewesen", "La forma di stato è rara e richiede un contesto temporale adatto."],
  ["l42-future-one", "PASSIV · FUTUR I", "Quali sono le forme al Futur I di «Ein Liebesroman … schreiben», prima processo e poi stato?", "wird geschrieben werden / wird geschrieben sein", "Nel processo compare l'infinito werden. Nello stato compare sein."],
  ["l42-future-two", "PASSIV · FUTUR II", "Quali sono le forme al Futur II di «Ein Liebesroman … schreiben», prima processo e poi stato?", "wird geschrieben worden sein / wird geschrieben gewesen sein", "Le forme di stato con tempi composti sono poco usate."],
  ["l42-modal-present", "PASSIV CON MODALE · PRÄSENS", "Completa «Das Auto … reparieren» con müssen al Präsens, prima processo e poi stato.", "muss repariert werden / muss repariert sein", "Il modale si coniuga e il passivo resta all'infinito."],
  ["l42-modal-preterite", "PASSIV CON MODALE · PRÄTERITUM", "Completa «Das Auto … reparieren» con müssen al Präteritum, prima processo e poi stato.", "musste repariert werden / musste repariert sein", "Il Präteritum del modale è musste."],
  ["l42-modal-perfect", "PASSIV CON MODALE · PERFEKT", "Come si forma il Perfekt di «Das Auto muss repariert werden»?", "Das Auto hat repariert werden müssen.", "Con il modale si usano i due infiniti finali. Per lo stato è «Das Auto hat repariert sein müssen»."],
  ["l42-modal-pluperfect", "PASSIV CON MODALE · PLUSQUAMPERFEKT", "Come si forma il Plusquamperfekt di «Das Auto muss repariert werden»?", "Das Auto hatte repariert werden müssen.", "Per lo stato è «Das Auto hatte repariert sein müssen»."],
  ["l42-modal-future", "PASSIV CON MODALE · FUTUR I", "Come si forma il Futur I di «Das Auto muss repariert werden»?", "Das Auto wird repariert werden müssen.", "Per lo stato è «Das Auto wird repariert sein müssen»."],
  ["l42-modal-future-two", "PASSIV CON MODALE · FUTUR II", "Qual è la forma teorica al Futur II di «Das Auto muss repariert werden»?", "Das Auto wird repariert worden sein müssen.", "È grammaticalmente possibile, ma rarissima. Per lo stato la tabella riporta «Das Auto wird repariert gewesen sein müssen»."],
  ["l42-transform-theory", "TRASFORMA AL PASSIVO", "Trasforma al Vorgangspassiv «Der Physiker entwickelte eine neue Theorie».", "Eine neue Theorie wurde vom Physiker entwickelt.", "Il Präteritum attivo diventa wurde + Partizip II."],
  ["l42-transform-product", "TRASFORMA AL PASSIVO", "Trasforma al Vorgangspassiv «Die Firma hat ein neues Produkt eingeführt».", "Ein neues Produkt ist von der Firma eingeführt worden.", "Nel Perfekt del passivo si usa ist + Partizip II + worden."],
  ["l42-transform-patent", "TRASFORMA AL PASSIVO", "Trasforma «Der Wissenschaftler meldet die Erfindung zum Patent an».", "Die Erfindung wird vom Wissenschaftler zum Patent angemeldet.", "Il prefisso separabile an- torna unito nel participio angemeldet."],
  ["l42-transform-patient", "TRASFORMA AL PASSIVO", "Trasforma «Der Professor operierte den Patienten mit Erfolg».", "Der Patient wurde vom Professor mit Erfolg operiert.", "Den Patienten diventa il soggetto der Patient."],
  ["l42-transform-call", "TRASFORMA AL PASSIVO", "Trasforma «Man hat dich nicht angerufen».", "Du bist nicht angerufen worden.", "Dich diventa du e man viene omesso."],
  ["l42-transform-books", "TRASFORMA AL PASSIVO", "Trasforma «Alina bringt die Bücher in die Bibliothek zurück».", "Die Bücher werden von Alina in die Bibliothek zurückgebracht.", "Il verbo zurückbringen forma il participio zurückgebracht."],
  ["l42-transform-door", "AZIONE GIÀ COMPIUTA", "Come rispondi a «Mach die Haustür zu!» indicando che è già stato fatto?", "Die Haustür ist schon zugemacht worden.", "Il Perfekt passivo presenta l'azione compiuta."],
  ["l42-transform-weather", "TRASFORMA AL PASSIVO", "Trasforma «Das Gewitter überraschte die Wanderer».", "Die Wanderer wurden vom Gewitter überrascht.", "Il soggetto attivo indica la causa dell'evento. È possibile anche «durch das Gewitter»."],
  ["l42-transform-water", "TRASFORMA AL PASSIVO", "Trasforma «Im Sommer trinkt man gern kaltes Wasser».", "Im Sommer wird gern kaltes Wasser getrunken.", "Kaltes Wasser diventa il soggetto al nominativo e man viene omesso."],
  ["l42-active-society", "TRASFORMA ALL'ATTIVO", "Trasforma «Die Gesellschaft wurde durch technische Erfindungen stark geprägt».", "Technische Erfindungen prägten die Gesellschaft stark.", "Le invenzioni diventano il soggetto della frase attiva."],
  ["l42-active-museum", "TRASFORMA ALL'ATTIVO", "Trasforma «Das Deutsche Museum wurde 1903 von Oskar von Miller gegründet».", "Oskar von Miller gründete 1903 das Deutsche Museum.", "Il complemento con von diventa il soggetto."],
  ["l42-active-objects", "TRASFORMA ALL'ATTIVO", "Trasforma «In 54 Fachabteilungen des Deutschen Museums werden historisch bedeutende Objekte gesammelt».", "In 54 Fachabteilungen des Deutschen Museums sammelt man historisch bedeutende Objekte.", "Se l'agente non è indicato, si può usare man."],
  ["l42-active-berlin", "TRASFORMA ALL'ATTIVO", "Trasforma «Berlin wurde von den vier alliierten Staaten in vier Sektoren eingeteilt».", "Die vier alliierten Staaten teilten Berlin in vier Sektoren ein.", "Einteilen è separabile. Nell'attivo ein va in fondo."],
  ["l42-transform-washer", "COSTRUISCI IL PASSIVO · PERFEKT", "Usa reparieren al Perfekt passivo per dire che il tecnico purtroppo non ha riparato la lavatrice.", "Die Waschmaschine ist leider nicht vom Techniker repariert worden.", "Nel Perfekt del Vorgangspassiv si usa worden."],
  ["l42-transform-exhibition", "COSTRUISCI IL PASSIVO · FUTUR I", "Componi una frase con ausstellen, viele Bilder, diese Pinakothek e ein junger Maler.", "Viele Bilder werden in dieser Pinakothek von einem jungen Maler ausgestellt werden.", "Nel Futur I passivo, werden coniugato precede il participio e l'infinito werden."],
  ["l42-mothers-day", "COSTRUISCI IL PASSIVO · PERFEKT", "Come trasformi «Ihr Sohn hat die Mutter zum Muttertag angerufen»?", "Die Mutter ist zum Muttertag von ihrem Sohn angerufen worden.", "Die Mutter passa dall'accusativo al nominativo."]
]);

addGrammarQuestions([
  ["l43-dative-rule", "PASSIV · DATIV", "Che cosa succede al dativo in «Der Passant hilft dem alten Mann» quando trasformi al passivo?", "Dem alten Mann wird vom Passanten geholfen.", "Helfen regge il dativo. Dem alten Mann resta al dativo e la frase passiva non ha un soggetto al nominativo."],
  ["l43-dative-subject", "PASSIV · DATIV", "In «Dem Mann wird geholfen», dem Mann è il soggetto al nominativo?", "No. È un complemento al dativo.", "Nel passivo impersonale di helfen non c'è un soggetto al nominativo. Il verbo resta alla terza persona singolare."],
  ["l43-acc-dat", "PASSIV · AKKUSATIV E DATIV", "Trasforma «Die Lehrerin gibt dem Schüler ein Buch» al passivo.", "Dem Schüler wird von der Lehrerin ein Buch gegeben.", "Ein Buch passa da accusativo a nominativo. Dem Schüler resta al dativo."],
  ["l43-es", "PASSIV · ES IMPERSONALE", "Riscrivi «Es wird dem Mann geholfen» iniziando con dem Mann.", "Dem Mann wird geholfen.", "Es occupa la prima posizione quando manca un altro elemento iniziale. Qui scompare."],
  ["l43-haben", "PASSIV · LIMITI", "Perché «Ich habe einen Hund» normalmente non diventa «Ein Hund wird von mir gehabt»?", "Haben esprime possesso e in questo uso normalmente non forma il passivo.", "Non basta che un verbo abbia un complemento all'accusativo per poterlo trasformare al passivo."],
  ["l43-knowledge", "PASSIV · LIMITI", "Si usa normalmente il passivo di «Ich kenne die Frau» o «Ich weiß die Antwort»?", "No. In questi usi kennen e wissen non formano normalmente il passivo.", "Esprimono uno stato di conoscenza. Per esempio si può riformulare «Die Antwort ist mir bekannt»."],
  ["l43-es-gibt", "PASSIV · ES GIBT", "Si può trasformare «Es gibt viele Museen» in «Viele Museen werden gegeben»?", "No. Es gibt nel senso di «ci sono» non ha questa forma passiva.", "Geben può invece formare il passivo nel senso di dare, come in «Das Buch wird dem Schüler gegeben»."],
  ["l43-movement", "PASSIV · VERBI INTRANSITIVI", "Tutti i verbi di movimento escludono il passivo? Come traduci «Si balla qui»?", "No. Hier wird getanzt.", "Anche alcuni verbi intransitivi di attività ammettono il passivo impersonale. Verbi come wachsen o einschlafen normalmente non lo ammettono."],
  ["l43-reflexive", "PASSIV · RIFLESSIVI", "I verbi riflessivi formano normalmente il passivo?", "Di norma no. Es wird sich an die alten Zeiten erinnert è un uso marcato.", "La scheda mostra questa costruzione impersonale. È attestata, ma varia per registro e regione e non tutti i parlanti la accettano. Una forma neutra è «Man erinnert sich an die alten Zeiten»."],
  ["l43-gratulate", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Ich gratuliere meinem Freund zum Geburtstag».", "Meinem Freund wird zum Geburtstag gratuliert.", "Gratulieren regge il dativo. L'agente può essere omesso."],
  ["l43-thanks", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Die Schüler danken der Lehrerin».", "Der Lehrerin wird von den Schülern gedankt.", "Der Lehrerin resta al dativo."],
  ["l43-follow", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Die Fans folgen der Band».", "Der Band wird von den Fans gefolgt.", "Folgen regge il dativo. Anche al passivo il verbo è al singolare."],
  ["l43-contradict", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Der Anwalt widerspricht dem Zeugen».", "Dem Zeugen wird vom Anwalt widersprochen.", "Widersprechen regge il dativo. Zeuge è un nome maschile debole."],
  ["l43-forgive", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Die Mutter verzeiht dem Kind».", "Dem Kind wird von der Mutter verziehen.", "Verzeihen regge il dativo. Il participio è verziehen."],
  ["l43-listen", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Das Publikum hört dem Redner aufmerksam zu».", "Dem Redner wird vom Publikum aufmerksam zugehört.", "Zuhören regge il dativo. Nel participio il prefisso zu- si unisce al verbo."],
  ["l43-advise", "TRASFORMA AL PASSIVO · PERFEKT", "Trasforma «Der Arzt hat den Patienten zu mehr Sport geraten». Considera den Patienten plurale.", "Den Patienten ist vom Arzt zu mehr Sport geraten worden.", "Jemandem zu etwas raten regge il dativo. Nel Perfekt passivo si usa ist + Partizip II + worden."],
  ["l43-applaud", "TRASFORMA AL PASSIVO · PRÄTERITUM", "Trasforma «Die Nachbarn applaudierten den Musikern laut».", "Den Musikern wurde von den Nachbarn laut applaudiert.", "Applaudieren regge il dativo. Wurde mantiene il tempo passato."],
  ["l43-dismiss", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Das Unternehmen kündigt dem Angestellten fristlos».", "Dem Angestellten wird vom Unternehmen fristlos gekündigt.", "Einem Angestellten kündigen significa licenziare un dipendente. Per un contratto si può usare l'accusativo."],
  ["l43-agree", "TRASFORMA AL PASSIVO · PERFEKT", "Trasforma «Die Bürger haben dem neuen Gesetz zugestimmt».", "Dem neuen Gesetz ist von den Bürgern zugestimmt worden.", "Zustimmen regge il dativo. Il participio è zugestimmt."],
  ["l43-obey", "TRASFORMA AL PASSIVO · PRÄTERITUM", "Trasforma «Die Soldaten gehorchten dem General sofort».", "Dem General wurde von den Soldaten sofort gehorcht.", "Gehorchen regge il dativo. Senza soggetto al nominativo si usa wurde al singolare."],
  ["l43-believe", "TRASFORMA AL PASSIVO · DUE COMPLEMENTI", "Trasforma «Die Journalisten glauben dem Politiker kein Wort».", "Dem Politiker wird von den Journalisten kein Wort geglaubt.", "Dem Politiker resta al dativo. Kein Wort passa da accusativo a nominativo, anche se la forma non cambia."],
  ["l43-harm", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Der Rauch schadet der Lunge».", "Der Lunge wird durch den Rauch geschadet.", "Schaden regge il dativo. Durch den Rauch indica la causa."],
  ["l43-modal", "PASSIV CON MODALE", "Traduci «Devo essere operato».", "Ich muss operiert werden.", "Il modale si coniuga e operiert werden è l'infinito passivo."],
  ["l43-modal-past", "PASSIV CON MODALE · PRÄTERITUM", "Trasforma «Der Arzt musste den Verletzten operieren» al passivo.", "Der Verletzte musste operiert werden.", "Il modale musste resta al Präteritum."],
  ["l43-newspaper", "PASSIV · PRÄTERITUM E PERFEKT", "Come trasformi «Man liest die Zeitung» al passivo al Präteritum e al Perfekt?", "Die Zeitung wurde gelesen. / Die Zeitung ist gelesen worden.", "Nel Perfekt del Vorgangspassiv si usa worden."],
  ["l43-call", "PASSIV CON MODALE · PRÄTERITUM", "Trasforma «Man konnte den Anruf nicht weiterleiten» al passivo.", "Der Anruf konnte nicht weitergeleitet werden.", "Con il modale al Präteritum, il passivo resta all'infinito."],
  ["l43-aspirin", "PASSIV · DOMANDA AL PERFEKT", "Come chiedi «Quando è stata scoperta l'aspirina?» usando il passivo al Perfekt?", "Wann ist Aspirin entdeckt worden?", "La domanda inizia con wann, seguito dal verbo coniugato."],
  ["l43-potatoes", "PASSIV · PLURALE", "Trasforma «In Deutschland isst man viele Kartoffeln» al passivo.", "In Deutschland werden viele Kartoffeln gegessen.", "Viele Kartoffeln diventa il soggetto plurale. Per questo si usa werden."],
  ["l43-drink", "PASSIV · IMPERSONALE", "Trasforma «In Norddeutschland und in Bayern trinkt man viel Bier» al passivo.", "In Norddeutschland und in Bayern wird viel Bier getrunken.", "Man scompare. Viel Bier è il soggetto al nominativo, qui singolare."],
  ["l43-distrust", "TRASFORMA AL PASSIVO · DATIV", "Trasforma «Die Opposition misstraut dem Minister».", "Dem Minister wird von der Opposition misstraut.", "Misstrauen regge il dativo e ha il participio misstraut."]
]);
