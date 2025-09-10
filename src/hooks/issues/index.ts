import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import {Address, Device, IssueHistoryTable,history_has,DistrinctItem} from "../../../types/public_type"
import {GridValueGetterParams} from "@mui/x-data-grid";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { deviceFromEnum } from "@/share/enum";

const url = process.env.NEXT_PUBLIC_AIP_URL;
const useIssueIndex = () => {
    const { directfetch, authfetch,device_status } = PublicHook();
    const [data, setData] = useState<{ province_table_uuid: string, district_table_uuid: string, sub_district_table_uuid: string, address_info: string, ref_uuid: string, ref_type: string, id: string}>({ province_table_uuid: "" ,district_table_uuid: "", sub_district_table_uuid: "", address_info:"", ref_uuid:"", ref_type:"", id:""});
    const [address, setAddress] = useState<Address[]>([]);
    const [issues, setIssues] = useState<history_has[] | []>([]);
    const [issuesDashBord, setIssuesDashBord] = useState<history_has[] | []>([]);
    const [issues_all, setIssuesAll] = useState<history_has[] | []>([]);
    const [criticalIssues, setCriticalIssues] = useState<history_has[] | []>([]);
    const [device, setDevice] = useState<Device[] | []>([]);
    const [distrinct, setDistrinct] = useState<DistrinctItem[]>([]);
    const [search, setSearch] = useState<{ status: string, issue_type: string, location: string}>
                                        ({ status: "" ,issue_type: "", location: ""});
    const fetchAddress = async () => {
      try {
        const resultAddress: any = await directfetch(
          `${url}/address`,
          { method: "GET" }
        );
        setAddress(resultAddress);

        const res: any = await directfetch(
          `${url}/device`,
          { method: "GET" }
        );
        setDevice(res);

        const res_history: any = await directfetch(`${url}/issue_history_latest`, {
          method: "GET",
        });
        
        const mappedIssues = res_history.map((row: any) => ({
          id: row.issue_history_table_uuid,
          ...row,
        }));
        setIssuesAll(mappedIssues)
        setIssues(mappedIssues);
        const data_filter_status = await mappedIssues.filter((row : any) => {
          return row.status != "ยืนยันแล้ว"
        })
        setIssuesDashBord(data_filter_status);

        const resultDistrict: any = await directfetch(
          `${url}/district`,
          { method: "GET" }
        );
        setDistrinct(resultDistrict);
      } catch (error) {}
    };
    useEffect(() => {
      fetchAddress();
    }, []);

    const ftTypeDeviceFrom = (data:any) => {
      let typeName = "-";
      deviceFromEnum.forEach((e) => {
        if (data == e.id) {
          typeName = e.name;
        }
      });
      return typeName;
    };

    useEffect(() => {
      const criticalIssues = issues_all.filter((device) => {
        return device.Issue_type_table.issue_name == "Over voltage" ;
      });
      setCriticalIssues(criticalIssues)
      
    }, [device]);

    const setsearch = (e: SelectChangeEvent) => {
      const { name, value } = e.target;
      setSearch((prev: any) => {
        return {
          ...prev,
          [name]: value,
        };
      });
    };

  const handleEditClick = (params: GridValueGetterParams) => {
    // console.log('Edit row:', params.row);
  };

  const handleDeleteClick = (params: GridValueGetterParams) => {
    // console.log('Delete row:', params.row);
  };

  const handleClick = () => {
    const filteredIssues = issues_all.filter(issue => {
      return (
        (!search.status || issue.status == search.status) &&
        (!search.issue_type || issue.Issue_type_table.issue_name == search.issue_type) &&
        (!search.location || issue.site_table.Addresses[0].district.id == search.location)
      );
    });
    // Display the filtered data
    setIssues(filteredIssues);
  };
  
  
  return {
    data,
    address,
    handleDeleteClick,
    handleEditClick,
    issues,
    criticalIssues,
    distrinct,
    setsearch,
    search,
    handleClick,
    ftTypeDeviceFrom,
    issuesDashBord
  };
};

export default useIssueIndex;
