const ethers = require("ethers");
const fs = require("fs-extra");
//In order to pull the variables, we need to be able to add them here.
require("dotenv").config();

async function main() {
  const provider = new ethers.providers.JsonRpcProvider(process.env.RPC_URL);

  //With .env file and importing the config file then our importation and use looks like below now
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

  const abi = fs.readFileSync("./SimpleStorage_sol_SimpleStorage.abi", "utf8");
  const binary = fs.readFileSync(
    "./SimpleStorage_sol_SimpleStorage.bin",
    "utf8"
  );

  const contractFactory = new ethers.ContractFactory(abi, binary, wallet);

  console.log("Deploying...");
  const contract = await contractFactory.deploy({ gasLimit: 3000000 });

  console.log(`Contract Address: ${contract.address}`);

  await contract.deployTransaction.wait(1);

  const currentFavNumber = await contract.retrieve();
  console.log(currentFavNumber);
  console.log(currentFavNumber.toString());

  const transactionResponse = await contract.store("7");

  const txnReceipt = await transactionResponse.wait(1);
  const updatedFavNumber = await contract.retrieve();
  console.log(`Updated fav number is: ${updatedFavNumber}`);
}

main()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
