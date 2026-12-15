# Dashboard Deelmobiliteit app Releases

## Release 2026-12-15

**Aanbieders**

- 🪄 SnappCar heeft een eigen naam, kleur en link naar de website

## Release 2026-12-09

**Statistiek: Beleidsinfo (beta)**

- ✨ Beleidsinfo (beta) staat nu in het menu onder Statistiek, direct onder Beleidsinfo
- ✨ De periode loopt tot en met gisteren, omdat de data van vandaag nog niet compleet is. Standaard zie je de laatste 30 dagen tot en met gisteren; latere dagen zijn niet te kiezen en de snelkeuzes 'Vandaag' en 'Laatste 2 dagen' zijn vervallen
- ✨ De keuze voor 'Zones' wordt op deze pagina niet meer getoond, omdat de grafieken over de hele gemeente gaan

**Statistiek: Hubs en verbodsgebieden**

- 🐛 Opgelost: in de grafiek Beschikbare voertuigen telde de pop-up de capaciteitslijn (en de lijn van de vorige periode) mee in het totaal
- ✨ 'Totaal' in de grafiek Beschikbare voertuigen toont nu het hoogste aantal voertuigen dat tegelijk geparkeerd stond, in plaats van de optelsom van de maxima per aanbieder. Dit totaal staat ook als kolom in de CSV-export, en de (i)-knop legt uit hoe er geteld wordt
- ✨ 'Gemiddelde bezetting' in het tijdsrooster gebruikt ook het aantal voertuigen dat tegelijk geparkeerd stond
- 🐛 Opgelost: bij het wisselen van zone toonde de kleine kaart soms de vorm van de eerder gekozen zone

**Documentatie**

- 🪄 Nieuwe pagina 'Rollen en rechten': welke rollen er zijn, welke rechten daarbij horen en welke data elk type organisatie ziet. Handig als basis voor de eigen autorisatiematrix

## Release 2026-11-26

**Statistiek: Beleidsinfo (beta)**

- 🪄 Nieuwe beta-pagina met beleidsgrafieken per modaliteit voor de hele gemeente: maximaal beschikbare voertuigen, verhuringen per dag, gebruiksratio, percentage niet beschikbaar, en verdelingen over de dag, naar afstand en naar verhuurduur. De pagina is alleen bereikbaar via een directe link
- ✨ Bij elke grafiek staat welke aanbieders erin zijn meegenomen
- ✨ De pagina werkt goed op de telefoon: volle schermbreedte, grafieken met meer ruimte, grotere knoppen en een knop om direct een gemeente te kiezen

## Release 2026-11-25

**Statistiek: Datakwaliteit**

- 🪄 Nieuwe pagina Datakwaliteit (Statistiek → Datakwaliteit). Per aanbieder zie je of de feeds voor aanbod, verhuringen en servicegebieden beschikbaar waren, met het beschikbaarheidspercentage, de storingen in de gekozen periode en een tijdlijn. Aanbieders met problemen staan bovenaan; aanbieders zien alleen hun eigen gegevens. Filter op plaats en periode (standaard de laatste 7 dagen)
- 🪄 Heeft een aanbieder meerdere feeds voor hetzelfde datatype, dan zie je hoeveel er offline zijn (bijvoorbeeld 'Offline (2/20)'). Beweeg over de indicator of de tijdlijn om te zien welke feeds niet werkten
- 🪄 Data die handmatig is afgekeurd staat als rood 'Afgekeurd' bij de betreffende feed, met de afgekeurde periode eronder. Klik erop voor de details. Beheerders kunnen afkeuringen toevoegen, wijzigen en verwijderen, ook voor meerdere of alle aanbieders tegelijk, en alle zichtbare afkeuringen exporteren als CSV

**Statistiek: Prestaties aanbieders**

- ✨ Elk blokje heeft een nieuwe regel Datakwaliteit: een dag is rood als een feed van de aanbieder die dag een storing had of als de data handmatig is afgekeurd, en groen als alle verwachte feeds beschikbaar waren. Beweeg over een dag voor de details per feed

## Release 2026-11-24

**Zones/Beleidszones**

- 🪄 In het lagenmenu kun je hubs nu filteren op 'Alle', 'Fysiek' of 'Virtueel' (op Aanbod, Verhuringen en Beleidshubs). Je keuze wordt onthouden. Op Beleidshubs blijven geselecteerde en via een link geopende hubs altijd zichtbaar, ook als ze niet aan het filter voldoen

**Kaart**

- 🐛 Opgelost: lange voertuig-ID's liepen buiten de tooltip van een voertuigcluster

## Release 2026-11-05

**Aanbod**

- 🪄 Ingelogde gebruikers kunnen op de Aanbod-kaart wisselen tussen 'Mijn gebied' en 'Heel NL'. Met 'Heel NL' zie je ook de voertuigen buiten je eigen datagebied: clusters met jouw voertuigen blijven groen, andere clusters zijn lichter en losse voertuigen buiten je gebied hebben een grijze rand
- ✨ De lagen 'Aanbod als clusters' en 'Aanbod als losse voertuigen' zijn samengevoegd: uitgezoomd zie je clusters, vanaf zoomniveau 12 losse voertuigen. Opgeslagen instellingen en gedeelde links met de oude clusterlaag openen automatisch de nieuwe laag
- ✨ De kaart is sneller, vooral met 'Heel NL': filters op aanbieder, parkeerduur en defecten werken direct zonder opnieuw te laden, en bij het wisselen van plaats of zones worden de landelijke voertuigen niet opnieuw opgehaald
- ✨ Tijdens het laden blijven de vorige voertuigen zichtbaar (vervaagd) in plaats van dat de kaart leeg wordt; je eigen voertuigen verschijnen als eerste

**Zones/Beleidszones**

- 🐛 Opgelost: bij het tekenen van een zone was de cursor een handje in plaats van een kruisje
- 🐛 Opgelost: fout bij het toevoegen van een extra vlak aan een bestaande zone die uit meerdere vlakken bestaat
- 🐛 Opgelost: bij het wisselen tussen capaciteit 'totaal' en 'per modaliteit' werden ingevulde waarden op 0 gezet; ook wordt de standaardcapaciteit van 50 nu echt opgeslagen
- 🐛 Opgelost: een gepubliceerde zone verscheen pas na herladen onder 'Definitief actief' en op de kaart

**Gebruikersinterface**

- ✨ Na het sluiten van de rondleiding ga je terug naar de pagina Functies in plaats van naar de startpagina

## Release 2026-11-03

**Aanbod**

- 🐛 Opgelost: gastgebruikers zien nu alle voertuigen in Nederland als clusterview, zonder een willekeurige startplaats; voertuigen buiten Nederland worden niet meer getoond

**Gebruikersinterface**

