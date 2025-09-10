import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import {SiteTable,DistrinctItem,SiteHasDevice,Device} from "../../../types/public_type"
import { SelectChangeEvent, MenuItem, Select } from "@mui/material";
const url = process.env.NEXT_PUBLIC_AIP_URL;
interface verChart {
  labels: string[];
  datasets: {
    label: string;
    data: number[] | any;
    backgroundColor: string;
  }[];
}

export interface avgPower {
    avg_power: number
    day: string
  }

interface Dataweek {
  avg_power: number;
  date: string;
  device_table_uuid: number;
}
const useLocadeDailyElectricalIndex = () => {
  const { directfetch, authfetch } = PublicHook();
  const [distrinct, setDistrinct] = useState<DistrinctItem[]>([]);
  const [site, setSite] = useState<SiteHasDevice | null>(null);
  const [device, setDevice] = useState<Device[] | []>([]);
  const [avgpower, setDataAvgPower] = useState<avgPower[] | []>([]);

  const [center, setCenter] = useState({
    lat: 14.964129,
    lng: 102.072160,
  });

  const [vchart, setVchart] = useState<verChart>({
    labels: [],
    datasets: [],
  });
  const fetchSite = async () => {
    try {
      const resultDistrict: any = await directfetch(
        `${url}/district`,
        { method: "GET" }
      );
      setDistrinct(resultDistrict);

      const res: any = await directfetch(
        `${url}/device`,
        { method: "GET" }
      );
      setDevice(res);

      const res_power: any = await directfetch(
        `${url}/avg_power`,
        { method: "GET" }
      );
      setDataAvgPower(res_power);
      
    } catch (error) {}
  };


  const todayIndex = 0; 
  const yesterdayIndex = 1; 
  
  const todayAvgPower = avgpower[todayIndex]?.avg_power || 0;
  const yesterdayAvgPower = avgpower[yesterdayIndex]?.avg_power || 0;

  const percentageChange = ((todayAvgPower - yesterdayAvgPower) / yesterdayAvgPower) * 100;
  
  let changeDescription = '';
  let colorTaxt = "";
  if (percentageChange > 0) {
    changeDescription = `+ ${Math.abs(percentageChange).toFixed(2)}%`;
    colorTaxt = "green";
  } else if (percentageChange < 0) {
    changeDescription = `- ${Math.abs(percentageChange).toFixed(2)}%`;
    colorTaxt = "red";
  } else {
    changeDescription = 'ไม่มีการเปลี่ยนแปลง';
  }

  useEffect(() => {
    fetchSite();
  }, []);

 
  const formatDateToDayOfWeek = (date: Date) => {
    const daysOfWeek = [
      "อาทิตย์",
      "จันทร์",
      "อังคาร",
      "พุธ",
      "พฤหัสบดี",
      "ศุกร์",
      "เสาร์",
    ];
    const dayIndex = date.getDay();

    return daysOfWeek[dayIndex];
  };
  useEffect(() => {
    const labelheader: string[] = [];
    const nowdate = new Date();
    const fmtdate = new Date(nowdate);
    for (let i = 0; i < 2; i++) {
      labelheader.push(formatDateToDayOfWeek(fmtdate));
      fmtdate.setDate(nowdate.getDate() - (i + 1));
    }
 
  }, []);
  
  return {
    center,
    distrinct,
    device,
    changeDescription,
    colorTaxt
  };
};

export default useLocadeDailyElectricalIndex;

