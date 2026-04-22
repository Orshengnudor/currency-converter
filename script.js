const rates = {
  USD: 1,
  NGN: 1500,
  EUR: 0.9
};

function convert() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  if (!amount) return;

  // convert to USD first
  const inUSD = amount / rates[from];

  // convert to target currency
  const result = inUSD * rates[to];

  document.getElementById("result").innerText =
    `${amount} ${from} = ${result.toFixed(2)} ${to}`;
}
