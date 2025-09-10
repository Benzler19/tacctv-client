import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { clearInterval } from "timers";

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
  id: number;
  deviceId: number;
  sound_sensor: number;
  rain_sensor: number;
  pm1: number;
  pm2_5: number;
  pm10: number;
  batt_soc: number;
  batt_voltage: string;
  charge_current: string;
  pv_voltage: string;
  pv_current: string;
  temp: string;
  out_current: string;
  created_at: string;
  updated_at: string;
}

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

const SmartpoleShowHooks = (url: string) => {
  const { id } = useParams();
  const chartLenght = 50;
  const [attributes, setAttributes] = useState<Data | null>(null);
  const [device, setDevice] = useState<Smartdata | null>(null);

  const [battvoltage, setBattvoltage] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const [battcharge, setBattcharge] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "กระแสชาร์จ",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
      {
        label: "กระแสออก",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const [pvvoltage, setPvvoltage] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const [pvcurrent, setPvcurrent] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      }
    ],
  });

  const [temp, setTemp] = useState<Chartdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: "",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
    ],
  });

  const set_temp = (date: string, val: number) => {
    setTemp((prev: Chartdata) => {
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

  const setpv_voltage = (date: string, val: number) => {
    setPvvoltage((prev: Chartdata) => {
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

  const setpv_current = (date: string, val: number) => {
    setPvcurrent((prev: Chartdata) => {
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

  const setBatt_charge = (date: string, val: number, val2: number) => {
    setBattcharge((prev: Chartdata) => {
      return {
        ...prev,
        labels: [...prev.labels.slice(1), date],
        datasets: [
          {
            ...prev.datasets[0],
            data: [...prev.datasets[0].data.slice(1), val],
          },
          {
            ...prev.datasets[1],
            data: [...prev.datasets[1].data.slice(1), val2],
          },
        ],
      };
    });
  };

  const setbatt_voltage = (date: string, val: number) => {
    setBattvoltage((prev: Chartdata) => {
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
    fetch(`${url}/history/${id}`)
      .then((res) => res.json())
      .then((json) => setAttributes(json));

    fetch(`${url}/device/${id}`)
      .then((res) => res.json())
      .then((json) => setDevice(json));

    const fetchto_add_default = async () => {
      const res = await fetch(`${url}/history/${id}/${chartLenght}`);
      const result = await res.json();
      result.reverse();
      result.map((val: Data) => {
        setbatt_voltage(
          new Date(val.created_at).toLocaleTimeString(),
          parseFloat(val.batt_voltage)
        );
        setBatt_charge(
          new Date(val.created_at).toLocaleTimeString(),
          parseFloat(val.charge_current),
          parseFloat(val.out_current)
        );
        setpv_current(
          new Date(val.created_at).toLocaleTimeString(),
          parseFloat(val.pv_current)
        );
        setpv_voltage(
          new Date(val.created_at).toLocaleTimeString(),
          parseFloat(val.pv_voltage)
        );
        set_temp(
          new Date(val.created_at).toLocaleTimeString(),
          parseFloat(val.temp)
        );
      });
    };
    fetchto_add_default();

    const fetch_intravel = async () => {
      fetch(`${url}/history/${id}`)
        .then((res) => res.json())
        .then((json) => setAttributes(json));

      const res = await fetch(`${url}/history/${id}`);
      const result: Data = await res.json();
      setbatt_voltage(
        new Date().toLocaleTimeString(),
        parseFloat(result.batt_voltage)
      );
      setBatt_charge(
        new Date().toLocaleTimeString(),
        parseFloat(result.charge_current),
        parseFloat(result.out_current)
      );
      setpv_current(
        new Date().toLocaleTimeString(),
        parseFloat(result.pv_current)
      );
      setpv_voltage(
        new Date().toLocaleTimeString(),
        parseFloat(result.pv_voltage)
      );
      set_temp(new Date().toLocaleTimeString(), parseFloat(result.temp));
    };
    const updateintervel = setInterval(fetch_intravel, 120000);
    () => clearInterval(updateintervel);
  }, []);

  return {
    battvoltage,
    attributes,
    battcharge,
    device,
    pvcurrent,
    pvvoltage,
    temp,
  };
};

export default SmartpoleShowHooks;
