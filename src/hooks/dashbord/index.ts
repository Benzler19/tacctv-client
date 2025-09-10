import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import {SiteTable,DistrinctItem} from "../../../types/public_type"
import Select, { SelectChangeEvent } from '@mui/material/Select';
const url = process.env.NEXT_PUBLIC_AIP_URL;

export interface MonthAgo {
  issueMonth: number
  count_electric_issue: string
  count_network_lost: string
}
const useLocadeDashBordIndex = () => {
  const { directfetch, authfetch } = PublicHook();
  const [distrinct, setDistrinct] = useState<DistrinctItem[]>([]);
  const [history, setHistory] = useState<MonthAgo[]>([]);
  // const [history_all, setHistoryAll] = useState<MonthAgo[]>([]);
  const [center, setCenter] = useState({
    lat: 14.964129,
    lng: 102.072160,
  });
  const [select, setSelect] = useState("");

  const fetchSite = async () => {
    try {
      const resultDistrict: any = await directfetch(
        `${url}/district`,
        { method: "GET" }
      );
      setDistrinct(resultDistrict);

      const resultSixMonthAgo: any = await directfetch(
        `${url}/count_six_month_ago`,
        { method: "POST" }
      );
      setHistory(resultSixMonthAgo)
      // setHistoryAll(resultSixMonthAgo)
    } catch (error) {}
  };

  const xAxisData = history?.map(item => {
    const monthFomat = new Date(item.issueMonth);
    const month =  monthFomat.toLocaleString('default', { month: 'short' });
    return `${month}`; 
  }) || [];

  const seriesData: any = [
    (history?.map(item => Number(item.count_electric_issue)) || []).length ? history.map(item => Number(item.count_electric_issue)) : [0],
    (history?.map(item => Number(item.count_network_lost)) || []).length ? history.map(item => Number(item.count_network_lost)) : [0],
  ];
  

  const dataset : any = [
    {
      label: 'Network Lost',
      backgroundColor: 'blue',
      data: seriesData[0] || [],
    },
    {
      label: 'Electric Issue',
      backgroundColor: 'red',
      data: seriesData[1] || [],
    },
  ];

  useEffect(() => {
    fetchSite();
  }, []);
  const handleClick = async (event: SelectChangeEvent) => {
    // setSelect(event)
    const id = event.target.value
    let resultDistrict: any = await directfetch(
      `${url}/count_six_month_ago`,
    { 
      method: "POST" ,
      data: JSON.stringify({id:id}) 
    }
    );
    if (resultDistrict.length === 0) {
      resultDistrict = [{ count_electric_issue: 0, count_network_lost: 0, issueMonth: '0' }];
    }
    if (resultDistrict.length === 0) {
      resultDistrict = [{ count_electric_issue: 0, count_network_lost: 0, issueMonth: '0' }];
    } else if (resultDistrict.length === 1) {
      resultDistrict.push({ count_electric_issue: 0, count_network_lost: 0, issueMonth: '0' });
    }
    setHistory(resultDistrict)
    setSelect(id)
  };

  return {
    center,
    distrinct,
    history,
    xAxisData,
    seriesData,
    dataset,
    handleClick,
    select
  };
};

export default useLocadeDashBordIndex;

