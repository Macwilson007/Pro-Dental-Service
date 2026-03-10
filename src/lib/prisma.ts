import { PrismaClient } from '@prisma/client'
import { Pool, neonConfig } from '@neondatabase/serverless'
import { PrismaNeon } from '@prisma/adapter-neon'
import ws from 'ws'

// Required for Neon adapter on Node.js/Windows
if (typeof window === 'undefined') {
    neonConfig.webSocketConstructor = ws
}

const prismaClientSingleton = () => {
    const connectionString = process.env.DATABASE_URL
    const adapter = new PrismaNeon({ connectionString: connectionString! })
    return new PrismaClient({ adapter })
}

declare global {
    var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma
