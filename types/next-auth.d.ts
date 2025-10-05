import { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      college?: string;
      semester: number;
      course: string;
      earnings: number;
      totalUploads: number;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    college?: string;
    semester: number;
    course: string;
    earnings: number;
    totalUploads: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string;
    college?: string;
    semester: number;
    course: string;
    earnings: number;
    totalUploads: number;
  }
}