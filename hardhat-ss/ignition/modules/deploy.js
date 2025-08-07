//Imports
const { isAddress } = require("ethers")
const { ethers, run, network } = require("hardhat")

//Main function
async function main() {
    //With ethers imported, call our SimpleStorage contract
    const SimpleStorageFactory =
        await ethers.getContractFactory("SimpleStorage")

    //Deploy the contract now
    console.log("Tegea kiasi contract itoke...")
    const simpleStorage = await SimpleStorageFactory.deploy()
    //await the actual contract deployment
    await simpleStorage.waitForDeployment()

    //Getting the contract address
    const contractAddr = await simpleStorage.getAddress()
    console.log(`Hii contract address ni: ${contractAddr}`)
    //console.log(simpleStorage.address) //This returns undefined so now we use .target to get the address.

    //Running the verify to make sure it is to our desired network
    if (network.config.chainId == 11155111 && process.env.ETHERSCAN_API_KEY) {
        console.log("Tegea kiasi block ziive...")
        await simpleStorage.deploymentTransaction().wait(6)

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
    console.log("Rada, contract iko best?!")

    try {
        await run("verify:verify", {
            address: contractAddr,
            constructorArgumens: args,
        })
    } catch (e) {
        if (e.message.toLowerCase().includes("already verified")) {
            console.log("Contract imeiva...")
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
The artifact folder hosts the compiled files. So if they are deleted and the cache as well, then new ones will be created. 
This is also important when troubleshooting. You can delete the two folders and recompile them.

 */
