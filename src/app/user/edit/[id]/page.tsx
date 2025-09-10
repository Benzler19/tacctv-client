"use client";
import { Paper, Divider, Grid, Button, TextField } from "@mui/material";
import { ms_cancel, ms_save } from "@/helper/message";
import useUpdateUserHooks from "@/hooks/user/update";
import Spinload from "@/component/layout/Spinload";

const UserEditing = () => {
  const { user, loading, setValue, confirmupdate } = useUpdateUserHooks();
  return (
    <>
      {loading ? (
        <Spinload></Spinload>
      ) : (
        <Paper sx={{ p: 2 }}>
          <h4>เพิ่มไซต์</h4>
          <Divider />
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item lg={6} sm={12}>
              <p>ชื่อ</p>
              <TextField
                name="firstname"
                defaultValue={user?.firstname}
                onChange={setValue}
                fullWidth
              />
            </Grid>
            <Grid item lg={6} sm={12}>
              <p>นามสกุล</p>
              <TextField
                name="lastname"
                defaultValue={user?.lastname}
                onChange={setValue}
                fullWidth
              />
            </Grid>
            <Grid item lg={6} sm={12}>
              <p>username</p>
              <TextField
                name="username"
                defaultValue={user?.username}
                onChange={setValue}
                fullWidth
              />
            </Grid>
            <Grid item lg={6} sm={12}>
              <p>password</p>
              <TextField
                name="password"
                type="password"
                onChange={setValue}
                fullWidth
              />
            </Grid>
            <Grid item lg={6} sm={12}>
              <p>อีเมล</p>
              <TextField
                name="email"
                type="email"
                defaultValue={user?.email}
                onChange={setValue}
                fullWidth
              />
            </Grid>
            <Grid item lg={6} sm={12}>
              <p>เบอร์โทรศัพท์</p>
              <TextField
                name="telephone"
                type="number"
                defaultValue={user?.telephone}
                onChange={setValue}
                fullWidth
              />
            </Grid>
          </Grid>
          <div
            style={{
              marginTop: "10px",
              display: "flex",
              justifyContent: "end",
            }}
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
            <Button variant="outlined" onClick={confirmupdate}>
              {ms_save()}
            </Button>
          </div>
        </Paper>
      )}
    </>
  );
};

export default UserEditing;
