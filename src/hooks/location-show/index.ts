import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import {SiteTable,DistrinctItem,Device} from "../../../types/public_type"
import { SelectChangeEvent, MenuItem, Select } from "@mui/material";
const url = process.env.NEXT_PUBLIC_AIP_URL;
const useLocadeIndex = () => {
  const { directfetch, authfetch } = PublicHook();
  const [site, setSite] = useState<SiteTable[]>([]);
  const [site_map, setSiteMap] = useState<SiteTable[]>([]);
  const [distrinct, setDistrinct] = useState<DistrinctItem[]>([]);
  const [districtId, setDistrictId] = useState("");
  const [center, setCenter] = useState({
    lat: 14.964129,
    lng: 102.072160,
  });
  const [device, setDevice] = useState<Device[] | []>([]);
  const fetchSite = async () => {
    try {
      const resultSite: any = await directfetch(
        `${url}/site`,
        { method: "GET" }
      );
      setSite(resultSite);
      setSiteMap(resultSite)
      const resultDistrict: any = await directfetch(
        `${url}/district`,
        { method: "GET" }
      );
      setDistrinct(resultDistrict);
      const resultDevice: any = await directfetch(
        `${url}/device`,
        { method: "GET" }
      );
      setDevice(resultDevice);
    } catch (error) {}
  };

  useEffect(() => {
    fetchSite();
  }, []);

  const mapContainerStyle = {
    width: '100%',
    height: '50rem',
  };

  const handleDistrictChange = (event: SelectChangeEvent<string>) => {
    const id = event.target.value;
    setDistrictId(id);
    if (id == 'all'){
      setSiteMap(site)
    }
    else{
      const filteredData = site.filter(item => {
        return item.Addresses[0].district_table_uuid == parseInt(id);
      });
    
      setSiteMap(filteredData);
    
      if (filteredData.length > 0) {
        setCenter({
          lat: parseFloat(filteredData[0].latitude) || 0,
          lng: parseFloat(filteredData[0].longitude) || 0,
        });
      } else {
        setCenter({
          // lat: 14.964129,
          // lng: 102.072160,
          lat: 14.9788739,
          lng: 102.0846441,
        });
      }
    }
   
  };
  
  return {
    mapContainerStyle,
    center,
    site,
    distrinct,
    handleDistrictChange,
    site_map,
    districtId,
    device,
  };
};

export default useLocadeIndex;