- 🪄 Nieuwe teksten voor niet-ingelogde bezoekers op Over, Functies, de introductiemodal en Veelgestelde vragen
- ✨ In het menu is 'Rondleiding' verwijderd; 'Over' blijft beschikbaar
- ✨ Zijbalk op pagina's zoals Over en Functies heeft nu dezelfde lichtgrijze achtergrond als bij de kaart
- ✨ Eerste dia van de rondleiding geactualiseerd
- ✨ Standaardtaal van de site is Nederlands (`nl`)

**Documentatie**

- ✨ Documentatie over het dashboard opgeschoond: 'Data in het dashboard' staat nu als eigen categorie; verouderde Over-pagina's zijn verwijderd

## Release 2026-10-28

**Aanbod**

- 🪄 Op de Aanbod-kaart kun je met de lasso een gebied tekenen; naast de knop staat hoeveel voertuigen daarin staan. Het aantal volgt de gekozen tijd en filters. Klik de knop nogmaals of druk op Escape om de selectie te verwijderen

**Servicegebieden**

- 🐛 Opgelost: bij het wisselen van aanbieder kregen servicegebieden soms de kleur van een andere aanbieder. Elke polygoon houdt nu de kleur van de eigen aanbieder

**Statistiek: Beleidsinfo**

- 🐛 Opgelost: beheerders zagen bij 'Alle plaatsen' vier keer te hoge aantallen, doordat overlappende zonelagen (land, gemeente, stadsdeel en wijk) bij elkaar werden opgeteld

## Release 2026-10-22

**Zones en documentatie**

- 🐛 Opgelost: niet-werkende afbeeldingen in zonebeheer (iconen voor fiets, bakfiets, scooter en auto) en in de documentatie 'Zones beheren'; afbeeldingen staan nu in de app zelf

## Release 2026-09-16

**Statistiek: Beleidsinfo**

- 🪄 Kerncijfers bovenaan de pagina: gemiddeld beschikbare voertuigen per dag, totaal aantal verhuringen, verhuringen per voertuig per dag en aantal actieve aanbieders, elk met het verschil ten opzichte van de vorige periode van gelijke lengte
- 🪄 Nieuwe schakelaar 'Vergelijk met vorige periode': toont het totaal van de vorige periode als grijze stippellijn in de grafieken 'Beschikbare voertuigen' en 'Verhuringen'. De instelling staat in de URL, zodat je de vergelijking kunt delen
- 🪄 Weekenden zijn in de grafieken gemarkeerd met een lichte achtergrond (bij dag-, uur- en kwartierintervallen)
- ✨ Nieuwe paginakop met de geselecteerde plaats of zones, de periode, het aantal dagen en een duidelijke keuze voor het tijdsinterval (dag / week / maand)
- ✨ Grafieken tonen nu een duidelijke melding als er geen data is voor de selectie, en een foutmelding met 'Opnieuw proberen' als het laden mislukt
- ✨ Beweeg je over een grafiek, dan lichten alle grafieken op hetzelfde moment op; klik op een aanbieder in de legenda om die lijn te verbergen of te tonen
- ✨ Getallen worden in Nederlandse notatie weergegeven (bijv. 23.986 en 1,13); de 'Totaal'-lijn is gestreept zodat deze beter te onderscheiden is van aanbieders
- 🐛 Opgelost: bij het openen van de pagina werd soms een ongeldig tijdsinterval opgevraagd, waardoor grafieken eerst leeg bleven en daarna opnieuw laadden
- 🐛 Opgelost: bij snel wisselen van selectie kon een oudere dataset de nieuwe grafiekdata overschrijven
- 🐛 Opgelost: CSV-bestandsnamen bevatten de periode niet correct; ze heten nu bijv. `2026-08-17_to_2026-09-16_verhuringen.csv`

**Statistiek: Hubs en verbodsgebieden**

- 🪄 Analysegebieden (monitoringzones) zijn nu beschikbaar in de zonefilter, naast hubs en verbodsgebieden; per zone is het type zichtbaar
- 🪄 Link 'Toon op kaart' bij een geselecteerde zone opent de zone direct op de kaart
- 🐛 Opgelost: onjuiste datum bij 'Actief vanaf' (toonde de wijzigingsdatum)
- 🐛 Opgelost: eindeloze doorverwijzing bij het openen van zonestatistieken via een link

## Release 2026-09-07

**Kaart**

- 🪄 Lagenselectie vernieuwd: datalagen kies je nu via een aanvinkbare lijst, en je kunt de volgorde van lagen verslepen
- 🪄 Lagen 'Servicegebieden', 'Hubs' en 'Verbodsgebieden' zijn nu op elke kaartpagina in- en uit te schakelen
- 🪄 Via het zoekicoon kun je op elke kaartpagina zoeken naar hubs en verbodsgebieden
- ✨ Bij wisselen van pagina blijft de kaartpositie en het zoomniveau behouden
- ✨ Bronvermelding van OpenStreetMap, Mapbox en PDOK toegevoegd op de kaart
- 🐛 Opgelost: fout bij het laden van zones voor accounts zonder gemeentelijst

**Prestaties aanbieders**

- 🪄 Grafieken op de detailpagina kun je downloaden als CSV, per grafiek of alle KPI's tegelijk

**Gebruikersbeheer**

- ✨ Nieuwe gebruikers ontvangen automatisch een e-mail om hun wachtwoord in te stellen

**Gebruikersinterface**

- ✨ Functies-pagina bevat nu links naar de belangrijkste dashboardpagina's
- 🐛 Opgelost: submenu in het hoofdmenu sloot onbedoeld bij het bewegen van de muis naar het submenu

**Aanbod**

- 🐛 Opgelost: gastgebruikers zagen een andere (verouderde) gemeentelijst dan ingelogde gebruikers

**Datafeeds**

- 🐛 Opgelost: de pagina 'Actieve datafeeds' gaf een fout als er geen feeds geconfigureerd waren

## Release 2026-08-16

**Functies en onboarding**

- 🪄 Nieuwe pagina 'Functies' met visuals van de belangrijkste dashboardonderdelen
- 🪄 Link naar de Functies-pagina toegevoegd in het menu en op de profielpagina
- 🪄 Introductie-modal voor niet-ingelogde bezoekers bij een eerste bezoek aan het Aanbod-scherm

**Prestaties aanbieders**

- ✨ Grafieken tonen KPI-waarden nu met de juiste precisie (decimalen waar nodig)
- 🐛 Opgelost: Lime-fietsen met handmatige aandrijving werden onterecht meegenomen in prestatieoverzichten

**Kaart en zones**

- 🐛 Opgelost: vastlopen bij wisselen van Zones naar Aanbod met cluster-, heatmap- en voertuiglagen tegelijk actief
- 🐛 Opgelost: tekenmenu bleef actief na wisselen van tabblad en terugkeren naar tekenen

**Documentatie en overig**

- ✨ Documentatie over de knoppen 'Herkomst' en 'Bestemming' bij de HB-matrix uitgebreid
- 🧹 Verouderde GitLab-link verwijderd van de tourpagina
- 🧹 Node.js bijgewerkt naar versie 24

