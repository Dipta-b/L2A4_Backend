import { prisma } from "../lib/prisma";

async function seedProviderProfile() {
    const adminEmail = "diptaadmin13@gmail.com";

    const user = await prisma.user.findUnique({
        where: { email: adminEmail }
    });

    if (!user) {
        throw new Error("Admin user not found");
    }

    const existing = await prisma.providerProfile.findUnique({
        where: { userId: user.id }
    });

    if (existing) {
        console.log("ProviderProfile already exists:", existing.id);
        return;
    }

    const provider = await prisma.providerProfile.create({
        data: {
            userId: user.id,
            restaurant: "Dipta's Kitchen",
            description: "Best food in town",
            address: "Dhaka",
            phone: "0123456789"
        }
    });

    console.log("ProviderProfile created:", provider.id);
}

seedProviderProfile();
