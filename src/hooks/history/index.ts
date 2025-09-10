import { useState, useEffect } from "react";
import { Device } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";

const useFetchAPI = (url: string) => {
  const [data, setData] = useState<Device[] | []>([]);
  const {directfetch} = PublicHook();

  const fetchdata = async () => {
    try {
      const res: any = await directfetch(url, { method: "GET" });
      setData(res);
    } catch (error) {}
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const formatDate = (date: string) => {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear(),
      hour = d.getHours(),
      min = d.getMinutes();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;
    // (min < 10 ? min = min+'')
    var mm = (min < 10 ? "0"+min: min+"");

    var newdate = [day, month, year].join("-");
    var times = [hour, mm].join(":");
    return `${newdate} ${times}`;
  };

  const check_status = (date: string) => {
    const current_date = new Date(),
      crr_month = "" + (current_date.getMonth() + 1),
      crr_day = "" + current_date.getDate(),
      crr_year = current_date.getFullYear(),
      crr_hour = current_date.getHours(),
      crr_min = current_date.getMinutes();

    const rec_date = new Date(date),
      rec_month = "" + (rec_date.getMonth() + 1),
      rec_day = "" + rec_date.getDate(),
      rec_year = rec_date.getFullYear(),
      rec_hour = rec_date.getHours(),
      rec_min = rec_date.getMinutes();

    if (crr_day == rec_day && crr_month == rec_month && crr_year == rec_year) {
      if(crr_hour - rec_hour >= 1){
        return false;
      }else{
        return true;
      }
    }else{
      return false;
    }
  };

  return {
    data,
    formatDate,
    check_status,
  };
};

export default useFetchAPI;
