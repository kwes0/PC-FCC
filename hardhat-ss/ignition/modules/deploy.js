//Imports
const { isAddress } = require("ethers")
const { ethers, run, network } = require("hardhat")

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
    console.log(simpleStorage.address)

    //Running the verify to make sure it is to our desired network
    if (network.config.chainId == 11155111 && process.env.ETHERSCAN_API_KEY) {
        console.log("Tulia tumochoe blocks...")
        await simpleStorage.deploymentTransaction().wait(6)
        //Wait is method is called on the result of deploymentTransaction(), thus both called on each

        //await verify(contractAddr, [])
        await verify(simpleStorage.target, [])

    }

    // Interacting with contracts in hardhat
    const currentValue = await simpleStorage.retrieve()
    console.log(`Current value of ${contractAddr} is ${currentValue}`)
    //Updating the current value
    const txnResponse = await simpleStorage.store(7)
    await txnResponse.wait(1)
    const updatedValue = await simpleStorage.retrieve()
    console.log(`The new value is ${updatedValue}`)

}

async function verify(contractAddr, args) {
    console.log("Wacha ni lole contract kama iko best")

    try {
        await run("verify:verify", {
            address: contractAddr,
            constructorArgumens: args,
        })
    } catch (e) {
        if (e.message.toLowerCase().includes("already verified")) {
            console.log("Already verified")
        } else {
            console.log(e)
        }
    }
}

//main func call
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
/*
There was a bug in the verify code 
    - in the function verify, where we run verify task, I wrote isAddress instead of address because it is the type we are looking for. 
    - In the if statement, when verifying and passing the address, we go with simpleStorage.target instead of .address
    - await simpleStorage.deploymentTransaction().wait(6) -> Wait is method is called on the result of deploymentTransaction(), thus both called on each

*/
