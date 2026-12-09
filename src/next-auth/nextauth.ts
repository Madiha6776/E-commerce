import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Login",
      credentials: {
        email: { label: "email", placeholder: "type your email..." },
        password: { label: "password", placeholder: "type your password" },
      },
      //fire with login
      authorize: async (credentials) => {
        try {
          const res = await fetch(`${process.env.NEXT_BASE_URL}/auth/signin`, {
            method: "post",
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
            headers: {
              "content-type": "application/json",
            },
          });

          const payload = await res.json();

          if (!res.ok)
            throw new Error(payload.message ?? "Incorrect email or password");

          const userToken = jwtDecode<{
            id: string;
            name: string;
            role: string;
          }>(payload.token);

          return {
            id: userToken.id,
            email: payload.user.email,
            name: payload.user.name,
            token: payload.token,
          };
        } catch (error) {
          throw new Error((error as Error).message);
        }
      },
    }),
  ],

  pages: {
    error: "/login",
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  callbacks: {
    jwt: ({ token, user, trigger, session }) => {
      // أول Login
      if (user) {
        token.id = user.id;
        token.token = user.token;
      }

   
      if (trigger === "update") {
        if (session?.name) token.name = session.name;
        if (session?.email) token.email = session.email;
      }

      return token;
    },

    session: ({ session, token }) => {
      if (token) {
        session.user.name = token.name as string;
        session.user.email = token.email as string;
      }

      return session;
    },
  },
};