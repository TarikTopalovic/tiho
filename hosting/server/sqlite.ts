// node:sqlite as the server uses it, over the SQLite of a Durable Object (hosting/server/wrangler.jsonc puts it in its place).
let sql
export const connect = (storage) => { sql = storage.sql }

const give = (v) => (v instanceof Uint8Array ? new Uint8Array(v).buffer : v)
const take = (row) => { for (const k in row) if (row[k] instanceof ArrayBuffer) row[k] = new Uint8Array(row[k]); return row }

class Statement {
  constructor(text) { this.text = text }
  all(...values) { return sql.exec(this.text, ...values.map(give)).toArray().map(take) }
  get(...values) { return this.all(...values)[0] }
  run(...values) {
    this.all(...values)
    const r = sql.exec('SELECT last_insert_rowid() AS id, changes() AS n').one()
    return { lastInsertRowid: r.id, changes: r.n }
  }
}
export class DatabaseSync {
  prepare(text) { return new Statement(text) }
  exec(text) { sql.exec(text.replace(/PRAGMA [^;]*;/g, '')) } // foreign keys are always on here, and the log mode is not ours to choose
}
