import React from "react"
import ReactApexChart from "react-apexcharts"

export default function Barchart({ Expense }) {
  // console.log("Expense=========== ", Expense)

  if (!Expense || Expense.length === 0) {
    return <p>No data available</p>
  }

  let expense = Expense.map((item) => {
    return item.amount
  })
  const dates = Expense.map((item) => {
    const d = new Date(item.date)
    return d.toLocaleDateString("en-GB")
  })
  // console.log(syed)
  // console.log(dates)

  const options = {
    chart: {
      height: 350,
      type: "bar",
      zoom: { enabled: false },
    },
    plotOptions: {
      bar: {
        columnWidth: "50%",
      },
    },
    stroke: {
      width: 0,
    },
    fill: {
      opacity: 0.85,
    },
    xaxis: {
      categories: dates,
    },
  }
  const series = [
    {
      name: "Income",
      type: "column",
      data: expense,
    },
  ]

  return (
    <div id="chart">
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={350}
      />
    </div>
  )
}
