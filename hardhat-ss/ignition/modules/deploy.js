//Imports
const { isAddress } = require("ethers")
const { ethers, run } = require("hardhat")

//Main function
async function main() {
    //With ethers imported, call our SimpleStorage contract
    const SimpleStorageFactory =
        await ethers.getContractFactory("SimpleStorage")

    //Deploy the contract now
    console.log("Inatoka tu saa hii")
    const simpleStorage = await SimpleStorageFactory.deploy()
    //await the actual contract deployment
    await simpleStorage.waitForDeployment()

    //Getting the contract address
    const contractAddr = await simpleStorage.getAddress()
    console.log(`Hii contract address ni: ${contractAddr}`)
}

//Verify function
//This function takes two args
//Contract address and args which are populated by the contracts constructor outputs.
async function verify(contractAddr, args) {
    /*
    The code in here is meant to 'verify and publish' as the code is being deployed.
        Option 1 - This done through API provided by the block explorer - Etherscan with a tutorial
        Option 2 (This is the simpler approach)- Hardhat building plugins
            Using the hardhat-toolbox plugin - Helps verify the source code for your solidity contracts.
            Adding it to our project - yarn add --dev @nomiclabs/hardhat-etherscan
            In the config file, import it -> require("@nomicfoundation/hardhat-toolbox")
            We are going to need an API from etherscan.io and add it where it is required the import it to hardhat.config.js




    */
    console.log("Wacha ni lole contract kama iko Best")
    
    //Using the run package we should be able to run any yarn hardhat tasks
    //Import it at the top of the page and then write the following
    await run("verify:verify", {
        isAddress: contractAddr,
        constructorArgumens: args
    })

}

//main func call
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
/*

*/
