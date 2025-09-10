"use client";
import {
  Paper,
  Grid,
  TextField,
  Divider,
  Button,
  Select,
  MenuItem,
  FormControl,
  FormGroup,
  FormControlLabel,
  Checkbox,
  RadioGroup,
  Radio
} from "@mui/material";
import useUpdatedevice from "@/hooks/device/update";
import { ms_confirm, ms_cancel } from "@/helper/message";
import { deviceFromEnum } from "@/share/enum";

const Page = () => {

  const { data, location, handlelocation, setData, btnupdate } = useUpdatedevice(`${process.env.NEXT_PUBLIC_AIP_URL}`);

  return (
    <Paper sx={{ p: 2 }}>
      <h4>เพิ่มอุปกรณ์</h4>
      <Divider />
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item lg={3} xs={12} sm={12}>
          <p>ชื่ออุปกรณ์</p>
          <TextField
            value={data?.device_name || ""}
            name="devicename"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              const { value } = e.target;
              setData((prev: any) => ({ ...prev, device_name: value }));
            }}
            fullWidth
          />
        </Grid>
        <Grid item lg={3} xs={12} sm={12}>
          <p>device id</p>
          <TextField value={data?.device_id || ""} disabled fullWidth />
        </Grid>
        <Grid item lg={3} xs={12} sm={12}>
          <p>ip address</p>
          <TextField value={data?.device_ip || ""} disabled fullWidth />
        </Grid>
        <Grid item lg={3} xs={12} sm={12}>
          <p>ความแรงสัญญาณ</p>
          <TextField value={data?.device_rssi || ""} disabled fullWidth />
        </Grid>
        <Grid item lg={3} xs={12} sm={12}>
          <p>mac address</p>
          <TextField value={data?.device_mac || ""} disabled fullWidth />
        </Grid>
        <Grid item lg={3} xs={12}>
          <p>ละติจูด</p>
          <TextField
            name="latitude"
            value={data?.latitude || ""}
            onChange={handlelocation}
            fullWidth
          />
        </Grid>
        <Grid item lg={3} xs={12}>
          <p>ลองติจูด</p>
          <TextField
            name="longitude"
            value={data?.longitude || ""}
            onChange={handlelocation}
            fullWidth
          />
        </Grid>
        <Grid item lg={3} xs={12}>
          <p>ประเภทไฟเข้า</p>
          <FormControl>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              name="device_from"
              value={data?.device_from || ""}
              onChange={handlelocation}
            >{
                deviceFromEnum.map((val, key) => {
                  return (
                    <FormControlLabel key={key} value={val.id} control={<Radio />} label={val.name} />
                  )
                })
              }
            </RadioGroup>
          </FormControl>
        </Grid>
      </Grid>
      <div
        style={{ marginTop: "10px", display: "flex", justifyContent: "end" }}
      >
        <Button variant="outlined" onClick={btnupdate} className="mr-2">
          {ms_confirm()}
        </Button>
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
    </Paper>
  );
};

export default Page;
