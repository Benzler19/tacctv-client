import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      type: "credentials",
      credentials: {},
      async authorize(credentials, req) {
        const { username, password } = credentials as {
          username: string;
          password: string;
        };

        const arr = { username: username, password: password };
        const res = await fetch(`${process.env.NEXT_PUBLIC_AIP_URL}/login`, {
          method: "POST",
          body: JSON.stringify(arr),
          headers: { "Content-Type": "application/json" },
        });
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        const jsondata = await res.json();
        // console.log(jsondata);
        if (jsondata.user.token == null) {
          throw new Error("username or password has invalid");
        }
        return jsondata.user;
      },
    }),
  ],
  secret: "secret",
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        // token.accessToken = account.access_token;
        token.accessToken = user.token;
        token.user = user;
      }
      return token;
    },
    async session({ session, token, user }) {
      session.accessToken = token.accessToken;
      session.user = token.user;
      return session;
    },
    async redirect({ url, baseUrl }) {
      return baseUrl;
    },
  },
  pages: {
    signIn: "/login",
    error: "/api/auth/error",
    signOut: "/login"
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
