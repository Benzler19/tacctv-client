import { useState, useEffect, ChangeEvent } from "react";
import Swal from "sweetalert2";
import { User } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";
import {
  ms_alert_confirmupdate,
  ms_save,
  ms_cancel,
  ms_success,
} from "@/helper/message";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";

const url = process.env.NEXT_PUBLIC_AIP_URL;

const useUpdateUserHooks = () => {
  const router = useRouter();
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { directfetch } = PublicHook();

  const fetchdata = async () => {
    const res: any = await directfetch(`${url}/user/${id}`, { method: "GET" });
    setUser(res);
    setLoading(false);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const confirmupdate = async () => {
    Swal.fire({
      title: ms_alert_confirmupdate(),
      icon: "info",
      confirmButtonText: ms_save(),
      showCancelButton: true,
      cancelButtonText: ms_cancel(),
    }).then(async (res) => {
      if (res.isConfirmed) {
        const result: any = await directfetch(`${url}/user/${id}`, {
          method: "PUT",
          data: JSON.stringify(user),
        });
        if (result.message == "success") {
          Swal.fire({
            title: ms_success(),
            icon: "success",
            timer: 2000,
          });
          router.push("/user");
        }
      }
    });
  };

  const setValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev: any) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  return {
    user,
    loading,
    confirmupdate,
    setValue,
  };
};

export default useUpdateUserHooks;
