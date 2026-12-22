// Which NGO this build is for: TENANT=<id> selects tenants/<id>.json (default 'tiho'). Shared by both Vite configs and
// the e2e tests, so the door word, server address and default country always come from the same file.
// OUT is where the cover is built (default 'dist'); the help app goes to `${OUT}-tiho`, so two tenants never overwrite each other.
import { readFileSync } from 'node:fs'

/** api: the server's address; 'same' when the site itself answers under /api (hosting/); '' without a server.
 *  sms: whether that server can send text messages (server/sms.ts).
 *  partners: the origins (https://site.example, no path) of the websites that may frame the cover and open the help for it
 *  with their Safe Door script. Not secret. TIHO_PARTNERS (comma separated) replaces them for one build, e.g. for e2e tests. */
export type Tenant = { id: string; door: string; country: 'bih' | 'srb' | 'hrv' | 'cg'; api?: string; sms?: boolean; partners: string[] }

export const TENANT = process.env.TENANT ?? 'tiho'
export const OUT = process.env.OUT ?? 'dist'
export const tenant = JSON.parse(readFileSync(`tenants/${TENANT}.json`, 'utf8')) as Tenant
if (process.env.TIHO_PARTNERS !== undefined) tenant.partners = process.env.TIHO_PARTNERS.split(',').filter(Boolean)
// A real door word stays out of this public repository: set TIHO_DOOR for the build; the tenant file's word is for the demo.
if (process.env.TIHO_DOOR) tenant.door = process.env.TIHO_DOOR
// The help talks to this server, so its address shows in a home router's log and the browser's network list.
const api = process.env.TIHO_API ?? tenant.api ?? ''
if (/tiho/i.test(api)) throw new Error(`The server address names the project (${api}): use a domain that does not say "tiho".`)
