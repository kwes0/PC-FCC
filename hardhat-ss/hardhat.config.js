require("@nomicfoundation/hardhat-toolbox")
require("dotenv").config()
// require("@nomicfoundation/hardhat-toolbox")
/*
    With the toolbox in place I don't have to have etherscan or waffle plugin mentioned here. 
*/

/** @type import('hardhat/config').HardhatUserConfig */

//Networks RPC_URL
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL
const GANACHE_RPC_URL = process.env.GANACHE_RPC_URL

//ACCOUNTS for private Key
const SEPOLIA_PVT_KEY = process.env.SEPOLIA_PRIVATE_KEY
const GANACHE_PVT_KEY = process.env.GANACHE_PRIVATE_KEY

//API keys
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY

module.exports = {
    //Define the network explicitly
    defaultNetwork: "hardhat",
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
    },

    solidity: "0.8.19",

    //Adding the etherscan apiKey to use with the plugin for etherscan
    etherscan: {
        apiKey: ETHERSCAN_API_KEY,
    },
}

/*
Changing imports to just hardhat-tools combines all the tools necessary to deploy contract. 
    I am able to run yarn hardhat to verify the contract. 

*/
