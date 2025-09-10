"use client";
import React, { useEffect } from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import useIndexHooks from "@/hooks/index";
import { Doughnut } from "react-chartjs-2";
import { DataGrid, GridColDef, GridValueGetterParams } from "@mui/x-data-grid";
import PublicHook from "@/hooks/public/PublicHooks";
import Critical from "@/component/dashbord/electrical";
import Network from "@/component/dashbord/network";
import Issues from "@/component/dashbord/issues";
import DataList from "@/component/dashbord/datalist";
import IssueHistory from "@/component/dashbord/issuehistory";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function Home() {
  const { device, devicestate, calculateonline } = useIndexHooks();
  const { device_status } = PublicHook();
  useEffect(() => {
    calculateonline();
  });
  return (
    <div>
      <Grid container spacing={2}>
        <Grid item sm={12} xs={12} md={4}>
          {/* <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                ทั้งหมด
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                {device.length}
              </Typography>
            </CardContent>
          </Card> */}
          <Critical />
        </Grid>
        <Grid item sm={12} xs={12} md={4}>
          {/* <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                Online
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                {devicestate.toString()}
              </Typography>
            </CardContent>
          </Card> */}
          <Network />
        </Grid>
        <Grid item sm={12} xs={12} md={4}>
          {/* <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                Offline
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                {device.length - devicestate}
              </Typography>
            </CardContent>
          </Card> */}
          <Issues />
        </Grid>

        {/* <Grid item sm={3}>
          <Card sx={{ height: 123 }}>
            <CardContent>
              <Typography
                sx={{ fontSize: 20 }}
                color="text.secondary"
                gutterBottom
              >
                Issue
              </Typography>
              <Typography sx={{ fontSize: 18 }} color="text.secondary">
                3
              </Typography>
            </CardContent>
          </Card>
        </Grid> */}
      </Grid>
      <Grid container item spacing={2} sx={{ mt: 0 }}>
        <Grid item sm={12} xs={12} md={8}>
          {/* <Card sx={{ minHeight: 450 }}>
            <CardContent>
              <h4>สถานะการเชื่อมต่อ</h4>
              <Doughnut
                data={{
                  labels: ["Online", "Offline"],
                  datasets: [
                    {
                      data: [devicestate, device.length - devicestate],
                      backgroundColor: [
                        "rgba(54, 162, 235, 0.2)",
                        "rgba(255, 99, 132, 0.2)",
                      ],
                      borderColor: [
                        "rgba(54, 162, 235, 1)",
                        "rgba(255, 99, 132, 1)",
                      ],
                      borderWidth: 1,
                    },
                  ],
                }}
              />
            </CardContent>
          </Card> */}
          <DataList />
        </Grid>
        <Grid item container xs={4}>
          <Grid item sm={12} xs={12} md={12}>
            <IssueHistory />
          </Grid>
          <Grid item sm={12} xs={12} md={12} sx={{ mt: 1 }}>
            {/* <IssueHistory /> */}
          </Grid>

          {/* <Card sx={{ minHeight: 450 }}>
            <CardContent>
              <h4>รายการเชื่อมต่อ</h4>
              <DataGrid
                sx={{ mt: 2 }}
                rows={device}
                columns={[
                  // { field: "id" },
                  { field: "device_name", width: 200 },
                  {
                    field: "status",
                    sortable: false,
                    valueGetter: (params: GridValueGetterParams) =>
                      `${
                        device_status(params.row.updatedAt)
                          ? "Online"
                          : "Offline"
                      }`,
                  },
                  {
                    field: "updatedAt",
                    sortable: false,
                    width: 160,
                    filterable: false,
                  },
                ]}
                initialState={{
                  pagination: {
                    paginationModel: { page: 0, pageSize: 5 },
                  },
                }}
                pageSizeOptions={[5, 10]}
              />
            </CardContent>
          </Card> */}
        </Grid>
      </Grid>
    </div>
  );
}
