import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

type Role = "USER" | "PROVIDER" | "ADMIN";

interface BetterAuthUser {
    id: string;
    email: string;
    name?: string;
    role: Role;
    isActive?: boolean;
    image?: string | null;
    emailVerified?: boolean;
}

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),

    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: false,
    },

    trustedOrigins: [
        "http://localhost:3000",
        "http://localhost:3001",
    ],

    user: {
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "USER",
                required: true,
                input: true,
            },
            isActive: {
                type: "boolean",
                defaultValue: true,
            },
            image: {
                type: "string",
                required: false,
            },
            emailVerified: {
                type: "boolean",
                defaultValue: false,
            },
        },
    },

    databaseHooks: {
        user: {
            create: {
                after: async (user) => {
                    if (user.role === "PROVIDER") {
                        await prisma.providerProfile.upsert({
                            where: { userId: user.id },
                            update: {}, // Do nothing if exists
                            create: {
                                userId: user.id,
                                restaurant: "My Restaurant",
                                address: "Not set",
                            },
                        });
                    }
                },
            },
        },
    },



});
