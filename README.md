# Rixobyte — vernieuwde website

## Bekijken

Pak het ZIP-bestand volledig uit en open `index.html` in je browser.
Je hoeft niets te installeren. De website bestaat uit HTML, CSS en JavaScript.

## Wat is vernieuwd?

- Een compleet nieuw ontwerp met rustige kleuren, duidelijke typografie en grote projectbeelden.
- Vijf zichtbare projecten: Aripa Autosleepdienst, Rijschool Arend, TheMotorsportEditor, Glansora en Akaareno.
- Een vernieuwde homepage en pagina over Raman/Rixobyte.
- Duidelijke diensten, werkwijze, veelgestelde vragen en contactmogelijkheden.
- Volledige Nederlandse en Engelse teksten, inclusief labels, foutmeldingen en paginatitels.
- Een mobiel menu met toetsenbordbediening en ondersteuning voor Escape.
- Een contactformulier met veldcontrole, verzendstatus, een time-out en een e-mailalternatief.
- Je tekst blijft staan als het verzenden mislukt. Dubbele verzending tijdens een lopende aanvraag wordt tegengehouden.
- Afbeeldingen in WebP met verschillende resoluties en lokaal opgeslagen lettertypen.
- Zichtbare inhoud en bruikbare navigatie als JavaScript is uitgeschakeld of niet laadt.
- Geen verplichte laadanimatie, 3D-bibliotheek, bewegende muiscursor of tekstvervormingen.

## Online zetten

Upload alle bestanden samen naar de map van je website op je bestaande hosting.
`index.html`, de afbeeldingen en de lettertypen staan direct naast elkaar in dezelfde map.
Neem ook `translations.js`, `script.js`, `styles.css`, `info.html` en `favicon.png` mee.
Er is geen bouwstap nodig. `_headers` bevat de bestaande headers voor hosting die dit bestand ondersteunt.

## Het contactformulier

De bestaande Web3Forms-koppeling en publieke toegangssleutel zijn behouden.
Het contactadres blijft `mrr.zakelijk@gmail.com`.
De ontvanger van het formulier wordt door de Web3Forms-accountinstellingen bepaald.

Veldcontrole, gesimuleerde succesvolle verzending, providerfouten, ongeldige reacties,
time-outs en de e-mailuitwijkmogelijkheid zijn getest zonder echte berichten te versturen.
Daadwerkelijke bezorging in je mailbox is daarom niet bevestigd. Controleer na het
uploaden één echte aanvraag en zo nodig ook je spammap/Web3Forms-instellingen.

## Inhoud aanpassen

- `index.html`: homepage en links naar de projecten.
- `info.html`: informatie over Rixobyte en het gebruik van formuliergegevens.
- `translations.js`: alle Nederlandse en Engelse teksten.
- `styles.css`: kleuren, typografie en indeling.
- `script.js`: taalkeuze, navigatie en formuliergedrag.
- Afbeeldingen en lettertypen: bestanden in de hoofdmap.

Pas bij een tekstwijziging zowel de standaardtekst in de HTML als de bijbehorende
Nederlandse en Engelse tekst in `translations.js` aan. Bewaar de originele
projectbestanden als je later nieuwe screenshots wilt toevoegen.

## Controle

Gecontroleerd in Chromium op 320, 390, 600, 601, 768, 1024, 1440 en 1920 pixels breed,
voor beide pagina’s en beide talen. Geen horizontale overflow, ontbrekende lokale
bestanden of JavaScript-fouten gevonden. Ook taalopslag, geblokkeerde browseropslag,
menu, FAQ, formulier en de versie zonder JavaScript zijn gecontroleerd.
De desktop-, tablet- en mobiele indeling zijn visueel bekeken.

## Beeld en lettertype

Het Rixobyte-logo en de drie bestaande projectscreenshots komen uit het aangeleverde bestand.
De Aripa-projectfoto en het Aripa-logo komen van de door jou opgegeven website:

- https://www.aripa.nl/wp-content/uploads/photo-gallery/imported_from_media_libray/WhatsApp-Image-2021-10-30-at-16.57.47.jpeg
- https://www.aripa.nl/wp-content/uploads/2021/01/Aripa-Sleepdienst-Logo-300x300.png

De foto bij Aripa is een projectbeeld, geen screenshot van de website.
Manrope is lokaal opgenomen onder de SIL Open Font License; zie `Manrope-LICENSE.txt`.

## Rixo projectkennis
De chat gebruikt de actuele projectkaarten op de homepage, aangevuld met gecontroleerde projectbeschrijvingen in rixobyte-chat.js. Algemene vragen over de lijst, aantallen en de nieuwste bekende toevoeging krijgen lokaal een antwoord. Andere projectvragen sturen de openbare projectcontext mee naar de bestaande AI-API. Nieuwe kaarten verschijnen automatisch in de kennislijst; wanneer meerdere nieuwe kaarten worden aangetroffen, wordt niet gegokt welke het nieuwste is. De externe AI-backend is niet gewijzigd.
