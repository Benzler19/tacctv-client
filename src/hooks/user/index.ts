import { useState, useEffect } from "react";
import { User } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";
import Swal from "sweetalert2";
import {
  ms_success,
  ms_alert_title_delete,
  ms_alert_warning_delete,
  ms_confirm,
  ms_cancel,
} from "@/helper/message";

const url = process.env.NEXT_PUBLIC_AIP_URL;

const useUserHooks = () => {
  const [user, setUser] = useState<User[] | []>([]);
  const { directfetch } = PublicHook();
  const fetchdata = async () => {
    const res: any = await directfetch(`${url}/user`, { method: "GET" });
    setUser(res);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const confirmdelete = async (id: string) => {
    Swal.fire({
      title: ms_alert_title_delete(),
      text: ms_alert_warning_delete(),
      icon: "warning",
      confirmButtonText: ms_confirm(),
      showCancelButton: true,
      cancelButtonText: ms_cancel(),
    }).then(async (res) => {
      if (res.isConfirmed) {
        const result: any = await directfetch(`${url}/user/${id}`, {
          method: "DELETE",
        });
        if (result.message == "success") {
          fetchdata();
          Swal.fire({
            title: ms_success(),
            icon: "success",
            timer: 2000,
          });
        }
      }
    });
  };

  return {
    user,
    confirmdelete,
  };
};

export default useUserHooks;
