import { forward } from '../../../forward.ts'

// The cover answers only what the help asks. The team's requests go through the panel's own site.
export const onRequest = (c) => forward(c, (path) => !/^\/api\/(admin|test)(\/|$)/.test(path))
