import type { ProjectTexts } from "../types";

export const projects: ProjectTexts = {
  "sd-chat": {
    description: "Turvallinen mobiiliviestisovellus: viestit ja liitteet ovat päästä päähän -salattuja, laitteet voi yhdistää pariksi ja avaimen varmuuskopion voi avata vain käyttäjä itse.",
    details: "SD Chat on Expolla tehty React Native -sovellus, jossa yksityisyys ja turvallisuus ovat etusijalla. Se on vain sisäisessä käytössä, noin 15 käyttäjällä. Kaikki viestit ovat päästä päähän -salattuja, joten vain lähettäjä ja vastaanottaja voivat lukea ne. Sovellus synkronoi tiedot reaaliajassa Supabasen avulla, joten viestit näkyvät heti kaikilla laitteilla. Expo Push Notifications ilmoittaa uusista viesteistä myös silloin, kun sovellus on taustalla.",
    story: "Kaikki alkoi, kun isäni yritti lähettää minulle kuvan passistaan Messengerissä. Hän julkaisi sen vahingossa julkisena Facebook-julkaisuna, jonka kaikki näkivät. Pelästyin, ja kesti melkein tunnin neuvoa häntä poistamaan se. Lisäksi yksityisyydestä ja tietoturvasta tiedetään Vietnamissa vielä vähän, varsinkin vanhemman sukupolven keskuudessa. Haluan tehdä sovelluksen, jota perheeni ja ystäväni voivat käyttää ilman huolta yksityisyydestään.",
    journey: [
      { title: "Salausprotokollat", description: "Minulla oli perustiedot salausprotokollista Haaga-Helian tietoturvakurssilta, jonka opettaja oli Tero Karvinen. Hänen sivustonsa: https://terokarvinen.com/. Sieltä tunsin symmetrisen ja epäsymmetrisen salauksen, avaintenvaihdon, tiivisteet sekä salaamisen ja salauksen purkamisen." },
      { title: "Teknologioiden valinta", description: "Valitsin sovellukseen Expon ja React Nativen, joilla voi tehdä sekä Android- että iOS-version. Tällä hetkellä saatavilla on vain Android. Taustapalvelu on Supabase: tietokanta, tallennustila kuville ja dokumenteille, reaaliaikaiset viestit ja Edge Functions push-ilmoituksia varten. Viestit salataan symmetrisellä salauksella. Teen salauksen JavaScriptin salauskirjastoilla: ChaCha20-Poly1305 salaukseen, X25519 avainpareihin, ECDH avaintenvaihtoon ja expo-secure-store turvalliseen tallennukseen puhelimessa." },
      { title: "Yhdestä laitteesta useaan: laitepari", description: "Sovellus suunniteltiin ensin yhdelle laitteelle. Usean laitteen tuki vaati avaintenhallinnan uusimista, koska yksityisen avaimen pitää päästä uuteen puhelimeen turvallisesti. Ensimmäinen ratkaisu oli laitteiden yhdistäminen pariksi. Alkuvaiheessa yksityinen avain oli suoraan QR-koodissa, mutta poistin sen. Nyt molemmat puhelimet vahvistavat 4-numeroisen koodin samassa huoneessa. Palvelin tarkistaa koodin ja lukitsee yhdistämisen toistuvien väärien yritysten jälkeen, ja avain siirretään salattuna vain kyseistä istuntoa varten." },
      { title: "Avaimen varmuuskopio", description: "Laiteparista ei ole apua, jos kaikki laitteet katoavat, joten tein toisen palautustavan. Avain lukitaan puhelimessa palautuslauseella, joka on eri kuin kirjautumissalasana. Vain salattu versio ladataan holviin, joka toimii Dockerissa kotona olevassa Raspberry Pi:ssä. Pi:hin pääsee vain Cloudflare Tunnelin kautta, joka on rajattu polkuun /backup/*, joten verkossani ei ole avoimia portteja. Holvi tarkistaa Supabasen kirjautumistunnisteen itse, joten se toimii, vaikka Supabase olisi poissa käytöstä. Se ei koskaan näe lausetta eikä avainta. Jos lause unohtuu, kukaan ei voi avata varmuuskopiota. Näin on tarkoitus." },
      { title: "Tietoturvan parantaminen", description: "Sitten etsin sovelluksesta heikkouksia ja korjasin ne yksi kerrallaan. Ylläpitäjän avain oli mukana aiemmissa versioissa, joista kuka tahansa olisi voinut kaivaa sen APK-tiedostosta, joten se poistettiin. Kuvat ja tiedostot salataan nyt ennen lähetystä ja tallennetaan satunnaisilla nimillä. Muiden käyttäjien julkiset avaimet tallennetaan ensimmäisellä kerralla, ja sovellus varoittaa ennen kuin se luottaa muuttuneeseen avaimeen. QR-koodista tai varmuuskopiosta saatua avainta verrataan tilin julkiseen avaimeen ennen tallennusta. Itse kirjoitettu avaimen johtaminen korvattiin HKDF-standardilla, ja vanhalla tavalla lukitut avaimet avautuvat yhä." },
      { title: "Testaus kuin oikea käyttäjä", description: "Jokaisella ominaisuudella on Maestro-testi: rekisteröityminen ja sähköpostin vahvistus, viestien, kuvien ja tiedostojen lähetys, edelleenlähetys, muokkaus, laiteparin koodin lukitus sekä avaimen varmuuskopiointi ja palautus. Testit ajetaan GitHub Actionsissa. Salauksen ja laiteparin Jest-yksikkötestit ajetaan ensin, joten rikkinäinen yksikkötesti pysäyttää ajon ennen 45 minuutin E2E-testejä." },
    ],
    architecture: {
      title: "Missä tiedot ovat",
      caption: "Sovellus salaa tekstit ja tiedostot ennen lähetystä. Supabase pyörittää chattia. Raspberry Pi säilyttää vain avaimen varmuuskopion. Tallennustilojen ja funktioiden nimet ovat keksittyjä.",
      alt: "Englanninkielinen arkkitehtuurikaavio: puhelinsovellus vaihtaa salattuja tiedostoja ja viestejä Supabasen kanssa ja varmuuskopioi lukitun identiteettiavaimen Raspberry Pi:hin. Koko tekstiversio on alla.",
      text: [
        { heading: "Sovellus (React Native + Expo, puhelimessa)", items: [
          "Välttämätön: yksityinen identiteettiavain puhelimen suojatussa tallennustilassa. Se avaa kaiken muun.",
          "Ei välttämätön: keskusteluavaimet (avataan uudelleen tietokannan kopioista), kirjautuminen (tallennetaan salattuna; kirjaudu uudelleen, jos se katoaa), keskustelulistan välimuisti (luodaan uudelleen, kun sovellus latautuu) sekä teeman, PIN-koodin ja sormenjäljen asetukset (asetetaan uudelleen uudessa puhelimessa).",
        ] },
        { heading: "Supabase (pilvi)", items: [
          "Tallennustila, välttämätön: keskustelujen kuvat ja tiedostot, molemmat salattuina. Ei välttämätön: profiilikuvat.",
          "Tietokanta, välttämätön: viestit (salattuna tekstinä), lukitut keskusteluavaimet (vain jäsenet voivat avata ne), tilit ja profiilit, keskustelut ja jäsenet, tiedostojen tiedot sekä avaimen varmuuskopion asetukset (tarvitaan Pi:n kopion avaamiseen).",
          "Tietokanta, ei välttämätön: reaktiot, ilmoitus- ja laiteluettelo sekä lyhytaikaiset laiteparipyynnöt.",
          "Käyttäjä pääsee vain omiin keskusteluihinsa. Palvelimella ei ole koskaan avattua keskusteluavainta tai identiteettiavainta.",
          "Edge Functions, jotka eivät tallenna mitään: ring-bell ilmoittaa vastaanottajalle, hand-over välittää lukitun avaimen uuteen laitteeseen ja say-goodbye poistaa tilin.",
        ] },
        { heading: "Raspberry Pi (paikallinen avainholvi, vapaaehtoinen käyttäjälle)", items: [
          "Pyynnöt kulkevat suojatun tunnelin (ainoa reitti sisään), liikennettä suodattavan yhdyskäytävän ja pyytäjän tarkistavan holvipalvelun kautta paikalliselle levylle.",
          "Välttämätön: lukittu identiteettiavain, jota Pi ei voi avata. Ei välttämätön: kirjautumistarkistuksen välimuisti, joka päivittyy itsestään.",
          "Uuden varmuuskopion voi tehdä millä tahansa puhelimella, jossa avain on vielä tallessa.",
        ] },
        { heading: "Miten osat liittyvät toisiinsa", items: [
          "Sovellus ja tallennustila: salattujen tiedostojen lähetys ja lataus.",
          "Sovellus ja tietokanta: salattujen viestien luku ja kirjoitus, päivitykset reaaliajassa.",
          "Sovelluksesta Edge Functions -funktioihin: funktion kutsu laiteparia tai tilin poistoa varten.",
          "Tietokannasta Edge Functions -funktioiden kautta sovellukseen: uusi viesti lähettää push-ilmoituksen puhelimeen.",
          "Sovellus ja Raspberry Pi: lukitun identiteettiavaimen varmuuskopiointi tai palautus.",
        ] },
        { heading: "Jos puhelin katoaa", items: [
          "Kirjaudu ensin sisään uudella puhelimella.",
          "Hae sitten identiteettiavain: yhdistä pariksi toisen laitteen kanssa tai hae varmuuskopio Pi:ltä ja anna palautuslause.",
          "Identiteettiavain avaa keskusteluavaimet, jotka avaavat viestit ja tiedostot.",
        ] },
      ],
    },
  },
  "accessibility-scan": {
    description: "Tarkista koko verkkosivuston saavutettavuus, SEO, suorituskyky ja hyvät käytännöt sivu kerrallaan.",
    details: "A11y Site Scanner tarkistaa koko verkkosivuston yhden osoitteen perusteella. Se käy sivuston läpi linkkien ja sivukartan avulla, noudattaa robots.txt-tiedostoa, käsittelee www-osoitetta ja pelkkää verkkotunnusta samana sivustona ja tarkistaa enintään 800 sivua. Voit valita, mitä tarkistetaan: saavutettavuus WCAG 2.0-, 2.1- ja 2.2-ohjeiden mukaan (tasot A ja AA) vakavuusarvioineen ja korjausohjeineen, yhdeksän SEO-tarkistusta sivua kohti (tila, otsikon ja metakuvauksen pituus, H1, canonical, lang, viewport, kuvien vaihtoehtoiset tekstit), suorituskykymittaukset ja Lighthouse-otokset Core Web Vitals -arvoista sekä Lighthousen hyvät käytännöt. Eteneminen näkyy reaaliajassa, ja tarkistuksen voi keskeyttää ja jatkaa. Tulossivu näyttää keskimääräiset pisteet luokittain, yleisimmät ongelmat vaikutuksen mukaan ja sivut, jotka vaativat korjausta. Haku, suodatus ja lajittelu toimivat tietokoneella ja mobiilissa. Tulokset näkee vain tilin omistaja, ja vieras voi tehdä yhden pienemmän tarkistuksen tunnissa.",
    architecture: {
      title: "Missä tiedot ovat",
      caption: "Käyttäjä aloittaa tarkistuksen selaimessa, Raspberry Pi tekee työn, ja lähes kaikki säilytettävä on yhdessä pilvitietokannassa. Yhtenäiset nuolet kuvaavat tietoja, katkoviivat ilmoituksia. Funktioiden, palveluiden, tiedostojen ja tietoryhmien nimet ovat keksittyjä.",
      alt: "Englanninkielinen arkkitehtuurikaavio: selaimen verkkosovellus on yhteydessä Netlifyyn ja Supabaseen, ja Raspberry Pi tekee tarkistuksen. Lähes kaikki välttämättömät tiedot ovat Supabasen tietokannassa. Koko tekstiversio on alla.",
      text: [
        { heading: "Käyttäjän selain (verkkosovellus)", items: [
          "Käyttäjä aloittaa tarkistuksen antamalla verkko-osoitteen. Tulokset ladataan katsottaessa, eikä niitä tallenneta tänne. Työ etenee taustalla.",
          "Välttämätön: vierastilan käyttöoikeus. Vieraan tulokset voi avata uudelleen vain samassa selaimessa.",
          "Ei välttämätön: jäsenen kirjautuminen (kirjaudu uudelleen), asetukset (väriteema ja sähköpostivalinta) sekä raporttien kopiot latauskansiossa (Excel, CSV ja Markdown) ja sähköpostissa (PDF, Excel ja Markdown).",
        ] },
        { heading: "Netlify (ajaa verkkosovellusta, ei säilytä käyttäjätietoja)", items: [
          "Funktiot: log-in hoitaa kirjautumisen sisään ja ulos, start-check lisää tarkistuksen jonoon ja make-report luo ladattavat raportit.",
          "Ei välttämätön: sovelluksen asetukset (rajat ja yhteydet, jotka voi syöttää uudelleen).",
        ] },
        { heading: "Supabase (päätallennuspaikka)", items: [
          "Tietokanta, välttämätön: jäsentilit, premium-lista (myönnetään käsin), tarkistushistoria, yksityiskohtaiset löydökset (ongelmat, pisteet ja tarkistukset) sekä omat merkinnät (väärät hälytykset, poikkeukset ja muistiinpanot).",
          "Tietokanta, ei välttämätön: työjono, yhteispisteet (voi laskea uudelleen löydöksistä) ja vieraiden rajoitin, joka jättää väliä vieraiden tarkistusten välille.",
          "Palvelut: tulosten käyttöoikeus näyttää vain käyttäjän omat tulokset, reaaliaikaiset päivitykset kertovat etenemisestä, ja kirjautumispalvelu tarkistaa kirjautumiset ja lähettää tilin sähköpostit.",
        ] },
        { heading: "Raspberry Pi (tekee tarkistuksen, ei säilytä mitään välttämätöntä)", items: [
          "Sivujen tarkistajat testaavat julkisia sivustoja ja luovat raportteja. Käyttöpaneeli näyttää kokonaismäärät vain omistajalle.",
          "Paikalliset tiedostot, ei mitään välttämätöntä: omistajan kirjautuminen (luodaan uudelleen yhdellä komennolla), Pi:n asetukset (voi syöttää uudelleen) ja toimintaloki, jonka vanhat merkinnät poistuvat itsestään.",
        ] },
        { heading: "Omistajan selain (käyttöpaneeli)", items: ["Ei välttämätön: omistajan kirjautuminen. Kirjaudu uudelleen, jos se katoaa."] },
        { heading: "Miten osat liittyvät toisiinsa", items: [
          "Käyttäjän selain ja Netlify, molempiin suuntiin: sivujen katselu, kirjautumiset, uudet tarkistukset ja lataukset.",
          "Netlify ja Supabase: kirjautumiset, uudet tarkistukset ja merkinnät menevät Supabaseen; tilit ja tulokset tulevat takaisin.",
          "Supabasesta käyttäjän selaimeen: omat tulokset, ilmoitukset etenemisestä sekä sähköpostit osoitteen vahvistamiseen ja salasanan vaihtoon.",
          "Supabase ja Raspberry Pi: työt, merkinnät ja käyttömäärät menevät Pi:hin; löydökset, pisteet ja eteneminen tulevat takaisin.",
          "Raspberry Pi:stä sähköpostipalvelun kautta käyttäjälle: viesti, kun raportti on valmis.",
          "Omistajan selain ja Raspberry Pi, molempiin suuntiin: omistajan kirjautuminen, käyttömäärät ja niiden lataukset.",
        ] },
      ],
    },
  },
  "accessibility-view": {
    description: "Figma-lisäosa, joka tarkistaa WCAG-kontrastin, simuloi värisokeutta ja luo väripaletteja tekoälyn avulla.",
    details: "Accessibility View on Figma-lisäosa, joka auttaa suunnittelijoita tekemään saavutettavampia suunnitelmia. Se tarkistaa värikontrastin WCAG-ohjeiden mukaan, simuloi erilaisia värisokeuden muotoja ja luo tekoälyn avulla väripaletteja, jotka täyttävät saavutettavuusvaatimukset. Lisäosa tutkii suunnitelman osia reaaliajassa Figman rajapinnan kautta ja antaa käytännöllisiä parannusehdotuksia. Näin lopputulosta voi käyttää useampi, myös näkövammaiset.",
    liveLabel: "Hae lisäosa",
    story: "Kun työskentelin laadunvarmistuksessa, yksi tehtävä meni päällekkäin muiden töideni kanssa. Se oli helppo, ja sen olisi voinut hoitaa jo suunnitteluvaiheessa eikä vasta kehityksessä. Siksi päätin tehdä työkalun suunnittelijoiden avuksi.",
    journey: [
      { title: "Idea", description: "Idea syntyi tarpeesta tehdä saavutettavuuden tarkistamisesta helpompaa suunnittelutyössämme." },
      { title: "Kehitys", description: "Aloitin opettelemalla Figman lisäosarajapinnan ja pystyttämällä kehitysympäristön. Ratkaisuista ei tarvinnut huolehtia paljon, koska valmiita löytyy verkosta, etenkin Stack Overflow'sta. Tein ominaisuudet yksi kerrallaan: ensin kontrastin tarkistuksen, sitten värisokeuden simuloinnin ja lopuksi väripaletit tekoälyn avulla." },
    ],
  },
  "playwright-showcase": {
    description: "Pieni testikokoelma, jossa on E2E-testejä verkkosovelluksille, MFA-kirjautumiselle ja saavutettavuudelle.",
    details: "Playwright Showcase on kokoelma Playwrightilla tehtyjä E2E-testejä, jotka näyttävät hyviä tapoja testata verkkosovelluksia. Mukana on testejä tavallisille käyttöpoluille, monivaiheiselle tunnistautumiselle (MFA) ja saavutettavuudelle Axen avulla. Testit ovat lyhyitä mutta kattavia, ja ne näyttävät, miten tehdään luotettavia ja helposti ylläpidettäviä testejä. Projekti on malliksi kehittäjille, jotka haluavat verkkosovelluksiinsa kunnon testit.",
  },
  "financial-management": {
    description: "Kuittien skannaus ja kulujen seuranta: OCR, Firebase ja kaaviot kulutuksesta.",
    details: "Financial Management on React Native -sovellus, jolla voi seurata kuluja skannaamalla kuitteja. Tesseract OCR lukee tekstin kuitin kuvasta, joten kuluja ei tarvitse kirjoittaa käsin. Tiedot tallennetaan ja synkronoidaan reaaliajassa Firebase Realtime Databaseen, joten ne ovat käytettävissä kaikilla laitteilla. Victory Chartsin interaktiiviset kaaviot näyttävät, mihin raha kuluu. Projektissa yhdistyvät mobiilikehitys, OCR, pilvitietokanta ja tiedon visualisointi.",
  },
  timewasting: {
    description: "Selaimessa toimiva seurapelisovellus kaveriporukalleni. Jaa 4-merkkinen huonekoodi, kaikki liittyvät puhelimellaan ja pisteet päivittyvät heti.",
    details: "Time Wasting (repossa ”Game Night”) on puhelimelle suunniteltu moninpelisovellus, jonka teimme ystävieni kanssa itsellemme. Kirjoitat nimesi, valitset pelin ja luot huoneen tai liityt huoneeseen 4-merkkisellä koodilla. Tilejä tai asennusta ei tarvita, vain linkki ryhmächatissa. Supabase hoitaa huoneet, pelaajat, kierrokset ja vastaukset. Realtime lähettää jokaisen liittymisen, arvauksen ja pistemuutoksen kaikkien puhelimiin yhtä aikaa. Pisteet lasketaan Postgres-funktioissa eikä selaimessa, joten kukaan ei voi huijata. Funktio leave_room() poistaa huoneet yhdessä vaiheessa, joten tyhjä huone ei jää jäljelle, vaikka kaksi pelaajaa poistuisi yhtä aikaa. Sovellus julkaistaan GitHub Pagesissa aina, kun main-haaraan pusketaan.",
    liveLabel: "Pelaa peliä",
    story: "Ystäväni ja minä asumme nykyään eri paikoissa, ja jokainen tapaaminen päättyi samalla tavalla: olimme samassa huoneessa tai puhelussa ja selasimme hiljaa omia puhelimiamme. Emme etsineet sovellusta, josta kaikki pitäisivät, vaan aloimme tehdä pelejä, joita halusimme pelata. Joku laittaa 4-merkkisen koodin ryhmächattiin, kaikki liittyvät omalla puhelimellaan, ja siinä kaikki. Nimi kertoo suoraan, mihin sovellus on tarkoitettu. Kun kyllästymme peliin, lisäämme uuden.",
    journey: [
      { title: "Liittymisen pitää olla helppoa", description: "Ensimmäinen sääntö oli, että kenenkään ei tarvitse rekisteröityä. Jos liittyminen kestää yli kymmenen sekuntia, puolet porukasta menettää kiinnostuksensa. Siksi riittää nimi ja 4-merkkinen huonekoodi. Koodeissa ei ole helposti sekoittuvia merkkejä, kuten 0/O ja 1/I, koska ne menevät helposti väärin, kun koodia luetaan ääneen huonolla yhteydellä." },
      { title: "Kaikki näkevät saman", description: "Supabase Realtime tekee suurimman työn: huoneet, pelaajat, kierrokset ja vastaukset ovat Postgresissa, ja jokaisen näyttö seuraa omaa huonettaan. Eniten piti miettiä luottamusta. Pisteet lasketaan Postgres-funktiossa eikä selaimessa, ja huoneet poistetaan leave_room()-funktiolla, joten kaksi yhtä aikaa poistuvaa eivät molemmat luule, että joku on vielä paikalla." },
      { title: "Tähän mennessä kaksi peliä", description: "Ensin tuli Guess the Word, joka paljastaa kirjaimia vähitellen, ja sitten What Is the Object. Jokainen peli on oma kansionsa, jossa on omat asetukset ja sanalista. Uuden pelin lisääminen on siis lähinnä itse pelin kirjoittamista." },
      { title: "Julkaisu", description: "Sovellus julkaistaan GitHub Pagesissa GitHub Actionsin kautta aina, kun main-haaraan pusketaan. Kaksi asiaa vaati huolellisuutta. Peruspolun pitää olla oikein, koska projektisivu on osoitteessa /repo-name/ eikä juuressa. Lisäksi index.html kopioidaan 404.html-tiedostoksi, jotta huoneen sivun päivitys avaa sovelluksen eikä GitHubin 404-sivua." },
    ],
  },
  "power-of-branding-event-technical-crew": {
    title: "Power Of Branding (2024) - Tapahtumatekniikka / AV-tuki",
    description: "Tekninen tuki ja AV-tuki livetapahtumissa: äänentoiston pystytys, projektorit ja äänen hallinta.",
    details: "Työskentelin Power Of Brandingin tapahtumatekniikan ja AV-tuen tiimissä vuonna 2024. Autoin pystyttämään musiikki- ja tapahtumalaitteita: kannettavia tietokoneita, projektoreita, mikrofoneja ja äänentoistoa. Tapahtumien aikana säädin äänen tasapainoa ja paransin ääntä EQ Three- ja EQ Eight -taajuuskorjaimilla. Autoin myös purkamaan laitteet ja pitämään tekniikan toiminnassa koko tapahtuman ajan.",
    tags: ["AV-tuki", "Tapahtumatekniikka", "Livetapahtumat", "Äänitekniikka", "Äänen tasapainotus", "Projektorit", "Mikrofonit", "Lavan pystytys", "Laitteiden hallinta", "Tekninen tuki"],
    techStack: ["EQ Three", "EQ Eight", "Äänimikserit", "Projektorit", "Mikrofonit", "Äänentoisto", "Lavan ja kaapelien hallinta"],
  },
  "community-club-room-booking-management": {
    title: "Kerhohuone (12/2023 - nykyhetki) - Varaukset ja välineet",
    description: "Hoidin kerhohuoneen varauksia, tapahtumalaitteita ja välineiden huoltoa sekä autoin yhteisön tapahtumissa.",
    details: "Olen vastannut yhteisen kerhohuoneen varauksista ja välineistä joulukuusta 2023 lähtien. Autan tapahtumalaitteiden pystytyksessä ja käytössä: mikrofonit, projektorit, äänentoisto, biljardipöydät, pingispöydät ja lautapelit. Huollan välineitä ja huolehdin, että tilat ovat järjestyksessä ja valmiina tapahtumiin. Olen myös vapaaehtoisena tapahtumissa ja autan järjestelyissä ja yhteisön toiminnassa.",
    tags: ["Varausten hallinta", "Välineiden hallinta", "Yhteisön tapahtumat", "Tapahtumatuki", "Äänentoiston pystytys", "Projektorin pystytys", "Tilojen hoito", "Vapaaehtoistyö", "Laitteiden huolto", "Tiimin koordinointi"],
    techStack: ["Äänentoisto", "Mikrofonit", "Projektorit", "Tilojen hallinta", "Välineiden seuranta", "Tapahtumien hoito"],
  },
};
