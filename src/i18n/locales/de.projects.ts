import type { ProjectTexts } from "../types";

export const projects: ProjectTexts = {
  "sd-chat": {
    description: "Eine sichere Chat-App fürs Handy: Nachrichten und Anhänge sind Ende-zu-Ende-verschlüsselt, Geräte lassen sich koppeln, und die Schlüsselsicherung kann nur der Nutzer selbst öffnen.",
    details: "SD Chat ist eine React-Native-App, gebaut mit Expo. Datenschutz und Sicherheit stehen an erster Stelle. Sie wird nur intern genutzt, von etwa 15 Personen. Alle Nachrichten sind Ende-zu-Ende-verschlüsselt, nur Absender und Empfänger können sie lesen. Die App synchronisiert Daten in Echtzeit über Supabase, sodass Nachrichten sofort auf allen Geräten ankommen. Expo Push Notifications melden neue Nachrichten auch dann, wenn die App im Hintergrund läuft.",
    story: "Es begann, als mein Vater mir ein Foto seines Reisepasses über Messenger schicken wollte. Aus Versehen veröffentlichte er es als Beitrag auf Facebook, für alle sichtbar. Ich bin sehr erschrocken und habe fast eine Stunde gebraucht, um ihm zu erklären, wie er es löscht. Außerdem weiß man in Vietnam noch wenig über Datenschutz und Sicherheit, vor allem in der älteren Generation. Ich möchte eine App bauen, die meine Familie und meine Freunde ohne Sorge um ihre Privatsphäre nutzen können.",
    journey: [
      { title: "Kryptografische Protokolle", description: "Grundwissen über kryptografische Protokolle hatte ich aus einem Sicherheitskurs an der Haaga-Helia bei Tero Karvinen. Seine Website: https://terokarvinen.com/. Daher kannte ich symmetrische und asymmetrische Verschlüsselung, Schlüsselaustausch, Hashing sowie Ver- und Entschlüsselung." },
      { title: "Auswahl der Technologien", description: "Für die App habe ich Expo und React Native gewählt, damit sie auf Android und iOS laufen kann. Im Moment gibt es nur die Android-Version. Das Backend ist Supabase: Datenbank, Speicher für Bilder und Dokumente, Echtzeit für Nachrichten und Edge Functions für Push-Benachrichtigungen. Nachrichten werden symmetrisch verschlüsselt. Die Verschlüsselung baue ich mit Krypto-Bibliotheken in JavaScript: ChaCha20-Poly1305 zum Verschlüsseln, X25519 für Schlüsselpaare, ECDH für den Schlüsselaustausch und expo-secure-store für sicheren Speicher auf dem Handy." },
      { title: "Von einem Gerät zu mehreren: Kopplung", description: "Die App war zuerst für ein einziges Gerät gedacht. Für mehrere Geräte musste ich die Schlüsselverwaltung neu planen, denn der private Schlüssel muss sicher auf das neue Handy kommen. Die erste Lösung war die Gerätekopplung. Anfangs stand der private Schlüssel direkt in einem QR-Code, das habe ich entfernt. Jetzt bestätigen beide Handys im selben Raum einen 4-stelligen Code. Der Server prüft den Code und sperrt nach mehreren falschen Versuchen, und der Schlüssel wird nur für diese Sitzung verschlüsselt übergeben." },
      { title: "Die Schlüsselsicherung", description: "Die Kopplung hilft nicht, wenn alle Geräte weg sind. Deshalb habe ich einen zweiten Weg gebaut. Der Schlüssel wird auf dem Handy mit einer Wiederherstellungsphrase gesperrt, die nicht das Login-Passwort ist. Nur die verschlüsselte Version wird in einen Tresor hochgeladen, der zu Hause in Docker auf einem Raspberry Pi läuft. Der Pi ist nur über einen Cloudflare Tunnel erreichbar, der auf /backup/* begrenzt ist, also ist in meinem Netzwerk kein Port offen. Der Tresor prüft das Login-Token von Supabase selbst und funktioniert daher auch, wenn Supabase ausfällt. Er sieht weder die Phrase noch den Schlüssel. Wird die Phrase vergessen, kann niemand die Sicherung öffnen. Das ist Absicht." },
      { title: "Mehr Sicherheit", description: "Danach habe ich in der App nach Schwachstellen gesucht und sie einzeln behoben. Der Admin-Schlüssel steckte in früheren Versionen und war für jeden aus der APK auslesbar, also wurde er entfernt. Bilder und Dateien werden jetzt vor dem Hochladen verschlüsselt und unter zufälligen Namen gespeichert. Öffentliche Schlüssel anderer Nutzer werden beim ersten Kontakt gespeichert, und die App warnt, bevor sie einem geänderten Schlüssel vertraut. Schlüssel aus einem QR-Code oder einer Sicherung werden vor dem Speichern mit dem öffentlichen Schlüssel des Kontos verglichen. Eine selbst geschriebene Schlüsselableitung wurde durch den Standard HKDF ersetzt. Auf die alte Art gesperrte Schlüssel lassen sich weiterhin öffnen." },
      { title: "Testen wie ein echter Nutzer", description: "Jede Funktion hat einen Maestro-Test: Registrierung und E-Mail-Bestätigung, Senden von Nachrichten, Bildern und Dateien, Weiterleiten, Bearbeiten, Sperre beim Kopplungscode sowie Sichern und Wiederherstellen eines Schlüssels. Die Tests laufen in GitHub Actions. Zuerst laufen die Jest-Unit-Tests für Verschlüsselung und Kopplung. Schlägt einer fehl, stoppt der Build, bevor die 45 Minuten langen E2E-Tests beginnen." },
    ],
    architecture: {
      title: "Wo die Daten liegen",
      caption: "Die App verschlüsselt Texte und Dateien vor dem Hochladen. Supabase betreibt den Chat. Der Raspberry Pi speichert nur die Schlüsselsicherung. Die Namen von Speicherbereichen und Funktionen sind erfunden.",
      alt: "Architekturdiagramm auf Englisch: Die Handy-App tauscht verschlüsselte Dateien und Nachrichten mit Supabase aus und sichert einen gesperrten Identitätsschlüssel auf einem Raspberry Pi. Vollständige Textversion unten.",
      text: [
        { heading: "App (React Native + Expo, auf dem Handy)", items: [
          "Wichtig: der private Identitätsschlüssel im sicheren Speicher des Handys. Er öffnet alles andere.",
          "Nicht wichtig: Gesprächsschlüssel (werden aus den Kopien in der Datenbank neu entsperrt), Login-Sitzung (verschlüsselt gespeichert; bei Verlust neu anmelden), Cache der Chatliste (wird beim Laden neu erstellt) sowie Einstellungen für Design, PIN und Fingerabdruck (auf einem neuen Handy neu setzen).",
        ] },
        { heading: "Supabase (Cloud)", items: [
          "Speicher, wichtig: Bilder und Dateien aus Chats, beide verschlüsselt. Nicht wichtig: Profilbilder.",
          "Datenbank, wichtig: Nachrichten (verschlüsselter Text), gesperrte Gesprächsschlüssel (nur Mitglieder können sie öffnen), Konten und Profile, Gespräche und Mitglieder, Dateiangaben sowie Einstellungen der Schlüsselsicherung (nötig, um die Sicherung auf dem Pi zu öffnen).",
          "Datenbank, nicht wichtig: Reaktionen, Liste der Benachrichtigungen und Geräte sowie kurzlebige Kopplungsanfragen.",
          "Jeder Nutzer kommt nur an die eigenen Chats. Der Server hat nie einen entsperrten Gesprächs- oder Identitätsschlüssel.",
          "Edge Functions, die nichts speichern: ring-bell benachrichtigt den Empfänger, hand-over gibt einen gesperrten Schlüssel an ein neues Gerät weiter, say-goodbye löscht das Konto.",
        ] },
        { heading: "Raspberry Pi (lokaler Schlüsseltresor, für jeden Nutzer freiwillig)", items: [
          "Anfragen laufen durch einen sicheren Tunnel (der einzige Zugang), ein Gateway, das den Verkehr filtert, und einen Tresordienst, der prüft, wer anfragt. Dann erreichen sie die lokale Festplatte.",
          "Wichtig: der gesperrte Identitätsschlüssel, den der Pi nicht öffnen kann. Nicht wichtig: der Cache der Login-Prüfung, der sich selbst aktualisiert.",
          "Eine neue Sicherung ist von jedem Handy möglich, das den Schlüssel noch hat.",
        ] },
        { heading: "Wie alles verbunden ist", items: [
          "App und Speicher: verschlüsselte Dateien hoch- und herunterladen.",
          "App und Datenbank: verschlüsselte Nachrichten lesen und schreiben, mit Updates in Echtzeit.",
          "App zu Edge Functions: Aufruf einer Funktion für Kopplung oder Kontolöschung.",
          "Datenbank zu Edge Functions zur App: Eine neue Nachricht löst eine Push-Benachrichtigung auf dem Handy aus.",
          "App und Raspberry Pi: gesperrten Identitätsschlüssel sichern oder wiederherstellen.",
        ] },
        { heading: "Wenn das Handy verloren geht", items: [
          "Zuerst auf einem neuen Handy anmelden.",
          "Dann den Identitätsschlüssel zurückholen: mit einem anderen Gerät koppeln oder die Sicherung vom Pi laden und die Wiederherstellungsphrase eingeben.",
          "Der Identitätsschlüssel entsperrt die Gesprächsschlüssel, und diese öffnen Nachrichten und Dateien.",
        ] },
      ],
    },
  },
  "accessibility-scan": {
    description: "Eine ganze Website Seite für Seite prüfen: Barrierefreiheit, SEO, Leistung und bewährte Methoden.",
    details: "A11y Site Scanner prüft eine ganze Website anhand einer einzigen Adresse. Das Tool folgt den Links und der Sitemap, beachtet robots.txt, behandelt die Adresse mit und ohne www als eine Website und prüft bis zu 800 Seiten. Sie wählen, was geprüft wird: Barrierefreiheit nach WCAG 2.0, 2.1 und 2.2 (Stufen A und AA) mit Schweregrad und Hilfe zur Behebung, neun SEO-Prüfungen pro Seite (Status, Länge von Titel und Meta-Beschreibung, H1, Canonical, lang, Viewport, Alternativtexte), Leistungswerte mit Lighthouse-Stichproben für Core Web Vitals und die Best Practices von Lighthouse. Der Fortschritt wird live angezeigt, Prüfungen lassen sich anhalten und fortsetzen. Die Ergebnisse zeigen Durchschnittswerte pro Kategorie, die häufigsten Probleme nach Auswirkung und die Seiten, die Arbeit brauchen. Suche, Filter und Sortierung funktionieren am Computer und am Handy. Nur der Kontoinhaber sieht die Ergebnisse. Gäste können eine kleinere Prüfung pro Stunde starten.",
    architecture: {
      title: "Wo die Daten liegen",
      caption: "Nutzer starten eine Prüfung im Browser, ein Raspberry Pi führt sie aus, und fast alles, was aufgehoben werden soll, liegt in einer Cloud-Datenbank. Durchgezogene Pfeile stehen für Daten, gestrichelte für Benachrichtigungen. Die Namen von Funktionen, Diensten, Dateien und Datengruppen sind erfunden.",
      alt: "Architekturdiagramm auf Englisch: Die Web-App im Browser spricht mit Netlify und Supabase, ein Raspberry Pi führt die Prüfung aus. Fast alle wichtigen Daten liegen in der Supabase-Datenbank. Vollständige Textversion unten.",
      text: [
        { heading: "Browser des Nutzers (Web-App)", items: [
          "Nutzer geben eine Webadresse ein, um eine Prüfung zu starten. Ergebnisse werden beim Ansehen geladen und hier nicht gespeichert. Die Arbeit läuft im Hintergrund.",
          "Wichtig: der Gastzugang. Ergebnisse eines Gastes lassen sich nur in diesem Browser wieder öffnen.",
          "Nicht wichtig: Anmeldung des Mitglieds (einfach neu anmelden), Einstellungen (Farbschema und E-Mail-Auswahl) sowie Kopien von Berichten im Download-Ordner (Excel, CSV und Markdown) und im Postfach (PDF, Excel und Markdown).",
        ] },
        { heading: "Netlify (betreibt die Web-App, speichert keine Nutzerdaten)", items: [
          "Funktionen: log-in meldet an und ab, start-check stellt eine Prüfung in die Warteschlange, make-report erstellt Berichte zum Herunterladen.",
          "Nicht wichtig: App-Einstellungen (Grenzwerte und Verbindungen, die neu eingegeben werden können).",
        ] },
        { heading: "Supabase (Hauptspeicher)", items: [
          "Datenbank, wichtig: Mitgliedskonten, die Premium-Liste (von Hand vergeben), Prüfverlauf, genaue Ergebnisse (Probleme, Punkte und Audits) und eigene Markierungen (Fehlalarme, Ausschlüsse und Notizen).",
          "Datenbank, nicht wichtig: die Auftragsliste, Punktsummen (aus den Ergebnissen neu berechenbar) und die Gastbegrenzung, die Abstand zwischen den Prüfungen von Gästen schafft.",
          "Dienste: Der Ergebniszugriff zeigt nur die eigenen Ergebnisse, Live-Updates melden den Fortschritt, und der Anmeldedienst prüft Logins und sendet Konto-E-Mails.",
        ] },
        { heading: "Raspberry Pi (führt die Prüfung aus, speichert nichts Wichtiges)", items: [
          "Die Seitenprüfer testen öffentliche Websites und erstellen Berichte. Die Nutzungsübersicht zeigt Gesamtzahlen, nur für den Inhaber.",
          "Lokale Dateien, alle nicht wichtig: Login des Inhabers (mit einem Befehl neu erstellt), Pi-Einstellungen (neu eingebbar) und ein Aktivitätsprotokoll, dessen alte Einträge automatisch gelöscht werden.",
        ] },
        { heading: "Browser des Inhabers (Nutzungsübersicht)", items: ["Nicht wichtig: die Anmeldung des Inhabers. Bei Verlust einfach neu anmelden."] },
        { heading: "Wie alles verbunden ist", items: [
          "Browser des Nutzers und Netlify, beide Richtungen: Seitenaufrufe, Anmeldungen, neue Prüfungen und Downloads.",
          "Netlify und Supabase: Anmeldungen, neue Prüfungen und Markierungen gehen an Supabase, Konten und Ergebnisse kommen zurück.",
          "Supabase zum Browser des Nutzers: die eigenen Ergebnisse, Meldungen zum Fortschritt sowie E-Mails zum Bestätigen der Adresse und Zurücksetzen des Passworts.",
          "Supabase und Raspberry Pi: Aufträge, Markierungen und Nutzungszahlen gehen an den Pi, Ergebnisse, Punkte und Fortschritt kommen zurück.",
          "Raspberry Pi zum E-Mail-Dienst zum Nutzer: E-Mail, wenn der Bericht fertig ist.",
          "Browser des Inhabers und Raspberry Pi, beide Richtungen: Anmeldung des Inhabers, Nutzungszahlen und deren Download.",
        ] },
      ],
    },
  },
  "accessibility-view": {
    description: "Ein Figma-Plugin, das Kontraste nach WCAG prüft, Farbenblindheit simuliert und mit KI-Hilfe Farbpaletten erstellt.",
    details: "Accessibility View ist ein Figma-Plugin, das Designern hilft, barrierefreier zu gestalten. Es prüft Farbkontraste nach WCAG, simuliert verschiedene Arten von Farbenblindheit und erstellt mit KI Farbpaletten, die die Anforderungen an Barrierefreiheit erfüllen. Das Plugin prüft Designelemente in Echtzeit über die Figma-API und macht konkrete Verbesserungsvorschläge. So können mehr Menschen das Ergebnis nutzen, auch Menschen mit Sehbehinderung.",
    liveLabel: "Plugin holen",
    story: "Als ich in der Qualitätssicherung gearbeitet habe, überschnitt sich eine Aufgabe mit meinen anderen. Sie war einfach und ließ sich früh erledigen, im Design statt erst in der Entwicklung. Deshalb habe ich ein Tool gebaut, das Designern hilft.",
    journey: [
      { title: "Erste Idee", description: "Die Idee kam aus dem Wunsch, die Prüfung der Barrierefreiheit in unserem Designprozess einfacher zu machen." },
      { title: "Entwicklung", description: "Zuerst habe ich die Plugin-API von Figma gelernt und eine Entwicklungsumgebung eingerichtet. Um die Lösungen musste ich mir wenig Sorgen machen, denn im Internet gibt es schon viele, besonders auf Stack Overflow. Die Funktionen habe ich nacheinander gebaut: erst die Kontrastprüfung, dann die Simulation von Farbenblindheit und zuletzt die Farbpaletten mit KI-Hilfe." },
    ],
  },
  "playwright-showcase": {
    description: "Eine kleine Testsammlung mit E2E-Tests für Web-Apps, MFA-Anmeldung und Barrierefreiheit.",
    details: "Playwright Showcase ist eine Sammlung von E2E-Tests mit Playwright und zeigt gute Methoden zum Testen von Web-Apps. Enthalten sind Tests für häufige Abläufe, für Multi-Faktor-Authentifizierung (MFA) und für Barrierefreiheit mit Axe. Die Tests sind kurz, aber vollständig, und zeigen, wie man zuverlässige und leicht wartbare Tests schreibt. Das Projekt ist eine Vorlage für Entwickler, die gute Tests in ihren Web-Apps haben wollen.",
  },
  "financial-management": {
    description: "Belege scannen und Ausgaben verfolgen, mit OCR, Firebase und Diagrammen.",
    details: "Financial Management ist eine React-Native-App, mit der Nutzer ihre Ausgaben verfolgen, indem sie Belege scannen. Tesseract OCR liest den Text aus dem Foto des Belegs, man muss also nichts von Hand eintippen. Die Daten werden in Echtzeit mit Firebase Realtime Database gespeichert und synchronisiert und sind auf allen Geräten verfügbar. Interaktive Diagramme von Victory Charts zeigen, wofür das Geld ausgegeben wird. Das Projekt verbindet mobile Entwicklung, OCR, Cloud-Datenbank und Datenvisualisierung.",
  },
  timewasting: {
    description: "Eine Partyspiel-App im Browser für meinen Freundeskreis. Einen 4-stelligen Raumcode teilen, alle treten mit dem Handy bei, und die Punkte werden live aktualisiert.",
    details: "Time Wasting (im Repository „Game Night“) ist eine App mit Mehrspielerspielen fürs Handy, die meine Freunde und ich für uns selbst gebaut haben. Man gibt seinen Namen ein, wählt ein Spiel und erstellt einen Raum oder tritt mit einem 4-stelligen Code bei. Kein Konto, keine Installation, nur ein Link im Gruppenchat. Supabase verwaltet Räume, Spieler, Runden und Antworten. Realtime schickt jeden Beitritt, jeden Tipp und jede Punkteänderung gleichzeitig an alle Handys. Die Punkte werden in Postgres-Funktionen berechnet und nicht im Browser, also kann niemand schummeln. Die Funktion leave_room() räumt Räume in einem Schritt auf, damit kein leerer Raum übrig bleibt, wenn zwei Personen gleichzeitig gehen. Bei jedem Push auf main wird die App auf GitHub Pages veröffentlicht.",
    liveLabel: "Spiel spielen",
    story: "Meine Freunde und ich wohnen inzwischen an verschiedenen Orten, und jedes Treffen endete gleich: Alle im selben Raum oder im selben Anruf, jeder still am eigenen Handy. Statt eine App zu suchen, die allen gefällt, haben wir angefangen, die Spiele zu bauen, die wir spielen wollten. Jemand schickt einen 4-stelligen Code in den Gruppenchat, alle treten mit ihrem Handy bei, mehr braucht es nicht. Der Name sagt ehrlich, wofür die App da ist. Wenn uns ein Spiel langweilt, kommt ein neues dazu.",
    journey: [
      { title: "Beitreten muss ganz einfach sein", description: "Die erste Regel: Niemand soll sich registrieren müssen. Dauert der Beitritt länger als zehn Sekunden, verliert die halbe Gruppe das Interesse. Also reichen ein Name und ein 4-stelliger Raumcode. Die Codes vermeiden Zeichen, die man leicht verwechselt, wie 0/O und 1/I. Genau das geht schief, wenn man einen Code bei schlechter Verbindung vorliest." },
      { title: "Alle auf demselben Stand", description: "Supabase Realtime macht die meiste Arbeit: Räume, Spieler, Runden und Antworten liegen in Postgres, und jeder Bildschirm folgt seinem Raum. Am meisten nachdenken musste ich über das Vertrauen. Die Punkte werden in einer Postgres-Funktion berechnet und nicht im Browser. Räume werden über die Funktion leave_room() beendet, damit zwei Personen, die gleichzeitig gehen, nicht beide denken, es sei noch jemand da." },
      { title: "Bisher zwei Spiele", description: "Zuerst kam Guess the Word, das die Buchstaben nach und nach zeigt, dann What Is the Object. Jedes Spiel ist ein eigener Ordner mit eigener Konfiguration und Wortliste. Für ein neues Spiel muss man also vor allem das Spiel schreiben und nicht die App umbauen." },
      { title: "Veröffentlichung", description: "Die App wird bei jedem Push auf main über GitHub Actions auf GitHub Pages veröffentlicht. Zwei Dinge brauchten Sorgfalt. Der Build braucht den richtigen Basispfad, weil eine Projektseite unter /repo-name/ liegt und nicht im Stammverzeichnis. Außerdem wird index.html nach 404.html kopiert, damit beim Neuladen eines Raums die App erscheint und nicht die 404-Seite von GitHub." },
    ],
  },
  "power-of-branding-event-technical-crew": {
    title: "Power Of Branding (2024) - Veranstaltungstechnik / AV-Support",
    description: "Technik- und AV-Support bei Live-Veranstaltungen: Tonaufbau, Projektoren und Tonsteuerung.",
    details: "2024 habe ich im Technik- und AV-Team von Power Of Branding gearbeitet. Ich habe beim Aufbau der Musik- und Veranstaltungstechnik geholfen: Laptops, Projektoren, Mikrofone und Tonanlagen. Während der Veranstaltungen habe ich den Ton abgemischt und mit EQ Three und EQ Eight verbessert. Ich habe auch beim Abbau geholfen und dafür gesorgt, dass die Technik die ganze Zeit lief.",
    tags: ["AV-Support", "Veranstaltungstechnik", "Live-Veranstaltungen", "Tontechnik", "Tonmischung", "Projektoren", "Mikrofone", "Bühnenaufbau", "Geräteverwaltung", "Technischer Support"],
    techStack: ["EQ Three", "EQ Eight", "Mischpulte", "Projektoren", "Mikrofone", "Tonanlagen", "Bühne und Kabel"],
  },
  "community-club-room-booking-management": {
    title: "Clubraum (Dez. 2023 - heute) - Buchungen und Ausstattung",
    description: "Buchungen des Clubraums, Aufbau der Technik und Pflege der Ausstattung, dazu Hilfe bei Veranstaltungen der Gemeinschaft.",
    details: "Seit Dezember 2023 bin ich für Buchungen und Ausstattung des Clubraums zuständig. Ich helfe beim Aufbau und Betrieb der Geräte: Mikrofone, Projektoren, Tonanlagen, Billardtische, Tischtennisplatten und Brettspiele. Ich pflege die Ausstattung und sorge dafür, dass die Räume ordentlich und bereit für Veranstaltungen sind. Außerdem helfe ich ehrenamtlich bei Veranstaltungen, bei der Organisation und bei Aktivitäten der Gemeinschaft.",
    tags: ["Buchungsverwaltung", "Verwaltung der Ausstattung", "Gemeinschaftsevents", "Veranstaltungshilfe", "Aufbau der Tonanlage", "Aufbau des Projektors", "Raumbetrieb", "Ehrenamt", "Gerätepflege", "Teamkoordination"],
    techStack: ["Tonanlagen", "Mikrofone", "Projektoren", "Raumverwaltung", "Inventar", "Veranstaltungsbetrieb"],
  },
};
