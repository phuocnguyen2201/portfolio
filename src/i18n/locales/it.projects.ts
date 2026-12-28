import type { ProjectTexts } from "../types";

export const projects: ProjectTexts = {
  "sd-chat": {
    description: "Un'app di messaggistica sicura: messaggi e allegati con crittografia end-to-end, collegamento tra dispositivi e un backup della chiave che solo l'utente può aprire.",
    details: "SD Chat è un'app React Native creata con Expo che mette al primo posto privacy e sicurezza. È solo per uso interno, con circa 15 utenti. Tutti i messaggi hanno la crittografia end-to-end: solo chi li invia e chi li riceve può leggerli. L'app usa Supabase per sincronizzare i dati in tempo reale, quindi i messaggi arrivano subito su tutti i dispositivi. Expo Push Notifications avvisa dei nuovi messaggi anche quando l'app è in background.",
    story: "Tutto è iniziato quando mio padre voleva mandarmi una foto del suo passaporto su Messenger. Per sbaglio l'ha pubblicata su Facebook, visibile a tutti. Mi sono spaventato molto e ci è voluta quasi un'ora per spiegargli come cancellarla. Inoltre in Vietnam si sa ancora poco di privacy e sicurezza, soprattutto tra le persone anziane. Voglio creare un'app che la mia famiglia e i miei amici possano usare senza preoccuparsi della privacy.",
    journey: [
      { title: "Protocolli crittografici", description: "Avevo conoscenze di base sui protocolli crittografici grazie a un corso di sicurezza alla Haaga-Helia, tenuto da Tero Karvinen. Il suo sito: https://terokarvinen.com/. Lì ho imparato la crittografia simmetrica e asimmetrica, lo scambio di chiavi, l'hashing, la cifratura e la decifratura." },
      { title: "Scelta delle tecnologie", description: "Per l'app ho scelto Expo e React Native, che funzionano per Android e iOS. Per ora è disponibile solo la versione Android. Il backend è Supabase: database, spazio per immagini e documenti, tempo reale per i messaggi ed Edge Functions per le notifiche push. I messaggi usano la crittografia simmetrica. Realizzo la cifratura con librerie JavaScript: ChaCha20-Poly1305 per cifrare, X25519 per le coppie di chiavi, ECDH per lo scambio di chiavi ed expo-secure-store per salvare i dati in modo sicuro sul telefono." },
      { title: "Da un dispositivo a molti: il collegamento", description: "All'inizio l'app era pensata per un solo dispositivo. Per usarne più di uno ho dovuto riprogettare la gestione delle chiavi, perché la chiave privata deve arrivare al nuovo telefono in modo sicuro. La prima soluzione è stata il collegamento tra dispositivi. Nelle prime versioni la chiave privata era direttamente in un codice QR, e l'ho tolta. Ora i due telefoni confermano un codice di 4 cifre nella stessa stanza. Il server controlla il codice e blocca dopo vari tentativi sbagliati, e la chiave viene passata cifrata solo per quella sessione." },
      { title: "Il backup della chiave", description: "Il collegamento non serve se si perdono tutti i dispositivi, quindi ho creato un secondo modo di recupero. La chiave viene bloccata sul telefono con una frase di recupero diversa dalla password. Solo la versione cifrata viene caricata in una cassaforte che gira in Docker su un Raspberry Pi a casa mia. Il Pi si raggiunge solo tramite un Cloudflare Tunnel limitato a /backup/*, quindi nella mia rete non ci sono porte aperte. La cassaforte controlla da sola il token di accesso di Supabase, perciò funziona anche se Supabase non è disponibile. Non vede mai la frase né la chiave. Se si dimentica la frase, nessuno può aprire il backup. È una scelta voluta." },
      { title: "Più sicurezza", description: "Poi ho cercato i punti deboli dell'app e li ho corretti uno per uno. La chiave di amministrazione era inclusa nelle versioni precedenti, dove chiunque poteva estrarla dall'APK, quindi è stata tolta. Immagini e file ora vengono cifrati prima del caricamento e salvati con nomi casuali. Le chiavi pubbliche dei contatti vengono salvate al primo uso, e l'app avvisa prima di fidarsi di una chiave cambiata. Le chiavi da un codice QR o da un backup vengono confrontate con la chiave pubblica dell'account prima di essere salvate. Una derivazione delle chiavi scritta a mano è stata sostituita con lo standard HKDF, e le chiavi bloccate con il vecchio metodo si aprono ancora." },
      { title: "Test come un vero utente", description: "Ogni funzione ha un test Maestro: registrazione e conferma dell'e-mail, invio di messaggi, immagini e file, inoltro, modifica, blocco del codice di collegamento, backup e ripristino di una chiave. I test girano in GitHub Actions. Prima partono i test unitari Jest di crittografia e collegamento: se uno fallisce, la build si ferma prima dei 45 minuti di test end-to-end." },
    ],
    architecture: {
      title: "Dove si trovano i dati",
      caption: "L'app cifra testi e file prima del caricamento. Supabase fa funzionare la chat. Il Raspberry Pi conserva solo il backup della chiave. I nomi degli spazi di archiviazione e delle funzioni sono inventati.",
      alt: "Schema dell'architettura in inglese: l'app sul telefono scambia file e messaggi cifrati con Supabase e salva una chiave di identità bloccata su un Raspberry Pi. Versione testuale completa più sotto.",
      text: [
        { heading: "App (React Native + Expo, sul telefono)", items: [
          "Essenziale: la chiave privata di identità, nella memoria sicura del telefono. Apre tutto il resto.",
          "Non essenziale: le chiavi delle conversazioni (sbloccate di nuovo dalle copie nel database), la sessione (salvata cifrata; se si perde, basta accedere di nuovo), la cache dell'elenco chat (ricreata al caricamento) e le impostazioni di tema, PIN e impronta (da rifare su un nuovo telefono).",
        ] },
        { heading: "Supabase (cloud)", items: [
          "Archiviazione, essenziale: immagini e file delle chat, tutti cifrati. Non essenziale: foto del profilo.",
          "Database, essenziale: messaggi (testo cifrato), chiavi delle conversazioni bloccate (solo i membri possono aprirle), account e profili, conversazioni e membri, dati dei file e impostazioni del backup della chiave (servono per aprire il backup sul Pi).",
          "Database, non essenziale: reazioni, elenco di notifiche e dispositivi, e richieste di collegamento temporanee.",
          "Ogni utente accede solo alle proprie chat. Il server non ha mai una chiave di conversazione o di identità sbloccata.",
          "Edge Functions, che non salvano nulla: ring-bell avvisa il destinatario, hand-over passa una chiave bloccata a un nuovo dispositivo e say-goodbye elimina l'account.",
        ] },
        { heading: "Raspberry Pi (cassaforte locale delle chiavi, facoltativa per ogni utente)", items: [
          "Le richieste passano da un tunnel sicuro (l'unico ingresso), da un gateway che filtra il traffico e da un servizio che controlla chi le fa. Poi arrivano al disco locale.",
          "Essenziale: la chiave di identità bloccata, che il Pi non può aprire. Non essenziale: la cache del controllo di accesso, che si aggiorna da sola.",
          "Si può fare un nuovo backup da qualsiasi telefono che abbia ancora la chiave.",
        ] },
        { heading: "Come sono collegati", items: [
          "App e archiviazione: caricamento e download di file cifrati.",
          "App e database: lettura e scrittura di messaggi cifrati, con aggiornamenti in tempo reale.",
          "Dall'app alle Edge Functions: chiamata di una funzione per il collegamento o l'eliminazione dell'account.",
          "Dal database alle Edge Functions e all'app: un nuovo messaggio invia una notifica push al telefono.",
          "App e Raspberry Pi: backup o recupero della chiave di identità bloccata.",
        ] },
        { heading: "Se si perde il telefono", items: [
          "Prima si accede da un nuovo telefono.",
          "Poi si recupera la chiave di identità: si collega un altro dispositivo, oppure si scarica il backup dal Pi e si inserisce la frase di recupero.",
          "La chiave di identità sblocca le chiavi delle conversazioni, che aprono messaggi e file.",
        ] },
      ],
    },
  },
  "accessibility-scan": {
    description: "Analizza un intero sito web, pagina per pagina: accessibilità, SEO, prestazioni e buone pratiche.",
    details: "A11y Site Scanner analizza un intero sito a partire da un solo indirizzo. Esplora il sito tramite i link e la sitemap, rispetta robots.txt, considera l'indirizzo con www e senza www come lo stesso sito e controlla fino a 800 pagine. Scegli tu cosa controllare: accessibilità secondo WCAG 2.0, 2.1 e 2.2 (livelli A e AA), con gravità e indicazioni per correggere; nove controlli SEO per pagina (stato, lunghezza del titolo e della meta description, H1, canonical, lang, viewport, testo alternativo); misure delle prestazioni con audit Lighthouse a campione per i Core Web Vitals; e buone pratiche di Lighthouse. L'avanzamento si vede in tempo reale e l'analisi si può mettere in pausa e riprendere. I risultati mostrano i punteggi medi per categoria, i problemi più comuni in base all'impatto e le pagine da correggere, con ricerca, filtri e ordinamento su computer e mobile. Solo il titolare dell'account vede i risultati. Gli ospiti possono fare un'analisi più piccola all'ora.",
    architecture: {
      title: "Dove si trovano i dati",
      caption: "L'utente avvia un'analisi nel browser, un Raspberry Pi fa il lavoro e quasi tutto ciò che va conservato si trova in un database cloud. Le frecce continue portano dati, quelle tratteggiate sono notifiche. I nomi di funzioni, servizi, file e gruppi di dati sono inventati.",
      alt: "Schema dell'architettura in inglese: l'app web nel browser comunica con Netlify e Supabase, e un Raspberry Pi fa l'analisi. Quasi tutti i dati essenziali sono nel database Supabase. Versione testuale completa più sotto.",
      text: [
        { heading: "Browser dell'utente (app web)", items: [
          "L'utente inserisce l'indirizzo di un sito per avviare un'analisi. I risultati si caricano quando li si apre e non vengono salvati qui. Il lavoro prosegue in background.",
          "Essenziale: l'accesso come ospite. I risultati di un ospite si possono riaprire solo in questo browser.",
          "Non essenziale: l'accesso del membro (basta accedere di nuovo), le preferenze (tema e scelta per le e-mail) e le copie dei report nella cartella dei download (Excel, CSV e Markdown) e nella posta (PDF, Excel e Markdown).",
        ] },
        { heading: "Netlify (ospita l'app web, non conserva dati degli utenti)", items: [
          "Funzioni: log-in gestisce accesso e uscita, start-check mette un'analisi in coda e make-report crea i report da scaricare.",
          "Non essenziale: le impostazioni dell'app (limiti e connessioni, che si possono reinserire).",
        ] },
        { heading: "Supabase (archivio principale)", items: [
          "Database, essenziale: account dei membri, l'elenco premium (assegnato a mano), cronologia delle analisi, risultati dettagliati (problemi, punteggi e audit) e annotazioni personali (falsi allarmi, esclusioni e note).",
          "Database, non essenziale: la coda dei lavori, i totali dei punteggi (ricalcolabili dai risultati) e il limite per gli ospiti, che distanzia le loro analisi.",
          "Servizi: l'accesso ai risultati mostra a ognuno solo i propri, gli aggiornamenti in tempo reale comunicano l'avanzamento e il servizio di accesso controlla i login e invia le e-mail dell'account.",
        ] },
        { heading: "Raspberry Pi (fa l'analisi, non conserva nulla di essenziale)", items: [
          "I controllori di pagine testano siti pubblici e creano report. Il pannello di utilizzo mostra i totali, solo al proprietario.",
          "File locali, tutti non essenziali: l'accesso del proprietario (ricreato con un comando), le impostazioni del Pi (si possono reinserire) e un registro delle attività le cui vecchie voci si cancellano da sole.",
        ] },
        { heading: "Browser del proprietario (pannello di utilizzo)", items: ["Non essenziale: l'accesso del proprietario. Basta accedere di nuovo."] },
        { heading: "Come sono collegati", items: [
          "Browser dell'utente e Netlify, in entrambe le direzioni: pagine viste, accessi, nuove analisi e download.",
          "Netlify e Supabase: accessi, nuove analisi e annotazioni vanno a Supabase; account e risultati tornano indietro.",
          "Da Supabase al browser dell'utente: i propri risultati, le notifiche di avanzamento e le e-mail per confermare l'indirizzo e reimpostare la password.",
          "Supabase e Raspberry Pi: lavori, annotazioni e totali di utilizzo vanno al Pi; risultati, punteggi e avanzamento tornano indietro.",
          "Dal Raspberry Pi al servizio e-mail e all'utente: un'e-mail quando il report è pronto.",
          "Browser del proprietario e Raspberry Pi, in entrambe le direzioni: accesso del proprietario, totali di utilizzo e relativo download.",
        ] },
      ],
    },
  },
  "accessibility-view": {
    description: "Un plugin Figma che controlla il contrasto secondo le WCAG, simula il daltonismo e crea palette di colori con l'aiuto dell'IA.",
    details: "Accessibility View è un plugin Figma che aiuta i designer a creare design più accessibili. Controlla il contrasto dei colori secondo le WCAG, simula vari tipi di daltonismo e crea con l'IA palette che rispettano le regole di accessibilità. Il plugin analizza gli elementi del design in tempo reale tramite l'API di Figma e dà suggerimenti pratici per migliorare. Così più persone possono usare il risultato, comprese quelle con disabilità visive.",
    liveLabel: "Ottieni il plugin",
    story: "Quando lavoravo nel controllo qualità, un compito si sovrapponeva alle mie altre responsabilità. Era molto semplice e si poteva risolvere prima, nella fase di design e non in quella di sviluppo. Così ho deciso di creare uno strumento per aiutare i designer.",
    journey: [
      { title: "Idea iniziale", description: "L'idea è nata dal bisogno di semplificare il controllo dell'accessibilità nel nostro lavoro di design." },
      { title: "Sviluppo", description: "Ho iniziato imparando l'API dei plugin di Figma e preparando un ambiente di sviluppo. Le soluzioni non erano un gran problema, perché online ce ne sono già molte, soprattutto su Stack Overflow. Ho aggiunto le funzioni una alla volta: prima il controllo del contrasto, poi la simulazione del daltonismo e infine le palette con l'aiuto dell'IA." },
    ],
  },
  "playwright-showcase": {
    description: "Una piccola raccolta di test E2E per app web, accesso con MFA e accessibilità.",
    details: "Playwright Showcase è una raccolta di test end-to-end creati con Playwright che mostra buone pratiche per testare le app web. Comprende test di percorsi comuni, di autenticazione a più fattori (MFA) e di accessibilità con Axe. I test sono brevi ma completi e mostrano come scrivere test affidabili e facili da mantenere. Il progetto è un riferimento per gli sviluppatori che vogliono buoni test nelle loro app web.",
  },
  "financial-management": {
    description: "Scansione degli scontrini e controllo delle spese con OCR, Firebase e grafici.",
    details: "Financial Management è un'app React Native che aiuta a tenere sotto controllo le spese scansionando gli scontrini. Tesseract OCR legge il testo dalla foto dello scontrino, quindi non serve inserire le spese a mano. I dati vengono salvati e sincronizzati in tempo reale con Firebase Realtime Database e sono disponibili su tutti i dispositivi. I grafici interattivi di Victory Charts mostrano come si spendono i soldi. Il progetto unisce sviluppo mobile, OCR, database cloud e visualizzazione dei dati.",
  },
  timewasting: {
    description: "Un'app di giochi di gruppo nel browser per i miei amici. Si condivide un codice di 4 caratteri, ognuno entra dal proprio telefono e i punteggi si aggiornano subito.",
    details: "Time Wasting (“Game Night” nel repository) è un'app di giochi multiplayer pensata per il telefono, che io e i miei amici abbiamo creato per noi. Scrivi il tuo nome, scegli un gioco e crei una stanza o entri in una con un codice di 4 caratteri. Niente account, niente installazione, solo un link nella chat di gruppo. Supabase gestisce stanze, giocatori, round e risposte. Realtime invia ogni ingresso, risposta e cambio di punteggio a tutti i telefoni nello stesso momento. I punteggi si calcolano in funzioni Postgres e non nel browser, quindi nessuno può barare. La funzione leave_room() elimina le stanze in un solo passaggio, così non resta una stanza vuota se due persone escono insieme. L'app viene pubblicata su GitHub Pages a ogni push su main.",
    liveLabel: "Gioca",
    story: "Io e i miei amici ora viviamo in posti diversi, e ogni incontro finiva allo stesso modo: tutti nella stessa stanza, o nella stessa chiamata, in silenzio ognuno sul proprio telefono. Invece di cercare un'app che piacesse a tutti, abbiamo iniziato a creare i giochi che volevamo. Qualcuno manda un codice di 4 caratteri nella chat di gruppo, tutti entrano dal proprio telefono, e basta. Il nome dice chiaramente a cosa serve. Quando un gioco ci annoia, ne aggiungiamo un altro.",
    journey: [
      { title: "Entrare deve essere facilissimo", description: "La prima regola era che nessuno dovesse registrarsi. Se per entrare servono più di dieci secondi, metà del gruppo perde interesse. Quindi bastano un nome e un codice di 4 caratteri. I codici evitano i caratteri che si confondono, come 0/O e 1/I, perché è facile sbagliare quando si legge un codice ad alta voce con una connessione scarsa." },
      { title: "Tutti sincronizzati", description: "Supabase Realtime fa quasi tutto: stanze, giocatori, round e risposte sono in Postgres, e ogni schermo segue la propria stanza. La parte su cui ho dovuto riflettere di più è stata la fiducia. I punteggi si calcolano in una funzione Postgres e non nel browser, e le stanze si chiudono con la funzione leave_room(), così due persone che escono insieme non pensano entrambe che ci sia ancora qualcuno." },
      { title: "Due giochi per ora", description: "Prima è arrivato Guess the Word, che mostra le lettere poco alla volta, poi What Is the Object. Ogni gioco è una cartella a sé, con la sua configurazione e il suo elenco di parole. Per aggiungerne uno bisogna soprattutto scrivere il gioco, non modificare l'app." },
      { title: "Pubblicazione", description: "L'app viene pubblicata su GitHub Pages con GitHub Actions a ogni push su main. Due cose hanno richiesto attenzione. La build deve avere il percorso di base giusto, perché il sito di un progetto si trova in /repo-name/ e non nella radice. Inoltre index.html viene copiato in 404.html, così ricaricando una stanza si apre l'app e non la pagina 404 di GitHub." },
    ],
  },
  "power-of-branding-event-technical-crew": {
    title: "Power Of Branding (2024) - Squadra tecnica / supporto audio-video",
    description: "Supporto tecnico e audio-video per eventi dal vivo: impianto audio, proiettori e gestione del suono.",
    details: "Nel 2024 ho lavorato nella squadra tecnica e audio-video di Power Of Branding. Ho aiutato a montare le attrezzature per la musica e gli eventi: portatili, proiettori, microfoni e impianti audio. Durante gli eventi ho bilanciato l'audio e usato EQ Three ed EQ Eight per migliorarlo. Ho anche aiutato a smontare le attrezzature e a far funzionare bene la parte tecnica dall'inizio alla fine.",
    tags: ["Supporto audio-video", "Squadra tecnica", "Eventi dal vivo", "Tecnica del suono", "Bilanciamento audio", "Proiettori", "Microfoni", "Allestimento palco", "Gestione attrezzature", "Supporto tecnico"],
    techStack: ["EQ Three", "EQ Eight", "Mixer audio", "Proiettori", "Microfoni", "Impianti audio", "Gestione di palco e cavi"],
  },
  "community-club-room-booking-management": {
    title: "Sala comune (dic. 2023 - oggi) - Prenotazioni e attrezzature",
    description: "Gestione delle prenotazioni della sala, montaggio e manutenzione delle attrezzature, e aiuto negli eventi della comunità.",
    details: "Da dicembre 2023 mi occupo delle prenotazioni e delle attrezzature della sala comune. Aiuto a montare e usare microfoni, proiettori, impianti audio, tavoli da biliardo, tavoli da ping pong e giochi da tavolo. Curo la manutenzione e controllo che la sala sia in ordine e pronta per gli eventi. Sono anche volontario agli eventi e aiuto con l'organizzazione e le attività della comunità.",
    tags: ["Gestione prenotazioni", "Gestione attrezzature", "Eventi della comunità", "Supporto agli eventi", "Montaggio impianto audio", "Montaggio proiettori", "Gestione della sala", "Volontariato", "Manutenzione", "Coordinamento del team"],
    techStack: ["Impianti audio", "Microfoni", "Proiettori", "Gestione degli spazi", "Inventario", "Organizzazione di eventi"],
  },
};
