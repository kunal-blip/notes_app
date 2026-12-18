import VerifyEmail from "@/components/emails/verification-email";
import { db } from "@/db/drizzle";
import { schema } from "@/db/schema";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import {Resend} from "resend"

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
  emailVerification: {
    sendVerificationEmail: async ( { user, url }) => {
      await resend.emails.send({
    from: 'NoteForge <onboarding@resend.dev>',
    to: [user.email],
    subject: 'Verfy you email',
    react: VerifyEmail({ userName: user.name, verificationUrl: url }),
  });
    },
    sendOnSignUp: true,
  },
  baseURL: process.env.BETTER_AUTH_URL,
  socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({user, url}) => {
       await resend.emails.send({
        from: 'NoteForge <onboarding@resend.dev>',
        to: [user.email],
        subject: "Reset your password",
        text: `Click the link to reset your password: ${url}`,
      });
    },
  },
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  plugins: [nextCookies()]
});
