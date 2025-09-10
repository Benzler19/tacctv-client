import React, { useState, useEffect, useRef } from "react";
import Swal from "sweetalert2";
import PublicHook from "../public/PublicHooks";
import {
  Address,
  Device,
  IssueHistoryTable,
  DistrinctItem,
} from "../../../types/public_type";
import { GridValueGetterParams } from "@mui/x-data-grid";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Chart from "chart.js/auto";
import { SelectChangeEvent, MenuItem, Select } from "@mui/material";

const url = process.env.NEXT_PUBLIC_AIP_URL;
export interface Count {
  device_table_uuid: number;
  issue_date: string;
  count_network_lost: string;
  count_electric_issue: string;
}
const useLocadeDetail = () => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const router = useRouter();
  const { directfetch, authfetch } = PublicHook();
  const [data, setData] = useState<IssueHistoryTable | null>(null);
  const [count, setCount] = useState<Count[]>([]);
  const params = useParams();
  const session = useSession();
  const username = session.data?.user?.username;
  const chartInstance = useRef<Chart<"bar"> | null>(null);
  const fetchAddress = async () => {
    try {
      const res: any = await directfetch(
        `${url}/issue_has_device/${params.id}`,
        { method: "GET" }
      );
      setData(res);

      const count: any = await directfetch(`${url}/count_issue/${params.id}`, {
        method: "GET",
      });
      setCount(count);
    } catch (error) {}
  };
  useEffect(() => {
    fetchAddress();
  }, []);

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext("2d");
      if (ctx) {
        const labels = count.map((item) => item.issue_date);
        const countNetworkLost = count.map((item) =>
          parseInt(item.count_network_lost)
        );
        const countElectricIssue = count.map((item) =>
          parseInt(item.count_electric_issue)
        );

        const chartData = {
          labels: labels,
          datasets: [
            {
              label: "Electric Issue",
              data: countElectricIssue,
              backgroundColor: ["rgba(255, 99, 132, 0.6)"],
              borderWidth: 1,
              maxBarThickness: 30,
            },
            {
              label: "Network Lost",
              data: countNetworkLost,
              backgroundColor: ["rgba(54, 162, 235, 0.6)"],
              borderWidth: 1,
              maxBarThickness: 30,
            },
          ],
        };

        const chartOptions = {
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        };

        chartInstance.current = new Chart(ctx, {
          type: "bar",
          data: chartData,
          options: chartOptions,
        });
      }
    }
  }, [count]);

  const setvalue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev: any) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setData((prev: any) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const setTextareaValue = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };
  const currentDate = new Date(); // เวลาปัจจุบัน
  const year = currentDate.getFullYear(); // ปีปัจจุบัน
  const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // เดือนปัจจุบัน (เพิ่ม 1 เพื่อให้เริ่มนับเดือนจาก 1)
  const day = String(currentDate.getDate()).padStart(2, "0"); // วันที่ปัจจุบัน
  const hours = String(currentDate.getHours()).padStart(2, "0"); // ชั่วโมงปัจจุบัน
  const minutes = String(currentDate.getMinutes()).padStart(2, "0"); // นาทีปัจจุบัน
  const seconds = String(currentDate.getSeconds()).padStart(2, "0"); // วินาทีปัจจุบัน
  const formattedDateTime = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

  const confirm = async (e: any) => {
    const data_con: any = {
      status: data?.status,
      description: data?.description,
      updateby: username,
      updatedate: formattedDateTime,
    };
    try {
      const response = await directfetch(
        `${url}/issue_history/${data?.issue_history_table_uuid}`,
        {
          method: "PUT",
          data: JSON.stringify(data_con),
        }
      );
      if (response) {
        Swal.fire({
          title: "สำเร็จ",
          icon: "success",
          text: "บันทึกข้อมูลสำเร็จ",
        });
        router.push("/issues");
      }
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

  const mapContainerStyle = {
    width: "100%",
    height: "300px",
  };

  const center = {
    lat: Number(data?.site_table.latitude),
    lng: Number(data?.site_table.longitude),
  };

  const xAxisData =
    count?.map((item) => {
      const date = new Date(item.issue_date);
      const month = date.getMonth() + 1;
      const day = date.getDate();
      return `${day}-${month}`;
    }) || [];

  const seriesData = [
    count?.map((item) => Number(item.count_electric_issue)) || [],
    count?.map((item) => Number(item.count_network_lost)) || [],
  ];

  return {
    mapContainerStyle,
    center,
    setvalue,
    data,
    count,
    xAxisData,
    seriesData,
    setTextareaValue,
    confirm,
    chartRef,
    handleChange
  };
};

export default useLocadeDetail;
