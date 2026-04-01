import { fetchStockProfile } from "./api.js";

/**
 * Function to render stock details
 * @param {string} stock - the current stock symbol/name
 * @returns {void}
 */

async function renderStockDetails(stock) {
  // fetch profile data
  const profile = await fetchStockProfile(stock);
  if (!profile) return;

  // display profile data
  const detailEl = document.getElementById("stock-detail");
  detailEl.innerHTML = ""; // clear previous content
  const paraEl = document.createElement("p");
  paraEl.textContent = profile.summary;
  detailEl.appendChild(paraEl);
}

export { renderStockDetails };
