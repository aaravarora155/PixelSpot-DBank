import { dbank } from "../../declarations/dbank";

async function updateBalance() {
  const balance = await dbank.checkBalance();
  document.getElementById("value").innerText = balance.toFixed(2);
}

window.addEventListener("load", async function(){
  await dbank.compoundInterest();
  await updateBalance();
});

document.querySelector("form").addEventListener("submit", async function(event){
  event.preventDefault();
  
  const button = document.getElementById("submit-btn");
  const topUpInput = document.getElementById("input-amount");
  const withdrawalInput = document.getElementById("withdrawal-amount");

  const topUp = parseFloat(topUpInput.value);
  const withdrawal = parseFloat(withdrawalInput.value);

  // Disable submit button during the transaction to prevent double submission
  button.setAttribute("disabled", true);
  button.value = "Processing...";

  try {
    if (!isNaN(topUp)){
      await dbank.deposit(topUp);
    }
    if (!isNaN(withdrawal)){
      await dbank.withdraw(withdrawal);
    }

    await dbank.compoundInterest();
    await updateBalance();
  } catch (error) {
    console.error("Transaction failed:", error);
    alert("Transaction failed. Check the console for details.");
  } finally {
    // Clear inputs and restore button state
    topUpInput.value = "";
    withdrawalInput.value = "";
    button.removeAttribute("disabled");
    button.value = "Finalise Transaction";
  }
});