const ethers = require("ethers");
const fs = require("fs");
require("dotenv").config();

async function encryptKey() {
  //We will create a new wallet instance to import to deploy.js
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY);

  //After calling the private key, we need to encrypt the new wallet that was created as below. encrypt() takes a password and key.
  const encryptedJsonKey = await wallet.encrypt(
    process.env.PRIVATE_KEY_PASSWORD,
    process.env.PRIVATE_KEY
  ); //This encrypts the key with the password and the output should be saved.

  fs.writeFileSync("./.encryptedKey.json", encryptedJsonKey); //This writeFileSync() will write the save the key in the new file that is in quotes.
  //Now that we have the above we can delete the password and the key in the .env file
  //We can also now change how we have called the wallet in our deploy file.
}

encryptKey()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
