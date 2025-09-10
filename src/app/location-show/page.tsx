"use client";
import { Grid, Typography, Card, Select, MenuItem, FormGroup, FormControlLabel, Checkbox, FormControl } from "@mui/material";
import useLocadeIndex from "@/hooks/location-show";
import VideocamIcon from "@mui/icons-material/Videocam";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useState } from "react";
const LocationCreate = () => {
  const { center, mapContainerStyle, site, distrinct, handleDistrictChange, site_map, districtId, device } = useLocadeIndex();
  const googleMapsApiKey = `${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;
  const [state, setState] = useState({ normal: true, problem: true });

  const handleCheckbox = (event: React.ChangeEvent<HTMLInputElement>, name: string) => {
    setState((prevState) => ({
      ...prevState,
      [name]: event.target.checked,
    }));
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        สถานที่
      </Typography>
      <Card sx={{ marginTop: "10px" }}>
        <Grid container spacing={2}>
          <Grid item sm={12} xs={12} md={12}>
            <div style={{ padding: 10, width: "100%" }}>
              {/* <Typography
                sx={{ fontSize: 16 }}
                color="text.primary"
                gutterBottom
                style={{
                  marginBottom: "-10px",
                  marginTop: "7px",
                  marginLeft: "15px",
                }}
              >
                เลือกอำเภอ
              </Typography> */}
              <Grid container>
                {/* <Grid
                  item
                  sm={2}
                  container
                  spacing={2}
                  pt={4}
                  pl={1}
                  style={{
                    marginBottom: "0px",
                    marginLeft: "7px",
                    width: "100px",
                    height: "90px",
                  }}
                >
                  <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                    <Select labelId="amphor" fullWidth value={districtId} onChange={handleDistrictChange}>
                      <MenuItem value="all">None</MenuItem>
                      {distrinct
                        .filter((dist) => {
                          return parseInt(dist.province_id) == 19;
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
                </Grid> */}
                <Grid item sm={6} p={2} style={{ marginBottom: "0px", marginLeft: "15px" }} xs={12} ml={12}>
                  <FormGroup aria-label="position" row>
                    <FormControlLabel
                      label={
                        <span className="flex">
                          <img src={"img/plug-on.png"} className="mb-4 h-12"/>
                          <label className="mt-4 ml-3 font-black text-xl">การทำงานปกติ</label>
                        </span>
                      }
                      control={<Checkbox checked={state?.normal} onChange={(e) => handleCheckbox(e, "normal")} />}
                      style={{ marginLeft: "40px", marginTop: "10px" }}
                    />
                    <FormControlLabel
                      label={
                        <span className="flex">
                          <img src={"img/plug-off.png"} className="mb-4 h-12"/>
                          <label className="mt-4 ml-3 font-black text-xl">แจ้งเตือนปัญหา</label>
                        </span>
                      }
                      control={<Checkbox checked={state?.problem} onChange={(e) => handleCheckbox(e, "problem")} />}
                      style={{ marginLeft: "40px", marginTop: "10px" }}
                    />
                  </FormGroup>
                </Grid>
              </Grid>

              <LoadScript googleMapsApiKey={googleMapsApiKey}>
                <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={12}>
                  {device.map((position, index) => {
                    const validPosition: google.maps.LatLngLiteral = {
                      lat: parseFloat(position.latitude) || 0,
                      lng: parseFloat(position.longitude) || 0,
                    };
                    if (position.device_mac && state.normal) {
                      return (
                        <Marker
                          key={index}
                          position={validPosition}
                          icon={{
                            url: "img/plug-on.png",
                            scaledSize: new window.google.maps.Size(30, 30),
                          }}
                          title={position.device_name}
                        />
                      );
                    }

                    if (!position.device_mac && state.problem) {
                      return (
                        <Marker
                          key={index}
                          position={validPosition}
                          icon={{
                            url: "img/plug-off.png",
                            scaledSize: new window.google.maps.Size(30, 30),
                          }}
                          title={position.device_name}
                        />
                      );
                    }
                  })}
                  {/* <Marker position={center} /> */}
                </GoogleMap>
              </LoadScript>
            </div>
          </Grid>
        </Grid>
      </Card>
    </div>
  );
};

export default LocationCreate;