## Release 2026-07-09

**Prestaties aanbieders**

- ✨ KPI-indicatorblokken worden nu ook getoond als er geen waarden beschikbaar zijn
- 🐛 Opgelost: standaardperiode laadt nu de laatste 7 dagen exclusief vandaag
- 🐛 Opgelost: in demomodus worden fictieve waarden getoond in indicator-tooltips
- 🧹 Demoaanbieder 'Mobiliteitshub' hernoemd naar 'Fenyx'

**Aanbod en verhuringen**

- ✨ Snellere Aanbod- en Verhuringen-pagina: voertuigdata wordt direct bij het openen geladen en dubbele downloads zijn voorkomen
- 🐛 Opgelost: zones werden niet geladen als er geen gemeente was geselecteerd

**Kaart**

- 🪄 Gastgebruikers kunnen nu ook de knoppen 'Laag selecteren' en 'Zoeken' gebruiken op de kaart
- 🐛 Opgelost: fout bij het laden van kaatafbeeldingen bij het verlaten van een pagina

**Gebruikersbeheer**

- 🪄 Gebruikerslijst kan nu gefilterd worden op organisatie
- 🪄 Per gebruiker is zichtbaar tot welke (gedeelde) data toegang bestaat
- 🐛 Opgelost: operatorgegevens konden niet worden toegevoegd aan een operatororganisatie
- 🐛 Opgelost: gebruikers met toegang tot meerdere plaatsen zien nu alle plaatsen tegelijk bij 'Alle plaatsen'

**Gebruikersinterface**

- 🪄 Versietag en link naar release notes toegevoegd in de filterbar
- ✨ Skeleton loaders toegevoegd op statistiekpagina's voor betere laadervaring
- ✨ Verbeterde meldingen (toasts) in de applicatie
- 🧹 Vergelijkbare componenten samengevoegd voor eenvoudiger onderhoud

**Documentatie**

- ✨ Extra documentatie over hoe datafeed-data wordt verwerkt

## Release 2026-05-28

**Prestaties aanbieders**

- 🪄 Aanbiederaccounts hebben nu toegang tot de pagina 'Prestaties aanbieders', inclusief KPI-overzicht en detailweergave
- 🐛 Opgelost: KPI-indicatorblokken werden onjuist getoond voor aanbiederaccounts
- 🐛 Opgelost: indicatorblokken ontbraken bij een handmatig gekozen periode
- 🐛 Opgelost: laadindicator en race condition bij het laden van prestatiedata
- ✨ Y-as in grafieken toont nu afgeronde, leesbare waarden

**Aanbod en statistieken (aanbieders)**

- 🐛 Opgelost: aanbiederaccounts zagen hun eigen voertuigen niet op de aanbodkaart
- 🐛 Opgelost: aanbiederaccounts zagen geen verhuringen en geaggregeerde statistieken
- 🐛 Opgelost: laag 'HB matrix' wordt niet meer getoond aan aanbiederaccounts

**Aanbieders**

- 🪄 Voi toegevoegd als aanbieder in het dashboard
- ✨ Aanbiederslijst komt nu uit de API in plaats van een vaste lijst; nieuwe aanbieders verschijnen sneller na toevoeging

**Statistieken en filterbar**

- 🐛 Opgelost: gemeenten zagen niet alle beschikbare aanbieders in de filterbar
- ✨ Op Beleidsinfo wordt de serie 'Totaal' niet meer getoond als er maar één serie zichtbaar is

**Kaart en prestaties**

- ✨ Snellere kaart: kortere laadtijd, efficiënter laden van voertuigmarkers en minder onnodige achtergrondkaart op pagina's zonder kaart
- ✨ Minder dubbele API-verzoeken en betere opruiming van kaartbronnen bij navigatie
- 🐛 Opgelost: fout bij navigatie van een kaartpagina naar een pagina zonder kaart
- 🐛 Opgelost: fout als de kaart al was uitgeladen maar er nog acties werden uitgevoerd
- 🐛 Opgelost: laadfout op de Servicegebieden-pagina door een race condition bij het starten van de kaart

**Zones/Beleidszones**

- 🐛 Opgelost: zone-beheerknoppen worden niet meer getoond aan aanbiederaccounts zonder beheerrechten

**Gebruikersinterface**

- ✨ Grijze achtergrond op pagina's zonder kaart voor een rustiger beeld

**Documentatie**

- ✨ Documentatie wordt lokaal geladen in plaats van via de GitHub API, waardoor de docs-pagina's betrouwbaarder en sneller laden
- ✨ Documentatie over ruwe data-download bijgewerkt (geen trips meer; geen vehicle_id meer bij park_events)

**Technisch**

- 🧹 Nieuwe GitHub Actions-workflow voor deployment naar GitHub Pages

## Release 2026-05-20

**Aanbod**

- 🪄 Defecte (niet-operationele) voertuigen zijn nu zichtbaar op de kaart, met een apart filter om ze te tonen of te verbergen

**Prestaties aanbieders**

- 🪄 Nieuwe KPI-pagina voor aanbieders met overzicht van prestaties per gemeente
- 🪄 Admins kunnen schakelen tussen gemeente- en aanbiederweergave
- ✨ In gemeenteweergave worden gemeentenamen getoond op aanbiederkaarten en in grafieken
- ✨ 'Prestaties aanbieders' staat nu als laatste item in het Statistiek-submenu

**Statistieken en Filterbar**

- 🪄 Beleidszones-knoppen zijn uit de filterbar op Beleidsinfo verwijderd
- 🪄 Filterbar sluit met Escape-toets
- 🪄 Zoekstatus in de uitgebreide filterbar wordt gereset bij sluiten
- 🐛 Opgelost: na wisselen van plaats werden soms nog Nederland-brede waarden getoond in grafieken
- 🐛 Opgelost: filterbar sloot onbedoeld bij klikken op de scrollbar of buiten de filterbar
- ✨ Verbeterde toegankelijkheid: aria-label op sluitknop van de filterbar

**Zones/Beleidszones**

- 🪄 Rechtermuisklik op overlappende zones opent een contextmenu voor eenvoudigere zone-selectie
- 🪄 In hub-statistiekenmodus verschijnt bij klik op een verbodsgebied informatie over dat gebied
- 🐛 Opgelost: bij verwijderen van een zone wordt nu de juiste fase getoond in het bevestigingsscherm

**Gebruikersinterface**

- 🐛 Opgelost: horizontaal scrollen in het desktopmenu werkt weer

**Documentatie**

- ✨ Nieuw API-overzicht met links naar alle beschikbare API's
- ✨ Documentatie toegevoegd voor defecte voertuigen op de kaart
- ✨ API-links in documentatie openen in een nieuw tabblad

## Release 2026-03-31

**Zones/Beleidszones**

- 🐛 Opgelost: gebruikers met bewerkrechten voor hubs kunnen hubs weer bewerken

## Release 2026-03-25

**Statistieken en Navigatie**

