"use client";
import {
  Card,
  CardContent,
  CardActionArea,
  Grid,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";
import { red, green } from "@mui/material/colors";
import Link from "next/link";
import SmartpoleHooks from "@/hooks/smartpole";
import PublicHook from "@/hooks/public/PublicHooks";

const Smartpole = () => {
  const { data } = SmartpoleHooks(`${process.env.NEXT_PUBLIC_AIP_URL2}/device`);
  const { formatDate, device_status } = PublicHook();
  return (
    <>
      <Grid container spacing={2}>
        {data.map((val, key) => {
          return (
            <Grid item sm={3} key={key}>
              <Link href={`/smartpole/${val.id}`}>
                <Card>
                  <CardActionArea>
                    <CardContent>
                      <div>
                        <Typography component="div" style={{ float: "right" }}>
                          <Avatar
                            sx={
                              device_status(val.updated_at)
                                ? { bgcolor: green[500] }
                                : { bgcolor: red[500] }
                            }
                            aria-label="recipe"
                          >
                            {""}
                          </Avatar>
                        </Typography>
                      </div>
                      <Typography sx={{ mb: 1.5 }} variant="h5" component="div">
                        {val.device_name}
                      </Typography>
                      <Divider />
                      <Typography sx={{ mt: 1 }} color="text.secondary">
                        ipaddress: {val.device_ip}
                        <br />
                        macaddress: {val.device_mac}
                        <br />
                        ความแรงสัญญาณ wifi: {val.device_rssi}
                        <br />
                        วว/ดด/ปป: {formatDate(val.updated_at)}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Link>
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};

export default Smartpole;
