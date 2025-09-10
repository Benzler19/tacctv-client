import React, { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import { BarChart } from "@mui/x-charts/BarChart";
import useLocadeDashBordIndex from "@/hooks/dashbord/index";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, BarElement, } from "chart.js";
import { Bar } from "react-chartjs-2";


ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, BarElement,);

const valueFormatter = (value: number) => `${value}mm`;


export default function IssueHistory() {
  const { distrinct, history, xAxisData, seriesData, dataset, handleClick, select } = useLocadeDashBordIndex();
  
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const day = date.toLocaleDateString('th-TH', { day: '2-digit', month: 'short'});
      days.push(day);
    }
    return days;
  };

  const [chartData, setChartData] = useState({
    labels: getLast7Days(),
    datasets: [
      {
        label: "electric issue",
        data: [10, 23, 12, 20, 8, 16, 26],
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(232, 152, 0, 1)",
        barPercentage: 0.7,
        categoryPercentage: 0.5,
      },
      {
        label: "network issue",
        data: [5, 13, 25, 20, 4, 13, 10],
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(1, 133, 255, 1)",
        barPercentage: 0.7,
        categoryPercentage: 0.5,
      },
    ],
  });

  return (
    <Card style={{}}>
      <CardContent>
      <Bar
          data={chartData}
          height={250}
          options={{
            responsive: true,
            plugins: {
              legend: {
                position: 'top',
              },
            },
            scales: {
              y: {
                // min: 0,
                // max: 80,
                // ticks: {
                //   stepSize: 1,
                // },
                 border: {
                  display: false,
                },
              },
              x: {
                grid: {
                  display: false,
                },
                border: {
                  display: false,
                },
              },
            },
          }}
          
        />
        {/* <Grid container item xs={12} sm={12} md={12} spacing={2}>
          <Grid
            item
            sm={12}
            xs={12}
            md={12}
            sx={{ display: "flex", justifyContent: "flex-end" }}
          >
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel id="demo-simple-select-label">อำเภอ</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={select}
                label="อำเภอ"
                onChange={handleClick}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {distrinct
                  .filter((dist) => {
                    return parseInt(dist.province_id) == 19;
                  })
                  .map((val, key) => {
                    return (
                      <MenuItem key={key} value={val.id}>
                        {val.name_th}
                      </MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
          </Grid>

          <Grid
            item
            sm={12}
            xs={12}
            md={12}
            style={{ overflow: "auto", width: "100%" }}
          >
            <div className="css-trwup1-MuiResponsiveChart-container">
              <BarChart
                dataset={dataset}
                xAxis={[{ scaleType: "band", data: xAxisData }]}
                series={[
                  {
                    data: seriesData[0] || [],
                    label: "Electric Issue",
                    color: "red",
                  },
                  { data: seriesData[1] || [], label: "Network Lost" },
                ]}
                {...chartSetting}
              />
            </div>
          </Grid>
        </Grid> */}
        {/* <Line data={chartdata} options={{ maintainAspectRatio: false, scales: { y: { min: 0, max: 80, ticks: { stepSize: 1 } } } }} /> */}
      </CardContent>
    </Card>
  );
}
