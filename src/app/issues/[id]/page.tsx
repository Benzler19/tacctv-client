"use client";
import {
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Card,
  TextareaAutosize,
  Typography,
  Select,
  MenuItem
} from "@mui/material";
import { ms_cancel, ms_confirm, ms_problem, ms_save } from "@/helper/message";
import useLocadeUpdate from "@/hooks/locations/update";
import useLocadeDetail from "@/hooks/issues/detail";
import { BarChart } from "@mui/x-charts/BarChart";
import {
  GoogleMap,
  LoadScript,
  Marker,
  useLoadScript,
} from "@react-google-maps/api";
const LocationCreate = () => {
  const { center, mapContainerStyle,data, setvalue, count, setTextareaValue,confirm,chartRef,handleChange} = useLocadeDetail();
  const googleMapsApiKey = `${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;
  return (
    <div>
    <Typography variant="h5" gutterBottom>
        Issues
      </Typography>
      <Card>
        {/* <div style={{ padding: 10 }}>
        <h3>แก้ไขตำแหน่ง</h3>
      </div> */}
        <Grid container spacing={2}>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginLeft: "0.3rem",
                }}
              >
                Site
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.site_table.site_name || ""}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Site"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginLeft: "0.3rem",
                }}
              >
                Wattage(W)
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.Device_history_table.cam_power || 0}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Wattage(W)"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginLeft: "0.3rem",
                }}
              >
                Current (I)
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.Device_history_table.cam_current || 0}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Current (I)"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginTop: "0.3rem",
                  marginLeft: "0.3rem",
                }}
              >
                Voltage (V)
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.Device_history_table.cam_voltage || 0}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Voltage (V)"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginTop: "0.3rem",
                  marginLeft: "0.3rem",
                }}
              >
                UPS Battery (%)
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.Device_history_table.batt_voltage || 0}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="UPS Battery (%)"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginLeft: "0.3rem",
                }}
              >
                Location
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.site_table.Addresses[0] ? data?.site_table.Addresses[0].district.name_th : "ไม่มีข้อมูล" }
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Location"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginTop: "0.3rem",
                  marginLeft: "0.3rem",
                }}
              >
                issue
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.Issue_type_table.issue_name }
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="issue"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginTop: "0.3rem",
                  marginLeft: "0.3rem",
                }}
              >
                Status
              </label>
              <FormControl fullWidth>
              {/* <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.status == null ? "รอการอนุมัติ" : data?.status}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Status"
                  disabled
                />
                 */}
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={data?.status || ''}
                  label="Age"
                  onChange={handleChange}
                  name="status"
                  size="small"
                >
                  <MenuItem  value="รอยืนยัน">รอยืนยัน</MenuItem>
                  <MenuItem  value="ยืนยันแล้ว">ยืนยันแล้ว</MenuItem>
                </Select>
              </FormControl>
            </div>
          </Grid>
        </Grid>
      </Card>
      <Card sx={{ marginTop: "10px" }}>
        <Grid container spacing={2}>
          <Grid item sm={12} xs={12} md={6}>
          <div className="css-trwup1-MuiResponsiveChart-container">
              {/* <BarChart
                xAxis={[
                  {
                    scaleType: "band",
                    data: xAxisData,
                  },
                ]}
                series={[
                  { data: seriesData[0] || [], label: 'Electric Issue',color: 'red' },
                  { data: seriesData[1] || [], label: 'Network Lost'},
                ]}
              /> */}

              <canvas ref={chartRef} ></canvas>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={6}>
            <div style={{ padding: 10, width: "100%" }}>
              <LoadScript googleMapsApiKey={googleMapsApiKey}>
                <GoogleMap
                  mapContainerStyle={mapContainerStyle}
                  center={center}
                  zoom={10}
                >
                  <Marker position={center} />
                </GoogleMap>
              </LoadScript>
            </div>
          </Grid>
        </Grid>
      </Card>

      <Card sx={{ marginTop: "10px" }}>
        <Grid container spacing={2}>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginTop: "0.3rem",
                  marginLeft: "0.3rem",
                }}
              >
                Update by
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.updateby}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Update by"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginTop: "0.3rem",
                  marginLeft: "0.3rem",
                }}
              >
                Update date
              </label>
              <FormControl fullWidth>
                <TextField
                  id="site-label"
                  name="address_info"
                  value={data?.updatedate}
                  fullWidth
                  onChange={setvalue}
                  size="small"
                  placeholder="Update date"
                  disabled
                />
              </FormControl>
            </div>
          </Grid>
          <Grid item sm={12} xs={12} md={3}>
            <div style={{ padding: 10 }}>
              <label
                style={{
                  marginTop: "0.3rem",
                  marginLeft: "0.3rem",
                }}
              >
                description
              </label>
              <FormControl fullWidth>
              <TextField
                fullWidth
                id="outlined-multiline-static"
                multiline
                rows={4}
                name="description" 
                value={data?.description}
                onChange={setvalue}
              />
              </FormControl>
            </div>
          </Grid>
        </Grid>
        <div
          style={{
            margin: "10px",
            display: "flex",
            justifyContent: "end",
          }}
        >
          <Button variant="outlined" onClick={confirm}>{ms_save()}</Button>
          &nbsp;
          <Button
            variant="outlined"
            color="error"
            onClick={() => {
              history.back();
            }}
          >
            {ms_cancel()}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default LocationCreate;
