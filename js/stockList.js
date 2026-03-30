import { fetchStockStats } from "./api.js";

async function renderStockList() {
  // fetch the list of stocks by calling the api function
  const stocks = await fetchStockStats();

  // if no stocks are found, return
  if (!stocks || stocks / length === 0) {
    console.log("No stocks found");
    return;
  }

  // clear the stock list element on every render
  const stockList = document.getElementById("stock-list");
  stockList.innerHTML = "";

  // loop through the stocks object and create a list item for each stock
  Object.entries(stocks).forEach(([stock, value]) => {
    console.log(stock, value);
    if (stock === "_id") return;

    // assign the correct class for profit and loss
    const profitClass = value.profit > 0 ? "profit" : "loss";
    const stockItem = document.createElement("li");
    stockItem.classList.add("stock-item");
    stockItem.innerHTML = `
    <h3>${stock}</h3>
    <div>
    <p>$ ${value.bookValue.toFixed(3)}</p>
    <p class="${profitClass}">${value.profit.toFixed(2)} %</p>
    </div>
    `;

    // append the stock item to the stock list
    stockList.appendChild(stockItem);
  });
}

renderStockList();
