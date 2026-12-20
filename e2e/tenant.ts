// The door word of the tenant the e2e build was made for (TENANT env, default tiho), read from tenants/<id>.json.
import { tenant } from '../scripts/tenant.ts'

export const { door } = tenant
