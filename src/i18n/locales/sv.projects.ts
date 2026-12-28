import type { ProjectTexts } from "../types";

export const projects: ProjectTexts = {
  "sd-chat": {
    description: "En säker chattapp för mobilen med totalsträckskryptering av meddelanden och bilagor, parkoppling av enheter och säkerhetskopiering av nycklar som bara användaren kan öppna.",
    details: "SD Chat är en React Native-app byggd med Expo. Den sätter integritet och säkerhet först och används bara internt, av cirka 15 personer. Alla meddelanden är totalsträckskrypterade, så bara avsändaren och mottagaren kan läsa dem. Appen använder Supabase för att synka data i realtid, så meddelanden kommer fram direkt på alla enheter. Expo Push Notifications meddelar användaren om nya meddelanden även när appen ligger i bakgrunden.",
    story: "Det började när min pappa skulle skicka mig ett foto av sitt pass via Messenger. Av misstag lade han ut det som ett offentligt inlägg på Facebook, så att alla kunde se det. Jag blev rädd, och det tog nästan en timme att förklara för honom hur han skulle ta bort det. Dessutom är kunskapen om integritet och säkerhet fortfarande låg i Vietnam, särskilt bland äldre. Jag vill bygga en app som min familj och mina vänner kan använda utan att oroa sig för sin integritet.",
    journey: [
      { title: "Kryptografiska protokoll", description: "Jag hade grundläggande kunskaper om kryptografiska protokoll från en säkerhetskurs på Haaga-Helia med läraren Tero Karvinen. Hans webbplats: https://terokarvinen.com/. Därifrån kände jag till symmetrisk och asymmetrisk kryptering, nyckelutbyte, hashning samt kryptering och dekryptering." },
      { title: "Val av teknik", description: "För appen valde jag Expo och React Native, som fungerar för både Android och iOS. Just nu finns bara Android-versionen. Backend är Supabase: databas, lagring av bilder och dokument, realtid för att skicka och ta emot meddelanden och Edge Functions för pushnotiser. Meddelanden krypteras med symmetrisk kryptering. Jag bygger krypteringen med kryptobibliotek i JavaScript: ChaCha20-Poly1305 för kryptering, X25519 för nyckelpar, ECDH för nyckelutbyte och expo-secure-store för säker lagring på telefonen." },
      { title: "Från en enhet till flera: parkoppling", description: "Appen var först gjord för en enda enhet. För att stödja flera behövde jag göra om nyckelhanteringen, eftersom den privata nyckeln måste nå den nya telefonen på ett säkert sätt. Den första lösningen var parkoppling. I tidiga versioner låg den privata nyckeln direkt i en QR-kod, men det tog jag bort. Nu bekräftar båda telefonerna en fyrsiffrig kod i samma rum. Servern kontrollerar koden och spärrar efter flera felaktiga försök, och nyckeln skickas krypterad för just den sessionen." },
      { title: "Säkerhetskopia av nyckeln", description: "Parkoppling hjälper inte om alla enheter är borta, så jag byggde ett andra sätt att återställa nyckeln. Nyckeln låses på telefonen med en återställningsfras som är skild från lösenordet. Bara den krypterade versionen laddas upp till ett valv som körs i Docker på en Raspberry Pi hemma. Den nås bara via en Cloudflare Tunnel som är begränsad till /backup/*, så ingen port är öppen i mitt nätverk. Valvet kontrollerar själv inloggningstoken från Supabase och fungerar därför även om Supabase ligger nere. Det ser aldrig frasen eller nyckeln. Om frasen glöms bort kan ingen öppna kopian, och det är meningen." },
      { title: "Bättre säkerhet", description: "Sedan letade jag efter svagheter i appen och åtgärdade dem en i taget. Admin-nyckeln låg med i tidigare versioner, där vem som helst kunde ta ut den ur APK-filen, så den togs bort. Bilder och filer krypteras nu före uppladdning och sparas med slumpade namn. Andra användares publika nycklar sparas vid första kontakten, och appen varnar innan den litar på en nyckel som har ändrats. Nycklar från en QR-kod eller säkerhetskopia jämförs med kontots publika nyckel innan de sparas. En egenskriven nyckelhärledning ersattes med standarden HKDF, och nycklar som låsts på det gamla sättet går fortfarande att öppna." },
      { title: "Testning som en riktig användare", description: "Varje funktion har ett Maestro-test: registrering och e-postbekräftelse, skicka meddelanden, bilder och filer, vidarebefordra, redigera, spärr vid fel parkopplingskod samt säkerhetskopiera och återställa en nyckel. Testerna körs i GitHub Actions. Jest-enhetstester för kryptering och parkoppling körs först, så ett trasigt enhetstest stoppar bygget innan den 45 minuter långa E2E-körningen startar." },
    ],
    architecture: {
      title: "Var data finns",
      caption: "Appen krypterar text och filer före uppladdning. Supabase driver chatten. Raspberry Pi sparar bara säkerhetskopian av nyckeln. Namnen på lagringsytor och funktioner är påhittade.",
      alt: "Arkitekturdiagram på engelska: telefonappen utbyter krypterade filer och meddelanden med Supabase och säkerhetskopierar en låst identitetsnyckel till en Raspberry Pi. Fullständig textversion finns nedan.",
      text: [
        { heading: "App (React Native + Expo, på telefonen)", items: [
          "Nödvändigt: den privata identitetsnyckeln, i telefonens säkra lagring. Den öppnar allt annat.",
          "Inte nödvändigt: konversationsnycklar (låses upp igen från kopiorna i databasen), inloggning (sparas krypterat; logga in igen om den försvinner), cache för chattlistan (byggs upp igen när appen laddas) samt inställningar för tema, PIN och fingeravtryck (ställs in igen på en ny telefon).",
        ] },
        { heading: "Supabase (moln)", items: [
          "Lagring, nödvändigt: bilder och filer från chatten, båda krypterade. Inte nödvändigt: profilbilder.",
          "Databas, nödvändigt: meddelanden (krypterad text), låsta konversationsnycklar (bara medlemmar kan låsa upp dem), konton och profiler, konversationer och medlemmar, filuppgifter samt inställningar för nyckelkopian (behövs för att öppna kopian på Pi).",
          "Databas, inte nödvändigt: reaktioner, lista över notiser och enheter samt kortlivade parkopplingsförfrågningar.",
          "Varje användare kommer bara åt sina egna chattar. Servern har aldrig en upplåst konversationsnyckel eller identitetsnyckel.",
          "Edge Functions, som inte sparar något: ring-bell meddelar mottagaren, hand-over skickar en låst nyckel till en ny enhet och say-goodbye tar bort kontot.",
        ] },
        { heading: "Raspberry Pi (lokalt nyckelvalv, valfritt för varje användare)", items: [
          "Förfrågningar går genom en säker tunnel (enda vägen in), en gateway som filtrerar trafiken och en valvtjänst som kontrollerar vem som frågar. Därefter når de den lokala disken.",
          "Nödvändigt: den låsta identitetsnyckeln, som Pi inte kan öppna. Inte nödvändigt: cache för inloggningskontroll, som uppdateras automatiskt.",
          "Användaren kan göra en ny säkerhetskopia från en telefon som fortfarande har nyckeln.",
        ] },
        { heading: "Så hänger delarna ihop", items: [
          "App och lagring: laddar upp och ner krypterade filer.",
          "App och databas: läser och skriver krypterade meddelanden, med uppdateringar i realtid.",
          "App till Edge Functions: anropar en funktion för parkoppling eller borttagning av konto.",
          "Databas till Edge Functions till app: ett nytt meddelande skickar en pushnotis till telefonen.",
          "App och Raspberry Pi: säkerhetskopierar eller återställer den låsta identitetsnyckeln.",
        ] },
        { heading: "Om telefonen försvinner", items: [
          "Logga först in på en ny telefon.",
          "Hämta sedan identitetsnyckeln: parkoppla med en annan enhet, eller hämta kopian från Pi och ange återställningsfrasen.",
          "Identitetsnyckeln låser upp konversationsnycklarna, som öppnar meddelanden och filer.",
        ] },
      ],
    },
  },
  "accessibility-scan": {
    description: "Granska en hel webbplats, sida för sida, för problem med tillgänglighet, SEO, prestanda och god praxis.",
    details: "A11y Site Scanner granskar en hel webbplats utifrån en enda adress. Verktyget följer länkar och webbplatskartan, respekterar robots.txt, räknar www och domänen utan www som samma webbplats och kontrollerar upp till 800 sidor. Du väljer vad som ska granskas: tillgänglighet enligt WCAG 2.0, 2.1 och 2.2 (nivå A och AA) med allvarlighetsgrad och hjälp att åtgärda, nio SEO-kontroller per sida (status, längd på titel och metabeskrivning, H1, canonical, lang, viewport, alt-text), prestandamått med Lighthouse-stickprov för Core Web Vitals samt god praxis enligt Lighthouse. Förloppet visas i realtid, och en granskning kan pausas och återupptas. Resultatsidan visar snittpoäng per kategori, de vanligaste problemen efter hur allvarliga de är och vilka sidor som behöver åtgärdas. Den har sökning, filter och sortering på både dator och mobil. Bara kontots ägare ser resultaten. Gäster kan göra en mindre granskning per timme.",
    architecture: {
      title: "Var data finns",
      caption: "Användaren startar en granskning i webbläsaren, en Raspberry Pi gör jobbet och nästan allt som är värt att spara finns i en molndatabas. Heldragna pilar visar data, streckade pilar visar notiser. Namnen på funktioner, tjänster, filer och datagrupper är påhittade.",
      alt: "Arkitekturdiagram på engelska: webbappen i webbläsaren pratar med Netlify och Supabase, och en Raspberry Pi gör granskningen. Nästan all nödvändig data finns i Supabase-databasen. Fullständig textversion finns nedan.",
      text: [
        { heading: "Användarens webbläsare (webbapp)", items: [
          "Användaren anger en webbadress för att starta en granskning. Resultaten laddas när de visas och sparas inte här. Arbetet pågår i bakgrunden.",
          "Nödvändigt: åtkomst i gästläge. En gästs resultat kan bara öppnas igen i samma webbläsare.",
          "Inte nödvändigt: medlemmens inloggning (logga in igen), inställningar (färgtema och val för e-post) samt kopior av rapporter i mappen för hämtade filer (Excel, CSV och Markdown) och i e-posten (PDF, Excel och Markdown).",
        ] },
        { heading: "Netlify (kör webbappen, sparar ingen användardata)", items: [
          "Funktioner: log-in loggar in och ut, start-check lägger en granskning i kön och make-report skapar rapporter för nedladdning.",
          "Inte nödvändigt: appinställningar (gränser och anslutningar, som kan anges igen).",
        ] },
        { heading: "Supabase (huvudlagring)", items: [
          "Databas, nödvändigt: medlemskonton, premiumlistan (tilldelas manuellt), granskningshistorik, detaljerade resultat (problem, poäng och kontroller) samt egna markeringar (falska larm, undantag och anteckningar).",
          "Databas, inte nödvändigt: jobbkön, poängsummor (kan räknas ut igen från resultaten) och gästbegränsningen, som ser till att det går tid mellan gästers granskningar.",
          "Tjänster: resultatåtkomsten visar bara användarens egna resultat, realtidsuppdateringar visar förloppet och inloggningstjänsten kontrollerar inloggningar och skickar kontomejl.",
        ] },
        { heading: "Raspberry Pi (gör granskningen, sparar inget nödvändigt)", items: [
          "Sidgranskarna testar offentliga webbplatser och skapar rapporter. Användningspanelen visar totalsiffror, bara för ägaren.",
          "Lokala filer, inget nödvändigt: ägarens inloggning (skapas igen med ett kommando), Pi-inställningar (kan anges igen) och en aktivitetslogg där gamla poster rensas automatiskt.",
        ] },
        { heading: "Ägarens webbläsare (användningspanel)", items: ["Inte nödvändigt: ägarens inloggning. Logga in igen om den försvinner."] },
        { heading: "Så hänger delarna ihop", items: [
          "Användarens webbläsare och Netlify, båda riktningarna: sidvisningar, inloggningar, nya granskningar och nedladdningar.",
          "Netlify och Supabase: inloggningar, nya granskningar och markeringar går till Supabase, konton och resultat kommer tillbaka.",
          "Supabase till användarens webbläsare: egna resultat, notiser om förloppet samt mejl för att bekräfta adressen och återställa lösenordet.",
          "Supabase och Raspberry Pi: jobb, markeringar och användningssiffror går till Pi, resultat, poäng och förlopp kommer tillbaka.",
          "Raspberry Pi till e-posttjänsten till användaren: mejl när rapporten är klar.",
          "Ägarens webbläsare och Raspberry Pi, båda riktningarna: ägarens inloggning, användningssiffror och nedladdningar.",
        ] },
      ],
    },
  },
  "accessibility-view": {
    description: "Ett Figma-tillägg som kontrollerar kontrast enligt WCAG, simulerar färgblindhet och skapar färgpaletter med hjälp av AI.",
    details: "Accessibility View är ett Figma-tillägg som hjälper designer att göra mer tillgänglig design. Det kontrollerar färgkontrast enligt WCAG, simulerar olika typer av färgblindhet och skapar färgpaletter med AI som uppfyller kraven på tillgänglighet. Tillägget använder Figmas API för att granska designen i realtid och ger konkreta förslag på förbättringar. Då kan fler använda resultatet, även personer med nedsatt syn.",
    liveLabel: "Hämta tillägget",
    story: "När jag arbetade som QA fanns det en uppgift som överlappade med mina andra uppgifter. Den var enkel och kunde lösas tidigt, i designfasen i stället för under utvecklingen. Därför byggde jag ett verktyg som hjälper designer.",
    journey: [
      { title: "Idén", description: "Idén kom från behovet av att göra tillgänglighetskontrollen enklare i vårt designarbete." },
      { title: "Utveckling", description: "Jag började med att lära mig Figmas API för tillägg och satte upp en utvecklingsmiljö. Lösningarna var inget stort problem, eftersom det redan finns många på nätet, särskilt på Stack Overflow. Jag byggde en funktion i taget: först kontroll av färgkontrast, sedan simulering av färgblindhet och sist färgpaletter med AI." },
    ],
  },
  "playwright-showcase": {
    description: "En liten testsvit som visar E2E-tester för webbappar, inloggning med MFA och tillgänglighetskontroller.",
    details: "Playwright Showcase är en samling E2E-tester byggda med Playwright som visar bra sätt att testa webbappar. Här finns tester för vanliga användarflöden, flerfaktorsautentisering (MFA) och tillgänglighetskontroller med Axe. Testerna är korta men täcker det viktiga och visar hur man skriver tester som är pålitliga och lätta att underhålla. Projektet är en referens för utvecklare som vill ha bra tester i sina webbappar.",
  },
  "financial-management": {
    description: "En app som skannar kvitton och håller koll på utgifter med OCR, Firebase och diagram.",
    details: "Financial Management är en React Native-app som hjälper användaren att följa sina utgifter genom att skanna kvitton. Tesseract OCR läser texten på kvittobilden, så utgiften inte behöver skrivas in för hand. Data sparas och synkas i realtid med Firebase Realtime Database och finns på alla enheter. Interaktiva diagram från Victory Charts visar vad pengarna går till. Projektet kombinerar mobilutveckling, OCR, molndatabas och datavisualisering.",
  },
  timewasting: {
    description: "En partyspelsapp i webbläsaren för mitt kompisgäng. Dela en rumskod med 4 tecken, alla går med från sin telefon och poängen uppdateras direkt.",
    details: "Time Wasting (”Game Night” i repot) är en app med flerspelarspel, gjord för mobilen, som jag och mina vänner byggde åt oss själva. Du skriver ditt namn, väljer ett spel och skapar ett rum eller går med i ett med en kod på 4 tecken. Inga konton och ingen installation, bara en länk i gruppchatten. Supabase hanterar rum, spelare, rundor och svar. Realtime skickar varje ny spelare, gissning och poängändring till allas telefoner samtidigt. Poängen räknas ut i Postgres-funktioner och inte i webbläsaren, så ingen kan fuska. Funktionen leave_room() städar bort rum i ett enda steg, så att ett tomt rum inte blir kvar om två personer lämnar samtidigt. Appen publiceras på GitHub Pages vid varje push till main.",
    liveLabel: "Spela spelet",
    story: "Mina vänner och jag bor på olika ställen nu, och varje träff slutade likadant: alla i samma rum, eller i samma samtal, tysta med sin egen telefon. I stället för att leta efter en app som alla gillade började vi göra spelen vi ville spela. Någon skickar en kod med 4 tecken i gruppchatten, alla går med från sin telefon, och det är allt. Namnet säger ärligt vad appen är till för. När vi tröttnar på ett spel lägger vi till ett nytt.",
    journey: [
      { title: "Det ska vara lätt att gå med", description: "Första regeln var att ingen ska behöva registrera sig. Tar det mer än tio sekunder att gå med tappar halva gruppen intresset. Därför räcker det med ett namn och en rumskod på 4 tecken. Koderna undviker tecken som är lätta att blanda ihop, som 0/O och 1/I, eftersom det lätt blir fel när man läser upp en kod över en dålig uppkoppling." },
      { title: "Alla ser samma sak", description: "Supabase Realtime gör det mesta: rum, spelare, rundor och svar finns i Postgres, och varje skärm följer sitt rum. Det svåraste var tilliten. Poängen räknas ut i en Postgres-funktion och inte i webbläsaren, och rum tas bort med funktionen leave_room(), så att två personer som lämnar samtidigt inte båda tror att någon är kvar." },
      { title: "Två spel hittills", description: "Guess the Word kom först och visar bokstäverna lite i taget. Sedan kom What Is the Object. Varje spel är en egen mapp med egna inställningar och en egen ordlista, så för att lägga till nästa spel behöver man mest skriva själva spelet." },
      { title: "Publicering", description: "Appen publiceras på GitHub Pages via GitHub Actions vid varje push till main. Två saker krävde omsorg. Bygget måste ha rätt bassökväg, eftersom projektsidan ligger under /repo-name/ och inte i roten. Dessutom kopieras index.html till 404.html, så att appen visas i stället för GitHubs 404-sida när man laddar om ett rum." },
    ],
  },
  "power-of-branding-event-technical-crew": {
    title: "Power Of Branding (2024) - Eventtekniker / ljud- och bildsupport",
    description: "Teknisk support för ljud och bild vid liveevent: ljuduppsättning, projektorer och ljudstyrning.",
    details: "Jag arbetade i teknikteamet med ljud- och bildsupport för Power Of Branding 2024. Jag hjälpte till att sätta upp musik- och eventutrustning: datorer, projektorer, mikrofoner och ljudsystem. Under eventen balanserade jag ljudet och använde EQ Three och EQ Eight för att förbättra det. Jag hjälpte också till att plocka ner utrustningen och att få tekniken att fungera under hela eventet.",
    tags: ["Ljud- och bildsupport", "Eventteknik", "Liveevent", "Ljudteknik", "Ljudbalansering", "Projektorer", "Mikrofoner", "Scenbygge", "Utrustning", "Teknisk support"],
    techStack: ["EQ Three", "EQ Eight", "Ljudmixrar", "Projektorer", "Mikrofoner", "Ljudsystem", "Scen- och kabelhantering"],
  },
  "community-club-room-booking-management": {
    title: "Klubbrum (dec. 2023 - nu) - Bokningar och utrustning",
    description: "Skötte bokningar av klubbrummet, eventutrustning och underhåll, och hjälpte till vid föreningens aktiviteter.",
    details: "Sedan december 2023 ansvarar jag för bokningar och utrustning i det gemensamma klubbrummet. Jag hjälper till att sätta upp och sköta mikrofoner, projektorer, ljudsystem, biljardbord, pingisbord och brädspel. Jag underhåller utrustningen och ser till att lokalen är i ordning inför event. Jag är också volontär vid event och hjälper till med samordning och aktiviteter.",
    tags: ["Bokningar", "Utrustningsansvar", "Föreningsevent", "Eventsupport", "Ljuduppsättning", "Projektoruppsättning", "Lokaldrift", "Volontärarbete", "Underhåll", "Samordning"],
    techStack: ["Ljudsystem", "Mikrofoner", "Projektorer", "Lokalansvar", "Inventarier", "Eventdrift"],
  },
};
