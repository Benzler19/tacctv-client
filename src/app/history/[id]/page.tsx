"use client";
import { Line } from "react-chartjs-2";
import {
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ChartdataHooks from "@/hooks/history/ChartdataHooks";
import PublicHook from "@/hooks/public/PublicHooks";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Historylist = () => {
  const {
    tempchart,
    voltage,
    acvoltage,
    batt,
    deviceattr,
    acpower,
    accurrent,
  } = ChartdataHooks();
  const { device_status } = PublicHook();
  return (
    <>
      <Grid container spacing={2}>
        <Grid item sm={3}>
          <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                {deviceattr?.device_name}
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                {device_status(deviceattr?.updatedAt) ? "Online" : "Offline"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        {/* <Grid item sm={3}>
          <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                Batterry
              </Typography>
              <Box sx={{ position: "relative", display: "inline-flex" }}>
                <CircularProgress variant="determinate" value={batt} />
                <Box
                  sx={{
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: "absolute",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    variant="caption"
                    component="div"
                    color="text.secondary"
                  >{`${batt.toFixed(2)}%`}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid> */}
        <Grid item sm={3}>
          <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                แรงดันไฟฟ้า
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                {deviceattr?.cam_voltage} V
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item sm={3}>
          <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                กระแสไฟฟ้า
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                {deviceattr?.cam_current} A
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item sm={3}>
          <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                กำลังไฟฟ้า
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                {deviceattr?.cam_power} W
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item sm={6}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>แรงดันไฟฟ้า (ใช้งาน Volt)</h3>
              </div>
              <Line
                data={acvoltage}
                options={{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    x: {
                      ticks: {
                        display: false,
                      },
                    },
                  },
                }}
                style={{ maxHeight: 150 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item sm={6}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>กำลังไฟฟ้า (ใช้งาน Watt)</h3>
              </div>
              <Line
                data={acpower}
                options={{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    x: {
                      ticks: {
                        display: false,
                      },
                    },
                  },
                }}
                style={{ maxHeight: 150 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item sm={12}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>กระแสไฟฟ้า (ใช้งาน Amp)</h3>
              </div>
              <Line
                data={accurrent}
                options={{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    x: {
                      ticks: {
                        display: false,
                      },
                    },
                  },
                }}
                style={{ maxHeight: 150 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item sm={12}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>อุณหภูมิ (C)</h3>
              </div>
              <Line
                data={tempchart}
                options={{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    x: {
                      ticks: {
                        display: false,
                      },
                    },
                    y: {
                      min: 0,
                      max: 100,
                    },
                  },
                }}
                style={{ maxHeight: 150 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item sm={12}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>แรงดันแบตเตอรี่ (Volt)</h3>
              </div>
              <Line
                data={voltage}
                options={{
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    x: {
                      ticks: {
                        display: false,
                      },
                    },
                  },
                }}
                style={{ maxHeight: 150 }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

export default Historylist;
