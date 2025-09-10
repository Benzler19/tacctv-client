import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useParams } from "next/navigation";
import { Device } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";
import { useRouter } from 'next/navigation';

const useUpdatedevice = (url: string) => {
  const router = useRouter();
  const params = useParams();
  const [data, setData] = useState<Device | null>(null);
  const { directfetch } = PublicHook();

  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
    device_from: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const searchdata = async () => {
    try {
      const res: any = await directfetch(`${url}/device/${params.id}`, {method: "GET"});
      setData(res);
      setLocation((prev: any) => ({
        ...prev,
        device_from: res.device_from,
      }));
    } catch (error) {}
  };

  const fetchUpdate = async () => {
    const res: any = await directfetch(`${url}/device/${params.id}`, {
      method: "PUT",
      data: JSON.stringify({
        latitude: data?.latitude,
        longitude: data?.longitude,
        device_name: data?.device_name,
        device_type: 1,
        device_from: data?.device_from
      }),
    });

    if (res.message == 'success') {
      Swal.fire({
        title: "สำเร็จ",
        icon: "success",
        text: "เพิ่มข้อมูลสำเร็จ",
      });
      router.push('/device');
    }
  };

  const btnupdate = (e: React.FormEvent) => {
    e.preventDefault();
    fetchUpdate();
  };

  const handlelocation = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setData((prevFromdata: any) => ({
      ...prevFromdata,
      [name]: value,
    }));
  };

  useEffect(() => {
    searchdata();
  }, []);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          setLocation((prev: any) => ({
            ...prev,
            latitude: latitude,
            longitude: longitude,
          }));
        },
        (error) => {
          setError(error.message);
        }
      );
    } else {
      setError("Geolocation is not available in this browser.");
    }
  }, []);
  //   console.log(data?.device_name);
  return {
    data,
    location,
    error,
    handlelocation,
    setData,
    btnupdate,
  };
};

export default useUpdatedevice;
