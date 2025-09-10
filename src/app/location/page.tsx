"use client";
import { Card, CardContent, Paper, Divider, Grid, Button } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Link from "next/link";
import useLocadeIndex from "@/hooks/locations/index";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TableRow from "@mui/material/TableRow";
import Table from "@mui/material/Table";
import { ms_insert, ms_del, ms_edit } from "@/helper/message";
const Locations = () => {
  const { address, deleteLocation, rowsWithId } = useLocadeIndex();
  const columns: GridColDef[] = [
    {
      field: "site_name",
      headerName: "Site",
      flex: 1,
      valueGetter: (params) => {
        // กำหนดการเข้าถึงข้อมูล site_name จาก site_tables ที่คุณต้องการ
        if(params.row.site_tables[0]){
          return params.row.site_tables[0].site_name;
        }
        else{
          return "ไม่มีข้อมูล"
        }
       
      },
      align: "center",
      headerAlign: "center",
    },
    {
      field: "address_info",
      headerName: "ที่อยู่",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "device_temp",
      headerName: "จังหวัด",
      flex: 1,
      valueGetter: (params) => {
        return params.row.province?.name;
      },
      align: "center",
      headerAlign: "center",
    },
    {
      field: "device_rssi",
      headerName: "อำเภอ",
      flex: 1,
      valueGetter: (params) => {
        return params.row.district?.name_th;
      },
      align: "center",
      headerAlign: "center",
    },
    {
      field: "location",
      headerName: "ตำบล",
      flex: 1,
      valueGetter: (params) => {
        return params.row.subdistrict?.name_th;
      },
      align: "center",
      headerAlign: "center",
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 250,
      sortable: false,
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        const address_table_uuid = params.row.address_table_uuid;
        return (
          <div>
            <Button
              variant="outlined"
              color="error"
              onClick={async () => {
                const result = await deleteLocation(address_table_uuid);
              }}
            >
              {ms_del()}
            </Button>
            <Link href={`location/${address_table_uuid}`} style={{ margin: 5 }}>
              <Button variant="outlined">{ms_edit()}</Button>
            </Link>
          </div>
        );
      },
    },
  ];

  return (
    <Paper>
      <Grid>
        <Grid item p={2} lg={12} md={12} sm={12}>
          <h4>จัดการตำแหน่ง</h4>
          <Divider />
          <div style={{ padding: 10, width: "100%" }}>
            <div
              style={{
                padding: 10,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <Link href="/location/create">
                <Button variant="outlined">เพิ่มตำแหน่ง</Button>
              </Link>
            </div>
            <DataGrid
              rows={rowsWithId}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: { page: 0, pageSize: 10 },
                },
              }}
              pageSizeOptions={[10, 20]}
            />
          </div>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Locations;
