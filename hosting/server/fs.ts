// node:fs as the server uses it: there is no disk. The one file it reads is the tenant's; the panel's pages are on their own site.
import tenant from '../../tenants/tiho.json'
export const readFileSync = (path) => { if (path !== 'tenants/tiho.json') throw new Error('no such file'); return JSON.stringify(tenant) }
export const existsSync = () => false
export const statSync = () => { throw new Error('no such file') }
export const mkdirSync = () => {}
