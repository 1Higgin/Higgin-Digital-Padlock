# Project Decisions Register

This document records agreed design decisions. Proposed features are not automatically approved for implementation.

| ID | Decision | Status |
|---|---|---|
| D001 | Project name: HIGGIN DIGITAL PADLOCK | Agreed |
| D002 | Independent project, separate from USB_AI_PORTABLE and HigginMedia KB | Agreed |
| D003 | Offline by default; online activity explicitly initiated | Agreed |
| D004 | Linux Mint first, Windows second | Agreed |
| D005 | Prefer open-source software | Agreed |
| D006 | No compulsory subscriptions, cloud services or external APIs | Agreed |
| D007 | Ordinary USB flash drive is the intended portable medium | Agreed; capacity undecided |
| D008 | Simple, uncluttered graphical interface | Agreed |
| D009 | No automatic execution or vault unlocking on USB insertion | Agreed |
| D010 | Independent backup copy on Paul's drive connected to Lenny | Agreed |
| D011 | Use SSH/SCP from Oscar to Lenny when reachable | Preferred workflow |
| D012 | Verify transferred files using checksums | Agreed |
| D013 | No changes to existing password databases without explicit approval | Agreed |
| D014 | No real secrets or sensitive personal data in Git | Agreed |
| D015 | Private development repository initially; review before publication | Proposed workflow |

## Decisions still open

- Final USB capacity and filesystem.
- Exact control-centre technology.
- Selected password and authentication integrations.
- Encrypted-container solution.
- Backup format and recovery process.
- Windows packaging method.
- Whether a separate public release repository will be created.

## Change control

New decisions must be recorded here. Do not silently convert a proposal into an approved feature or implementation.
