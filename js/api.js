// Base URL for API
const API_BASE_URL = "https://stock-market-api-k9vl.onrender.com/api";

// Cache variables to store fetched data
let stocksDataCache = null;
let statsDataCache = null;

/**
 * Fetch chart data for specific stock and time range
 * @param {string} stock - stock symbol (e.g., AAPL)
 * @param {string} range - time range (e.g., 1month, 3month, 1year, 5year)
 * @returns {Promise<Object>} - chart data with timestamps and closing prices
 * @throws {Error} - if API request fails
 */

async function fetchStockData(stock, range) {
  try {
    //? fetch all data if not cached
    if (!stocksDataCache) {
      const response = await fetch(`${API_BASE_URL}/stocksdata`);
      if (!response.ok) throw new Error("Failed to fetch stock data");
      stocksDataCache = await response.json();
    }

    //? extract data from cached data
    const stockData = stocksDataCache.stocksData;
    const stockItem = stockData[0][stock];

    if (!stockItem || !stockItem[range]) {
      throw new Error(`No data found for stock ${stock} and range ${range}`);
    }

    //? destructure nested data to get timestamp and value properties
    const { timeStamp, value } = stockItem[range];

    //? convert unix timestamp to readable date
    const labels = timeStamp.map((ts) =>
      new Date(ts * 1000).toLocaleDateString(),
    );

    console.log(`Chart Data for ${stock} and range ${range}:`, {
      labels,
      values: value,
    });

    //? return chart data
    return { labels, values: value };
  } catch (error) {
    console.error("Error fetching stock data:", error);
    return { labels: [], values: [] };
  }
}

fetchStockData("AAPL", "1mo");
