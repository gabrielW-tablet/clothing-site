import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { notifyNewAccount } from "./email";

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
export const isGoogleAuthEnabled = Boolean(googleClientId && googleClientSecret);

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  // Only trust request host on Vercel — locally always use NEXTAUTH_URL (localhost)
  trustHost: process.env.VERCEL === "1",
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    ...(isGoogleAuthEnabled
      ? [
          GoogleProvider({
            clientId: googleClientId!,
            clientSecret: googleClientSecret!,
            allowDangerousEmailAccountLinking: true,
            httpOptions: { timeout: 20000 },
            authorization: {
              params: {
                prompt: "select_account",
                access_type: "online",
                response_type: "code",
              },
            },
          }),
        ]
      : []),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          if (!credentials?.email || !credentials?.password) return null;

          const email = normalizeEmail(credentials.email);
          const user = await prisma.user.findUnique({ where: { email } });

          if (!user?.password) return null;

          const isValid = await bcrypt.compare(credentials.password, user.password);
          if (!isValid) return null;

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            role: user.role,
          };
        } catch (error) {
          console.error("Credentials authorize error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google" || !user.email) return true;

      try {
        const email = normalizeEmail(user.email);

        const existing = await prisma.user.findUnique({
          where: { email },
          select: { id: true },
        });

        const dbUser = await prisma.user.upsert({
          where: { email },
          create: {
            email,
            name: user.name || email.split("@")[0],
            image: user.image,
            emailVerified: new Date(),
          },
          update: {
            ...(user.name ? { name: user.name } : {}),
            ...(user.image ? { image: user.image } : {}),
            emailVerified: new Date(),
          },
        });

        await prisma.account.upsert({
          where: {
            provider_providerAccountId: {
              provider: account.provider,
              providerAccountId: account.providerAccountId,
            },
          },
          create: {
            userId: dbUser.id,
            type: account.type,
            provider: account.provider,
            providerAccountId: account.providerAccountId,
            access_token: account.access_token,
            expires_at: account.expires_at,
            token_type: account.token_type,
            scope: account.scope,
            id_token: account.id_token,
          },
          update: {
            access_token: account.access_token,
            expires_at: account.expires_at,
          },
        });

        user.id = dbUser.id;
        user.email = dbUser.email;
        (user as { role?: string }).role = dbUser.role;

        if (!existing) {
          await notifyNewAccount({
            name: dbUser.name,
            email: dbUser.email,
          });
        }

        return true;
      } catch (error) {
        console.error("Google signIn callback error:", error);
        return false;
      }
    },
    async jwt({ token, user, account, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "CUSTOMER";
        token.image = user.image;
      }

      if (token.email && (!token.id || !token.role || account?.provider === "google")) {
        try {
          const dbUser = await prisma.user.findUnique({
            where: { email: normalizeEmail(token.email as string) },
            select: { id: true, role: true, image: true, name: true },
          });
          if (dbUser) {
            token.id = dbUser.id;
            token.role = dbUser.role;
            token.image = dbUser.image ?? token.picture;
            token.name = dbUser.name;
          }
        } catch (error) {
          console.error("JWT callback error:", error);
        }
      }

      if (trigger === "update" && session) {
        if (session.image) token.image = session.image;
        if (session.name) token.name = session.name;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.image = token.image as string | undefined;
        if (token.name) session.user.name = token.name as string;
      }
      return session;
    },
  },
};
