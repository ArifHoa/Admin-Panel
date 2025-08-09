document.getElementById("total-users").innerText = "540";
document.getElementById("total-orders").innerText = "320";
document.getElementById("total-revenue").innerText = "$12,500";
document.getElementById("total-products").innerText = "80";

// Chart.js Example
const ctx = document.getElementById('salesChart').getContext('2d');
const salesChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [{
      label: 'Sales',
      data: [1200, 1900, 3000, 2500, 4000],
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      }
    }
  }
});
