"use client";
import { Paper, Divider, Grid, Button, TextField } from "@mui/material";
import { ms_cancel, ms_save } from "@/helper/message";
import useCreateUserHooks from "@/hooks/user/create";

const CreateUser = () => {
  const { setValue, confirmcreate } = useCreateUserHooks();
  return (
    <Paper sx={{ p: 2 }}>
      <h4>เพิ่มไซต์</h4>
      <Divider />
      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item lg={6} sm={12}>
          <p>ชื่อ</p>
          <TextField name="firstname" onChange={setValue} fullWidth />
        </Grid>
        <Grid item lg={6} sm={12}>
          <p>นามสกุล</p>
          <TextField name="lastname" onChange={setValue} fullWidth />
        </Grid>
        <Grid item lg={6} sm={12}>
          <p>username</p>
          <TextField name="username" onChange={setValue} fullWidth />
        </Grid>
        <Grid item lg={6} sm={12}>
          <p>password</p>
          <TextField
            name="password"
            onChange={setValue}
            type="password"
            fullWidth
          />
        </Grid>
        <Grid item lg={6} sm={12}>
          <p>อีเมล</p>
          <TextField name="email" type="email" onChange={setValue} fullWidth />
        </Grid>
        <Grid item lg={6} sm={12}>
          <p>เบอร์โทรศัพท์</p>
          <TextField
            name="telephone"
            type="number"
            onChange={setValue}
            fullWidth
          />
        </Grid>
      </Grid>
      <div
        style={{ marginTop: "10px", display: "flex", justifyContent: "end" }}
      >
        <Button
          variant="outlined"
          color="error"
          onClick={() => {
            history.back();
          }}
        >
          {ms_cancel()}
        </Button>
        &nbsp;
        <Button variant="outlined" onClick={confirmcreate}>
          {ms_save()}
        </Button>
      </div>
    </Paper>
  );
};

export default CreateUser;
