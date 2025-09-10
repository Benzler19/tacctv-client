"use client";
import {
  Paper,
  Grid,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
} from "@mui/material";
import { ms_cancel, ms_confirm } from "@/helper/message";
import useLocadeCreate from "@/hooks/locations/create";

const LocationCreate = () => {
  const {
    data,
    setvalue,
    setselect,
    province,
    distrinct,
    subdistrinct,
    confirmcreate,
    site,
  } = useLocadeCreate(`http://127.0.0.1`);
  return (
    <Paper>
      <div style={{ padding: 10 }}>
        <h3>เพิ่มตำแหน่ง</h3>
      </div>
      <Grid container spacing={2}>
        <Grid item sm={12} xs={12} md={4}>
          <div style={{ padding: 10 }}>
            <FormControl fullWidth>
              <TextField
                label="ชื่อตำแหน่ง"
                name="address_info"
                value={data.address_info}
                fullWidth
                onChange={setvalue}
              
              />
            </FormControl>
          </div>
        </Grid>
        <Grid item sm={12} xs={12} md={4}>
          <div style={{ padding: 10 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Site</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={data.id}
                onChange={setselect}
                name="id"
              
              >
                <MenuItem value="">Select a Site</MenuItem>
                {site.map((val, key) => {
                  return (
                    <MenuItem key={key} value={val.id}>
                      {val.site_name}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </div>
        </Grid>
      </Grid>
      <Grid container spacing={2}>
        <Grid item sm={12} xs={12} md={4}>
          <div style={{ padding: 10 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">จังหวัด</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={data.province_table_uuid}
                onChange={setselect}
                name="province_table_uuid"
              >
                <MenuItem value="">Select a Province</MenuItem>
                {province.map((val, key) => {
                  return (
                    <MenuItem key={key} value={val.id}>
                      {val.name}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
          </div>
        </Grid>
        <Grid item sm={12} xs={12} md={4}>
          <div style={{ padding: 10 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">อำเภอ</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={data.district_table_uuid}
                onChange={setselect}
                name="district_table_uuid"
              >
                <MenuItem value="">Select a Distrinct</MenuItem>

                {distrinct
                  .filter((dist) => {
                    return dist.province_id == data.province_table_uuid;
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
          </div>
        </Grid>
        <Grid item sm={12} xs={12} md={4}>
          <div style={{ padding: 10 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">ตำบล</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={data.sub_district_table_uuid}
                onChange={setselect}
                name="sub_district_table_uuid"
              >
                <MenuItem value="">Select a SubDistrinct</MenuItem>
                {subdistrinct
                  .filter((sub) => {
                    return sub.district_id == data.district_table_uuid;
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
          </div>
          <div
            style={{
              margin: "10px",
              display: "flex",
              justifyContent: "end",
            }}
          >
            <Button
              variant="outlined"
              color="error"
              onClick={() => {
                history.back();
              }}
            >
              {ms_cancel()}
            </Button>
            &nbsp;
            <Button variant="outlined" onClick={confirmcreate}>
              {ms_confirm()}
            </Button>
          </div>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default LocationCreate;
