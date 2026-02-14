import React from "react"
import ReactApexChart from "react-apexcharts"

export default function PieChart({ TotalExpense, TotalIncome, Total }) {
  const series = [TotalExpense, TotalIncome, Total]

  const options = {
    chart: {
      type: "donut",
      height: 300,
    },
    labels: ["Income", "Expense", "Balance"],
    colors: ["#28a745", "#dc3545", "#ffc107"],
    legend: {
      position: "bottom",
      horizontalAlign: "center",
      floating: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
        },
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 260,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  }

  return (
    <div id="chart">
      <ReactApexChart
        className="chartpipe"
        options={options}
        series={series}
        type="donut"
        width={"100%"}
      />
    </div>
  )
}
