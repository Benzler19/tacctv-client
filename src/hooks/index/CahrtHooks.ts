import { useState, useEffect } from "react";
interface Data {
  cam_voltage: number;
  createdAt: string;
  device_id: string;
  device_ip: string;
  device_mac: string;
  device_name: string;
  device_rssi: string;
  device_temp: number;
  device_type: number;
  id: number;
  batt_power: number;
  batt_current: number;
  batt_voltage: number;
  latitude: number;
  longitude: number;
  pea_current: number;
  pea_power: number;
  pea_voltage: number;
  updatedAt: string;
  uuid: string;
}
const ChartHooks = () => {
  const [isdata, setData] = useState<Data>();

  useEffect(() => {
    fetch("http://127.0.0.1:5555/device/1")
      .then((res) => res.json())
      .then((val) => setData(val));
  }, []);

  const fetchdata = () => {
    fetch("http://127.0.0.1:5555/device/1")
      .then((res) => res.json())
      .then((val) => setData(val));
  };

  return {
    isdata,
    fetchdata,
  };
};

export default ChartHooks;
