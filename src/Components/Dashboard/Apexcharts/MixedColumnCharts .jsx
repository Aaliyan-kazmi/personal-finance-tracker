import React, { useState } from "react"
import ReactApexChart from "react-apexcharts"

export default function MixedColumnCharts({ incomes }) {
  // console.log("Incomes=========== ", incomes)

  if (!incomes || incomes.length === 0) {
    return <p>No data available</p>
  }

  const amounts = incomes.map((item) => {
    return item.amount
  })

  const dates = incomes.map((item) => {
    const d = new Date(item.date)
    return d.toLocaleDateString("en-GB")
  })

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
      data: amounts,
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
