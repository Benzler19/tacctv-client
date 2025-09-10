import { useState } from "react";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";

interface Attributes {
  method: string;
  data?: any;
}

const PublicHook = () => {
  const session = useSession();
  const formatDate = (date: string) => {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear(),
      hour = d.getHours(),
      min = d.getMinutes();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;
    var mm = min < 10 ? "0" + min : min + "";

    var newdate = [day, month, year].join("-");
    var times = [hour, mm].join(":");
    return `${newdate} ${times}`;
  };

  const device_status = (date: string | any) => {
    // Convert current date to UTC
    const current_date = new Date();
    const crr_day = current_date.getUTCDate();
    const crr_month = current_date.getUTCMonth() + 1; 
    const crr_year = current_date.getUTCFullYear();
    const crr_hour = current_date.getUTCHours();
  
    // Convert the received date to UTC
    const rec_date = new Date(date);
    const rec_day = rec_date.getUTCDate();
    const rec_month = rec_date.getUTCMonth() + 1;
    const rec_year = rec_date.getUTCFullYear();
    const rec_hour = rec_date.getUTCHours();
  
     // true == online false == offline
    if (crr_day === rec_day && crr_month === rec_month && crr_year === rec_year) {
      if (crr_hour - rec_hour >= 1) {
        return false; 
      } else {
        return true; 
      }
    } else {
      return false;  
    }
  };

  const authfetch = (url: string, attributes: Attributes) => {
    return new Promise((resolve, rejects) => {
      fetch(url, {
        method: attributes.method,
        headers: {
          "Content-Type": "application/json",
          "x-access-token": session.data?.accessToken,
        },
        body: attributes.data,
      })
        .then((response) => response.json())
        .then((result) => {
          resolve(result);
        })
        .catch((error) => {
          rejects(error);
        });
    });
  };

  const directfetch = (url: string, attributes: Attributes) => {
    return new Promise((resolve, rejects) => {
      fetch(url, {
        method: attributes.method,
        headers: {
          "Content-Type": "application/json",
          "x-access-token": session.data?.accessToken,
        },
        body: attributes.data,
      })
        .then((response) => response.json())
        .then((result) => {
          if (result.message == "invalid token" || result.message == "a token is reqired for authen") {
            signOut();
          }
          resolve(result);
        })
        .catch((error) => {
          rejects(error);
        });
    });
  };

  return {
    formatDate,
    device_status,
    authfetch,
    directfetch,
  };
};

export default PublicHook;
