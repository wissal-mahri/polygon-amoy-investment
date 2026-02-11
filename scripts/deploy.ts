import { createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { polygonAmoy } from "viem/chains";
import * as dotenv from "dotenv";

// AJOUT : Chargement des variables d'environnement pour la sécurité
dotenv.config();

async function main() {
  // CONFIGURATION DU COMPTE : Transformation de la clé privée en objet "Account" Viem
  const account = privateKeyToAccount(process.env.PRIVATE_KEY as `0x${string}`);

  // INITIALISATION DU CLIENT : Configuration du client Wallet avec le réseau Polygon Amoy
  const client = createWalletClient({
    account,
    chain: polygonAmoy,
    transport: http(process.env.RPC_URL)
  });

  // RÉCUPÉRATION DES ARTIFACTS : Importation dynamique de l'ABI et du Bytecode
  // Note : L'utilisation d'import dynamique permet de lire les données compilées par Hardhat
  const contractData = (await import("../artifacts/contracts/Investment.sol/Investment.json")) as any;
  const abi = contractData.abi;
  const bytecode = contractData.bytecode;

  // DÉPLOIEMENT : Envoi de la transaction de création du contrat sur la blockchain
  const hash = await client.deployContract({
    abi,
    bytecode: bytecode as `0x${string}`,
  });

  // LOG : Affichage du hash de transaction pour le suivi sur PolygonScan
  console.log("TX Hash:", hash);
}

main();