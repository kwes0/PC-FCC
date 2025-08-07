//We will use this task to get the blocknumber of the block we are working on.

const { task } = require("hardhat/config")
//hardhat config has the task function we can call.
//Task function takes a name and a description

//Task definition
task("blockNumber", "Prints the current block number").setAction(
    async (taskArgs, hre) => {
        const blockNamba = await hre.ethers.provider.getBlockNumber()
        console.log(`Hii block mbana ni: ${blockNamba}`)
    },
)

module.exports = {}

/*
    We can add some parameters using the .addParam()
    We can also define what the task should actuallt do by .setAction()
        .setAction() takes two variables - taskArgs, and hre
        hre standards for hardhat environment which has the samr access as the require("hardhat")
    After task definition, we need to add it to the config file so that it is recognizable.
        hardhat.config.js -> require("./tasks/blockNumber")
        In this file, we add a module.export() to export the function.

*/
