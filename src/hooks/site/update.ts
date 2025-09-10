import { useState, useEffect, ChangeEvent } from "react";
import { SiteHasDevice, Device } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";
import { useParams } from "next/navigation";
import Swal from "sweetalert2";
import {
  ms_alert_confirmupdate,
  ms_save,
  ms_cancel,
  ms_success,
} from "@/helper/message";
import { SelectChangeEvent } from "@mui/material";
import { useRouter } from "next/navigation";

const url = process.env.NEXT_PUBLIC_AIP_URL;

const useUpdateSiteHooks = () => {
  const { directfetch } = PublicHook();
  const router = useRouter();
  const [site, setSite] = useState<SiteHasDevice | null | undefined>(null);
  const [device, setDevice] = useState<Device[] | []>([]);
  const [loading, setLoading] = useState<Boolean>(true);
  const [deviceCode, setDeviceCode] = useState<Number[] | []>([]);
  const { id } = useParams();
  const handlesite = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setSite((prev: any) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data: any = await directfetch(`${url}/site/${id}`, {
          method: "GET",
        });
        setSite(data);
        if (Array.isArray(data?.Device_tables)) {
          const deviceIds = data.Device_tables.map((val: any) => val.id);
          setDeviceCode(deviceIds);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();

    directfetch(`${url}/device`, { method: "GET" }).then((response: any) => {
      setDevice(response);
    });
  }, []);

  const confirmupdate = () => {
    Swal.fire({
      title: ms_alert_confirmupdate(),
      icon: "warning",
      confirmButtonText: ms_save(),
      cancelButtonText: ms_cancel(),
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        directfetch(`${url}/site/${id}`, {
          method: "PUT",
          data: JSON.stringify({
            site_name: site?.site_name,
            site_code: site?.site_code,
            devices: deviceCode,
          }),
        }).then((response: any) => {
          if (response.message == "success") {
            Swal.fire({
              title: ms_success(),
              icon: "success",
              timer: 2000,
            });
            router.push("/site");
          }
        });
      }
    });
  };

  const getCheckboxvalue = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (event.target.checked) {
      setDeviceCode((prev: any) => {
        return [...prev, Number(value)];
      });
    } else {
      setDeviceCode((prev) => prev.filter((val) => val !== Number(value)));
    }
  };

  return {
    site,
    device,
    handlesite,
    confirmupdate,
    getCheckboxvalue,
    setDeviceCode,
  };
};

export default useUpdateSiteHooks;
