import "dotenv/config";
import { PrismaClient } from '@prisma/client';
import { neonConfig } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import ws from 'ws';
import path from 'path';

// Required for Neon adapter on Node.js/Windows
if (typeof window === 'undefined') {
    neonConfig.webSocketConstructor = ws;
}

async function main() {
    console.log('--- Starting Database Seeding ---');

    const dotenv = require('dotenv');
    dotenv.config({ path: path.join(process.cwd(), '.env') });

    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is missing");

    // Modern pattern: pass connection object directly
    const adapter = new PrismaNeon({ connectionString: url });
    const prisma = new PrismaClient({ adapter });

    try {
        const servicesData = [
            { name: 'General Consultation', description: 'Comprehensive dental examination and cleaning.', basePrice: 15000, durationMinutes: 45 },
            { name: 'Teeth Whitening', description: 'Professional in-office whitening for a brighter smile.', basePrice: 45000, durationMinutes: 60 },
            { name: 'Dental Implants', description: 'Permanent solution for missing teeth.', basePrice: 250000, durationMinutes: 120 },
            { name: 'Orthodontics', description: 'Braces and clear aligners to straighten teeth.', basePrice: 350000, durationMinutes: 90 },
            { name: 'Cosmetic Dentistry', description: 'Veneers, bonding, and aesthetic enhancements.', basePrice: 80000, durationMinutes: 60 },
            { name: 'Emergency Care', description: 'Immediate relief for dental pain and trauma.', basePrice: 25000, durationMinutes: 30 },
        ];

        for (const s of servicesData) {
            console.log(`Processing Service: ${s.name}`);
            await prisma.service.upsert({
                where: { name: s.name },
                update: {
                    description: s.description,
                    basePrice: s.basePrice,
                    durationMinutes: s.durationMinutes,
                },
                create: s,
            });
        }

        console.log('--- Seeding Completed Successfully! ---');
    } catch (err) {
        console.error('SEEDING_FAILURE:', err);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main().catch((e) => {
    console.error('CRITICAL_REJECTION:', e);
    process.exit(1);
});
