import "dotenv/config";
import { PrismaClient } from '@prisma/client';
import { neonConfig } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import ws from 'ws';
import bcrypt from 'bcryptjs';

// Required for Neon adapter on Node.js/Windows
if (typeof window === 'undefined') {
    neonConfig.webSocketConstructor = ws;
}

async function createAdmin() {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is missing");

    const adapter = new PrismaNeon({ connectionString: url });
    const prisma = new PrismaClient({ adapter });

    const email = 'admin@prodental.ng';
    const password = 'LagosClinic2026!'; // Default password
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const admin = await prisma.user.upsert({
            where: { email },
            update: {
                password: hashedPassword,
                role: 'ADMIN'
            },
            create: {
                name: 'Clinic Admin',
                email,
                password: hashedPassword,
                role: 'ADMIN'
            }
        });

        console.log('--- ADMIN SEED SUCCESS ---');
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('--------------------------');
    } catch (err) {
        console.error('--- ADMIN SEED FAILURE ---');
        console.error(err);
    } finally {
        await prisma.$disconnect();
    }
}

createAdmin().catch(console.error);
