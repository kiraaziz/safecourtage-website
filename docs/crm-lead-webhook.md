# Leads du site → extranet Safe Courtage (CRM)

Contrat entre le site public (`safecourtage-website`) et l’extranet (`https://extranet.safecourtage.fr`).
À transmettre tel quel à l’équipe / la conversation qui développe l’extranet.

## 1. Ce que le site envoie

À chaque demande de devis, le serveur du site fait **un appel HTTP** vers l’extranet :

```
POST https://extranet.safecourtage.fr/api/leads        (valeur de CRM_ENDPOINT)
Content-Type: application/json
Authorization: Bearer <CRM_API_KEY>                     (secret partagé)
Idempotency-Key: SC-LZ8K2Q1A-7F3C:comparator-viewed    (= reference + ":" + stage)
```

Un même prospect peut arriver **deux fois**, avec la même `reference` :

| `stage` | Quand | Que faire dans le CRM |
|---|---|---|
| `comparator-viewed` | Le visiteur a rempli ses coordonnées, les offres s’affichent | **Créer** le lead (statut « Nouveau ») |
| `plan-selected` | Il a choisi une formule et demandé un rappel sur une tranche horaire, ou le devis par e-mail | **Mettre à jour** le lead existant (`reference` = clé unique) avec `quoteRequest.selectedPlan` et `followUp` |

Si un appel avec la même `Idempotency-Key` revient (nouvel essai réseau), ne pas créer de doublon.

## 2. Réponse attendue de l’extranet

| Code | Effet côté site |
|---|---|
| `200` / `201` | Le visiteur voit ses offres. Un e-mail d’alerte part vers l’équipe commerciale. |
| Tout autre code, ou pas de réponse en **10 secondes** | Le visiteur voit « Le service est momentanément indisponible… nous appeler » et aucun e-mail ne part. L’extranet doit donc stocker le lead puis répondre **2xx en moins de 10 s** (traitements lourds en tâche de fond). |
| `401` | À renvoyer si le `Bearer` ne correspond pas au secret. |

## 3. Exemple de corps (JSON)

```json
{
  "source": "safecourtage-web",
  "funnelType": "mutualp-comparator",
  "reference": "SC-LZ8K2Q1A-7F3C",
  "stage": "comparator-viewed",
  "submittedAt": "2026-12-04T14:32:10.000Z",
  "channel": "google-ads",
  "attribution": {
    "gclid": "Cj0KCQiA…",
    "utmSource": "google",
    "utmMedium": "cpc",
    "utmCampaign": "mutuelle-senior-idf",
    "utmTerm": "mutuelle senior pas cher",
    "landingPage": "/mutuelle-sante?gclid=Cj0KCQiA…",
    "referrer": "https://www.google.com",
    "firstSeenAt": "2026-12-04T14:29:51.000Z"
  },
  "lead": {
    "civility": "Mme",
    "firstName": "Claire",
    "lastName": "Martin",
    "email": "claire.martin@example.com",
    "phone": "0612345678",
    "postalCode": "75011",
    "preferredCallback": "matin",
    "comment": "Je change de voiture le mois prochain.",
    "consent": true
  },
  "quoteRequest": {
    "insuranceType": "sante",
    "beneficiaries": "couple",
    "profile": { "birthYear": "1962", "spouseBirthYear": "1964", "regimeSocial": "retraite" },
    "coverageNeeds": { "soinsCourants": "moyen", "hospitalisation": "renforce", "optique": "renforce", "dentaire": "moyen" },
    "selectedPlan": null,
    "simulatedOffers": [ { "id": "essentielle", "name": "Formule Essentielle", "monthlyPrice": 92.4 } ]
  }
}
```

### Champs à stocker en priorité

