import { renderChart } from "./chart.js";
import { renderStockList } from "./stockList.js";
import { renderStockDetails } from "./stockDetail.js";

// State variables - track current stock and range
let currentStock = "AAPL";
let currentRange = "1mo";

// Function to initialize the app
async function initApp() {
  // render the chart with the initial stock and range
  await renderChart(currentStock, currentRange);

  // render the stock list and attach a callback to handle stock clicks
  renderStockList(async (stock) => {
    currentStock = stock;
    console.log("current stock:", currentStock);
    currentRange = "1mo"; // set default range to 1 month for new stock
    await renderChart(currentStock, currentRange);
    // re-render stock profile when a new stock is clicked
    await renderStockDetails(currentStock);
  });

  // event listener for range buttons
  const rangeButtons = document.querySelectorAll(".chart-controls button");
  rangeButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      currentRange = button.dataset.range;
      console.log("current range:", currentRange);
      await renderChart(currentStock, currentRange);
    });
  });

  // render stock profile
  await renderStockDetails(currentStock);
}

// call the initApp function when the DOM is loaded
document.addEventListener("DOMContentLoaded", initApp);