- 🪄 Hoofdmenu uitgebreid met een submenu onder 'Statistiek' voor snellere navigatie binnen statistiekpagina's

**Prestaties aanbieders en Grafieken**

- 🪄 Lijngrafieken tonen nu ook de gemiddelde waarde voor extra context bij trendanalyse
- 🪄 In de filterbar scrolt de pagina nu vloeiend naar het geselecteerde aanbieder/voertuigtype-blok
- ✨ Weergave van lijngrafieken aangescherpt voor rustiger en beter leesbaar lijnverloop
- ✨ Kleine visuele verbeteringen doorgevoerd op aanbiederkaarten voor een consistenter geheel
- ✨ Selectie-icoon in de filterbar aangepast naar een radio-button stijl voor duidelijkere keuzeweergave

**Aanbod**

- 🪄 Bij overlappende voertuigen op de kaart verschijnt nu bij klikken een lijst met voertuigen, zodat selectie eenvoudiger is

**Zones/Beleidszones**

- 🐛 Opgelost: superadmins kunnen zones weer bewerken
- 🐛 Opgelost: knoppen voor bewerken en statistieken bij zones blijven betrouwbaar zichtbaar

## Release 2026-03-24

**Prestaties aanbieders**

- 🪄 KPI-beheer verbeterd: grenswaarden bewerken werkt nu betrouwbaarder
- 🪄 KPI-volgorde op aanbiederkaarten is nu vast en consistent
- 🪄 Tooltip bij prestatie-indicatoren wordt niet meer getoond als er geen KPI-waarde beschikbaar is
- 🪄 Vergunningseisen sluiten nu beter aan op het juiste voertuigtype per aanbieder
- ✨ Detailweergave van prestaties heeft een verbeterd fullscreen-ontwerp en vloeiendere overgangen
- ✨ Hover-states verbeterd voor aanbiederkaarten en de 'details'-link
- ✨ Tooltips in indicatorbalken verschijnen met een korte vertraging voor rustiger interactie

**Statistieken en Filterbar**

- 🪄 Link naar 'Prestaties aanbieders' is weer beschikbaar in de statistiekfilter
- 🪄 Datum-presets worden op relevante pagina's standaard getoond
- 🪄 Actieve datum-preset wordt nu visueel gemarkeerd
- ✨ Datum-van-tot component vernieuwd met duidelijkere invoervelden, icoon en compactere datumweergave
- ✨ Preset-knoppen hebben een vernieuwd ontwerp en blijven binnen de beschikbare ruimte

**Grafieken**

- ✨ Breedtes van dashboardgrafieken gelijkgetrokken voor een consistenter overzicht
- ✨ Y-asverdeling in lijngrafieken verbeterd voor beter leesbare waarden
- ✨ Lijnweergave afgestemd voor betere balans tussen scherpte en leesbaarheid

**Zones/Beleidszones**

- 🪄 Alleen gebruikers van gemeentelijke organisaties kunnen nog hubs bewerken
- 🐛 Opgelost: bij navigatie worden geselecteerde gearchiveerde zones nu correct opgeschoond

**Aanbieders**

- 🪄 Bolt toegevoegd als aanbieder, inclusief website, naam en herkenbare kleur

**Documentatie**

- ✨ Nieuwe documentatie voor het dashboard 'Prestaties aanbieders'
- ✨ Link naar datakwaliteit toegevoegd in documentatie voor ruwe data-download
- ✨ Nieuwe interne richtlijnen toegevoegd voor consistente overgangen in de interface

**Technisch**

- 🐛 Opgelost: serverwaarschuwingen en -fouten in de console verminderd
- 🐛 Opgelost: toevoegen van een nieuwe grenswaarde werkt nu ook goed als er nog geen invoer voor die datum bestaat
- 🧹 Technische stabiliteitsverbetering doorgevoerd om fouten met te veel open bestanden te voorkomen

## Release 2026-02-25

**Zones/Beleidszones**

- 🪄 Nieuw statistiekendashboard voor beleidszones met overzicht van hubs en verbodsgebieden
- 🪄 Kaartpreview toegevoegd op de Beleidszones-pagina, met nieuwe API's
- 🪄 Geselecteerde zones worden nu opgeslagen in de URL, zodat je de weergave kunt delen
- 🪄 Zone-data wordt gecachet voor snellere laadtijden
- 🪄 Gearchiveerde zones tonen nu de vervaldatum wanneer ze worden getoond
- 🪄 Link vanuit de hub-statistiekwidget naar de statistiekendetailpagina
- ✨ Automatisch verbergen van straatlaag bij inzoomen op satellietkaart
- ✨ Mapbox-label standaard verborgen op kaartpreview
- 🐛 Opgelost: Gearchiveerde hubs worden niet meer getoond in de filterbar
- 🧹 Refactor: PolicyHubsStats-code opgeschoond

**Statistieken en Beleidsinfo**

- 🪄 Grafieken gebruiken nu niet-gestapelde lijnen voor betere leesbaarheid
- 🪄 Lijnen in grafieken worden verbonden bij ontbrekende waarden
- ✨ Opvulkleur verwijderd bij lijn grafieken voor strakker ontwerp
- ✨ Link naar 'Prestaties aanbieders' tijdelijk verborgen in de filterbar

**Kaart**

- 🐛 Opgelost: 'Data'-titel wordt niet meer getoond in lagenselectie als er geen datalagen beschikbaar zijn

## Release 2026-02-18

**Statistieken en Beleidsinfo**

- 🪄 Nieuwe grafiek 'Verhuringen per voertuig' op de statistiekenpagina
- 🪄 Grafiek 'Aanbod' heeft nu een legenda en verbeterde aanbiedernamen
- 🪄 In de filterbar kun je nu schakelen tussen verschillende statistiekpagina's (Beleidsinfo, Aanbod, Verhuringen)
- ✨ Route wijziging: `/stats/overview` is hernoemd naar `/stats/beleidsinfo`

**Prestaties aanbieders**

- 🪄 Gebruik een balk in plaats van blokken wanneer de geselecteerde periode langer is dan 7 dagen
- 🪄 Toon gemiddelde waarde in grafieken op de detailpagina
- 🪄 Grafieken ondersteunen nu percentage als eenheid (met %-teken)
- 🪄 Demo-modus toegevoegd met geanonymiseerde namen en kleuren
- 🪄 Toon meerdere aandrijvingstypes (combustie) per aanbieder
- 🪄 Alleen één kaart per combinatie aanbieder/voertuigtype
- 🪄 Vergunningseisen-dialoog herschreven met nieuwe API en verbeterd beheer van records
- 🪄 Mogelijkheid om KPI-configuratie te verwijderen in de grenswaarde-tabel
- 🪄 Grenswaarde (min/max) wordt nu voor het invoerveld getoond
- 🪄 Ophalen van geometrie operator-modaliteitslimieten voor gemeente met fallback-logica
- ✨ Verbeterde volgorde van compliance-indicatoren: rood (niet-compliant) eerst, dan groen, dan grijs
- ✨ Detailpagina ondersteunt fullscreen-weergave en gesplitste layout
- ✨ Verbeterd ontwerp van de 'Grenswaarde toevoegen'-sectie
- ✨ Actieve geselecteerde aanbieder/voertuigtype wordt nu duidelijk getoond
- ✨ Filterbar: optie 'Prestaties aanbieders' tijdelijk verborgen

