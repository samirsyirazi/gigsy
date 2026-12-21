// ===== Bid a Gig page =====

const FEE_RATE = 0.1; // Gigsy keeps 10%

const offerForm = document.getElementById("offer-form");
const offerInput = document.getElementById("offer-amount");
const pitchInput = document.getElementById("offer-pitch");
const offerText = document.getElementById("breakdown-offer");
const feeText = document.getElementById("breakdown-fee");
const receiveText = document.getElementById("breakdown-receive");

// Turn a number into "$170.00"
function toMoney(amount) {
  return "$" + amount.toFixed(2);
}

// Update "Your offer / service fee / You'll receive" whenever the offer changes
function updateBreakdown() {
  const offer = Number(offerInput.value) || 0;
  const fee = offer * FEE_RATE;

  offerText.innerText = toMoney(offer);
  feeText.innerText = "– " + toMoney(fee);
  receiveText.innerText = toMoney(offer - fee);
}

offerInput.addEventListener("input", updateBreakdown);
updateBreakdown();

// "Submit offer": check the form, close the pop-up, show the toast
offerForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  // Bootstrap shows the red messages once the form has "was-validated"
  offerForm.classList.add("was-validated");
  if (!offerForm.checkValidity()) {
    return;
  }

  const offer = Number(offerInput.value);

  // Close the pop-up
  bootstrap.Modal.getInstance(document.getElementById("offerModal")).hide();

  // Show the toast
  document.getElementById("offer-toast-body").innerText =
    `Your offer of ${toMoney(offer)} has been sent. We'll let you know if you're hired.`;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("offer-toast")).show();

  // Reset the form for next time
  offerForm.reset();
  offerForm.classList.remove("was-validated");
  updateBreakdown();
});
