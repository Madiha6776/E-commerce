import { User } from "next-auth";

declare module "next-auth" {
 
  interface User {
    id: string;
    name: string;
    email: string;
    token: string;
  }

  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      token: string;
      };
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT extends User {}
}