**Grafieken**

- ✨ LineChart: soepelere lijn, blauwe kleur en altijd 15% ruimte aan de bovenkant
- 🐛 Opgelost: Y-as toont geen decimale getallen meer bij hele getallen

**Modals en dialogen**

- 🪄 Modals worden nu boven alle app-elementen geladen
- 🐛 Opgelost: 'Exporteer'-modal werd getoond onder de Lijst-modal (PolicyHubsList)
- 🐛 Opgelost: Button-actie in modal gaf een fout

**Gebruikersinterface**

- ✨ Nieuw Dashboard Deelmobiliteit-logo in plaats van CROW-logo
- ✨ Vernieuwd menu-ontwerp
- ✨ Verbeterde stijlen voor voertuigtype-kopteksten en prestatie-indicatorblokken
- 🧹 Filterbar geconverteerd van JSX naar TypeScript

## Release 2026-02-05

**Prestaties aanbieders**

- 🪄 Selecteer aanbieder en voertuigtype op de detailpagina voor gefilterde weergave van prestaties
- 🪄 Standaard toon laatste 7 dagen in de filterbar (was voorheen 60 dagen)
- 🪄 Verbeterde navigatie tussen pagina's: query parameters worden behouden bij navigatie
- 🪄 Periode wordt nu automatisch ingesteld op basis van URL query parameters (start_date/end_date)
- 🪄 Preset-knoppen voor datumselectie kunnen nu handmatig worden ingesteld
- 🪄 Alleen grafieken worden geladen die beschikbaar zijn in de API-resultaten
- 🐛 Opgelost: Voorkomt knipperen van divs tijdens het laden van data
- 🐛 Opgelost: Geen aparte indicatorblokken meer voor verschillende aandrijvingstypes (propulsion_types)
- 🧹 Gebruik gemeenschappelijke Overlay-component in plaats van aangepaste implementatie

## Release 2026-01-29

**Prestaties aanbieders**

