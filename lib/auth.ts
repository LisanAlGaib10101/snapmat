import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import clientPromise from "./mongodb";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          college: "",
          semester: 1,
          course: "",
          earnings: 0,
          totalUploads: 0,
        };
      },
    }),
  ],
  callbacks: {
    async session({ session, user }: any) {
      session.user.id = user.id;
      session.user.college = user.college;
      session.user.semester = user.semester;
      session.user.course = user.course;
      session.user.earnings = user.earnings;
      session.user.totalUploads = user.totalUploads;
      return session;
    },
    async jwt({ token, user, account, profile }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
  pages: {
    signIn: '/auth/signin',
    // signUp: '/auth/signup',
    error: '/auth/error',
  },
  session: {
    strategy: "database" as const,
  },
};