"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Collapse from "@mui/material/Collapse";
import Avatar from "@mui/material/Avatar";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { blue } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShareIcon from "@mui/icons-material/Share";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
interface ExpandMoreProps extends IconButtonProps {
  expand: boolean;
}

export default function RecipeReviewCard() {
  const [expanded, setExpanded] = React.useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1>ข้อมูลการติดต่อ</h1>
        {/* <h3>Some Kind of Title</h3> */}
      </div>
      <div
        style={{
          // margin: "0 25%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          // border: "1px solid #000",
          padding: "2em",
        }}
      >
        {/* <hr /> */}
        <Card sx={{textAlign:"center" }} variant="outlined">
          <CardContent style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ marginBottom: '10px' }}>
              <Avatar sx={{ bgcolor: blue[500] }} aria-label="recipe">
                <FmdGoodIcon />
              </Avatar>
            </div>
            <Typography variant="h5" color="">
              Address
            </Typography>
            <Typography variant="body2" color="text.secondary">
              714/76 หมู่ที่ 10 
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ตำบล สุรนารี อำเภอ เมือง จังหวัด นครราชสีมา
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{textAlign:"center" }} variant="outlined">
          <CardContent style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ marginBottom: '10px' }}>
              <Avatar sx={{ bgcolor: blue[500] }} aria-label="recipe">
                <EmailIcon />
              </Avatar>
            </div>
            <Typography variant="h5" color="">
              Email
            </Typography>
            <Typography variant="body2" color="text.secondary">
            thaiakitech@gmail.com
            </Typography>
          </CardContent>
        </Card>
        <Card sx={{textAlign:"center" }} variant="outlined">
          <CardContent style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ marginBottom: '10px' }}>
              <Avatar sx={{ bgcolor: blue[500] }} aria-label="recipe">
                <PhoneIcon />
              </Avatar>
            </div>
            <Typography variant="h5" color="">
              Phone
            </Typography>
            <Typography variant="body2" color="text.secondary">
            044 210 299
            </Typography>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
