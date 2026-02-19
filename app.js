// =====================================================================
// TASK 1: Function accepting variable arguments, multiplies and returns
// =====================================================================
function multiplyArguments(...args) {
    if (args.length === 0) return 0; // Handle empty case
    
    // The reduce method multiplies all numbers in the args array together
    const result = args.reduce((accumulator, current) => accumulator * current, 1);
    return result;
}

// Test the function and print to the browser console
const multiplicationResult = multiplyArguments(5, 10, 2);
console.log("Task 1 - Multiplication Result (5 * 10 * 2):", multiplicationResult);


// =====================================================================
// TASK 2: Remote API call, transform data, and plot Bar Chart
// =====================================================================
async function fetchAndVisualizeData() {
    try {
        console.log("Fetching data from API...");
        
        // 1. Make the remote API call
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const usersData = await response.json();

        // 2. Transform the data for the chart
        // We will plot the length of each user's full name. 
        // TFJS-vis requires an array of objects with 'index' (x-axis) and 'value' (y-axis).
        const chartData = usersData.map(user => {
            return {
                index: user.username,        // X-axis: Username
                value: user.name.length      // Y-axis: Length of their actual name
            };
        });

        // 3. Plot the Bar Chart using Tensorflow.js Visor
        // Define the surface where the chart will be rendered
        const surface = { 
            name: 'Username vs. Name Length', 
            tab: 'API Visualization' 
        };

        // Render the bar chart
        tfvis.render.barchart(surface, chartData, {
            xLabel: 'Usernames',
            yLabel: 'Character Length of Full Name',
            height: 400
        });

        console.log("Task 2 - Data successfully plotted in Visor!");

    } catch (error) {
        console.error("Error during API call or visualization:", error);
    }
}

// Run the visualization function
fetchAndVisualizeData();