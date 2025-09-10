import { useState, useEffect } from "react";
import { SiteHasDevice } from "../../../types/public_type";
import PublicHook from "../public/PublicHooks";
import { useParams } from "next/navigation";

const url = process.env.NEXT_PUBLIC_AIP_URL;

interface verChart {
  labels: string[];
  datasets: {
    label: string;
    data: number[] | any;
    backgroundColor: string;
  }[];
}

interface Dataweek {
  avg_power: number;
  date: string;
  device_table_uuid: number;
}

const useSiteShowHooks = () => {
  const { id } = useParams();
  const { directfetch } = PublicHook();
  const [site, setSite] = useState<SiteHasDevice | null>(null);
  const [loading, setLoading] = useState<Boolean>(true);

  const [vchart, setVchart] = useState<verChart>({
    labels: [],
    datasets: [],
  });

  const getRandomRGBA = () => {
    const minBrightness = 200;
    let r, g, b;
    do {
      r = Math.floor(Math.random() * 256);
      g = Math.floor(Math.random() * 256);
      b = Math.floor(Math.random() * 256);
    } while (r + g + b > minBrightness * 3);

    const a = Math.random() * 0.9 + 0.1;

    return `rgba(${r},${g},${b},${a})`;
  };

  const formatDateToDayOfWeek = (date: Date) => {
    const daysOfWeek = [
      "อาทิตย์",
      "จันทร์",
      "อังคาร",
      "พุธ",
      "พฤหัสบดี",
      "ศุกร์",
      "เสาร์",
    ];
    const dayIndex = date.getDay();

    return daysOfWeek[dayIndex];
  };
  useEffect(() => {
    const labelheader: string[] = [];
    const nowdate = new Date();
    for (let i = 0; i < 7; i++) {
      const fmtdate = new Date(nowdate);
      fmtdate.setDate(nowdate.getDate() - i);
      labelheader.push(formatDateToDayOfWeek(fmtdate));
    }

    directfetch(`${url}/site/${id}`, { method: "GET" }).then(
      (siteResponse: any) => {
        setSite(siteResponse);
        const newWeekData: any = {};
        const promises: any = [];

        siteResponse?.Device_tables.forEach((val: any) => {
          const historyFetchPromise = directfetch(
            `${url}/historyavg/${val.id}`,
            { method: "GET" }
          ).then(async (historyResponse: any) => {
            newWeekData[val.id] = historyResponse;

            const tmp = historyResponse.map((item: Dataweek) =>
              item ? item.avg_power : 0
            );
            return {
              label: val.device_name,
              data: tmp,
              backgroundColor: getRandomRGBA(),
            };
          });
          promises.push(historyFetchPromise);
        });
        Promise.all(promises).then((chartData: any) => {
          setVchart((prev: any) => {
            return {
              ...prev,
              labels: labelheader,
              datasets: [...prev.datasets, ...chartData],
            };
          });
          setLoading(false);
        });
      }
    );
  }, []);

  return {
    site,
    loading,
    vchart,
  };
};

export default useSiteShowHooks;
