# HIGGIN DIGITAL PADLOCK

**Portable Personal Digital Security & Privacy Toolkit**

## Project purpose

HIGGIN DIGITAL PADLOCK is an offline-first, USB-based security and privacy control centre. It is designed to help an individual manage and understand digital security across Linux and Windows computers.

The project brings together established security tools, practical workflows, educational material and recovery guidance through one straightforward interface.

It will coordinate trusted tools rather than attempt to invent its own cryptographic systems.

## Core principles

- Offline by default.
- Internet access only when explicitly requested.
- Open-source software preferred.
- No compulsory subscriptions, cloud services or external APIs.
- Portable operation wherever technically practical.
- Linux Mint development first; Windows compatibility second.
- No automatic execution or unlocking when a USB is inserted.
- No silent installation, downloads or network activity.
- Clear explanations of permissions, limitations and risks.
- Independent backups with integrity verification.
- Simple, uncluttered graphical interface.
- User approval before sensitive or destructive operations.

## Main divisions

1. Password & Identity Vault
2. Authentication Centre
3. Secure File Vault
4. Security Health Check
5. Privacy Centre
6. Backup & Protection
7. Emergency Recovery
8. Network & Device Security
9. Privacy & Data Management
10. Security Knowledge Centre

## Development status

**Stage: Project structure and specification**

The directory structure has been established. Documentation and component research are being prepared. The proposed features are not yet implemented or security-tested.

## Development platform

- Primary: Linux Mint.
- Secondary: Microsoft Windows.
- Intended storage: ordinary USB flash drive.
- Shared data formats will be selected only after compatibility and security testing.

## Security boundary

This project does not guarantee that a computer is secure. A compromised host may capture passwords, keystrokes, clipboard contents or information displayed by an unlocked application.

The toolkit must report what it actually checks and must never present an incomplete scan as proof of security.

## Project independence

HIGGIN DIGITAL PADLOCK is a separate project. It must not share application code, data or project dependencies with USB_AI_PORTABLE or HigginMedia KB without an explicit design decision.

## Repository contents

- `00_PROJECT_DOCUMENTATION/` — specifications, architecture, security, research and development records.
- `01_CONTROL_CENTRE/` — graphical control centre.
- `02_APPLICATIONS/` — operating-system-specific components.
- `03_SHARED_SECURITY/` — shared security functions and integrations.
- `04_SECURITY_AUDITING/` — security checks.
- `05_PRIVACY_TOOLS/` — privacy functions.
- `06_BACKUP_AND_INTEGRITY/` — backup and verification.
- `07_RECOVERY_ENVIRONMENT/` — recovery resources.
- `08_KNOWLEDGE_CENTRE/` — reference and tutorials.
- `09_TESTING/` — test plans and results.
- `10_RELEASES/` — reviewed release packages.

## Important

Never place real passwords, recovery codes, private keys, vault files or sensitive personal documents in this development repository.


## Version 1.0.0 — USB use

The released educational PWA is also distributed as a portable website
folder for use from a USB drive.

1. Extract `HIGGIN_DIGITAL_PADLOCK_1.0.0.zip` onto the USB drive.
2. Keep the extracted folder structure intact.
3. Open `START_HERE.html` in a modern browser.
4. Select **OPEN DIGITAL PADLOCK**.

The application can be launched directly from the extracted USB folder.
Direct local-file use does not provide PWA installation or service-worker
caching. External reference websites require an internet connection.
Browser handling of local files may affect saved learning progress.

For installation as a PWA, use the HTTPS version:
https://1higgin.github.io/Higgin-Digital-Padlock/app/

The USB package was successfully launched from DATA32 on 30 December 2026.
This confirms the launch procedure, not full compatibility across all
operating systems and browsers.
