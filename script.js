
// Revenue chart
const revenueCanvas = document.getElementById("revenueChart");

const revenueChart = new Chart(revenueCanvas, {
  type: "line",
  data: {
    labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [{
      label: "Revenue",
      data: [12000, 18000, 15000, 25000, 22000, 35000, 48294],
      borderColor: "#7258e8",
      backgroundColor: "rgba(114, 88, 232, 0.10)",
      fill: true,
      tension: 0.4,
      borderWidth: 3,
      pointRadius: 4,
      pointBackgroundColor: "#7258e8"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "#f0f1f5"
        },
        ticks: {
          callback: function(value) {
            return "$" + value.toLocaleString();
          }
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  }
});

// Sales distribution chart
const salesCanvas = document.getElementById("salesChart");

new Chart(salesCanvas, {
  type: "doughnut",
  data: {
    labels: ["Electronics", "Fashion", "Home", "Other"],
    datasets: [{
      data: [38, 27, 20, 15],
      backgroundColor: [
        "#7258e8",
        "#28b89a",
        "#f4b85a",
        "#dce1eb"
      ],
      borderWidth: 0,
      hoverOffset: 6
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "72%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 18,
          font: {
            size: 10
          }
        }
      }
    }
  }
});

// Change revenue chart period
const periodSelect = document.getElementById("periodSelect");

periodSelect.addEventListener("change", function() {
  if (this.value === "yearly") {
    revenueChart.data.labels = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    revenueChart.data.datasets[0].data = [
      8000, 12000, 11000, 17000, 19000, 15000,
      18000, 22000, 25000, 30000, 35000, 48294
    ];
  } else {
    revenueChart.data.labels = [
      "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    revenueChart.data.datasets[0].data = [
      12000, 18000, 15000, 25000, 22000, 35000, 48294
    ];
  }

  revenueChart.update();
});

// Export report
const exportBtn = document.getElementById("exportBtn");

exportBtn.addEventListener("click", function() {
  const report = [
    "ORVEXA BUSINESS ANALYTICS REPORT",
    "Portfolio demonstration data",
    "",
    "Total Revenue: $48,294",
    "Total Orders: 1,284",
    "Customers: 8,549",
    "Conversion Rate: 4.86%",
    "",
    "This report contains fictional sample data."
  ].join("\n");

  const file = new Blob([report], {
    type: "text/plain"
  });

  const url = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = url;
  link.download = "Orvexa-Business-Report.txt";
  link.click();

  URL.revokeObjectURL(url);
});

// Mobile sidebar
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const closeSidebar = document.getElementById("closeSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openMenu() {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("show");
  menuToggle.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", openMenu);
closeSidebar.addEventListener("click", closeMenu);
sidebarOverlay.addEventListener("click", closeMenu);

// Close mobile menu after choosing a navigation link
document.querySelectorAll(".main-navigation .nav-link").forEach(link => {
  link.addEventListener("click", function(event) {
    event.preventDefault();

    document.querySelectorAll(".main-navigation .nav-link").forEach(item => {
      item.classList.remove("active");
    });

    this.classList.add("active");
    closeMenu();
  });
});

// Notification button
const notificationBtn = document.getElementById("notificationBtn");

notificationBtn.addEventListener("click", function() {
  alert("You're all caught up! No new notifications.");
});
