"use client";
import React, { useEffect } from "react";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { createTheme } from "@mui/material/styles";
import { signIn } from "next-auth/react";
import AOS from "aos";
import "aos/dist/aos.css"; 

function Copyright() {
  return (
    <Typography variant="body2" color="text.secondary" align="center">
      {"Copyright © "}
      <Link color="inherit" href="https://www.thaiakitech.com/">
        - SEP web Application | v.2.1.2.5 | Power by Thai Akitech Pro | Production
      </Link>{" "}
      {new Date().getFullYear()}.
    </Typography>
  );
}

const theme = createTheme();

const Loginpage = () => {
  const [data, setData] = React.useState({ username: "", password: "" });

  useEffect(() => {
    AOS.init({
      duration: 1000, 
      once: true,    
    });
  }, []);
  
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const res = await signIn("credentials", {
      username: data.username,
      password: data.password,
      redirect: false,
    });

    if (res?.error) {
      console.error("Login failed:", res.error);
    } else {
      console.log("Login successful:", res);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, username: event.target.value });
  };
  
  const handlepasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, password: event.target.value });
  };
  
  return (
    <div
      style={{
        backgroundImage: `url("/img/bg.jpg")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
      }}
    >
      <Container
        data-aos="fade-down"
        sx={{
          backgroundColor: "#f6f2f2",
          height: { xs: "90vh", sm: "85vh" },
          width: { xs: "90%", sm: "60%", md: "35%" },
          borderRadius: "50px",
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: "40px",
        }}
      >
        <CssBaseline />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: { xs: "5vh", md: "10vh" },
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignContent: "center",
              paddingTop: "2vh",
            }}
          >
            <img
              src="/img/logo.png"
              style={{
                width: "250px",
                height: "auto",
                maxWidth: "300px",
                marginBottom: "4vh"
              }}
            />
          </div>
          <Typography
            component="h1"
            variant="h4"
            sx={{
              color: "#000",
              fontWeight: "bold",
              marginTop: "2vh",
              fontSize: { xs: "1.5rem", md: "2rem" },
            }}
          >
            Smart E-Panel
          </Typography>
          <Box component="form" noValidate sx={{ mt: 1 }} onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="Username"
              label="Username"
              name="Username"
              autoComplete="Username"
              autoFocus
              onChange={handleInputChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              onChange={handlepasswordChange}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)",
                ':hover': {
                  boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.3)",
                },
              }}
            >
              Login
            </Button>
          </Box>
        </Box>
      </Container>
      <div style={{ marginTop: "3vh" }}>
        <Copyright />
      </div>
    </div>
  );
};

export default Loginpage;
