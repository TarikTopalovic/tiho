// The five ways a cover can be built (see Shell in ../index.ts). Cover.tsx picks one by the cover's `shell`;
// each module has a Page (the whole site around a page) and a List (how this kind of site lists its items).
import * as blog from './Blog'
import * as local from './Local'
import * as portal from './Portal'
import * as shop from './Shop'
import * as tool from './Tool'

export const SHELLS = { blog, shop, local, portal, tool }
