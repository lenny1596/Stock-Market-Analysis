import { renderStockList } from "./stockList.js";
import { fetchStockStats } from "./api.js";

renderStockList(fetchStockStats);
