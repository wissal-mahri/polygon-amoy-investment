# 📄 Whitepaper — Registre d’Investissement Décentralisé

## 1. Introduction
Ce document présente la conception d’un système de gestion d’investissements basé sur la blockchain **Polygon**. 

L’objectif est de remplacer les registres traditionnels centralisés par un **Smart Contract**, afin de garantir :
* **Transparence**
* **Immuabilité**
* **Sécurité**
* **Traçabilité**

Ce projet a été réalisé dans un cadre pédagogique pour démontrer le fonctionnement complet d’une application blockchain.

---

## 2. Architecture Technique
Le système repose sur une architecture décentralisée composée de trois éléments principaux :

### 🔹 Smart Contract
* **Langage** : Solidity 0.8.28
* **Rôle** : Gérer la logique métier et stocker les données on-chain.

### 🔹 Réseau Blockchain
* **Réseau** : Polygon Amoy Testnet
* **Type** : Layer 2
* **Avantage** : Frais de transaction faibles et rapidité de validation.

### 🔹 Interface Wallet
* **Outil** : MetaMask Flask
* **Fonctions** : 
    * Signer les transactions.
    * Authentifier l’utilisateur.
    * Envoyer les interactions vers le contrat.

---

## 3. Mécanismes de Sécurité et Gouvernance
Le contrat implémente plusieurs mécanismes de sécurité essentiels :

### 🔐 Ownership
Seul l’administrateur (`owner`) peut modifier les investissements via le modificateur de sécurité.
* **Bénéfice** : Protection contre les modifications non autorisées.

### ⛓ Immuabilité
Une fois validée sur la blockchain :
* Une transaction ne peut pas être supprimée.
* Une donnée ne peut pas être modifiée sans laisser une trace historique.

### 🔢 Validation des données
Utilisation du type de donnée `uint256`. 
* **Permet** : Une précision mathématique absolue et une sécurité accrue des calculs financiers.

---

## 4. Stratégie de Stockage (On-chain vs Off-chain)
Une séparation des données est appliquée pour optimiser performance et confidentialité.

### ✅ Données stockées On-chain
* Montants investis.
* Adresses publiques des portefeuilles.
* **Pourquoi ?** Indispensable pour garantir la preuve cryptographique et la transparence du registre.

### ❌ Données stockées Off-chain
* Identité réelle des personnes.
* Documents personnels (KYC).
* **Pourquoi ?** Protéger la vie privée (RGPD) et réduire les coûts de gaz.

---

## 5. Guide de Déploiement

### ⚙️ Framework utilisé
* **Hardhat** & **Viem**

### 📦 Installation
```bash
npm install