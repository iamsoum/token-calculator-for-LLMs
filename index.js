const models = [
  {
    name: "GPT-4.1",
    provider: "OpenAI",
    context: "1M",
    inputPerM: 2.0,
    inputCachedPerM: 0.5,
    outputPerM: 8.0,
  },
  {
    name: "GPT-o3",
    provider: "OpenAI",
    context: "200K",
    inputPerM: 2.0,
    inputCachedPerM: 0.5,
    outputPerM: 8.0,
  },
  {
    name: "GPT-o3-deep-research",
    provider: "OpenAI",
    context: "128K",
    inputPerM: 10.0,
    inputCachedPerM: 2.5,
    outputPerM: 40.0,
  },
  {
    name: "GPT-5",
    provider: "OpenAI",
    context: "400K",
    inputPerM: 1.25,
    inputCachedPerM: 0.125,
    outputPerM: 10.0,
  },
  {
    name: "GPT-5-mini",
    provider: "OpenAI",
    context: "400K",
    inputPerM: 0.25,
    inputCachedPerM: 0.025,
    outputPerM: 2.0,
  },
  {
    name: "GPT-5-nano",
    provider: "OpenAI",
    context: "400K",
    inputPerM: 0.05,
    inputCachedPerM: 0.005,
    outputPerM: 0.40,
  },
  {
    name: "GPT-o3",
    provider: "OpenAI",
    context: "200K",
    inputPerM: 2.0,
    inputCachedPerM: 0.50,
    outputPerM: 8.0,
  },
  {
    name: "GPT-o4-mini-high",
    provider: "OpenAI",
    context: "100K",
    inputPerM: 1.10,
    inputCachedPerM: 0.275,
    outputPerM: 4.40,
  },
  {
    name: "Claude-Opus-4.1",
    provider: "Anthropic",
    context: "200K",
    inputPerM: 15.0,
    inputCachedPerM: 7.0,
    outputPerM: 75.0,
  },
  {
    name: "Claude-Sonnet-4",
    provider: "Anthropic",
    context: "1M",
    inputPerM: 3.0,
    inputCachedPerM: 3.75,
    outputPerM: 15.0,
  },
  {
    name: "Gemini-2.5-Pro",
    provider: "Google",
    context: "1M",
    inputPerM: 1.25,
    inputCachedPerM: 1.625,
    outputPerM: 15.0,
  },
  {
    name: "Deepseek-R1-0528",
    provider: "Deepseek",
    context: "64K-164K",
    inputPerM: 0.55,
    inputCachedPerM: 0.14,
    outputPerM: 2.19,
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
          <td class="input-price-cell input-price" data-idx="${idx}">$0.00</td>
          <td class="input-cached-price-cell input-cached-price" data-idx="${idx}">$0.00</td>
          <td class="output-price-cell output-price" data-idx="${idx}">$0.00</td>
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
