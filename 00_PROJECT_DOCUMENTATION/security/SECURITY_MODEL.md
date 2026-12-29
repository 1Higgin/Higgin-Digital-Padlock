# HIGGIN DIGITAL PADLOCK
## Security Model

**Status:** Proposed security requirements for the broader portable security toolkit. These are not implemented as a complete operational security system.

**Scope:** The separately released PWA v1.0.0 provides security education and tool guidance. This document describes intended requirements for the broader toolkit, not verified security properties of the released PWA.

## 1. Security objective

The project aims to help users manage digital security and privacy through established tools and transparent procedures.

It must not claim to eliminate all security risks.

## 2. Threat awareness

The design must consider:
- Loss or theft of the USB drive.
- Unauthorised access to personal files.
- Malware on the host computer.
- Compromised operating systems.
- Weak or reused passwords.
- Lost authentication devices.
- Damaged or corrupted backups.
- Malicious or counterfeit application downloads.

## 3. Trust boundaries

The USB toolkit must not automatically trust the computer on which it runs.

A compromised host may capture keystrokes, screen contents, clipboard data or secrets while applications are unlocked.

Encryption cannot guarantee protection while data is actively being accessed on a compromised computer.

## 4. Password protection

- Use established password-management software.
- Never invent or implement a custom password vault cryptographic system.
- Do not store real passwords in source code or Git.
- Use strong, unique passwords for important accounts.
- Explain the consequences of losing a vault master password.
- Keep backups protected and independently verified.

## 5. Authentication

- Explain the differences between passwords, TOTP, passkeys and hardware security keys.
- Do not describe TOTP as phishing-proof.
- Explain the risks of storing multiple authentication factors together.
- Provide recovery guidance without claiming that lost credentials can always be recovered.

## 6. Encryption

- Use established, maintained encryption software.
- Never create custom cryptographic algorithms.
- Require explicit user action to mount or unlock encrypted storage.
- Provide clear unmount and closure procedures.
- Explain that encryption does not protect information while it is exposed on a compromised host.

## 7. Permissions and privileges

- Operate with normal user privileges wherever possible.
- Explain why administrator privileges are required.
- Never silently elevate privileges.
- Never run destructive commands without explicit confirmation.
- Do not change host security settings without permission.

## 8. Network security

- Network access is disabled by default where practical.
- Online operations must be initiated by the user.
- No hidden telemetry or background connections.
- Network inspection must be limited to authorised systems.
- Explain what information an online check transmits.

## 9. Backup security

- Protect sensitive backups with encryption.
- Keep backups physically independent of the original.
- Verify backup integrity.
- Test restoration procedures.
- Never claim a backup is valid merely because a copy operation completed.

## 10. Incident response and secure disposal

- Provide clear guidance for a lost or stolen USB device.
- Explain how to respond to suspected credential exposure.
- Recommend changing affected credentials using a trusted device.
- Provide guidance for revoking compromised authentication methods.
- Do not promise that deleted files are permanently unrecoverable.
- Explain secure disposal options for sensitive storage.
- Preserve necessary evidence when investigating a security incident.

## 11. Software supply-chain security and tampering

- Treat removable storage as potentially modifiable.
- Verify software against trusted digital signatures where available.
- Authenticate signing keys independently before trusting signatures.
- Obtain reference checksums from an independently trusted source where possible.
- Do not treat a checksum from the same untrusted download source as proof of authenticity.
- Record official software sources, versions and licences.
- Review maintenance status and relevant security advisories.
- Report unexpected changes to integrated application files.
- Do not automatically execute components whose integrity or authenticity cannot be established.

## 12. Data handling and information leakage

- Minimise sensitive information written to the host computer.
- Explain where temporary files, logs, cached information and diagnostic reports are stored.
- Avoid recording passwords, recovery codes, private keys or other secrets in logs.
- Explain clipboard and temporary-file risks.
- Identify information that an online operation transmits before it begins.
- Explain what information may remain after an operation ends.
- Do not promise that temporary or deleted data has been securely erased unless this has been independently established.

## 13. Recovery material and security-check limitations

- Protect recovery codes and emergency access material separately from the credentials they restore.
- Do not assume that storing multiple recovery methods together provides independent protection.
- Explain the consequences of losing recovery material.
- A successful individual security check must not be presented as proof that the entire device, operating system or network is secure.
- Report the scope, limitations and date of each security check.
- Distinguish verified results from incomplete, unavailable or untested checks.
