import { Grid, Card, CardContent, Typography } from "@mui/material";

interface Props {
  gsize: number;
  headeritem: string | null;
  dataitem: string | null;
  cheight: number;
}

const Carditem = (props: Props) => {
  return (
    <Grid item sm={props.gsize}>
      <Card sx={{ height: props.cheight}}>
        <CardContent>
          <Typography sx={{ fontSize: 20 }} color="text.secondary" gutterBottom>
            {props.headeritem}
          </Typography>
          <Typography sx={{ fontSize: 18 }} color="text.secondary">
            {props.dataitem}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
};

export default Carditem;
