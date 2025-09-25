// Step 1: Check balance
function checkBalance(balance, amount) {
  return new Promise((resolve, reject) => {
    console.log("Checking balance...");
    setTimeout(() => {
      if (balance >= amount) {
        resolve(balance);
      } else {
        reject("❌ Insufficient funds");
      }
    }, 1000);
  });
}

// Step 2: Deduct amount
function deductAmount(balance, amount) {
  return new Promise((resolve, reject) => {
    console.log("Deducting amount...");
    setTimeout(() => {
      if (amount > 0) {
        resolve(balance - amount);
      } else {
        reject("❌ Invalid amount");
      }
    }, 1000);
  });
}

// Step 3: Confirm transaction
function confirmTransaction(newBalance) {
  return new Promise((resolve) => {
    console.log("Confirming transaction...");
    setTimeout(() => {
      resolve(`✅ Transaction complete. New balance: $${newBalance}`);
    }, 1000);
  });
}

// -----------------------
// Randomized values
// -----------------------

// Random balance between 100 and 1000
let balance = Math.floor(Math.random() * 901) + 100;

// Random transfer amount between 50 and 700
let amount = Math.floor(Math.random() * 651) + 50;

console.log(`💰 Starting balance: $${balance}`);
console.log(`💸 Trying to transfer: $${amount}`); 

// Run the transaction flow
checkBalance(balance, amount)
  .then((bal) => deductAmount(bal, amount))
  .then((newBal) => confirmTransaction(newBal))
  .then((message) => console.log(message))
  .catch((err) => console.error(err));