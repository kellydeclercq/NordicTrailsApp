[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/TWZD_Rru)
# web3-pg3-project titel hier

Beschrijf in deze markdown file het **onderwerp** en de **functionaliteit** van jouw project.

> [!IMPORTANT]
> Studenten die PG3 én Web3 in hetzelfde semester opnemen, bouwen en presenteren één project. Je integreert beide vakken in één volwaardig fullstackproduct. Op deze manier moet je minder werk opleveren, wat ruimte creëert voor een focus op kwaliteit.

Benoem welke aspecten van de applicatie welke **minimum** requirements afdekken.
(zie chamilo voor web3 en pg3 opdracht info)

> [!WARNING]
> Je kan niet slagen zonder te voldoen aan alle minimum requirements.

Schrijf compact, weloverwogen en duidelijk. Bullet points zijn ok. We hebben geen interesse in twaalf pagina's _Ai slop_.

IDEE EINDOPDRACHT
**Nordic Trails & Tales: Scandinavisch Wildkampeer & Wandel Platform**
Onderwerp: Een fullstack webapplicatie voor avonturiers om wildkampeerplaatsen (camper/tent) en wandelroutes in scanidanvië te ontdekken, toe te voegen en te beoordelen.
Kernfunctionaliteit: De applicatie biedt een gratis laag met basisinformatie (locaties en GPX-bestanden) en een premium laag met uitgebreide wandelgidsen die ontgrendeld kunnen worden via een eenmalige betaling. Gebruikers kunnen eigen plekken loggen en ongestructureerde reviews achterlaten.

Backend & Cloud (Programmeren Gevorderd 3):
  •	Volledig live op Azure: API's en UI worden gescheiden gedeployd op Azure.
  •	Drie Opslagtypes:
      o	Azure SQL: Relationele data (Users, Routes, Kampeerplaatsen, Betalingsstatussen).
      o	Azure Blob: Opslag van user-generated foto's en GPX-routebestanden.
      o	Azure Cosmos (NoSQL): Opslag van reviews (omdat de structuur hiervan sterk varieert per gebruiker).
  •	Microservices (Eigen services): De backend wordt opgesplitst in minimaal twee services die met elkaar communiceren: beheer spots/routesen een PaymentService om premium content te unlocken via webHooks.
  •	Externe Web Service: Integratie met de OpenWeather API. Bij het opvragen van een specifieke kampeerplaats haalt de backend o.b.v. de coördinaten de actuele weersverwachting op.
  •	Security: Authenticatie en autorisatie (OAuth/Open ID Connect) via Identity Server voor alle beveiligde endpoints.
  •	Documentatie: API endpoints worden gedocumenteerd via OpenAPI met Scalar, inclusief een Postman collection.

Frontend & UI (Web 3):
  •	Tech Stack: React, TypeScript, Vite, React Router en Formik.
  •	Rollen & CRUD: 
      o	User: Kan routes/spots bekijken, eigen locaties toevoegen (Create/Update/Delete) en reviews plaatsen.
      o	Admin: Afgeschermd dashboard voor moderatie (verwijderen van ongepaste reviews/locaties) en toevoegen van Premium content.
  •	Zoeken & Filteren (Server-side): Paginering en filters worden via de API afgehandeld en in React getoond.
  •	Gesimuleerde Betaalflow: Integratie van Mollie of Stripe. Bij aankoop van een "Premium Route" opent de checkout; na een succesvolle webhook-afhandeling in de backend toont React de afgeschermde route-uitleg.
  •	React Context: Een niet-triviale AuthContext of PremiumContext die globaal bijhoudt of de user is ingelogd en welke specifieke premium routes deze user heeft ontgrendeld.
  •	Export functionaliteit: Gebruikers kunnen de routegegevens exporteren door het gekoppelde GPX-bestand te downloaden (en eventueel een PDF-samenvatting van de premium gids).
  •	UX: Consistente styling met duidelijke afhandeling van loading, error, empty en success states tijdens API-calls.
  

