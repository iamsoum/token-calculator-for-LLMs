const models = [
  {
    name: "GPT-4.1",
    provider: "OpenAI",
    context: "128K",
    inputPerM: 10.0,
    inputCachedPerM: 5.0,
    outputPerM: 30.0,
  },
  {
    name: "Claude Opus 4",
    provider: "Anthropic",
    context: "200K",
    inputPerM: 15.0,
    inputCachedPerM: 7.0,
    outputPerM: 45.0,
  },
  {
    name: "Gemini 2.0 Flash",
    provider: "Google",
    context: "1M",
    inputPerM: 8.0,
    inputCachedPerM: 4.0,
    outputPerM: 25.0,
  },
];

// Render table rows
function renderTable() {
  const tbody = document.querySelector("#llmTable tbody");
  tbody.innerHTML = "";
  models.forEach((model, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
          <td>${model.name}</td>
          <td>${model.provider}</td>
          <td>${model.context}</td>
          <td>$${model.inputPerM.toFixed(2)}</td>
          <td>$${model.inputCachedPerM.toFixed(2)}</td>
          <td>$${model.outputPerM.toFixed(2)}</td>
          <td class="input-price" data-idx="${idx}">$0.00</td>
          <td class="input-cached-price" data-idx="${idx}">$0.00</td>
          <td class="output-price" data-idx="${idx}">$0.00</td>
        `;
    tbody.appendChild(tr);
  });
}

// Update prices based on input
function updatePrices() {
  const millionTokens =
    parseFloat(document.getElementById("tokenInput").value) || 0;
  models.forEach((model, idx) => {
    const inputPrice = millionTokens * model.inputPerM;
    const inputCachedPrice = millionTokens * model.inputCachedPerM;
    const outputPrice = millionTokens * model.outputPerM;
    document.querySelector(
      `.input-price[data-idx="${idx}"]`
    ).textContent = `$${inputPrice.toFixed(2)}`;
    document.querySelector(
      `.input-cached-price[data-idx="${idx}"]`
    ).textContent = `$${inputCachedPrice.toFixed(2)}`;
    document.querySelector(
      `.output-price[data-idx="${idx}"]`
    ).textContent = `$${outputPrice.toFixed(2)}`;
  });
}

// Initial render
document.addEventListener("DOMContentLoaded", function () {
  renderTable();
  updatePrices();

  // Listen for input changes
  document.getElementById("tokenInput").addEventListener("input", updatePrices);
});
