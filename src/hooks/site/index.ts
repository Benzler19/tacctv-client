import { useState, useEffect } from "react";
import PublicHook from "../public/PublicHooks";
import { Site } from "../../../types/public_type";
import Swal from "sweetalert2";
import {
  ms_cancel,
  ms_confirm,
  ms_alert_title_delete,
  ms_alert_warning_delete,
} from "@/helper/message";

const url = process.env.NEXT_PUBLIC_AIP_URL;

const useSite = () => {
  const [site, setSite] = useState<Site[] | []>([]);
  const { directfetch } = PublicHook();

  const fetchdata = async () => {
    const response: any = await directfetch(`${url}/site`, {
      method: "GET",
    });
    setSite(response);
  };
  useEffect(() => {
    fetchdata();
  }, []);

  const confirmdelete = (id: string) => {
    
    Swal.fire({
      title: ms_alert_title_delete(),
      icon: "warning",
      text: ms_alert_warning_delete(),
      confirmButtonText: ms_confirm(),
      cancelButtonText: ms_cancel(),
      showCancelButton: true,
    }).then(async (res) => {
      if (res.isConfirmed) {
        const result: any = await directfetch(`${url}/site/${id}`, {
          method: "DELETE",
        });
        if (result.message == "success") {
          fetchdata();
          Swal.fire({
            title: "ลบข้อมูลสำเร็จ",
            icon: "success",
            timer: 2000,
          });
        }
      }
    });
  };

  return {
    site,
    confirmdelete,
  };
};

export default useSite;
