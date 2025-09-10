import { useState, useEffect } from "react";

interface Prevdata {
  labels: never[] | any;
  datasets: {
    label: string;
    data: number[] | any;
    fill: boolean;
    borderColor: string;
    backgroundColor: string;
    tension: number;
  }[];
}

const LinechartHooks = (chartname: string) => {
  const [chartLenght, setChartlenght] = useState<number>(20);

  const [chartdata, setChartdata] = useState<Prevdata>({
    labels: Array(chartLenght).fill(""),
    datasets: [
      {
        label: chartname,
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(53, 162, 235)",
        backgroundColor: "rgba(53, 162, 235, 0.5)",
        tension: 0.1,
      },
      {
        label: "benzlong temp",
        data: Array(chartLenght).fill(""),
        fill: false,
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.5)",
        tension: 0.1,
      },
    ],
  });

  //   set default value to chart
  useEffect(() => {
    const fetchdata = async () => {
      const res = await fetch(`http://127.0.0.1:5555/history/1/${chartLenght}`);
      const result = await res.json();
      result.reverse();
      result.map((val: any) => {
        setChartdata((prevData: Prevdata) => {
          return {
            ...prevData,
            labels: [
              ...prevData.labels.slice(1),
              new Date(val.createdAt).toLocaleTimeString(),
            ],
            datasets: [
              {
                ...prevData.datasets[0],
                data: [...prevData.datasets[0].data.slice(1), val.batt_voltage],
              },
              {
                ...prevData.datasets[1],
                data: [...prevData.datasets[1].data.slice(1), val.device_temp],
              },
            ],
          };
        });
      });
    };
    fetchdata();
  }, []);

  //   update chart value in 1 minute away
  useEffect(() => {
    const addDataPoint = async () => {
      const res = await fetch("http://127.0.0.1:5555/device/1");
      const result = await res.json();

      setChartdata((prevData: Prevdata) => {
        return {
          ...prevData,
          labels: [
            ...prevData.labels.slice(1),
            new Date(result.updatedAt).toLocaleTimeString(),
          ],
          datasets: [
            {
              ...prevData.datasets[0],
              data: [...prevData.datasets[0].data.slice(1), result.batt_voltage],
            },
            {
                ...prevData.datasets[1],
                data: [...prevData.datasets[1].data.slice(1), result.device_temp],
              },
          ],
        };
      });
    };
    const dataUpdateInterval = setInterval(addDataPoint, 60000);

    return () => {
      clearInterval(dataUpdateInterval);
    };
  }, []);

  return {
    chartdata,
    chartLenght,
    setChartlenght,
  };
};

export default LinechartHooks;
