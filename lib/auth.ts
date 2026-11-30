import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { EMAIL } from "../constants";

export const googleConfigured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

/** Whose entries are pinned and verified in the guestbook. */
export const OWNER_EMAIL = (process.env.GUESTBOOK_OWNER_EMAIL || EMAIL).toLowerCase();

export const authOptions: NextAuthOptions = {
  providers: googleConfigured
    ? [
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID as string,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }),
      ]
    : [],
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 30 },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    session({ session, token }) {
      if (session.user) session.user.id = token.sub ?? "";
      return session;
    },
  },
};
