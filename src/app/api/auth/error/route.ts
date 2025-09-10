import { NextResponse } from "next/server";

const handlGet = () => {
  return NextResponse.redirect(`http://localhost:3000/login?message=username or password hasinvalid`);
}

export { handlGet as GET };
