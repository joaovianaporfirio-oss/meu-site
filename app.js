const cardInput = document.querySelector('input[name="card"]');
const expiryInput = document.querySelector('input[name="expiry"]');
const paymentForm = document.querySelector("#paymentForm");
const paymentMessage = document.querySelector("#paymentMessage");

cardInput.addEventListener("input", () => {
  const digits = cardInput.value.replace(/\D/g, "").slice(0, 16);
  cardInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
});

expiryInput.addEventListener("input", () => {
  const digits = expiryInput.value.replace(/\D/g, "").slice(0, 4);
  expiryInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
});

paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  paymentMessage.textContent = "Pagamento recebido! Pedido reservado com sucesso.";
  paymentForm.reset();
});
