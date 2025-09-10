"use client";
import { Paper, Grid, Button, Divider } from "@mui/material";
import {
  DataGrid,
  GridValueGetterParams,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import Link from "next/link";
import useUserHooks from "@/hooks/user";
import PublicHook from "@/hooks/public/PublicHooks";
import { ms_del, ms_edit } from "@/helper/message";

const Users = () => {
  const { user, confirmdelete } = useUserHooks();
  const { formatDate } = PublicHook();
  // console.log('user :>> ', user);
  return (
    <Paper>
      <Grid>
        <Grid item p={2} lg={12} md={12} sm={12}>
          <h4>จัดการผู้ใช้งาน</h4>
          <Divider />
          <div style={{ padding: 10, width: "100%" }}>
            <Link href={"/user/create"}>
              <Button variant="outlined">เพิ่มผู้ใช้งาน</Button>
            </Link>
            <DataGrid
              disableRowSelectionOnClick
              sx={{ mt: 0.5, width: "100%" }}
              rows={user}
              columns={[
                // { field: "id", headerAlign: "center", align: "center" },
                {
                  field: "firstname",
                  headerName: "ชื่อ สกุล",
                  headerAlign: "center",
                  align: "center",
                  minWidth: 200,
                  flex: 1,
                  filterable: false,
                    valueGetter: (params: GridValueGetterParams) =>
                      `${(params.value)} ${params.row.lastname}`,
                },
                {
                  field: "username",
                  headerName: "username",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  minWidth: 200,
                  flex: 1,
                },
                {
                  field: "createdAt",
                  headerName: "วันที่",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  minWidth: 160,
                  flex: 1,
                  filterable: false,
                    valueGetter: (params: GridValueGetterParams) =>
                      `${formatDate(params.value)}`,
                },
                {
                  field: "id",
                  headerName: "จัดการ",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  minWidth: 250,
                  flex: 1,
                  renderCell: (params: GridRenderCellParams) => {
                    return (
                      <div>
                        <Link href={`/user/edit/${params.row.id}`}>
                          <Button variant="outlined" color="warning">
                            {ms_edit()}
                          </Button>
                        </Link>
                        &nbsp;
                        <Button
                          variant="outlined"
                          color="error"
                            onClick={() => confirmdelete(params.row.id)}
                        >
                          {ms_del()}
                        </Button>
                      </div>
                    );
                  },
                },
              ]}
              initialState={{
                pagination: {
                  paginationModel: { page: 0, pageSize: 10 },
                },
              }}
              pageSizeOptions={[10, 15, 20, 30, 50]}
            />
          </div>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Users;
