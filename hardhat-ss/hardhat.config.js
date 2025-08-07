require("@nomicfoundation/hardhat-toolbox")
require("dotenv").config()
require("./tasks/blockNumber") //Add task blockNumber.

/** @type import('hardhat/config').HardhatUserConfig */

//Networks RPC_URL
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL
const GANACHE_RPC_URL = process.env.GANACHE_RPC_URL
const LH_RPC_URL = process.env.LOCALHOST_RPC_URL

//ACCOUNTS for private Key
const SEPOLIA_PVT_KEY = process.env.SEPOLIA_PRIVATE_KEY
const GANACHE_PVT_KEY = process.env.GANACHE_PRIVATE_KEY
const LH_PVT_KEY = process.env.LOCALHOST_PRIVATE_KEY

//API keys
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY

module.exports = {
    //Define the network explicitly
    defaultNetwork: "localhost",
    //Deploy to other networks as well.
    networks: {
        sepolia: {
            url: SEPOLIA_RPC_URL,
            accounts: [SEPOLIA_PVT_KEY],
            chainId: 11155111,
        },
        ganache: {
            url: GANACHE_RPC_URL,
            accounts: [GANACHE_PVT_KEY],
            chainId: 1337,
        },
        localhost: {
            url:LH_RPC_URL,
            accounts:[LH_PVT_KEY], //We don't need to place them because still because hardhat does it automatically
            chainId:31337 //This is the same as the hardhat chain ID
        },
    },

    solidity: "0.8.19",

    //Adding the etherscan apiKey to use with the plugin for etherscan
    etherscan: {
        apiKey: ETHERSCAN_API_KEY,
    },
}

//An example of a sample hardhat task in the config file - https://hardhat.org/hardhat-runner/docs/guides/tasks
// task("accounts", " Prints the list of accounts", async (taskArgs, hre) => {
//     const accounts = await hre.ethers.getSigners()

//     for (const account of accounts) {
//         console.log(account.address)
//     }
// })
