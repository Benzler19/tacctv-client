"use client";
import * as React from "react";
import {
  Card,
  CardContent,
  CardActionArea,
  Grid,
  Typography,
  Avatar,
  Divider,
  Box,
} from "@mui/material";
import { red, green } from "@mui/material/colors";
import { Device } from "../../../types/public_type";
import useFetchAPI from "@/hooks/history";
import Link from "next/link";

const Page = () => {
  const { data, formatDate, check_status } = useFetchAPI(
    `${process.env.NEXT_PUBLIC_AIP_URL}/device`
  );

  return (
    <>
      <Grid container spacing={2}>
        {data.map((val: Device, index: number) => {
          return (
            <Grid
              item
              sm={12}
              xs={12}
              lg={3}
              key={index}
      
            >
              <Link href={`/history/${val.id}`}>
                <Card
                 
                  style={{
                    borderTop: `solid 5px ${
                      check_status(val.updatedAt) ? "#4caf50" : "#f44336"
                    } `,
                  }}
                >
                  <CardActionArea>
                    <CardContent sx={{ minHeight: 250 }}>
                      <Box>
                        <Typography
                          sx={{ mb: 1.5 }}
                          variant="subtitle1"
                          component="div"
                        >
                          {val.device_name}
                        </Typography>
                      </Box>
                      <Divider />
                      <Typography sx={{ mt: 1 }} color="text.secondary">
                        ipaddress: {val.device_ip}
                        <br />
                        macaddress: {val.device_mac}
                        <br />
                        ความแรงสัญญาณ wifi: {val.device_rssi}
                        <br />
                        วว/ดด/ปป: {formatDate(val.updatedAt)}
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

export default Page;
