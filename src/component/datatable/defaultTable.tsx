import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import useFetchAPI from "@/hooks/device";
import { Button } from "@mui/material";

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 120 },
  { field: "firstName", headerName: "First name", width: 200 },
  { field: "lastName", headerName: "Last name" },
  {
    field: "age",
    headerName: "Age",
    width: 300,
    renderCell: (cellValues) => {
      return (
        <div>
          <Button
            variant="outlined"
            color="warning"
            onClick={() => console.log(cellValues)}
          >
            edit
          </Button>&nbsp;
          <Button
            variant="outlined"
            color="error"
            onClick={() => console.log(cellValues)}
          >
            delete
          </Button>
        </div>
      );
    },
  },
];

const DefaultTable = () => {
  const { data, loading } = useFetchAPI();
  const usetable = data.map((val, key) => {
    return {
      id: val.id,
      lastName: val.batt_voltage,
      firstName: val.device_name,
    };
  });
  return (
    <>
      <div>
        {loading ? (
          ""
        ) : (
          <DataGrid
            rows={usetable}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { page: 0, pageSize: 5 },
              },
            }}
            pageSizeOptions={[5, 10]}
            disableColumnMenu={true}
            disableColumnFilter
            disableColumnSelector
            disableDensitySelector
            slots={{ toolbar: GridToolbar }}
            slotProps={{
              toolbar: {
                showQuickFilter: true,
              },
            }}
          />
        )}
      </div>
    </>
  );
};

export default DefaultTable;
