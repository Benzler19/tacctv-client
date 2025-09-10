import { CircularProgress, Container} from "@mui/material";

export default function Spinload() {
  return (
    <Container
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
      }}
    >
      <CircularProgress disableShrink />
    </Container>
  );
}
