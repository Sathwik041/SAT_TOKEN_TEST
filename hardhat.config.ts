import type { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const PRIVATE_KEY = "0x4853f065fa2eef4fe48de506bf2d828e9dacfbbdf2884bbdc4bed3354ac64ad3";


const config: HardhatUserConfig = {
  solidity: "0.8.28",

  networks: {
    monadTestnet: {
      url: process.env.RPC_URL || "https://rpc-testnet.monadinfra.com",
      chainId: 10143,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
      timeout: 120000,
      httpHeaders: {
        "Content-Type": "application/json",
        "User-Agent": "Hardhat",
      },
      gas: "auto",
      gasPrice: "auto",
      allowUnlimitedContractSize: true,
    },
  },

  // Retry configuration for failed RPC calls
  mocha: {
    timeout: 120000,
  },
};

export default config;
