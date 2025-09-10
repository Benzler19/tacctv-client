import Swal from "sweetalert2";
import { io } from "socket.io-client";
interface Income {
  message: string;
  poleId: string;
}
const socket = io(`${process.env.NEXT_PUBLIC_SOCKET_URL}`);

const alarmHooks = () => {
  const sock_alert = () => {
    try {
      socket.on("planicbutton", (message: Income | null) => {
        Swal.fire({
          title: "มีการแจ้งเตือน",
          text: "มีการแจ้งเตือนเสาต้นที่ " + message?.poleId,
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "รับสาย",
          cancelButtonText: "วางสาย",
        }).then((result) => {
          if (result.isConfirmed) {
            socket.emit("confirm_msg", {
              messag: "confirmed",
              poleId: message?.poleId,
            });
            Swal.fire({
              title: "รับสาย",
              icon: "success",
              timer: 3000,
            });
          }
        });
      });
    } catch (error) {}
  };

  return {
    sock_alert,
  };
};

export default alarmHooks;
