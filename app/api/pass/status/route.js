import { walletStatus } from '@/lib/wallet'

/* Which wallets are switched on, for the admin panel. Booleans only, never a key. */
export const dynamic = 'force-dynamic'
export const GET = () => Response.json(walletStatus())
