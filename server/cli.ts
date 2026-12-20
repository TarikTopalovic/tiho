// Command-line tool for the server. Accounts are made here and nowhere else, so the admin pages need no sign-up.
//   node server/cli.ts create-user <email> <admin|ngo> <organisation> [name]    (the password is read from stdin)
import { openDb } from './index.ts'
import { createUser } from './admin.ts'

const [cmd, email, role, org, name] = process.argv.slice(2)
if (cmd !== 'create-user' || !email || !role || !org) {
  console.error('usage: node server/cli.ts create-user <email> <admin|ngo> <organisation> [name]   (password on stdin)')
  process.exit(2)
}
let password = ''
for await (const chunk of process.stdin) password += chunk
try {
  createUser(openDb(process.env.DB_PATH ?? 'server/data/tiho.db'), { email, role: role as 'admin' | 'ngo', org, name, password: password.replace(/\r?\n$/, '') })
  console.log('account created')
} catch (e) {
  console.error((e as Error).message.includes('UNIQUE') ? 'that e-mail already has an account' : (e as Error).message)
  process.exit(1)
}
