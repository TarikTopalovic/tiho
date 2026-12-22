import { forward } from '../../../forward.ts'

export const onRequest = (c) => forward(c, (path) => path.startsWith('/api/admin/'))
