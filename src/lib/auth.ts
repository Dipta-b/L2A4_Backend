import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import nodemailer from "nodemailer"


const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // Use true for port 465, false for port 587
    auth: {
        user: "maddison53@ethereal.email",
        pass: "jn7jnAPss4f63QBp6D",
    },
});

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: true
    },
    // emailVerification: {
    //     autoSignInAfterVerification: true,
    //     sendVerificationEmail: async ({ user, url, token }, request) => {
    //         const verificvationUrl = `${process.env.BETTER_AUTH_URL}/api/auth/verify-email?token=${token}`;
    //         const info = await transporter.sendMail({
    //             from: '"Maddison Foo Koch" <maddison53@ethereal.email>',
    //             to: "diptabanik0@gmail.com",
    //             subject: "Verify your email address",
    //             text: `Click the link to verify your email: ${url}`,
    //             html: `<p>Click the link to verify your email: <a href="${url}">Verify Email</a></p>`,
    //         });
    //     },
    // },
    socialProviders: {
        google: {
            prompt: "select_account consent",
            accessType: "offline",
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },

    // process.env.FRONTEND_URL!,
    trustedOrigins: [
        "http://localhost:3000",
        "http://localhost:3001"
    ],

    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "USER",
                required: false,
            },
            isActive: {
                type: "boolean",
                defaultValue: true,
                required: false,
            },
            image: {
                type: "string",
                required: false,
            },
            emailVerified: {
                type: "boolean",
                defaultValue: false,
                required: false,
            }
        }
    }
});
