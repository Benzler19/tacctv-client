import * as React from "react";
import {
  Typography,
  CardContent,
  Card,
  Box,
  Grid,
} from "@mui/material";
import useIndexHooks from "@/hooks/index";
import useIssueIndex from "@/hooks/issues";
export default function Issues() {
  const { device, devicestate,formattedDateTH } = useIndexHooks();
  const { criticalIssues } = useIssueIndex();
  
  return (
    <Card sx={{ height: 100 }}>
      <CardContent>
        <Grid container xs={12} item spacing={2}>
          <Grid item xs={7}>
            <Typography
              sx={{ fontSize: 14 }}
              color="text.secondary"
              gutterBottom
            >
              ปัญหาสำคัญ
            </Typography>
          </Grid>
          <Grid item xs={5}>
            <Typography
              sx={{ fontSize: 10 }}
              color="text.secondary"
              gutterBottom
            >
              {formattedDateTH}
            </Typography>
          </Grid>
          <Grid item xs={4}></Grid>
          <Grid item xs={4}>
            <Typography
              variant="h5"
              sx={{
                color: "red",
              }}
            >
              {criticalIssues.length} ปัญหา
            </Typography>
          </Grid>
          <Grid item xs={4}></Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
