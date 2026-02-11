// SPDX-License-Identifier: MIT
// Licence open-source du contrat (obligatoire pour publication)
pragma solidity ^0.8.20;
// Indique la version du compilateur Solidity compatible

contract Investment {

    // Adresse du propriétaire du contrat
    // public = visible sur la blockchain + getter auto généré
    address public owner;

    // mapping = tableau clé → valeur
    // ici : wallet address => montant investi
    mapping(address => uint256) public investments;

    // constructeur exécuté UNE SEULE FOIS au déploiement
    constructor() {
        // msg.sender = adresse qui déploie le contrat
        // donc le déployeur devient owner
        owner = msg.sender;
    }

    // modifier = règle de sécurité réutilisable
    // seulement le owner peut appeler certaines fonctions
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        // require = condition obligatoire
        // si faux → transaction annulée
        _;
        // _ = continue l'exécution de la fonction
    }

    // fonction pour enregistrer un investissement
    // onlyOwner = restriction admin
    function setInvestment(address investor, uint256 amount) public onlyOwner {

        // on enregistre le montant pour cette adresse
        investments[investor] = amount;
    }

    // fonction pour lire un montant
    // view = lecture seule (pas de modification blockchain)
    function getInvestment(address investor) public view returns (uint256) {

        // retourne la valeur stockée
        return investments[investor];
    }
}
