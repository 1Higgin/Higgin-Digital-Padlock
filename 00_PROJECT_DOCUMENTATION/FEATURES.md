# HIGGIN DIGITAL PADLOCK
## Feature Catalogue

**Status:** Proposed feature catalogue for the broader portable security toolkit.

This catalogue defines the intended functional scope of the broader portable security toolkit. The Security Knowledge Centre has been partially delivered through the version 1.0.0 PWA. Other capabilities remain proposals unless separately documented as implemented. Inclusion here does not mean a feature is operational or that a particular application has been selected.

## 1. Password & Identity Vault

Purpose: Manage personal passwords and account information.

Planned capabilities:
- Interface with an established password manager.
- Password generation.
- Secure notes.
- Account inventory.
- Password strength and reuse reviews where supported.
- Backup and recovery guidance.

Security consideration: Never store real credentials in the development repository.

## 2. Authentication Centre

Purpose: Help users manage and understand additional authentication methods.

Planned capabilities:
- TOTP authenticator options.
- Recovery-code management guidance.
- FIDO2 security-key guidance.
- Passkey information.
- Account recovery checklists.

Limitations: TOTP codes can be phished. Storing passwords and authentication codes together may reduce the independence of authentication factors.

## 3. Secure File Vault

Purpose: Protect selected personal files using established encryption software.

Planned capabilities:
- Encrypted container management.
- Explicit mount and unmount operations.
- Storage and backup guidance.
- Cross-platform compatibility information.

Limitations: Encryption does not protect files while they are open on a compromised computer.

## 4. Security Health Check

Purpose: Provide understandable checks of selected operating-system security settings.

Potential checks:
- Operating-system update status.
- Firewall status.
- Disk-encryption status.
- User and administrator accounts.
- Security software availability.
- Selected system configuration.

Reports must distinguish verified findings, warnings, failures and unavailable checks.

A successful limited scan is not proof that a computer is secure.

## 5. Privacy Centre

Purpose: Explain and help manage common privacy settings.

Potential capabilities:
- Browser privacy configuration.
- Cookie and site-permission guidance.
- Tracker protection information.
- DNS configuration information.
- Optional network and IP checks.

Internet-based checks must be explicitly initiated by the user.

## 6. Backup & Protection

Purpose: Help protect important data against loss or corruption.

Potential capabilities:
- Backup planning.
- Encrypted backup workflows.
- Independent backup destinations.
- SHA-256 integrity checks.
- Backup verification.
- Restoration testing.

A checksum verifies file integrity against a known reference; it does not prove that the original file was trustworthy.

## 7. Emergency Recovery

Purpose: Provide practical procedures for recovering from common security and equipment failures.

Potential capabilities:
- Lost USB procedures.
- Damaged vault guidance.
- Forgotten-password recovery limitations.
- Lost security-key procedures.
- Account recovery checklists.
- Future investigation of bootable recovery environments.

No recovery feature may promise recovery where the necessary key or credential has been permanently lost.

## 8. Network & Device Security

Purpose: Help users inspect their own devices and local network.

Potential capabilities:
- Local network overview.
- Wi-Fi security information.
- Local device inventory.
- Open-port inspection.
- Basic network configuration checks.

Network inspection must be limited to systems the user owns or is authorised to examine.

## 9. Privacy & Data Management

Purpose: Help users understand where personal information is stored.

Potential capabilities:
- Personal data inventory.
- Sensitive-file inventory.
- Browser-data guidance.
- Data-retention guidance.
- Secure deletion limitations.

Important limitation: Secure deletion cannot be guaranteed on SSDs, journalled filesystems, snapshots or synchronised storage.

## 10. Security Knowledge Centre

Purpose: Provide an offline reference library.

Planned material:
- Security tutorials.
- Linux security guidance.
- Windows security guidance.
- Encryption explanations.
- Authentication guides.
- Backup and recovery procedures.
- Glossary.
- Documented sources and references.

## Feature development order

Initial development priority:

1. Control centre foundation.
2. Component research and validation.
3. Password and identity integration.
4. Authentication guidance.
5. Encrypted file storage.
6. Security and privacy checks.
7. Backup and recovery.
8. Windows compatibility.
9. Release preparation.

All features remain subject to technical feasibility, testing and security review.
