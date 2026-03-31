import { fetchStockData } from "./api.js";

/**
 * Function to render the chart
 * @param {string} stock - stock symbol (e.g., AAPL, AMZN).
 * @param {string} range - time range (e.g., 1mo, 3mo, 1y, 5y).
 * @returns {void}
 */

// create a chart instance
let chartInstance = null;

// function to calculate the peak and lowest values
function calculatePeakandLowest(values) {
  const peak = Math.max(...values);
  const lowest = Math.min(...values);
  return { peak, lowest };
}

// create the async function to render the chart based on the stock and range
async function renderChart(stock, range) {
  try {
    // destructure data from fetchStockData function
    const { labels, values } = await fetchStockData(stock, range);

    if (!labels || !values || labels.length === 0 || values.length === 0) {
      console.error("No data found for stock", stock, "and range", range);
      return;
    }

    // destroy previous chart instance if it exists
    if (chartInstance) {
      chartInstance.destroy();
    }

    // calculate peak and low
    const { peak, lowest } = calculatePeakandLowest(values);

    // create a new chart
    const ctx = document.getElementById("stock-chart");
    chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [
          {
            label: stock,
            data: values,
            borderColor: "rgba(75, 192, 192, 1)",
            pointBorderWidth: 4,
            pointHoverRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: "#fff",
              font: {
                size: 14,
              },
              // generate labels dynamically with stock name, peak value, and lowest value
              generateLabels: function (chart) {
                const dataset = chart.data.datasets;
                return [
                  {
                    text: `${stock} | Peak Value: $${peak.toFixed(2)} | Lowest Value: $${lowest.toFixed(2)}`,
                    strokeStyle: dataset[0].borderColor,
                    fillStyle: dataset[0].borderColor,
                    fontColor: "#fff",
                    index: 0,
                    hidden: false,
                  },
                ];
              },
            },
          },
          tooltip: {
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            padding: 10,
            cornerRadius: 5,
            displayColors: false,
          },
        },
        scales: {
          y: {
            beginAtZero: false,
            ticks: {
              color: "#fff",
              font: {
                size: 12,
              },
              callback: function (value) {
                return "$" + value;
              },
            },
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
          },
          x: {
            ticks: {
              color: "#fff",
              font: {
                size: 12,
              },
            },
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
          },
        },
      },
    });
  } catch (error) {
    console.error("Error rendering chart:", error);
  }
}

export { renderChart };