| Champ | Usage dans le CRM |
|---|---|
| `reference` | Identifiant unique du lead (clé de mise à jour) |
| `channel` | **Source du lead**, valeurs fixes : `google-ads`, `paid-other`, `organic-search`, `referral`, `direct` |
| `attribution.utmCampaign`, `utmTerm` | Campagne et mot-clé Google Ads qui ont amené le prospect |
| `attribution.gclid` | À conserver : permet de renvoyer la vente à Google Ads (conversions hors ligne) |
| `lead.*` | Fiche contact. `preferredCallback` vaut toujours `des-que-possible` : la tranche horaire choisie est dans `followUp`. `comment` : texte libre laissé par le prospect (1000 caractères max), `""` s’il n’a rien écrit |
| `followUp` | Rempli au `stage` `plan-selected`, sinon `null`. `{ "channel": "callback", "callbackSlot": "matin" }` = rappeler sur cette tranche : `des-que-possible`, `matin` (9h–12h), `midi` (12h–14h), `apres-midi` (14h–18h), `soir` (18h–20h). `{ "channel": "email" }` = le site a envoyé le devis par e-mail à `lead.email` |
| `quoteRequest.insuranceType` | `sante`, `auto`, `habitation`, `emprunteur`, `rcpro` |
| `quoteRequest.selectedPlan` | Formule choisie (rempli au `stage` `plan-selected`) |
| `quoteRequest.auto` | **Assurance auto uniquement** (sinon `null`) : les 7 réponses du devis auto. `category` (type de véhicule : `petite-citadine`, `citadine`, `compacte`, `suv`, `premium`, `sportive`). Véhicule : `plate` (immatriculation, ex. `"AB-123-CD"`), ou à défaut `brand` (marque) et `model` (modèle) : `""` pour ce qui n’a pas été saisi. `age` (âge du conducteur principal, ex. `"35"`), `licenseSeniority` (`moins-3`, `3-plus` ans de permis), `bonus` (coefficient bonus-malus saisi, de `"0.50"` à `"3.50"`, deux décimales, point décimal : `"1.00"` = sans bonus, au-dessus = malus ; `"inconnu"` si le prospect a répondu « Je ne sais pas »), `insured` (`oui`, `non` : assuré actuellement). Le code postal est dans `lead.postalCode`. Les 3 `simulatedOffers` sont alors Au tiers, Tiers étendu et Tous risques, avec `monthlyPrice` et `annualPrice` (euros, tarifs fictifs) |
| `quoteRequest.autoSummary` | Les mêmes réponses auto en texte lisible : liste de `{ "label": "Bonus-malus", "value": "50 %" }`, prête à afficher dans la fiche du lead |

`attribution` peut être vide (`{}`) si le visiteur est arrivé directement ; `channel` vaut alors `direct`.

### Leads du simulateur PER (`funnelType: "per-simulator"`)

Le simulateur Plan Épargne Retraite (`/lp/plan-epargne-retraite`) envoie ses leads au **même endpoint**,
avec les mêmes en-têtes (`Authorization`, `Idempotency-Key` = `reference:stage`). Le champ `funnelType`
les distingue : `"per-simulator"` au lieu de `"mutualp-comparator"`. Un seul envoi par lead,
`stage: "simulation-lead"` (le prospect a laissé ses coordonnées, puis vu sa simulation).

Mêmes champs que ci-dessus : `source`, `reference`, `submittedAt`, `channel`, `attribution` (dont `gclid`),
`journey` (`entry: "lp-per"`) et `security`. À la place de `lead` / `quoteRequest` :

```json
{
  "lead": {
    "firstName": "Test",
    "lastName": "Test",
    "phone": "0612345678",
    "email": "test@example.com",
    "comment": "",
    "consent": true
  },
  "per": {
    "answers": {
      "status": "salarie",
      "age": 40,
      "retirementAge": 64,
      "income": 42500,
      "family": "seul",
      "children": "0",
      "spouseIncome": 0,
      "mode": "mixte",
      "initial": 50000,
      "monthly": 200
    },
    "summary": [{ "label": "Situation professionnelle", "value": "Salarié" }, "…"],
    "simulation": {
      "years": 24, "capital": 223700, "totalPaid": 107600, "gains": 116100,
      "initial": 50000, "yearlyPayment": 2400, "deductible": 2400, "ceiling": 4710,
      "marginalRate": 0.3, "taxBefore": 5854, "firstYearTaxSaving": 1413, "yearlyTaxSaving": 720,
      "monthlyEffort": 140, "totalTaxSaving": 17973, "annualReturn": 0.04
    }
  }
}
```

Codes : `status` = `salarie` | `independant` | `fonctionnaire` | `autre` ; `income` et `spouseIncome` = revenu
net imposable annuel saisi, en euros (`spouseIncome` vaut `0` pour une personne seule) ; `family` = `seul` |
`couple` ; `children` = `"0"` à `"4"` (`"4"` = 4 ou plus) ; `mode` = `unique` (versement initial seul) |
`mensuel` | `mixte` (les deux), `initial` et `monthly` valent `0` quand le mode ne les prévoit pas.
`firstYearTaxSaving` compte le versement initial, `yearlyTaxSaving` les années suivantes. Montants en euros, `marginalRate`
et `annualReturn` en fraction (0.3 = 30 %). La simulation est **recalculée par le serveur** à partir des réponses.

### Leads de l’estimateur assurance emprunteur (`funnelType: "loan-insurance-estimator"`)

L’estimateur rapide (`/simulateur-emprunteur` sur le site, `/lp/assurance-emprunteur` pour Google Ads) envoie
ses leads au **même endpoint**, mêmes en-têtes. Un seul envoi par lead, `stage: "estimate-lead"` (le prospect a
laissé ses coordonnées, puis vu son estimation). `journey.entry` vaut `site` ou `lp-emprunteur`.

