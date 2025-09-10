import { useState, useEffect } from "react";
import { clearInterval } from "timers";
interface Prevdata {
  labels: never[] | any;
  datasets: {
    label: string;
    data: number[] | any;
    fill: boolean;
    borderColor: string;
    backgroundColor: string;
    tension: number;
  }[];
}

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
const batt_conversion = 27.78;
const batt_minimum = 10.8;

const DataHooks = () => {
  const [chartLenght, setChartlenght] = useState<number>(10);
  const [batt, setBatt] = useState<number>(0);
  const [tempchart, setTempchart] = useState<Prevdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "benzlong_temp",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const settemp = (date: string, val: number) => {
    setTempchart((prev: Prevdata) => {
      return {
        ...prev,
        labels: [...prev.labels.slice(1), date],
        datasets: [
          {
            ...prev.datasets[0],
            data: [...prev.datasets[0].data.slice(1), val],
          },
        ],
      };
    });
  };

  useEffect(() => {
    const fetchdata = async () => {
      const res = await fetch(`http://127.0.0.1:5555/history/1/${chartLenght}`);
      const result = await res.json();
      result.reverse();
      result.map((val: Data) => {
        settemp(new Date(val.createdAt).toLocaleTimeString(), val.device_temp);
      });
      setBatt((result[0].batt_voltage - batt_minimum) * batt_conversion);
    };

    const fetchupdate_temp = async () => {
      const res = await fetch(`http://127.0.0.1:5555/device/1`);
      const result: Data = await res.json();
      settemp(new Date().toLocaleTimeString(), result.device_temp);
      setBatt((result.batt_voltage - batt_minimum) * batt_conversion);
    };
    
    fetchdata();
    const updateintervel = setInterval(fetchupdate_temp, 60000);
    (() => clearInterval(updateintervel));
}, []);

  return {
    tempchart,
    batt
  };
};

export default DataHooks;
