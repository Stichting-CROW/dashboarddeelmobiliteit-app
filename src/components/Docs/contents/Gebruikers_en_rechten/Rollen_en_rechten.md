Op deze pagina lees je welke rollen er in het Dashboard Deelmobiliteit zijn en welke rechten bij elke rol horen. Organisaties kunnen dit overzicht gebruiken voor hun eigen autorisatiematrix. Het opstellen en controleren van die autorisatiematrix is een taak van de organisatie zelf.

## Hoe rechten zijn opgebouwd

Wat een gebruiker mag, hangt af van drie dingen:

1. **Het type organisatie** waar de gebruiker bij hoort. Dat bepaalt welke data iemand ziet.
2. **Losse rechten per gebruiker**, die je aan- of uitvinkt bij het beheren van een gebruiker.
3. **Gedeelde data**: andere organisaties kunnen hun data via "Data delen" delen met een gebruiker of met diens hele organisatie.

## 1. Welke data iemand ziet, per type organisatie

| Type organisatie | Welke data |
|---|---|
| Gemeente | Data van alle aanbieders binnen de eigen gemeente(n) |
| Andere overheid | Data van alle aanbieders binnen de toegekende gemeente(n) |
| Aanbieder | Alleen de eigen aanbiederdata, in heel Nederland |
| Ander bedrijf | Alleen data die is toegekend of gedeeld |
| Super admin (beheerorganisatie) | Alle data in heel Nederland |

Daarnaast ziet een gebruiker alle data die andere organisaties met hem of haar hebben gedeeld.

## 2. Rollen en rechten

Uitleg van de kolommen:

- **Gebruiker** is iedere ingelogde gebruiker zonder extra rechten.
- **Zones** staat voor het recht "Kan zones beheren".
- **Ruwe data** staat voor het recht "Kan ruwe data downloaden".
- **Kernteam** staat voor "Onderdeel van het kernteam".
- **Org.-admin** is de organisatie-admin.

| Functie | Gast | Gebruiker | Zones | Ruwe data | Kernteam | Org.-admin | Super-admin |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Openbare kaart, documentatie en veelgestelde vragen | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Kaart en statistieken met data van eigen organisatie | | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Beleidszones bekijken | | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Standaardrapportage downloaden | | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Eigen API-keys beheren | | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Beleidszones aanmaken, wijzigen en publiceren ¹ | | | ✓ | | | | ✓ ² |
| Parkeertelling en ruwe data exporteren | | | | ✓ | | | ✓ |
| Ontvangen van mailings voor contactpersonen | | | | | ✓ | | |
| Gebruikers van eigen organisatie beheren | | | | | | ✓ | ✓ |
| Rechten toekennen aan gebruikers ³ | | | | | | ✓ | ✓ |
| Data van eigen organisatie delen | | | | | | ✓ | ✓ |
| Gebruikerslijst exporteren | | | | | | ✓ (eigen org.) | ✓ (alle) |
| Vergunningseisen ook met terugwerkende kracht wijzigen ⁴ | | | | | | ✓ | ✓ |
| Organisaties beheren | | | | | | | ✓ |
| Jaarbijdrage exporteren | | | | | | | ✓ |
| Alle gebruikers e-mailen | | | | | | | ✓ |
| Handmatige afkeuringen bij datakwaliteit | | | | | | | ✓ |

Toelichting bij de voetnoten:

1. "Kan zones beheren" kan alleen worden aangezet bij gebruikers van een gemeente, een andere overheid of de beheerorganisatie. Aanbieders kunnen nooit zones bewerken.
2. Een super-admin mag ook zonder dit recht zones bewerken.
3. **Let op:** een organisatie-admin kan alle rechten toekennen, ook "Organisatie-admin" zelf en "Kan ruwe data downloaden". De organisatie-admin bepaalt dus feitelijk de autorisaties binnen de eigen organisatie.
4. Gewone gebruikers kunnen vergunningseisen alleen wijzigen vanaf vandaag en verder in de toekomst.

**Kernteam** geeft geen extra functies in het dashboard. Het markeert iemand als contactpersoon van de organisatie, en de beheerorganisatie gebruikt dat om mailings alleen naar contactpersonen te sturen.

## Overzicht van gebruikers en hun rechten exporteren

Een organisatie-admin kan een overzicht van alle gebruikers en hun rechten downloaden. Ga naar **Beheer → Gebruikers** en klik op **"Exporteer gebruikers als spreadsheet"**. Je krijgt dan een CSV-bestand met per gebruiker:

- E-mailadres
- Organisatie
- Super-admin
- Organisatie-admin
- Kernteam
- Zones beheren
- Ruwe data downloaden

Een organisatie-admin krijgt alleen de gebruikers van de eigen organisatie. De export volgt de zoekterm die op dat moment actief is.

Welke data een gebruiker ziet, staat niet in de export. Dat zie je per gebruiker onder **Toegang tot data** als je de gebruiker opent in **Beheer → Gebruikers**.
