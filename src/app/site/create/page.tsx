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
} from "@mui/material";
import { Theme, useTheme } from "@mui/material/styles";
import { ms_cancel, ms_confirm, ms_save } from "@/helper/message";
import useCreateSiteHooks from "@/hooks/site/create";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;5
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

function getStyles(name: string, personName: readonly string[], theme: Theme) {
  return {
    fontWeight:
      personName.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium,
  };
}

const SiteCreate = () => {
  const { device, data, handleselect, setval, confirmcreate, getCheckboxvalue } = useCreateSiteHooks();
  const theme = useTheme();
  return (
    <Paper sx={{ p: 2 }}>
      <h4>เพิ่มไซต์</h4>
      <Divider />
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item lg={6} sm={12}>
          <p>ชื่อไซต์</p>
          <TextField name="site_name" onChange={setval} fullWidth />
        </Grid>
        <Grid item lg={6} sm={12}>
          <p>หมายเลขไซต์</p>
          <TextField name="site_code" type="number" onChange={setval} fullWidth />
        </Grid>
        <Grid item xs={12}>
          <p>เซนเซอร์</p>
          {/* <Select
            multiple
            value={data.device}
            onChange={handleselect}
            input={<OutlinedInput id="select-multiple-chip" label="Chip" />}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip key={value} label={value} />
                ))}
              </Box>
            )}
            MenuProps={MenuProps}
          >
            {device.map((val, key) => (
              <MenuItem
                key={key}
                value={val.device_id}
                style={getStyles(val.device_id, data.device, theme)}
              >
                {val.device_id}
              </MenuItem>
            ))}
          </Select> */}
          <FormGroup onChange={getCheckboxvalue}>
            {device.map((val, key) => {
              return (
                <FormControlLabel
                  key={key}
                  control={<Checkbox />}
                  label={`${val.device_id}`}
                  value={val.device_id}
                ></FormControlLabel>
              );
            })}
          </FormGroup>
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
        <Button variant="outlined" onClick={confirmcreate}>{ms_save()}</Button>
      </div>
    </Paper>
  );
};

export default SiteCreate;
