import { useState, useEffect } from "react";

interface Smartdata {
  id: number;
  device_name: string;
  device_id: string;
  device_ip: string;
  device_mac: string;
  device_rssi: string;
  latitude: any;
  longitude: any;
  device_temp: string;
  device_status: boolean;
  created_at: string;
  updated_at: string;
}

const SmartpoleHooks = (url: string) => {
    const [data, setData] = useState<Smartdata[] | []>([]);
    
    useEffect(() => {
        fetch(url)
        .then((response) => response.json())
        .then((result) => setData(result));
    }, []);

    return {data};
};

export default SmartpoleHooks;
