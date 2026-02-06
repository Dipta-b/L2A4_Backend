import { email } from "better-auth";
import { prisma } from "../lib/prisma";
import { Role } from "../middleware/auth";

async function seedAdmin() {

    try {
        const adminData = {
            name: "Dipta Shaheb",
            email: "diptaadmin14@gmail.com",
            role: Role.ADMIN,
            password: "admin1234",
            emailVerified: true
        }

        const existingUser = await prisma.user.findUnique({
            where: {
                email: adminData.email
            }
        });

        if (existingUser) {
            throw new Error("User already exists!!");
        }


        const signUpAdmin = await fetch("http://localhost:3000/api/auth/sign-up/email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Origin": "http://localhost:3000",
                "Referer": "http://localhost:3000/"
            },
            body: JSON.stringify(adminData)
        })


        if (signUpAdmin.ok) {
            console.log("**** Admin created")
            await prisma.user.update({
                where: {
                    email: adminData.email
                },
                data: {
                    emailVerified: true
                }
            })

            console.log("**** Email verification status updated!")
        }

        console.log(signUpAdmin)
    } catch (error) {
        console.error("Error seeding admin user:", error);
    }

}

seedAdmin()