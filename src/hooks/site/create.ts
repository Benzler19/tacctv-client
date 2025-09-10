import { ChangeEvent, useEffect, useState } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import { Device } from "../../../types/public_type";
import { SelectChangeEvent } from "@mui/material/Select";
import { useRouter } from "next/navigation";
import { ms_success } from "@/helper/message";

interface Data {
  site_name: string;
  site_code: string;
  device: string[];
}

const url = process.env.NEXT_PUBLIC_AIP_URL;

const useCreateSiteHooks = () => {
  const router = useRouter();
  const [data, setData] = useState<Data>({
    device: [],
    site_code: "",
    site_name: "",
  });
  const [device, setDevice] = useState<Device[] | []>([]);
  const { directfetch } = PublicHook();

  const setval = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev: any) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const fetchdevice = async () => {
    try {
      const result: any = await directfetch(`${url}/getdeviceSite`, {
        method: "GET",
      });
      setDevice(result);
    } catch (error) {}
  };

  useEffect(() => {
    fetchdevice();
  }, []);

  const handleselect = (event: SelectChangeEvent<typeof data.device>) => {
    const {
      target: { value },
    } = event;
    setData((prev: any) => {
      return {
        ...prev,
        device: typeof value === "string" ? value.split(",") : value,
      };
    });
    // setData((prev: any) => {
    //   return {
    //     ...prev,
    //     device: [
    //       ...prev.device,
    //       {
    //         device_name: "",
    //         device_code: typeof value === "string" ? value.split(",") : value,
    //       },
    //     ],
    //   };
    // });
  };

  const getCheckboxvalue = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (event.target.checked) {
      setData((prev: any) => {
        return {
          ...prev,
          device: [...prev.device, value],
        };
      });
    } else {
      setData((prev: any) => {
        return {
          ...prev,
          device: prev.device.filter((val: any) => val !== value), // Remove the value
        };
      });
    }
  };

  const confirmcreate = async () => {
    const response = await directfetch(`${url}/site`, {
      method: "POST",
      data: JSON.stringify(data),
    });

    if (response) {
      Swal.fire({
        title: ms_success(),
        icon: "success",
      });
      router.push('/site');
    }
  };

  return {
    data,
    device,
    setval,
    handleselect,
    confirmcreate,
    getCheckboxvalue,
  };
};

export default useCreateSiteHooks;
