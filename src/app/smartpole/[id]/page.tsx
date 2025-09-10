"use client";
import { Line } from "react-chartjs-2";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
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
import Carditem from "@/component/history/Carditem";
import SmartpoleShowHooks from "@/hooks/smartpole/show";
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

const Smartpoleid = () => {
  const { battvoltage, attributes, device, battcharge, pvcurrent, pvvoltage, temp } = SmartpoleShowHooks(`${process.env.NEXT_PUBLIC_AIP_URL2}`);
  const { device_status } = PublicHook();
  return (
    <>
      <Grid container spacing={2}>
        <Carditem cheight={123} gsize={3} headeritem={`${device?.device_name}`} dataitem={device_status(device?.updated_at) ? "Online" : "Offline"}></Carditem>
        <Grid item sm={3}>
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
                <CircularProgress variant="determinate" value={attributes?.batt_soc} />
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
                  >{`${attributes?.batt_soc}%`}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Carditem cheight={123} gsize={3} headeritem="แรงดันแบตเตอร์รี่" dataitem={`${attributes?.batt_voltage} V`}></Carditem>
        <Carditem cheight={123} gsize={3} headeritem="กระแสชาร์จแบตเตอร์รี่" dataitem={`${attributes?.charge_current} A`}></Carditem>
        <Carditem cheight={123} gsize={3} headeritem="แรงดันจากแผง" dataitem={`${attributes?.pv_voltage} V`}></Carditem>
        <Carditem cheight={123} gsize={3} headeritem="กระแสจากแผง" dataitem={`${attributes?.pv_current} A`}></Carditem>
        <Carditem cheight={123} gsize={3} headeritem="เซนเซอร์วัดฝน" dataitem={`${attributes?.rain_sensor}`}></Carditem>
        <Carditem cheight={123} gsize={3} headeritem="PM2.5" dataitem={`${attributes?.pm2_5} ug/m`}></Carditem>
      </Grid>
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item sm={12}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>แรงดันแบตเตอร์รี่</h3>
              </div>
              <Line
                data={battvoltage}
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
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item sm={12}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>กระแสชาร์จ/ออก</h3>
              </div>
              <Line
                data={battcharge}
                options={{
                  maintainAspectRatio: false,
                  scales: {
                    x: {
                      ticks: {
                        display: false,
                      },
                    },
                  },
                }}
                style={{ maxHeight: 170 }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item sm={6}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>แรงดันจากแผง</h3>
              </div>
              <Line
                data={pvvoltage}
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
                <h3>กระแสจากแผง</h3>
              </div>
              <Line
                data={pvcurrent}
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
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item sm={12}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>อุณหภูมิ (ESP32)</h3>
              </div>
              <Line
                data={temp}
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
        <Grid item sm={4}>
          <Card>
            <CardContent>
              <div style={{ marginBottom: 2 }}>
                <h3>อื่น ๆ</h3>
              </div>
              <div>
                <p>pm10: {attributes?.pm10} ug/m</p>
                <p>pm1: {attributes?.pm1} ug/m</p>
                <p>เสียง: {attributes?.sound_sensor} (analog)</p>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

export default Smartpoleid;
