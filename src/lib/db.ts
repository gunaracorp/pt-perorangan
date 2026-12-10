import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// PostgreSQL managed (Prisma Postgres / Neon / Supabase) via DATABASE_URL.
// Pakai connection string POOLED (PgBouncer / -pooler) untuk serverless (Vercel)
// agar tidak menghabiskan kuota koneksi langsung.
export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'production' ? ['error'] : ['query', 'error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
