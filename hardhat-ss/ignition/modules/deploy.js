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

    //Running the verify to make sure it is to our desired network
    if (network.config.chainId == 11155111 && process.env.ETHERSCAN_API_KEY) {

        await simpleStorage.waitForDeployment()

        await verify(contractAddr, [])
    }
}

async function verify(contractAddr, args) {
   
    console.log("Wacha ni lole contract kama iko best")

    
    try {
        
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
