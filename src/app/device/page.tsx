"use client";
import { DataGrid, GridRenderCellParams } from "@mui/x-data-grid";
import { Button, Card } from "@mui/material";
import { ms_insert, ms_del, ms_edit } from "@/helper/message";
import Link from "next/link";
import useFetchAPI from "@/hooks/device";
import Spinload from "@/component/layout/Spinload";

const Page = () => {
  const { data, loading, confirmdelete } = useFetchAPI();
  return (
    <>
      {loading ? (
        <Spinload />
      ) : (
        <Card>
          <div style={{ padding: 10, width: "100%" }}>
            <DataGrid
              disableRowSelectionOnClick
              sx={{ width: "100%" }}
              rows={data}
              columns={[
                {
                  field: "device_name",
                  headerName: "ชื่ออุปกรณ์",
                  headerAlign: "center",
                  align: "center",
                  flex: 1,
                },
                {
                  field: "device_id",
                  headerName: "id",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  flex: 1,
                },
                {
                  field: "device_temp",
                  headerName: "อุณหภูมิ",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  flex: 1,
                },
                {
                  field: "device_rssi",
                  headerName: "ความแรงสัญญาณ",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  flex: 1,
                },
                {
                  field: "batt_voltage",
                  headerName: "แรงดัน",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  flex: 1,
                },
                {
                  field: "id",
                  headerName: "จัดการ",
                  headerAlign: "center",
                  align: "center",
                  sortable: false,
                  flex: 1,
                  renderCell: (params: GridRenderCellParams) => {
                    return (
                      <div>
                        {!params.row.device_type ? (
                          <Link href={`/device/${params.row.id}`}>
                            <Button variant="outlined" color="primary">
                              {ms_insert()}
                            </Button>
                          </Link>
                        ) : (
                          <>
                            <Link href={`/device/${params.row.id}`}>
                              <Button variant="outlined" color="warning">
                                {ms_edit()}
                              </Button>
                            </Link>
                            &nbsp;
                            <Button
                              onClick={() => {
                                confirmdelete(params.row.id);
                              }}
                              variant="outlined"
                              color="error"
                            >
                              {ms_del()}
                            </Button>
                          </>
                        )}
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
        </Card>
      )}
    </>
  );
};

export default Page;
