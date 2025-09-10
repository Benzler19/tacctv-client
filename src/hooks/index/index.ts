import { useState, useEffect } from "react";
import { Device } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";

const useIndexHooks = () => {
  const { directfetch, device_status } = PublicHook();

  const [device, setDevice] = useState<Device[] | []>([]);
  const [devicestate, setDevicestate] = useState<number>(0);

  const fetchdata = async () => {
    const result: any = await directfetch(
      `${process.env.NEXT_PUBLIC_AIP_URL}/device`,
      {
        method: "get",
      }
    );
    setDevice(result);
  };
  useEffect(() => {
    fetchdata();
  }, []);

  const calculateonline = () => {
    let sum = 0;
    device.map((key, index) => {
      if (device_status(key.updatedAt)) {
        sum++;
      }
    });
    setDevicestate(sum);
  };

  function createData(name :any, calories:any, fat:any, carbs:any, protein:any) {
    return { name, calories, fat, carbs, protein };
  }
  
  const rows = [
    createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
    createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
    createData("Eclair", 262, 16.0, 24, 6.0),
  ];

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });
  const formattedDateTH = new Intl.DateTimeFormat("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).format(currentDate);
  return {
    device,
    devicestate,
    calculateonline,
    rows,
    formattedDate,
    formattedDateTH
  };

  
};

export default useIndexHooks;
