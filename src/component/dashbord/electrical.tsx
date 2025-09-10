import * as React from "react";
import {
  Typography,
  Button,
  CardContent,
  CardActions,
  Card,
  Box,
  Grid,
} from "@mui/material";
import useIndexHooks from "@/hooks/index";
import useLocadeDailyElectricalIndex from "@/hooks/dashbord/daily_electrical";
export default function Critical() {
  const {formattedDate } = useIndexHooks();
  const { changeDescription, colorTaxt,device} = useLocadeDailyElectricalIndex();
  return (
    <Card sx={{ height: 100 }}>
      <CardContent>
        <Grid container item spacing={2}>
          <Grid item xs={7}>
            <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
              ข้อมูลไฟฟ้ารายวัน
            </Typography>
          </Grid>
          <Grid item xs={5}>
            <Typography sx={{ fontSize: 10 }} color="text.secondary" gutterBottom>
              {/* {formattedDate} */}
            </Typography>
          </Grid>
          <Grid item xs={5}>
            <Typography variant="h5" component="div">
              {device.length}
            </Typography>
          </Grid>
          <Grid item xs={7}>
            <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
              <span style={{ color: colorTaxt }}>{changeDescription}</span> วันนี้
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
