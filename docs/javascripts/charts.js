// Material for MkDocs uses instant-loading navigation that reuses the page,
// so DOMContentLoaded fires only on full reloads. document$.subscribe runs
// on every page transition — always use it to bootstrap charts.

document$.subscribe(() => {
  const donut = document.getElementById("demo-donut");
  if (donut && window.Chart) {
    new Chart(donut, {
      type: "doughnut",
      data: {
        labels: ["A", "B", "C", "D"],
        datasets: [{ data: [40, 30, 20, 10], borderWidth: 1 }],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "right" },
          title: { display: true, text: "Distribution" },
        },
      },
    });
  }

  const stacked = document.getElementById("demo-stacked");
  if (stacked && window.ApexCharts) {
    new ApexCharts(stacked, {
      chart: { type: "bar", stacked: true, height: 360 },
      series: [
        { name: "Series A", data: [44, 55, 41, 67, 22] },
        { name: "Series B", data: [13, 23, 20, 8, 13] },
        { name: "Series C", data: [11, 17, 15, 15, 21] },
      ],
      xaxis: { categories: ["Q1", "Q2", "Q3", "Q4", "Q5"] },
      title: { text: "Quarterly breakdown" },
    }).render();
  }
});
