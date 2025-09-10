"use client";
import * as React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  FormControl,
  MenuItem,
  InputLabel,
  Select,
  CardActions,
} from "@mui/material";
import { Button, Grid, IconButton } from "@mui/material";
import Link from "next/link";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import useLocadeIndex from "@/hooks/issues";

const Page = () => {
  const { issues, distrinct,setsearch,search,handleClick } = useLocadeIndex();
  return (
    <div>
      <Typography variant="h5" gutterBottom>
        ปัญหา
      </Typography>
      <Grid container spacing={2} sx={{ height: "100vh" }}>
        <Grid item sm={12} xs={12} md={9}>
          <Card sx={{ minWidth: 275 }}>
            <div style={{ padding: 10, width: "100%" }}>
              <DataGrid
                rows={issues}
                columns={[
                  {
                    field: "site_name",
                    headerName: "ไซต์",
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                    valueGetter: (params) => {
                      return params.row.site_table?.site_name;
                    },
                  },
                  {
                    field: "cam_power",
                    headerName: "วัตต์",
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                    valueGetter: (params) => {
                      return params.row.Device_table?.cam_power;
                    },
                  },
                  {
                    field: "device_temp",
                    headerName: "กระแสไฟฟ้า",
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                    valueGetter: (params) => {
                      return params.row.Device_table?.cam_current;
                    },
                  },
                  {
                    field: "device_rssi",
                    headerName: "แรงดันไฟฟ้า",
                    type: "number",
                    width: 40,
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                    valueGetter: (params) => {
                      return params.row.Device_table?.cam_voltage;
                    },
                  },
                  {
                    field: "location",
                    headerName: "สถานที่",
                    type: "number",
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                    valueGetter: (params) => {
                      if(params.row.site_table?.Addresses[0]){
                        return  params.row.site_table?.Addresses[0].district.name_th
                      }
                      else {
                        return "ไม่มีข้อมูล"
                      }
                    },
                  },
                  {
                    field: "issue",
                    headerName: "ปัญหา",
                    type: "number",
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                    renderCell: (params) => {
                      return (
                        <div style={{ color: params.row.Issue_type_table?.issue_name == "Network lost" ? "orange" :  params.row.Issue_type_table?.issue_name == "Over voltage" ? "red" : "" }}>
                          {params.row.Issue_type_table?.issue_name}
                        </div>
                        );
                    },
                  },
                  {
                    field: "status",
                    headerName: "สถานะ",
                    type: "number",
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                    renderCell: (params) => {
                      return  (
                        <div style={{ color: params.row.status == "ยืนยันแล้ว" ? "green" :  params.row.status == "รอยืนยัน" ? "red" : "" }}>
                          {params.row.status}
                        </div>
                        );
                    },
                  },
                  {
                    field: "actions",
                    headerName: "",
                    width: 150,
                    sortable: false,
                    renderCell: (params: any) => {
                      const id = params.row.issue_history_table_uuid;
                      return (
                        <div
                          style={{ display: "flex", justifyContent: "center" }}
                        >
                          <Link href={`issues/${id}`} style={{ margin: 5 }}>
                            {/* <Button variant="outlined">{ms_edit()}</Button> */}
                            <IconButton>
                              <img
                                src="/img/Screenshot.png"
                                alt="Edit"
                                style={{ width: 24, height: 24 }}
                              />
                            </IconButton>
                          </Link>
                        </div>
                      );
                    },
                    flex: 1,
                    align: "center",
                    headerAlign: "center",
                  },
                ]}
                initialState={{
                  pagination: {
                    paginationModel: { page: 0, pageSize: 10 },
                  },
                }}
                pageSizeOptions={[10, 20]}
              />
            </div>
          </Card>
        </Grid>
        <Grid item xs={12} sm={12} md={3}>
          <Box sx={{ mb: 2 }}>
            <Card sx={{ minWidth: 275 }}>
              <CardContent
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Typography gutterBottom>สถานะ</Typography>
                <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                  {/* <InputLabel id="status-label">สถานะ</InputLabel> */}
                  <Select
                    labelId="status-label"
                    id="status-select"
                    label="Status"
                    value={search?.status || ""}
                    onChange={setsearch}
                    name="status"
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    <MenuItem value={"รอยืนยัน"}>รอยืนยัน</MenuItem>
                    <MenuItem value={"ยืนยันแล้ว"}>ยืนยันแล้ว</MenuItem>
                  </Select>
                </FormControl>

                <Typography gutterBottom>ประเภทปัญหา</Typography>
                <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                  {/* <InputLabel id="issue-type-label">ประเภทปัญหา</InputLabel> */}
                  <Select
                    labelId="issue-type-label"
                    id="issue-type-select"
                    label="Issue Type"
                    value={search?.issue_type || ""}
                    onChange={setsearch}
                    name="issue_type"

                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    <MenuItem value={"Network lost"}>Network lost</MenuItem>
                    <MenuItem value={"Over voltage"}>Over voltage</MenuItem>
                  </Select>
                </FormControl>

                <Typography gutterBottom>สถานที่</Typography>
                <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                  {/* <InputLabel id="location-label">Location</InputLabel> */}
                  <Select
                    labelId="location-label"
                    id="location-select"
                    label="Location"
                    value={search?.location || ""}
                    onChange={setsearch}
                    name="location"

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
              </CardContent>
              <CardActions
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Button variant="contained" onClick={handleClick} disableElevation>
                  Search
                </Button>
              </CardActions>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </div>
  );
};

export default Page;
