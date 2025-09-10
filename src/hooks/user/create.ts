import { useState, useEffect, ChangeEvent } from "react";
import { ms_success } from "@/helper/message";
import Swal from "sweetalert2";
import { User } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";
import { useRouter } from 'next/navigation';

const url = process.env.NEXT_PUBLIC_AIP_URL;

const useCreateUserHooks = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const { directfetch } = PublicHook();

  const setValue = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev: any) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const confirmcreate = async () => {
    const result: any = await directfetch(`${url}/user`, {
      method: "POST",
      data: JSON.stringify(user),
    });
    if (result.message == "success") {
      Swal.fire({
        title: ms_success(),
        icon: "success",
        timer: 2000,
      });
      router.push('/user');
    }
  };
  return {
    user,
    setValue,
    confirmcreate,
  };
};

export default useCreateUserHooks;
