//Imports
const { isAddress } = require("ethers")
const { ethers, run, network } = require("hardhat")
/*
    From our code we can run any task(yarn hardhat) from our code using a run package. For example above including run from hardhat
    run will allow us to run any hardhat task from the code.
    To know what we can do with a task -> yarn hardhat <task name> --help. Include --no-compile to just run support command

    NETWORK
    we might need to verify the code in specific networks and not local network. 
    With network we will be able to put chainId to work. -> console.log(network.config) in our main()

*/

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

    //Running the verify to make sure it is to our desired network
    if (network.config.chainId == 11155111 && process.env.ETHERSCAN_API_KEY) {
        //Before verification we need to wait for transaction deployment
        await simpleStorage.waitForDeployment()
        //Verify the contract. Takes an argument address and since there are no constructor it will be an empty list
        //Remember verify is a promise
        await verify(contractAddr, [])
    }
}

//Verify function
//This function takes two args
//Contract address and args which are populated by the contracts constructor outputs.
async function verify(contractAddr, args) {
    /*
    The code in here is meant to 'verify and publish' as the code is being deployed.
        Option 1 - This done through API provided by the block explorer - Etherscan with a tutorial
        Option 2 (This is the simpler approach)- Hardhat building plugins
            Using the hardhat-toolbox plugin
            In the config file, import it -> require("@nomicfoundation/hardhat-toolbox")
            We are going to need an API from etherscan.io and add it where it is required the import it to hardhat.config.js
    */
    console.log("Wacha ni lole contract kama iko best")

    //Using the run package we should be able to run any yarn hardhat tasks
    //Import it at the top of the page and then write the following
    //We do verify:verify - because we will need to run yarn hardhat verify and in the verify task we will can add verify as our positional argument.
    try {
        //running a try...catch because contract could already be verified and thus catch the err.
        await run("verify:verify", {
            isAddress: contractAddr,
            constructorArgumens: args,
        })
    } catch (e) {
        if (e.message.toLowerCase().includes("already verified")) {
            console.log("Already verified")
        } else {
            console.log(e)
        }
    }
    /*
        In the github for verification task, we can see a list of other things we can do with the task in our code. verify:verify 
        run takes two parameters - task and a list of actual parameters.
    */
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
