import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import { defineConfig } from "hardhat/config";
import * as dotenv from "dotenv";

// AJOUT : Configuration de dotenv pour charger les variables d'environnement (.env)
// Sécurité : évite de pousser les clés privées sur GitHub
dotenv.config();

export default defineConfig({
  plugins: [hardhatToolboxViemPlugin],

  // PERSONNALISATION : Version spécifique du compilateur pour correspondre au contrat
  solidity: "0.8.28",

  networks: {
    // AJOUT : Configuration manuelle du réseau Polygon Amoy (Testnet)
    amoy: {
      type: "http",
      // Utilisation de process.env pour protéger l'URL RPC et la clé privée
      url: process.env.RPC_URL!,
      accounts: [process.env.PRIVATE_KEY!]
    }
  }
});