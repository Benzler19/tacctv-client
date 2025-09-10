"use client";
import {
  Button,
  Grid,
  CardContent,
  Divider,
  Card,
  Avatar,
} from "@mui/material";
import { red, green } from "@mui/material/colors";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Link from "next/link";
import { ms_del, ms_edit } from "@/helper/message";
import useSiteShowHooks from "@/hooks/site/show";
import PublicHook from "@/hooks/public/PublicHooks";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import Spinload from "@/component/layout/Spinload";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Show = () => {
  const { site, vchart, loading } = useSiteShowHooks();
  const { device_status } = PublicHook();

  const formatdates = (date: string | undefined) => {
    const indate = date ? new Date(date) : new Date();
    const formattedDate = indate.toLocaleString();
    return formattedDate;
  };
  return (
    <>
      {loading ? (
        <>
          <Spinload />
        </>
      ) : (
        <Grid container spacing={2}>
          <Grid item p={2} lg={6} md={6} sm={6}>
            <Card>
              <div style={{ padding: 10 }}>
                <h4>{site?.site_name}</h4>
              </div>
              <Divider />
              <div style={{ padding: 10 }}>ไซต์ : {site?.site_name}</div>
              <div style={{ padding: 10 }}>หมายเลขไซต์ : {site?.site_code}</div>
              <div style={{ padding: 10 }}>
                {" "}
                วันที่ : {formatdates(site?.createdAt)}
              </div>
              <div style={{ padding: 10 }}>
                จำนวน : {site?.Device_tables.length}
              </div>
            </Card>
          </Grid>

          <Grid item p={2} lg={6} md={6} sm={6}>
            <Card>
              <div style={{ padding: 10 }}>
                <h4>อุปกรณ์ </h4>
              </div>
              <Divider />
              <TableContainer sx={{ maxHeight: 440 }}>
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <TableCell align="center">ชื่อ</TableCell>
                      <TableCell align="center">mac</TableCell>
                      <TableCell align="center">voltage</TableCell>
                      <TableCell align="center">status</TableCell>
                      <TableCell align="center">อื่น ๆ</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {site?.Device_tables.map((val, key) => {
                      return (
                        <TableRow key={key} hover role="checkbox" tabIndex={-1}>
                          <TableCell align="center">
                            {val.device_name}
                          </TableCell>
                          <TableCell align="center">{val.device_mac}</TableCell>
                          <TableCell align="center">
                            {val.cam_voltage}
                          </TableCell>
                          <TableCell align="center">
                            {device_status(val.updatedAt) ? (
                              <Avatar
                                sx={{ bgcolor: green[500] }}
                                aria-label="recipe"
                              >
                                {""}
                              </Avatar>
                            ) : (
                              <Avatar
                                sx={{ bgcolor: red[500] }}
                                aria-label="recipe"
                              >
                                {""}
                              </Avatar>
                            )}
                          </TableCell>
                          <TableCell align="center">
                            <Link href={`/history/${val.id}`}>
                              <Button color="primary" variant="text">
                                <RemoveRedEyeIcon />
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Grid>
          <Grid item sm={12}>
            <Card>
              <CardContent>
                <Bar
                  height={80}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        position: "top" as const,
                      },
                      title: {
                        display: true,
                        text: "การใช้ไฟในสัปดาห์นี้",
                      },
                    },
                  }}
                  data={vchart}
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default Show;
