import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import { SelectChangeEvent } from '@mui/material/Select'; 
import {ProvinceItem, DistrinctItem, SubDistrinctItem, SiteItem} from "../../../types/public_type"
import { useRouter } from 'next/router';
const urls = process.env.NEXT_PUBLIC_AIP_URL;
const useLocadeCreate = (url: string) => {
  
  const { directfetch, authfetch } = PublicHook();
  const [data, setData] = useState<{ province_table_uuid: string, district_table_uuid: string, sub_district_table_uuid: string, address_info: string, ref_uuid: string, ref_type: string, id: string}>({ province_table_uuid: "" ,district_table_uuid: "", sub_district_table_uuid: "", address_info:"", ref_uuid:"", ref_type:"", id:""});
  const [province, setProvince] = useState<ProvinceItem[]>([]);
  const [distrinct, setDistrinct] = useState<DistrinctItem[]>([]);
  const [subdistrinct, setSubdistrinct] = useState<SubDistrinctItem[]>([]);
  const [site, setSite] = useState<SiteItem[]>([]);
  const fetchAddress = async () => {
    try {
      const resultProvince: any = await directfetch(
        `${urls}/province`,
        { method: "GET" }
      );
      setProvince(resultProvince);

      const resultDistrict: any = await directfetch(
        `${urls}/district`,
        { method: "GET" }
      );
      setDistrinct(resultDistrict);

      const resultSubDistrict: any = await directfetch(
        `${urls}/sub_district`,
        { method: "GET" }
      );
      setSubdistrinct(resultSubDistrict);

      const resultSite: any = await directfetch(
        `${urls}/site`,
        { method: "GET" }
      );
      setSite(resultSite);
    } catch (error) {}
  };
  useEffect(() => {
    fetchAddress();
  }, []);
  const setvalue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev: any) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const setselect = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    if (name == "province_table_uuid") {
      // เมื่อเลือกจังหวัด
      setData((prev) => ({
        ...prev,
        [name]: value,
        district_table_uuid: "", 
        sub_district_table_uuid: "", 
      }));
    } else if (name === "district_table_uuid") {
      // เมื่อเลือกอำเภอ
      setData((prev) => ({
        ...prev,
        [name]: value,
        sub_district_table_uuid: "", 
      }));
    } else {
      setData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };


  const confirmcreate = async () => {
    const response = await directfetch(`${urls}/address`, {
      method: "POST",
      data: JSON.stringify(data),
    });

    if (response) {
      Swal.fire({
        title: "success",
        icon: "success",
      });
      history.back();
    }

  };

  return {
    data,
    confirmcreate,
    setvalue,
    setselect,
    province,
    distrinct,
    subdistrinct,
    site
  };
};

export default useLocadeCreate;
