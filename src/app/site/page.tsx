"use client";
import { Paper, Grid, Button, Divider } from "@mui/material";
import {
  DataGrid,
  GridValueGetterParams,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import Link from "next/link";
import useSite from "@/hooks/site";
import { ms_del, ms_edit } from "@/helper/message";
import PublicHook from "@/hooks/public/PublicHooks";

const Site = () => {
  const { site, confirmdelete } = useSite();
  const { formatDate } = PublicHook();
  return (
    <Paper>
      <Grid>
        <Grid item p={2} lg={12} md={12} sm={12}>
          <h4>จัดการไซต์งาน</h4>
          <Divider />
          <div style={{ padding: 10, width: '100%' }}>
          <div
              style={{
                padding: 10,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
            <Link href={"/site/create"}>
              <Button variant="outlined">เพิ่มไซต์งาน</Button>
            </Link>
            </div>
            <DataGrid
              disableRowSelectionOnClick
              sx={{ mt: 0.5, width: "100%" }}
              rows={site}
              columns={[
                // { field: "id", headerAlign: "center", align: "center" },
                {
                  field: "site_name",
                  headerName: "ไซต์",
                  headerAlign: "center",
                  align: "center",
                  minWidth: 200,
                  flex: 1
                },
                {
                  field: "site_code",
                  headerName: "หมายเลขไซต์",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  minWidth: 200,
                  flex: 1,
                },
                {
                  field: "updatedAt",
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
                        <Link href={`/site/${params.row.id}`}>
                          <Button variant="outlined" color="primary">
                            ดู
                          </Button>
                        </Link>
                        &nbsp;
                        <Link href={`/site/edit/${params.row.id}`}>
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
              pageSizeOptions={[10, 20, 30, 50, 100]}
            />
          </div>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Site;
