# Threat model

Tiho helps people living with domestic violence in Bosnia and Herzegovina find help and keep evidence, on a phone or
computer that the abuser may also see. This file says whom it defends against, how, and where it cannot.

## Who could be watching, and what Tiho does

| Who / what | What they can do | What Tiho does |
|---|---|---|
| The abuser glancing at the screen | See what is open | One-tap **Izlaz** (and Esc) puts back a fresh cover; switching apps or tabs, Back and 5 idle minutes do the same; the help hides while the window is not in front |
| The abuser watching her ask for help | Read the form over her shoulder | A report is written on what looks like the cover's own newsletter or discount sign-up: same header, footer, colours, address and title, and no word about violence or police on it. The help itself is one tap further, behind "Već imaš nalog?" |
| The abuser reading the browser history | See every address and title | The help never changes the address or title and adds no history entry; the history shows only cover pages (recipes, a pizzeria, a shop) |
| The abuser opening "view source" or the developer tools | Read all the code and text | The help is not in the cover's code: it ships encrypted (AES-256-GCM, key from the door word via PBKDF2-SHA256, 200 000 rounds) and is decrypted only when the word is typed. Built files have neutral names. e2e/door.spec.ts checks that no help text, door word or server address is in the cover's files |
| The abuser looking at the browser's storage panel | See databases and keys | Storage has dull kitchen names; every diary has the same five settings records at the same sizes (random filler where unused), so it does not show whether a decoy or delete PIN exists |
| The abuser forcing her to open the diary | Watch her type a PIN | A **decoy PIN** opens a harmless notes diary; a **delete PIN** opens the decoy after destroying the real diary at once (its data key is overwritten, then the records are deleted) |
| The phone being taken or broken | Evidence lost | Encrypted backup file (and, with a server, a cloud copy whose key is split 2-of-3 among trusted people) |
| Someone on the network (router, operator) | See which sites are visited | Only the cover's domain is visible (HTTPS hides pages). The help sends no request of its own when the word is typed: the encrypted file was already fetched with the page |
| The server's operator, or someone who breaks into it | Read what the server holds | The server never sees the diary. Reports are sealed (AES-256-GCM) with a key that is not in the database; the running server and the team can read them, which is their purpose. Chat messages are end-to-end encrypted. SOS and check-in messages are kept only until sent. No request content is logged |

## Known limits (honest list)

- **A report is only as fast as the team.** The person is told whether anyone has the panel open at that moment, and to call 122 if it cannot wait.
- **After sending, the page says so** ("Prijava je stigla", 122). It is the one screen where a careful onlooker could wonder.
- **A report leaves no record on the device**, but someone watching the network sees that the cover's site received a larger upload if there are photos.
- **The door word is a single dictionary word.** Someone who copies the encrypted help file and tries many words offline will find it; the encryption stops casual looking, not a determined attacker.
- **A 6-digit diary PIN** can be guessed offline in minutes on a gaming graphics card if someone copies the browser's storage. Longer PINs are much safer. (A stronger key function was left out on purpose for now.)
- **Spyware on the device defeats everything**: a keylogger sees the word and the PIN, screen recording sees the help. The "Is my phone being watched?" topic explains how to check, and why to plan before removing anything.
- **Covers rotate per visit** on one domain; someone who reopens the site from history may see a different shop than before.
- **The phone's call list** shows calls to 1265 and others until they are deleted; the app tells people to delete them.
- **The browser may sync** history (as cover pages) to other devices signed in to the same account.
- **The trusted contact's phone** receives a silent SOS as a normal text message.
- **AI answers** go to the AI provider's API; the helper asks for no identifying details and logs nothing, but the question text leaves the device.
- Translations other than Bosnian and English were made by machine and must be checked by native speakers.

## Reporting a problem

Tell the maintainers privately (not in a public issue); a weakness here can put a person in danger.