- 🪄 Nieuwe pagina 'Prestaties aanbieders' (voorheen 'Vergunningseisen') voor het monitoren van prestaties van aanbieders
- 🪄 Nieuwe detailpagina met grafieken voor gedetailleerde analyse van prestaties per aanbieder
- 🪄 Toon prestatie-indicatoren (KPI's) per aanbieder met visuele indicatorblokken
- 🪄 Toon drempelwaarden (threshold) in KPI-blok tooltips
- 🪄 Toon drempelwaarden in grafieken op de detailpagina
- 🪄 Toon indicatorblok voor elke datum in de geselecteerde periode
- 🪄 Toon dagnaam bij hover over indicatorblokken
- 🪄 Filterbar uitgebreid met Dashboard- en Plaatsselectie voor 'Prestaties aanbieders'
- 🪄 Route aangepast: `vergunningseisen` → `prestaties-aanbieders`

**Gebruikersinterface**

- 🪄 Tooltips zijn nu klikbaar: klik op het tooltip-icoon om de tooltip te openen
- 🪄 Elke pagina heeft nu een specifieke paginatitel in de browser (metatags)
- 🪄 Nieuwe gemeenschappelijke PageTitle-component gebruikt op meerdere pagina's voor consistentie
- 🪄 FilterbarExtended sluit automatisch wanneer je buiten de filterbar klikt
- 🪄 MenuSecondary hernoemd naar FloatingMobileMenu voor duidelijkere naamgeving

**Kaart**

- 🐛 Opgelost: Browser console errors in MapComponent zijn verholpen

**Diverse**

- 🧹 Code cleanup in `src/helpers/stats/rental-data.ts`
- 🧹 App.jsx geconverteerd naar App.tsx (TypeScript)
- 🧹 DISPLAYMODE_PERMITS vervangen door DISPLAYMODE_DASHBOARD

## Release 2026-01-05

**Aanbod**

- 🐛 De kaart update niet als je filterde en er geen voertuigen werden gevonden met de gebruikte filters. Hierdoor kon het zijn dat je bijvoorbeeld op voertuigtype 'fiets' filterde, maar de voertuigen op de kaart niet verdwenen omdat er 0 voertuigen met voertuigtype 'fiets' waren gevonden. Dit is opgelost: ook als er een lege dataset terugkomt na toepassen van filters, wordt de kaartdata geupdate.

## Release 2025-12-15

**Zones**

- 🐛 Na verwijderen van een zone: update de tabellijst en kaart, zodat de verwijderde zone direct na verwijderen van de lijst en kaartweergave weg is
- 🐛 Toon de 'verwijder'-knop alleen (boven de tabel) als verwijderen van de geselecteerde zones mogelijk is. De bug was dat de verwijder-knop getoond werd als zones geselecteerd waren waarbij het verwijderen al ingepland was

## Release 2025-11-28

**Servicegebieden**

- De Servicegebieden-kaart laadt sneller
- Verbeterde legenda:
  - Nu 1 laagkleur voor 'Onveranderd'
  - Klik op de legenda-items om lagen te verbergen/tonen
- Bij het laden van een gemeente wordt automatisch tenminste 1 beschikbare aanbieder aangevinkt (de eerste in de lijst)

## Release 2025-11-27

- 🐛 Fix: De x-as van [Ontwikkeling](https://dashboarddeelmobiliteit.nl/stats/beleidsinfo)-grafieken was onjuist bij selectie van maatwerkzones<br />
Dat er geen x-as-waardes werden getoond kwam doordat er sinds kort [[1]](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-api/commit/2e18f28425be233d30d819229966d7b8632753fd) [[2]](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-api/commit/476d3d4b1a15d64293d21d856b2b0bb7e6d01b18) een deel van de API's sinds kort tijdzones teruggeven.

## Release 2025-08-06

Beleidszones:

- Nieuwe laagselectie-icoon en -modal
  - Werkt sneller
  - Werkt robuuster
  - Satelliet-weergave nu beschikbaar in elke weergave
- In de tabel: Nieuwe filter voor tonen alleen ge(de)selecteerde zones

Diverse:

- Verbeterd menu-icoon voor 'Zones'

## Release 2025-06-22

Beleidshubs:

- Het is gemakkelijker om definitief actieve zones te verwijderen. Je kunt bij het verwijderen vanaf nu direct een publicatiedatum en verwijderdatum opgeven. Dit scheelt 1 stap in het proces ten opzichte van hoe het eerder was

## Release 2025-06-13

Servicegebieden:

- 🪄 Nieuw ontwerp van <a href="/map/servicegebieden" className="underline">Servicegebieden</a> pagina
- 🪄 Historische Felyx-servicegebieden nu op te vragen
- 🪄 Legenda toegevoegd

## Release 2025-04-28

Beleidshubs:

- 🪄 Je kunt bij verbodszones nu onderscheid maken tussen voertuigtypes. Maak bijvoorbeeld een verbodszone die alleen van toepassing is voor deelscooters en niet voor deelfietsen<br />

- 🪄 Nieuw voertuigtype-filter maakt het gemakkelijk zones op de kaart te filteren<br />

## Release 2025-04-26

Beleidshubs:

- 🪄 Zone-beheerder kan nu een enkele polygon verwijderen uit een multipolygon<br />

## Release 2025-04-01

Beleidshubs:

- 🪄 Nieuw beheer multipolygonen: voeg toe / bewerk / verwijder<br />
- Toon Mijksenaar logo slechts 1x per <a href="/map/beleidshubs" className="underline">Zone</a>-multipolygoon<br />

## Release 2025-03-21

Beleidshubs:

- Nieuwe tooltip-teksten geven uitleg over fases
- Nieuwe tooltip in het hoofdmenu linkt naar de Zones-doccumentatie
- In zone import scherm: Link naar documentatie toegevoegd
- Sta zone-beheerder toe om ook _actieve_ hubs te wijzigen van een virtuele hub naar een fysieke hub en andersom. Net als dat je altijd een hub kunt 'Sluiten' en 'Openen' kun je ook altijd instellen of de hub 'Virtueel' of 'Fysiek' is zonder dat je door alle fases heen moet gaan

## Release 2025-03-14

Zoekbalk:

- 🪄 Gebruik de zoekbalk nu ook om op straatnaam/nummer te zoeken
- 🪄 Als je gezocht hebt op een adres, zal de kaart een marker zetten op het adres
- 🪄 Als je de zoekbalk leeg maakt, wordt de marker verwijderd

Beleidszones:

- 🪄 Nieuwe tooltips geven uitleg over de verschillende fasen van beleidszones

Documentatie:

- 🪄 Nieuwe documentatiepagina over de Open Aanbod API: [Parked Vehicles API](https://docs.dashboarddeelmobiliteit.nl/api_docs/parked_vehicles/)

## Release 2025-02-11

- 🪄 Bij Beleidszones wordt zoom-niveau en kaartmidden nu ook opgeslagen in de URL, zodat je de precieze kaartpositie kunt delen
- 🪄 Servicegebieden-pagina is nu ook zichtbaar voor gastgebruikers

## Release 2025-02-10

- 🪄 Op [Beleidszones](https://dashboarddeelmobiliteit.nl/docs/Beleidszones/Zones_beheren.md)-pagina: 
  - Zoek op hubnaam of **adres**
  - Kaart zal naar de geselecteerde hub of adres zoomen

## Release 2025-01-08

- 🪄 Servicegebieden-pagina heeft nu ondersteuning voor meerdere aanbieders
- 🪄 Nieuwe documentatie-pagina: [Servicegebieden](https://dashboarddeelmobiliteit.nl/docs/Servicegebieden/_Introductie.md)

## Release 2025-01-06

- Toon autoaanbieders in de aanbiederslijst

## Release 2024-12-18

- Exporteer zones nu zowel als GeoPackage als KML (ipv alleen GeoPackage)

## Release 2024-12-05

- Nieuwe segmentatie parkeerduurfilters
  - Oud: <= 2 dagen, <= 4 dagen, <= 7 dagen, <= 14 dagen, >= 15 dagen
  - Nieuw: < 2 dagen, < 4 dagen, < 7 dagen, < 14 dagen, >= 14 dagen

## Release 2024-12-03

- 🏁 Sneller laden van historische parkeerdata op de kaart
  - Resultaat 1: binnen 30 seconden laden van parkeerdata voor elke datum in het verleden
  - Resultaat 2: 30 GB minder schijfruimte gebruikt voor park_events indexes in database
  - Technische details:
    - Indexes van tabel park_events worden enkel voor laatste x dagen bewaard
    - Voor oudere data wordt een nachtelijk geupdated 'view' bevraagd, waar parkeerdata opgeslagen is per dag
    - Code: [Maken materialized view + Verwijderen oude indexes](https://github.com/Stichting-CROW/dd-daily-report-aggregator/commit/d63597f8681075bf3c07e756c0368024ab8e3287#diff-b10564ab7d2c520cdd0243874879fb0a782862c3c902ab535faabe57d5a505e1R55)
    - Code: [Geupdated queries voor opvragen park_event_ids per datum](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-api/commit/bff348252a7549d87172d048cb156266146f8711)

## Release 2024-11-23

- ✨ Nieuwe lagenselectie-knop in de kaart, voor meer gebruikersgemak

## Release 2024-11-21

- ✨ Verbeterde UX voor de servicegebieden-tijdlijn:
  - Zie maximaal 1 wijziging per dag voor beter overzicht
  - Standaard ingezoomd op huidige week
  - Maximaal zoomniveau is gelimiteerd tot 'per dag' in plaats van 'per uur'
  - Meerdere datums bij elkaar worden gegroepeerd tot een cluster
  - Verticaal scrollen uitgeschakeld

## Release 2024-11-14

- Geupdate documentatie-pagina: Importeer zones (inclusief GeoPackage-template)
- Geupdate documentatie-pagina: Exporteer zones

## Release 2024-11-13

- ✨ Zone-beheerders kunnen nu zones importeren als GPKG-bestand (GeoPackage file)
- 🐛 Fix: Concept-verbodszones gebaseerd op bestaande, actieve verbodszones konden niet bewerkt worden -> opgelost

## Release 2024-11-03

- ✨ Zie sneller waar hubs staan op de kaart: Uitgezoomd zie je het [Mijksenaar hub-logo](https://www.zeeland.nl/sites/default/files/2022-07/2022-07-11%20Handboek%20identiteit%20hubs%20V1.pdf), ingezoomd de hubcontouren zelf
- ✨ Bekijk de datafeed-status van elke aanbieder in [dit statusoverzicht](https://dashboarddeelmobiliteit.nl/active_feeds)

## Release 2024-11-01

- ✨ Nieuw status-overzicht met active datafeeds geeft aan of de feed werkt en zo ja: wanneer de laatste data-import was. API end point: https://api.dashboarddeelmobiliteit.nl/dashboard-api/public/active_feeds ([commit](https://github.com/Stichting-CROW/dd-importer-v2/commit/e828924dcb78de696f368d28f7b161756f20c794))

- ✨ Custom integratie voor importeren van de Dott-datafeed, zodat we nu de nieuwe Dott MDS feed kunnen gebruiken. ([commit](https://github.com/Stichting-CROW/dd-importer-v2/commit/e828924dcb78de696f368d28f7b161756f20c794))

## Release 2024-10-31

- ✨ Nieuwe documentatie-pagina: **Data in het dashboard** 

## Release 2024-10-30

- ✨ Nieuwe documentatie-pagina: **Aanbod-kaart**

## Release 2024-10-03

- 🖌️ Betere mobiele weergave van hubstats

![Screenshot hub-stats op mobiel](https://private-user-images.githubusercontent.com/899234/373241007-c1f3bc74-239d-4901-a3b3-aa62cfe7ae58.png?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3Mjc5NTY4MTAsIm5iZiI6MTcyNzk1NjUxMCwicGF0aCI6Ii84OTkyMzQvMzczMjQxMDA3LWMxZjNiYzc0LTIzOWQtNDkwMS1hM2IzLWFhNjJjZmU3YWU1OC5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjQxMDAzJTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI0MTAwM1QxMTU1MTBaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT03MTYxN2U5NDEyMzkwM2RkZTA0YTM0NWI4N2U2NWQwNGZjNTc2MTI4MzE4YTAyNTMwMDU0MmFlNTg5NjhlYmI3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.jjeEH4U_rXBjHkYrvTIyJI6NeBfk8NUUg9lxp8oShV4)

## Release 2024-09-24

- ✨ Zoek op zone-naam op de Beleidszones-pagina, voor snel navigeren naar een hub of verbodsgebied

## Release 2024-09-14

- ✨ Nieuwe gebruikersdocumenentatie op /docs

## Release 2024-09-03

- 🐛 Fix: Bij Ontwikkeling werden datums op x-as niet juist getoond, indien een maatwerkzone werd geselecteerd

## Release 2024-08-22

- 🖌️ Test-feeds niet meer in grafieken
- Nieuwe MDS-feed CHECK & Felyx

## Release 2024-08-14

**Beleidszones**

- ✨ 'Exporteer zones' nu beschikbaar voor alle gebruikers, inclusief aanbieders

**Gebruikersbeheer**

- Organisatie-beheerders mogen alleen 'kan hubs beheren' recht uitgeven als zij tot een overheidsorganisatie behoren

## Release 2024-XX-XX

- Diverse verbeteringen sinds 9 mei 2024

## Release 2024-05-09: Beleidszones

**Algemeen**

- ✨ Luchtfoto geactualiseerd: nu [PDOK 2023 8cm](https://www.pdok.nl/-/nu-hoge-resolutie-luchtfoto-2023-bij-pdok) actief
- ✨ Nieuwe notificatie-stijl, voor notificaties als "Zone opgeslagen"

**Aanbod**

- ✨ Nieuwe indeling van parkeerduurfilter: <= 2 dagen, <= 4 dagen, <= 7 dagen, <= 14 dagen, >= 15 dagen

**Beleidszones**

- ✨ Nieuwe beleidszones-kaart
- ✨ Nieuwe beleidszones-tabel met filtermogelijkheden
- ✨ Teken zones in de conceptfase
- ✨ Stel in wanneer zones vastgesteld zijn, gepubliceerd worden voor implementatie en actief moeten zijn
- ✨ Multi-edit
- ✨ Multi-delete
- ✨ Import vanuit KML geupdate: zie hoeveel zones zijn toegevoegd of juist gewijzigd
- ✨ Export naar KML geupdate: nu mogelijkheid om selectie te exporteren
- ✨ 'Deel een link'-functie: Deel een link naar de huidige weergave
- ✨ Stel voor een hub in of het een virtuele hub is of niet
- ✨ Stel hub-capaciteit in middels een slider, pijltjes of een vrij-invulveld
- ✨ Stel een 'lokaal ID' in, voor extra herkenbaarheid van de hub
- ✨ Filter zones op zone-type (verbods- of analysezone, of hub)

## Release 2024-03-11

**Servicegebieden**

- 🪄 Toon laatste servicegebiedwijzigingen in tijdlijn
- 🪄 Toon in de tijdlijn welke historische versie op de kaart zichtbaar is
- 🪄 Klik door de versies in de tijdlijn heen
- 🪄 Zie op de kaart wat is veranderd (grijs=ongewijzigd, groen=toegevoegd, rood=verwijderd)

**Ontwikkeling** 

- 🪄 [Aggregeer](https://github.com/Stichting-CROW/dd-zone-stats-aggregator/commit/b2ccbdb9895db825796b976edbc58b7a404fefe0) ook microhubs-statistieken van hubs groter dan 100 voertuigen

**Ruwe data export**

- 🐛 Fix: [Exporteer](https://github.com/Stichting-CROW/dd-raw-data-exporter/commit/33d9f27ba853b8906bb3f67045e2be8d327005cd) ook parkeringen en verhuringen als geen voertuigtype bekend is

**Documentatie**

- 🪄 Nieuwe [API-documentatie 'Service Areas'](https://docs.dashboarddeelmobiliteit.nl/api_docs/service_areas/)

## Release 2024-03-05

**Ruwe data export**

- 🐛 Fix: Ruwe data export exporteerde _tot_ de einddatum ipv _t/m_ de opgegeven einddatum [#186](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/issues/186)

## Release 2024-02-27

**Aanbod / Verhuringen**

- 🐛 Fix: Admin users zagen altijd alle voertuigen op de kaart, ook als 1 specifieke plaats geselecteerd was

**Ontwikkeling**

- 🐛 Fix: Admin users zagen 2x te veel voertuigen bij Beschikbare voertuigen en Verhuringen, omdat niet gefilterd werd op 'Alleen Nederland' [#194](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/issues/194)
- 🐛 Fix: Verhuringen-per-dag misten per 20 februari (de databasemigratie). Dit is opgelost en grafiekdata is met terugwerkende kracht hergenereerd

## Release 2024-02-21: Servicegebieden-pagina online

**Servicegebieden**

- 🪄 De nieuwe Servicegebieden-pagina staat online, met de live servicegebieden van CHECK

## Release 2024-02-20: Sneller dashboard en nieuwe servicegebieden-API

**Infrastructuur**

We hebben een nieuwe databaseserver ingericht en de oude databases daarnaartoe verhuisd. Dit resulteert in:

- **Meer database-mogelijkheden** met PostgreSQL en postgis (gewenst voor de nieuwe servicegebieden-API)
- Sneller bevragen van de database = **een sneller Dashboard Deelmobiliteit**

De server die we hadden was 5 jaar oud. Er is nu een nieuwe server bij DigitalOcean met:
- Verdubbeling geheugen, schijfruimte en CPU: nu 16G geheugen, 320G schijfruimte en 8 core CPU
- Nieuwe versie van Python (versie 3.11). Python is veel sneller geworden de laatste tijd
- Nieuwe versie van Postgres: Postgres 15

De totale server-inrichting is nu als volgt:

1. Er is een database-server bij DigitalOcean, die draait:
- hoofddatabase met 'park events', verhuringen, organisaties, etc
- FusionAuth-database met gebruikeraccounts
- Redis, een in-memory database voor razendsnel opvragen data
- tel38, de Geospatial Database & Geofencing Server

2. Er is een database-server bij DigitalOcean voor TimescaleDB:
- timescaleDB is de PostgreSQL database specifiek voor 'time series and events'
- (later verplaatsen we deze database naar de andere database-server, voor kostenbesparing)

3. Er zijn 2 Kubernetes clusters met een load balancer ervoor:
- 2 nodes van elk 4G memory met 80G disk
- alle Dashboard Deelmobiliteit apps, API's en data-importscripts draaien hier
- (later zetten we Kubernetes clusters om naar Docker containers)

4. Bij Hetzner staat een dedicated server voor de loopafstandenfunctionaliteit en -API

5. Zowel bij DigitalOcean als Hetzner hebben we enkele testservers

**Servicegebieden**

- 🪄 Nieuwe servicegebieden-API is nu actief
  - Voorbeeld: `https://mds.dashboarddeelmobiliteit.nl/public/service_area?municipalities=GM0518&municipalities=GM0599&operators=check`

## Release 2024-02-13

Vandaag hebben we serveraanpassingen gedaan gerelateerd aan het gebruikersbeheer:

- FusionAuth (gebruikersbeheer-software) is geupgrade van versie 1.03 naar 1.48. Hierdoor heeft het meer mogelijkheden en is de software helemaal up to date.
- Er is een nieuwe databaseserver met meer capaciteit
- Er is een nieuwe applicatie-container voor FusionAuth
- Domeinnaam auth.deelfietsdashboard.nl is uitgefaseerd
- Domeinnaam auth.dashboarddeelmobiliteit.nl is de nieuwe URL voor FusionAuth

Het resultaat hiervan is:
- We gebruiken verouderde domeinnaam deelfietsdashboard.nl niet meer
- De database-server is sneller: daardoor binnenkort een snellere site ivm meer werkgeheugen + we kunnen doorgroeien ivm meer schijfruimte
- FusionAuth en de database zijn gescheiden van elkaar: daardoor een meer modulaire opzet, dat heeft voordelen
- FusionAuth heeft nieuwe mogelijkheden, die we mogelijk in de toekomst gaan gebruiken

De gebruiker merkt nog niets van deze update. Binnenkort kan de gebruiker het merken, als we de snellere databaseserver in gebruik gaan maken. FusionAuth (login-systeem) maakt hier al gebruik van.

## Release 2023-01-23

**Kaart**

- 🪄 Nieuwe parkeerduur filter in Aanbod page: >= 30 dagen [#178](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/issues/178)
- 🪄 Nieuw parkeerduurtotaal in infobox [#6](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-api/issues/6)<br />
![screenshot](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-api/assets/899234/a9510ffc-858a-48df-86f2-0c49cb7afb1c)
- 🪄 Bekijk vanaf nu meerdere gemeentes tegelijkertijd, als je toegang hebt tot meer dan 1 gemeente (provincies, aanbieders)
- ✨ Voor admins laadt de kaart met park events nu veel sneller, doordat niet meer gefilterd wordt op 'Toon alleen voertuigen in Nederland'
- 🖌️ 'Zones' nu alleen zichtbaar in de filterbar als een plaats is geselecteerd

**Aanbiederslijst**

- MoveYou heet nu GoAbout
- Bird verwijderd uit de lijst
- FlickBike verwijderd uit de lijst

**Organisatiebeheer**

- 🐛 Fix: Organisatietype "Andere overheid" niet zichtbaar in organisatielijst
- Update tekst: "Data-eigenaar van de volgende gemeentes" -> "Heeft overeenkomst voor de data in volgende gemeentegebied(en)"
- Verwijder 'Deel met organistatie' in tabblad "Data delen" (je kunt nog alleen delen met gebruikers)

**Gebruikersbeheer**

- Update welkomsmailtekst: "Leuk dat je aan de slag gaat met het Dashboard Deelmobiliteit!" -> "Welkom bij het Dashboard Deelmobiliteit!"

**Servicegebieden**

- 🪄 Servicegebieden van aanbieders worden in de database opgeslagen (via GBFS [geofencing_zones.json](https://gbfs.org/reference/#geofencing_zonesjson-added-in-v21)). De eerste aanbieder die servicegebieden levert is CHECK. Er worden incrementele updates van de servicegebieden opgeslagen, zodat je ook terug kunt in de tijd
- 🪄 Nieuwe API voor ophalen van servicegebieden uit de database

**Installatiescript**

- ✨ Nieuw database installatiescript, waardoor je afzonderlijk van elkaar de database en de Dashboard Deelmobiliteit app kunt initialiseren ([commit](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-docs/commit/e0b0d9922b7ddf475df9391c6b56f2d87d153499))
- 🐛 Fix: Redis database laadde geen bestaande data in als je de databaseserver zou stoppen, weggooien en opnieuw zou installeren ([commit](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-docs/commit/e0b0d9922b7ddf475df9391c6b56f2d87d153499#diff-7e126862da612efb636354ce53c9b23e7c390e68a5057b7642b3bb10c4be0720))

## Release 2023-12-14

**Over**

- 🪄 Voeg datakwaliteit-info toe aan Over-pagina [link](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/issues/180)
- 🪄 Voeg link naar docs toe aan Over-pagina [link](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/issues/181)
- "[Over](https://dashboarddeelmobiliteit.nl/over)" pagina toegevoegd aan top menu (daardoor Over en FAQ gemakkelijker vindbaar)

**API key beheer**

- 🪄 Voeg waarschuwing-tekst toe aan API-key beheer: Delen van API-key geeft toegang tot data [link](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/issues/182)

**Organisatiebeheer**

- 🪄 Beheerder kan nu elke gemeente als datagebied toekennen aan een organisatie (Voorheen konden alleen gemeenten met aanbod van voertuigen worden toegoegd) [link](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/issues/177)
- 🪄 Beheerder kan nu datagebieden toekennen aan organisatietype "ANDERE OVERHEID"

**Documentatie-site**

- 🪄 Nieuwe documentatiepagina: '[How to add a feed](https://docs.dashboarddeelmobiliteit.nl/start/how_to_add_a_feed/)' (We hebben de [hr-data docs](https://docs.crow.nl/deelfietsdashboard/hr-dataspec/#how-to-offer-vehicle-type-in-gbfs-deprecated) toegevoegd aan de nieuwe documentatie-site) [link](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-docs/issues/2)
- 🪄 In data feed docs, maak onderscheid tussen data voor monitoring en sturen van aanbieders [link](https://github.com/Stichting-CROW/dashboarddeelmobiliteit-docs/issues/3)

## Release 2023-12-06

**Algemeen**

- 🪄 Toon voertuig-id aan _iedere_ ingelogde gebruiker (bijvoorbeeld in voertuig-popup)

**Exporteer**

- 🪄 Maak Parkeertelling beschikbaar voor alle gebruikers met 'download ruwe data' rechten (niet meer alleen voor admins)

## Release 2023-12-05

**Aanbod**

- 🪄 Nieuwe parkeerduur-filter: _> 30 dagen_
