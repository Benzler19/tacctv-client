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
import TotalAmount from "@/component/dashbord/amount";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function Home() {
  const { device, devicestate, calculateonline } = useIndexHooks();
  const { device_status } = PublicHook();
  useEffect(() => {
    calculateonline();
  });
  return (
    <div>
       <Typography variant="h5" gutterBottom>
          หน้าหลัก
        </Typography>
      <Grid container spacing={1}>
        <Grid item sm={12} xs={12} md={12} xl={4}>
          <Critical />
        </Grid>
        <Grid item sm={12} xs={12} md={12} xl={4}>
          <Network />
        </Grid>
        <Grid item sm={12} xs={12} md={12} xl={4}>
          <Issues />
        </Grid>
      </Grid>
      <Grid container  spacing={1} sx={{ mt: 0 }}>
        <Grid item sm={12} xs={12} md={12} xl={8}>
          <DataList />
        </Grid>
        <Grid item sm={12} xs={12} md={12}  xl={4}>
          <Grid item sm={12} xs={12} md={12} xl={12}>
            <IssueHistory />
          </Grid>
          <Grid item sm={12} xs={12} md={12} sx={{ mt: 1 }}>
            <TotalAmount />
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
}
