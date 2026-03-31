import { fetchStockStats } from "./api.js";

/**
 * Function to render the list of stocks
 * @param {Function} onStockClick - callback function to be called when a stock is clicked
 * @returns {void}
 */

async function renderStockList(onStockClick) {
  try {
    // fetch the list of stocks by calling the api function
    const stocks = await fetchStockStats();

    // if no stocks are found, return
    if (!stocks || Object.keys(stocks).length === 0) {
      console.error("No stocks found");
      return;
    }

    // clear the stock list element on every render
    const stockList = document.getElementById("stock-list");
    stockList.innerHTML = "";

    // loop through the stocks object and create a list item for each stock
    Object.entries(stocks).forEach(([stock, value]) => {
      // console.log(stock, value);
      if (stock === "_id") return;

      // assign the correct class for profit and loss
      const profitClass = value.profit > 0 ? "profit" : "loss";
      const profitSign = value.profit > 0 ? "+" : "";

      const stockItem = document.createElement("li");
      stockItem.classList.add("stock-item");
      stockItem.dataset.stock = stock;
      stockItem.innerHTML = `
      <h3>${stock}</h3>
      <div>
      <p>$ ${value.bookValue.toFixed(3)}</p>
      <p class="${profitClass}">${profitSign}${value.profit.toFixed(2)}%</p>
      </div>
      `;

      // append the stock item to the stock list
      stockList.appendChild(stockItem);
    });

    // add click event listener to stock list
    stockList.addEventListener("click", (event) => {
      const clickedItem = event.target.closest(".stock-item");
      if (!clickedItem) return;
      const selectedStock = clickedItem.dataset.stock;
      console.log("Selected stock:", selectedStock);

      // call the callback function with the selected stock
      onStockClick(selectedStock);
    });
  } catch (error) {
    console.error("Error rendering stock list:", error);
  }
}

export { renderStockList };
