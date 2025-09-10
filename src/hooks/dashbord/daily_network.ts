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

export interface avgNetwork {
    data_count: number
    day: string
  }

interface Dataweek {
  avg_power: number;
  date: string;
  device_table_uuid: number;
}
const useLocadeDailyNetworkIndex = () => {
  const { directfetch, authfetch } = PublicHook();
  const [distrinct, setDistrinct] = useState<DistrinctItem[]>([]);
  const [site, setSite] = useState<SiteHasDevice | null>(null);
  const [device, setDevice] = useState<Device[] | []>([]);
  const [data_network, setDataNetwork] = useState<avgNetwork[] | []>([]);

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

      const res_network: any = await directfetch(
        `${url}/avg_network`,
        { method: "GET" }
      );
      setDataNetwork(res_network);
      
    } catch (error) {}
  };


  const todayIndex = 0; // ดัชนีของวันปัจจุบันในอาร์เรย์
  const yesterdayIndex = 1; // ดัชนีของเมื่อวานในอาร์เรย์
  
  const todayAvgPower = data_network[todayIndex]?.data_count || 0;
  const yesterdayAvgPower = data_network[yesterdayIndex]?.data_count || 0;
  // คำนวณเปอร์เซ็นต์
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
  
  // console.log('การเปลี่ยนแปลง: ', changeDescription);
  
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

export default useLocadeDailyNetworkIndex;

