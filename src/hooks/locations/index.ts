import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import {Address} from "../../../types/public_type"
const url = process.env.NEXT_PUBLIC_AIP_URL;
const useLocadeIndex = () => {
  
  const { directfetch, authfetch } = PublicHook();
  const [data, setData] = useState<{ province_table_uuid: string, district_table_uuid: string, sub_district_table_uuid: string, address_info: string, ref_uuid: string, ref_type: string, id: string}>({ province_table_uuid: "" ,district_table_uuid: "", sub_district_table_uuid: "", address_info:"", ref_uuid:"", ref_type:"", id:""});
  const [address, setAddress] = useState<Address[]>([]);
  const fetchAddress = async () => {
    try {
      const resultAddress: any = await directfetch(
        `${url}/address`,
        { method: "GET" }
      );
      setAddress(resultAddress);
    } catch (error) {}
  };
  useEffect(() => {
    fetchAddress();
  }, []);

  const deleteLocation = async (id: string) => {
    try {
      const res = await fetch(`${url}/address/${id}`, {
        method: "delete",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({device_type: 1}),
      });
      if(res.ok){
        Swal.fire({
            title: "success",
            icon: 'success',
            text: 'delete is success'
        })
        fetchAddress();
      }
    } catch (error) {}
  };
  const rowsWithId = address.map((row, index) => ({ id: index + 1, ...row }));
  return {
    data,
    address,
    deleteLocation,
    rowsWithId
  };
};

export default useLocadeIndex;
