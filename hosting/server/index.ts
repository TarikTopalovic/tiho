// Tiho's server on Cloudflare: one Durable Object is the one running copy of server/index.ts, with its SQLite database.
// It has no address of its own. Only the two sites reach it: the cover (hosting/site: the public requests) and the team's
// panel (hosting/panel). How to put it up: hosting/README.md.
import { DurableObject } from 'cloudflare:workers'
import { handleAsNodeRequest } from 'cloudflare:node'
import { connect } from './sqlite.ts'

const HOUR = 3_600_000
let port = 0 // each start gets its own number, in case the object starts again while the old code is still loaded

export class Server extends DurableObject {
  port = ++port
  constructor(ctx, env) {
    super(ctx, env)
    connect(ctx.storage)
    ctx.blockConcurrencyWhile(async () => {
      // Loaded here and not at the top: Cloudflare gives no random numbers while a file is still loading.
      const { start } = await import('../../server/index.ts')
      const { createUser } = await import('../../server/admin.ts')
      this.db = start({ port: this.port, origins: [], jobs: false }).db
      // The first account, from the secret FIRST_ADMIN ("e-mail password"); the rest are made in the panel.
      const [email, password] = (env.FIRST_ADMIN ?? '').split(' ')
      if (password && !this.db.prepare('SELECT 1 FROM users').get()) createUser(this.db, { email, password, role: 'admin', org: 'Tim', name: 'Tim' })
      if (!(await ctx.storage.getAlarm())) await ctx.storage.setAlarm(Date.now() + HOUR)
    })
  }
  fetch(request) { return handleAsNodeRequest(this.port, request) }
  /** Deletes what is past its time. ponytail: hourly; check-in texts need every 30 seconds once an SMS provider is set. */
  async alarm() {
    await this.ctx.storage.setAlarm(Date.now() + HOUR)
    const { periodic } = await import('../../server/core.ts')
    for (const j of periodic()) await j.fn(this.db)
  }
}
export default { fetch: () => new Response(null, { status: 404 }) }
