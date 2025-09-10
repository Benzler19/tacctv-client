import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { clearInterval } from "timers";
import PublicHook from "../public/PublicHooks";
interface Chartdata {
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
  cam_power: number;
  cam_voltage: number;
  cam_current: number;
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
const batt_conversion = 30.3;
const batt_minimum = 10;

const ChartdataHooks = () => {
  const { id } = useParams();
  const [chartLenght, setChartlenght] = useState<number>(50);
  const [batt, setBatt] = useState<number>(0);
  const [deviceattr, setDeviceattr] = useState<Data | null>(null);
  const {directfetch} = PublicHook();

  const [tempchart, setTempchart] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "device temp",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const [voltage, setVoltage] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "batterry voltage",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const [acvoltage, setAcvoltage] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "voltage",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const [acpower, setAcpower] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "power",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const [accurrent, setAccurrent] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "cueernt",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const settemp = (date: string, val: number) => {
    setTempchart((prev: Chartdata) => {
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

  const setvoltage_data = (date: string, val: number) => {
    setVoltage((prev: Chartdata) => {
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

  const setacvoltage_data = (date: string, val: number) => {
    setAcvoltage((prev: Chartdata) => {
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

  const setacpower_data = (date: string, val: number) => {
    setAcpower((prev: Chartdata) => {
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

  const setaccurrent_data = (date: string, val: number) => {
    setAccurrent((prev: Chartdata) => {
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
    directfetch(`${process.env.NEXT_PUBLIC_AIP_URL}/device/${id}`, {method: "GET"})
      .then((res: any) => setDeviceattr(res));
    const fetchdata = async () => {
      const result: any = await directfetch(
        `${process.env.NEXT_PUBLIC_AIP_URL}/history/${id}/${chartLenght}`
        , {method: "GET"}
      );
      result.reverse();
      result.map((val: Data) => {
        settemp(new Date(val.createdAt).toLocaleTimeString(), val.device_temp);
        setvoltage_data(
          new Date(val.createdAt).toLocaleTimeString(),
          val.batt_voltage
        );
        setacvoltage_data(
          new Date(val.createdAt).toLocaleTimeString(),
          val.cam_voltage
        );
        setacpower_data(
          new Date(val.createdAt).toLocaleTimeString(),
          val.cam_power
        );
        setaccurrent_data(
          new Date(val.createdAt).toLocaleTimeString(),
          val.cam_current
        );
      });

      if (result[result.length - 1].batt_voltage < 10) {
        setBatt(0);
      } else if (result[result.length - 1].batt_voltage > 13.3) {
        setBatt(100);
      } else {
        setBatt(
          (result[result.length - 1].batt_voltage - batt_minimum) *
            batt_conversion
        );
      }
    };

    const fetchupdate_temp = async () => {
      const result: any = await directfetch(
        `${process.env.NEXT_PUBLIC_AIP_URL}/device/${id}`,
        {method: "GET"}
      );
      settemp(new Date().toLocaleTimeString(), result.device_temp);
      setvoltage_data(new Date().toLocaleTimeString(), result.batt_voltage);
      setacvoltage_data(new Date().toLocaleTimeString(), result.cam_voltage);
      setacpower_data(new Date().toLocaleTimeString(), result.cam_power);
      setaccurrent_data(new Date().toLocaleTimeString(), result.cam_current);
      if (result.batt_voltage < 10) {
        setBatt(0);
      } else if (result.batt_voltage > 13.3) {
        setBatt(100);
      } else {
        setBatt((result.batt_voltage - batt_minimum) * batt_conversion);
      }
    };

    fetchdata();
    const updateintervel = setInterval(fetchupdate_temp, 60000);
    () => clearInterval(updateintervel);
  }, []);

  return {
    tempchart,
    voltage,
    acvoltage,
    batt,
    deviceattr,
    chartLenght,
    acpower,
    accurrent,
    setChartlenght,
  };
};

export default ChartdataHooks;
