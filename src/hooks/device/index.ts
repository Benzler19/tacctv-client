import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { Device } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";
import {
  ms_alert_title_delete,
  ms_alert_warning_delete,
  ms_confirm,
  ms_cancel,
  ms_success
} from "@/helper/message";

const url = `${process.env.NEXT_PUBLIC_AIP_URL}/device`;

const useFetchAPI = () => {
  const [data, setData] = useState<Device[] | []>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { directfetch } = PublicHook();

  const fetchdata = async () => {
    try {
      const res: any = await directfetch(url, { method: "GET" });
      setData(res);
      setLoading(false);
    } catch (error) {}
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const updatestatus = async (id: number) => {
    try {
      const res = await fetch(`${url}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ device_type: 1 }),
      });
      if (res.ok) {
        Swal.fire({
          title: "success",
          icon: "success",
          text: "add is success",
        });
      }
    } catch (error) {}
  };

  const confirmdelete = async (id: number) => {
    Swal.fire({
      title: ms_alert_title_delete(),
      text: ms_alert_warning_delete(),
      icon: "warning",
      confirmButtonText: ms_confirm(),
      showCancelButton: true,
      cancelButtonText: ms_cancel(),
    }).then(async (res) => {
      if (res.isConfirmed) {
        const result: any = await directfetch(`${url}/${id}`, {
          method: "DELETE",
          data: JSON.stringify({ device_type: 0 }),
        });
        if(result.message == 'success'){
          fetchdata();
          Swal.fire({
            title: ms_success(),
            icon: 'success',
            timer: 2000
          });
        }
      }
    });
  };

  return {
    data,
    loading,
    updatestatus,
    confirmdelete,
  };
};

export default useFetchAPI;
