//Let's write a test for the simpleStorage contract.

const { ethers } = require("hardhat")
const { assert, expect } = require("chai")

//Describe is a keyword function used in Mocha and Node
//It takes two param - String and a function.
describe("Simplestorage", function () {
    //Here is where we are going to have all our tests in it.
    //Because of scope reasons
    let simpleStorageFactory, simpleStorage //This will allow us to interact with this variables in the it
    beforeEach(async function () {
        simpleStorageFactory = await ethers.getContractFactory("SimpleStorage")
        simpleStorage = await simpleStorageFactory.deploy()
        //Before each test[it()] we will deploy a contract.
    })
    //Describe what to do before the 'it' function is called

    it("Should start with a fav number of 0", async function () {
        const currentValue = await simpleStorage.retrieve()
        const expectedValue = "0"
        //We use assert and expect from the chai library where we also import it.
        assert.equal(currentValue.toString(), expectedValue)
        expect(currentValue.toString()).to.equal(expectedValue)
    })

    it("should update when we call store function", async function () {
        const expectedValue = "95"
        const txnRequest = await simpleStorage.store(95)
        await txnRequest.wait(1)
        const updatedValue = await simpleStorage.retrieve()

        assert.equal(updatedValue.toString(), expectedValue)
    })
    //Describe the code to run the tests

    // We can also house describe() with beforeEach() and it() within another describe()
    //This is best practice for modularizing and separating our code.

    // in order to run a specific test and not all of them we add grep and a keyword
    // yarn hardhat test --grep store -> store is in the second test and not first. Onlu one test will run.
    // we can also do a it.only(the input the test) to run a specific test.
})
