import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import useIndexHooks from "@/hooks/index";

export default function TotalAmount() {
  const { rows } = useIndexHooks();
  const groupSize = 3;
  const groupedRows = [];
  for (let i = 0; i < rows.length; i += groupSize) {
    groupedRows.push(rows.slice(i, i + groupSize));
  }

  return (
    <Card
      sx={{
        // minWidth: 275,
        backgroundColor: "#1d9ad6",
        color: "white",
        height: "200px",
      }}
    >
      <Typography
        sx={{ fontSize: 14, color: "white", marginLeft: 2 }}
        color="text.secondary"
        gutterBottom
      >
        Total amount
      </Typography>
      <TableContainer component={Paper} sx={{ backgroundColor: "#1d9ad6" }}>
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell
                align="center"
                sx={{ border: 1, color: "white", padding: "8px" }}
              >
                Phase
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 1, color: "white", padding: "8px" }}
              >
                NVR
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 1, color: "white", padding: "8px" }}
              >
                CCTV
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                1
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                20
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                120
              </TableCell>
            </TableRow>

            <TableRow
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                2
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                25
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                250
              </TableCell>
            </TableRow>

            <TableRow
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                3
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                50
              </TableCell>
              <TableCell
                align="center"
                sx={{ border: 0, color: "white", padding: "8px" }}
              >
                680
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}
