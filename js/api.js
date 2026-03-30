// Base URL for API
const API_BASE_URL = "https://stock-market-api-k9vl.onrender.com/api";

// Cache variables to store fetched data
let stocksDataCache = null;
let statsDataCache = null;
let profileDataCache = null;

/**
 * Fetch chart data for specific stock and time range
 * @param {string} stock - stock symbol (e.g., AAPL)
 * @param {string} range - time range (e.g., 1month, 3month, 1year, 5year)
 * @returns {Promise<Object>} - chart data with timestamps and closing prices
 * @throws {Error} - if API request fails
 */

async function fetchStockData(stock, range) {
  try {
    // fetch all data if not cached
    if (!stocksDataCache) {
      const response = await fetch(`${API_BASE_URL}/stocksdata`);
      if (!response.ok) throw new Error("Failed to fetch stock data");
      stocksDataCache = await response.json();
    }

    // extract data from cached data
    const stockData = stocksDataCache.stocksData;
    const stockItem = stockData[0][stock];

    if (!stockItem || !stockItem[range]) {
      throw new Error(`No data found for stock ${stock} and range ${range}`);
    }

    // destructure nested data to get timestamp and value properties
    const { timeStamp, value } = stockItem[range];

    // convert unix timestamp to readable date
    const labels = timeStamp.map((ts) =>
      new Date(ts * 1000).toLocaleDateString(),
    );

    // console.log(`Chart Data for ${stock} and range ${range}:`, {
    //   labels,
    //   values: value,
    // });

    // return stock data for chart
    return { labels, values: value };
  } catch (error) {
    console.error("Error fetching stock data:", error);
    return { labels: [], values: [] };
  }
}

/**
 * Fetch bookvalue and profit for all stocks
 * @returns {Promise<Object>} - stocks with bookvalue and profit
 * @throws {Error} - if API request fails
 */

async function fetchStockStats() {
  try {
    // fetch stats data if not cached
    if (!statsDataCache) {
      const response = await fetch(`${API_BASE_URL}/stocksstatsdata`);
      // check if response is ok if not throw error
      if (!response.ok) throw new Error("Failed to fetch all stock stats data");
      statsDataCache = await response.json();
    }

    // return stats data
    // console.log("Stock stats data:", statsDataCache.stocksStatsData);
    return statsDataCache.stocksStatsData[0];
  } catch (error) {
    console.log("Error fetching stock stats data:", error);
    return {};
  }
}

/**
 * Fetch profile details of a specific stock
 * @param {string} stock - stock symbol (e.g., AAPL)
 * @returns {Promise<Object>} - stock profile data
 * @throws {Error} - if API request fails
 */

async function fetchStockProfile(stock) {
  try {
    // fetch summary data of all stocks if not cached
    if (!profileDataCache) {
      const response = await fetch(`${API_BASE_URL}/profiledata`);
      // check if response is ok, if not throw error
      if (!response.ok) throw new Error("Failed to fetch stock profile data");
      profileDataCache = await response.json();
    }

    // extract specific profile data from cached data
    const profileData = profileDataCache.stocksProfileData[0][stock];

    // if profile data is not found, throw error
    if (!profileData) {
      throw new Error(`No profile data found for stock ${stock}`);
    }

    // return profile data
    // console.log("Stock profile data:", profileData);
    return profileData;
  } catch (error) {
    console.log("Error fetching stock profile data:", error);
    return {};
  }
}

export { fetchStockData, fetchStockStats, fetchStockProfile };
