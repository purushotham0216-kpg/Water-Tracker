// Smart Water Usage Tracker
document.getElementById("water-form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Read form values
    const bathing = Number(document.getElementById("bathing").value);
    const washing = Number(document.getElementById("washing").value);
    const cooking = Number(document.getElementById("cooking").value);
    const drinking = Number(document.getElementById("drinking").value);

    // Water usage formulas (Liters)
    const usage = {
        Bathing: bathing * 10,       // 1 minute = 10 liters
        Washing: washing * 15,       // 1 load = 15 liters
        Cooking: cooking,            // direct input
        Drinking: drinking * 0.25    // 250ml = 0.25L
    };

    const total = usage.Bathing + usage.Washing + usage.Cooking + usage.Drinking;

    // Display total
    document.getElementById("total-liters").textContent = total.toFixed(2);

    // Show chart section
    document.getElementById("result-section").style.display = "block";

    // Chart.js
    const ctx = document.getElementById("usageChart").getContext("2d");

    // Destroy old chart if exists
    if (window.usageChart) {
        window.usageChart.destroy();
    }

    window.usageChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: Object.keys(usage),
            datasets: [{
                label: "Water Usage (Liters)",
                data: Object.values(usage),
                backgroundColor: [
                    "rgba(0, 119, 204, 0.9)",
                    "rgba(102, 179, 255, 0.9)",
                    "rgba(153, 204, 255, 0.9)",
                    "rgba(204, 230, 255, 0.9)"
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
});
