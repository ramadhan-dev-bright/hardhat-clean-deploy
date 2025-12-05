require("@nomicfoundation/hardhat-ethers");
require("hardhat-deploy");
require("dotenv").config();

// Mengambil variabel dari file .env (yang akan kita buat selanjutnya)
const SEPOLIA_RPC_URL = process.env.ALCHEMY_API_KEY || "https://eth-sepolia/example";
const PRIVATE_KEY = process.env.PRIVATE_KEY || "0xkey";

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  defaultNetwork: "hardhat",
  solidity: "0.8.18", // Versi solidity di sini harus sesuai dengan kontrak Anda
  networks: {
    sepolia: {
      url: SEPOLIA_RPC_URL,
      accounts: [PRIVATE_KEY],
      chainId: 11155111,
      blockConfirmations: 6,
    },
  },
  namedAccounts: {
    deployer: {
      default: 0, // di sini berarti akun pertama (index 0) di array accounts
    },
  },
};
