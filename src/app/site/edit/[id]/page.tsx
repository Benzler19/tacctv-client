"use client";
import {
  Paper,
  Divider,
  Grid,
  Button,
  TextField,
  Chip,
  OutlinedInput,
  Box,
  MenuItem,
  Select,
  Checkbox,
  FormGroup,
  FormControlLabel,
  FormControl,
} from "@mui/material";
import { Theme, useTheme } from "@mui/material/styles";
import { ms_cancel, ms_confirm, ms_save } from "@/helper/message";
import useUpdateSiteHooks from "@/hooks/site/update";
import { Device } from "../../../../../types/public_type";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
5;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

function getStyles(
  name: string,
  deviceList: readonly Device[] | null | undefined,
  theme: Theme
) {
  const isSelected = deviceList
    ? deviceList.some((device) => device.device_id === name)
    : false;
  return {
    fontWeight: isSelected
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

const EditSite = () => {
  const {
    site,
    handlesite,
    confirmupdate,
    device,
    getCheckboxvalue,
    setDeviceCode,
  } = useUpdateSiteHooks();
  const theme = useTheme();
  return (
    <Paper sx={{ p: 2 }}>
      <h4>แก้ไขไซต์</h4>
      <Divider />
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item lg={6} sm={12}>
          <p>ชื่อไซต์</p>
          <TextField
            name="site_name"
            defaultValue={site?.site_name}
            fullWidth
            onChange={handlesite}
          />
        </Grid>
        <Grid item lg={6} sm={12}>
          <p>หมายเลขไซต์</p>
          <TextField
            name="site_code"
            type="number"
            defaultValue={site?.site_code}
            fullWidth
            onChange={handlesite}
          />
        </Grid>
        <Grid item xs={12}>
          <p>เซนเซอร์</p>
          <FormControl onChange={getCheckboxvalue}>
            <FormGroup aria-label="position" row>
              {device.map((val, key) => {
                const isDefaultChecked = site?.Device_tables.some(
                  (devicesite) => devicesite.id === val.id
                );
                return (
                  <FormControlLabel
                    key={key}
                    control={<Checkbox defaultChecked={isDefaultChecked} />}
                    label={`${val.device_id}`}
                    value={val.id}
                  ></FormControlLabel>
                );
              })}
            </FormGroup>
          </FormControl>
          {/* <Select
            multiple
            value={[]}
            onChange={handleselect}
            input={<OutlinedInput id="select-multiple-chip" label="Chip" />}
            renderValue={() => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {site?.Device_tables.map((value, key) => (
                  <Chip key={key} label={value.device_id} />
                ))}
              </Box>
            )}
            MenuProps={MenuProps}
          >
            {device.map((val, key) => (
              <MenuItem
                key={key}
                value={val.device_id}
                style={getStyles(val.device_id, site?.Device_tables, theme)}
              >
                {val.device_id}
              </MenuItem>
            ))}
          </Select> */}
        </Grid>
      </Grid>
      <div
        style={{ marginTop: "10px", display: "flex", justifyContent: "end" }}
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
        <Button variant="outlined" onClick={confirmupdate}>
          {ms_save()}
        </Button>
      </div>
    </Paper>
  );
};

export default EditSite;
