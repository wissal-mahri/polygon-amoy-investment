
# Atelier 1 : Smart Contract d'Investissement sur Polygon

**Présentation du projet**
Ce projet consiste en la conception et le déploiement d'un Smart Contract Solidity sur le réseau Polygon Amoy. L'objectif principal est de mettre en œuvre une gestion de données décentralisée permettant d'associer des montants d'investissement à des adresses de portefeuilles spécifiques.

## Objectif pédagogique
Ce projet a été réalisé dans le cadre d’un atelier d’apprentissage blockchain visant à comprendre le cycle complet de vie d’un smart contract : écriture, compilation, déploiement et interaction.


## Architecture et fonctionnement

### L'interaction avec le contrat repose sur trois piliers :

**Wallet (MetaMask Flask) :** Utilisé pour signer les transactions et fournir l'identité de l'expéditeur via la clé privée. L'édition Flask est privilégiée pour ses fonctionnalités de développement avancées sur les réseaux de test.


**Smart Contract (Solidity) :** Reçoit les appels, exécute la logique métier et vérifie les permissions via le rôle Owner.

## Fonctionnalités du Smart Contract

- Associer une adresse wallet à un montant d’investissement
- Lire publiquement les investissements enregistrés
- Restreindre l’écriture des données à l’owner
- Garantir l’intégrité des données grâce à la blockchain


**Blockchain (Polygon) :** Enregistre l'état final du contrat de manière immuable après la validation du bloc.

## Configuration technique
**Version du compilateur :** Solidity 0.8.28.

**Framework :** Hardhat avec l'intégration de la bibliothèque Viem.

**Résolution de modules :** Node16 (configuré dans le tsconfig.json pour le support des imports JSON et ESM).

**Sécurité :** Utilisation de dotenv pour l'isolation des variables d'environnement (clés privées et URLs RPC).

## Analyse du stockage On-chain

### Données stockées on-chain

**Mapping des investissements :** Permet de conserver une trace infalsifiable et publique des fonds attribués à chaque adresse.

**État de propriété (Owner) :** Nécessaire pour restreindre l'accès aux fonctions sensibles du contrat.

## Données exclues du stockage on-chain

**Informations personnelles :** Pour des raisons de confidentialité et de conformité RGPD (noms, contacts), les données d'identité ne sont pas stockées sur le registre public.

**Contenus volumineux :** Afin d'optimiser les frais de gaz, les documents justificatifs sont stockés hors-chaîne (ou via un hash de référence IPFS).

## Procédure d'installation
Installation des dépendances :

```bash
npm install
```

## Configuration du fichier .env :

Plaintext
PRIVATE_KEY=ma_cle_privee
RPC_URL=mon_url_rpc_amoy
Compilation du contrat :


```bash
npx hardhat compile
```
Déploiement :

```bash
npx hardhat run scripts/deploy.ts --network amoy
```

## Références de déploiement

- **Adresse du contrat :** `0x9fdb66c602b40abe9dc5354e9c754b17860c9d6c`
- **Réseau :** Polygon Amoy Testnet
- **Explorateur :** PolygonScan (Amoy)


## Schéma d’architecture

```
Utilisateur (Wallet)
        ↓ signe transaction
Smart Contract (Logique)
        ↓ valide
Blockchain Polygon
        ↓ stocke
Données immuables
```


## Conclusion
Ce projet démontre les principes fondamentaux des applications décentralisées : transparence, sécurité, traçabilité et absence d’intermédiaire. Il constitue une base pour le développement d’applications blockchain plus avancées intégrant des interfaces frontend et une logique métier plus complexe.

⚠️ Ce projet est une démonstration pédagogique. Aucun fonds réel n’est manipulé.