```json
{
  "lead": {
    "firstName": "Test",
    "lastName": "Test",
    "phone": "0612345678",
    "email": "test@example.com",
    "comment": "",
    "consent": true
  },
  "loan": {
    "answers": {
      "situation": "en-cours",
      "borrowers": "deux",
      "age": 45,
      "coAge": 44,
      "amount": 150000,
      "years": 15
    },
    "summary": [{ "label": "Situation", "value": "Prêt immobilier en cours" }, "…"],
    "estimate": { "monthly": 25.63, "perBorrower": [15, 10.63], "coverShare": 0.5, "totalCost": 4613, "years": 15 },
    "hypotheses": ["Non-fumeur, sans risque de santé particulier", "…"]
  }
}
```

Codes : `situation` = `nouveau` | `en-cours` ; `borrowers` = `seul` | `deux` ; `coAge` vaut `0` pour un
emprunteur seul ; `amount` = montant du prêt, ou capital restant dû pour un prêt en cours (euros) ; `years` = durée,
ou durée restante. `estimate.monthly` est le tarif indicatif affiché (euros, centimes), `totalCost` ce tarif sur la
durée. L’estimation est **recalculée par le serveur** ; c’est un exemple tarifaire, le devis réel reste à établir.

### Leads de l’estimateur assurance habitation (`funnelType: "home-insurance-estimator"`)

L’estimateur rapide (`/simulateur-habitation` sur le site, `/lp/assurance-habitation` pour Google Ads) envoie
ses leads au **même endpoint**, mêmes en-têtes. Un seul envoi par lead, `stage: "estimate-lead"` (le prospect a
laissé ses coordonnées, puis vu son tarif). `journey.entry` vaut `site` ou `lp-habitation`.

```json
{
  "lead": {
    "firstName": "Test",
    "lastName": "Test",
    "phone": "0612345678",
    "email": "test@example.com",
    "comment": "",
    "consent": true
  },
  "home": {
    "answers": {
      "homeType": "maison",
      "status": "proprietaire",
      "usage": "principale",
      "surface": 110,
      "postalCode": "69003",
      "city": "Lyon"
    },
    "summary": [{ "label": "Logement", "value": "Maison" }, "…"],
    "estimate": { "monthly": 39.81, "yearly": 478, "zone": "raised" },
    "guarantees": ["Incendie", "Dégâts des eaux", "Responsabilité civile", "Événements climatiques"],
    "hypotheses": ["Formule multirisque standard, franchise habituelle", "…"]
  }
}
```

Codes : `homeType` = `appartement` | `maison` ; `status` = `locataire` | `proprietaire` (occupant) | `pno`
(propriétaire non occupant) ; `usage` = `principale` | `secondaire` (occupants) ou `loue` | `vacant` (PNO) ;
`surface` en m² ; `city` vaut `""` si la commune n’a pas pu être trouvée. `estimate.zone` = `standard` | `raised` |
`high` | `dom` (majoration géographique). L’estimation est **recalculée par le serveur** ; c’est un exemple
tarifaire, le devis réel reste à établir.

## 4. Être prévenu d’un nouveau lead

1. **E-mail immédiat** (déjà en place côté site) : dès que l’extranet a répondu 2xx, un e-mail part vers
   `LEAD_ALERT_TO` avec le nom, le téléphone (bouton « Appeler »), la source (« Google Ads »), la campagne
   et un lien « Ouvrir dans le CRM » (`CRM_LEAD_URL` + `reference`). Sujet :
   `Nouveau lead Google Ads · Santé · Claire Martin`.
2. **Dans l’extranet** (à développer côté CRM) :
   - liste des leads triée par date, avec un badge **« Nouveau »** tant que personne ne l’a ouvert ;
   - colonne / filtre **Source** basé sur `channel` (badge « Google Ads ») et **Campagne** (`utmCampaign`) ;
   - compteur de nouveaux leads dans le menu, et notification interne à l’agent assigné.

## 5. Mesurer les ventes Google Ads (étape suivante)

Quand un lead devient client, l’extranet peut exporter `gclid` + date + montant et les importer dans
Google Ads (« Conversions hors ligne »). Google Ads optimise alors les enchères sur les **ventes réelles**,
pas seulement sur les formulaires remplis.

## 6. Configuration du site (`.env`)

```
CRM_ENDPOINT=https://extranet.safecourtage.fr/api/leads
CRM_API_KEY=<secret partagé avec l’extranet>
CRM_LEAD_URL=https://extranet.safecourtage.fr/leads/
SMTP_HOST=…  SMTP_PORT=587  SMTP_USER=…  SMTP_PASS=…
LEAD_ALERT_TO=<boîte de l’équipe commerciale>
LEAD_ALERT_FROM="Safe Courtage – Site <noreply@safecourtage.fr>"
```
