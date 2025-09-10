import React, { useEffect } from "react";
import {
  Typography,
  Button,
  CardContent,
  CardActions,
  Card,
  Box,
  Grid,
} from "@mui/material";
import { DataGrid, GridColDef, GridValueGetterParams } from "@mui/x-data-grid";
import useIssueIndex from "@/hooks/issues";
export default function DataList() {
  const { issues,ftTypeDeviceFrom,issuesDashBord } = useIssueIndex();
  return (
    <Card >
      <CardContent>
        <DataGrid
          sx={{ mt: 2 }}
          rows={issuesDashBord}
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
              headerName: "วัตต์ (W)",
              flex: 1,
              align: "center",
              headerAlign: "center",
              valueGetter: (params) => {
                return params.row.Device_table?.cam_power;
              },
            },
            {
              field: "device_temp",
              headerName: "กระแสไฟฟ้า (A)",
              flex: 1,
              align: "center",
              headerAlign: "center",
              valueGetter: (params) => {
                return params.row.Device_table?.cam_current;
              },
            },
            {
              field: "device_rssi",
              headerName: "แรงดันไฟฟ้า (V)",
              type: "number",
              width: 40,
              flex: 1,
              align: "center",
              headerAlign: "center",
              valueGetter: (params) => {
                return params.row.Device_table?.cam_voltage;
              },
            },
            // {
            //   field: "name_th",
            //   headerName: "สถานที่",
            //   sortable: false,
            //   valueGetter: (params) => {
            //     if(params.row.site_table?.Addresses[0]){
            //       return  params.row.site_table?.Addresses[0].district.name_th
            //     }
            //     else {
            //       return "ไม่มีข้อมูล"
            //     }
            //   },
            //   flex: 1,
            //   align: "center",
            //   headerAlign: "center",
            // },
            {
              field: "UPS",
              headerName: "ปัญหา",
              sortable: false,
              renderCell: (params) => {
                return (
                  <div style={{ color: params.row.Issue_type_table?.issue_name == "Network lost" ? "orange" :  params.row.Issue_type_table?.issue_name == "Over voltage" ? "red" : "" }}>
                    {params.row.Issue_type_table?.issue_name}
                  </div>
                  );
              },
              flex: 1,
              align: "center",
              headerAlign: "center",
            },
            // {
            //   field: "date",
            //   headerName: "วันที่",
            //   sortable: false,
            //   flex: 1,
            //   align: "center",
            //   headerAlign: "center",
            //   valueGetter: (params) => {
            //     const updatedAt = params.row.Device_table?.updatedAt;
            //     if (!updatedAt) return "ไม่มีข้อมูล";
            //     return new Intl.DateTimeFormat('th-TH', {
            //       year: 'numeric',
            //       month: 'long',
            //       day: 'numeric',
            //     }).format(new Date(updatedAt));
            //   },
            // },
            {
              field: "device_from",
              headerName: "ประเภท",
              sortable: false,
              valueGetter: (params) => {
                return ftTypeDeviceFrom(params.row.Device_table?.device_from) ;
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
      </CardContent>
    </Card>
  );
}
