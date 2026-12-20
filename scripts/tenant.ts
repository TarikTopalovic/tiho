// Which NGO this build is for: TENANT=<id> selects tenants/<id>.json (default 'tiho'). Shared by both Vite configs and
// the e2e tests, so the door word, server address and default country always come from the same file.
// OUT is where the cover is built (default 'dist'); the help app goes to `${OUT}-tiho`, so two tenants never overwrite each other.
import { readFileSync } from 'node:fs'

export type Tenant = { id: string; door: string; country: 'bih' | 'srb' | 'hrv' | 'cg'; api?: string }

export const TENANT = process.env.TENANT ?? 'tiho'
export const OUT = process.env.OUT ?? 'dist'
export const tenant = JSON.parse(readFileSync(`tenants/${TENANT}.json`, 'utf8')) as Tenant
