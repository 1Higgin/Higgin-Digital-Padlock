# HIGGIN DIGITAL PADLOCK
## Software Research Register

Status: Ongoing — this register records candidate software for possible future integration into the broader portable security toolkit.

The published version 1.0.0 PWA does not implement all the integrations listed here. A candidate's appearance in this register does not mean that it has been fully researched, tested, selected or approved.

## 1. Purpose

Record the research, evaluation and selection of third-party software considered for HIGGIN DIGITAL PADLOCK.

No software is approved for integration merely because it appears in this register.

## 2. Evaluation criteria

Evaluate every candidate against:

- Official project website and source repository.
- Open-source licence and distribution conditions.
- Development and maintenance activity.
- Security advisories and known vulnerabilities.
- Linux compatibility.
- Windows compatibility.
- Offline functionality.
- Portability and installation requirements.
- Administrator privileges.
- Data formats and interoperability.
- Backup and recovery options.
- Documentation and support.
- Resource requirements.
- Known limitations and risks.

## 3. Password management

Research candidates:
- KeePassXC
- Other established KDBX-compatible password managers.

Evaluate:
- Database format and compatibility.
- Encryption and key derivation.
- Offline operation.
- Portability.
- Database backup and recovery.
- Linux and Windows support.

Do not modify existing personal password databases during research.

## 4. Authentication

Research:
- TOTP authentication tools.
- FIDO2 security keys.
- Passkey support.
- Recovery methods.

Evaluate:
- Platform compatibility.
- Offline operation.
- Device requirements.
- Risks of storing multiple authentication factors together.
- Recovery limitations.

## 5. Encrypted storage

Research candidates:
- VeraCrypt.
- Other established encrypted container solutions.

Evaluate:
- Encryption design and maintenance.
- Linux and Windows compatibility.
- Portable operation.
- Administrator requirements.
- Container recovery.
- Backup procedures.
- Secure unmounting.

## 6. Security auditing

Research:
- Lynis.
- Native Linux security tools.
- Native Windows security tools.
- Established cross-platform auditing utilities.

Evaluate:
- Read-only operation.
- Accuracy and limitations.
- Administrator requirements.
- Offline operation.
- False positives.
- Report privacy.

## 7. Privacy tools

Research:
- Browser privacy controls.
- Local privacy inspection tools.
- Network connection monitoring.
- Data management and deletion utilities.

Evaluate:
- Local versus online operation.
- Data collection.
- Permissions.
- Platform compatibility.
- Limitations.

## 8. Backup and integrity

Research:
- Restic.
- Native backup utilities.
- SHA-256 and SHA-512 verification.
- Digital signature verification tools.

Evaluate:
- Backup encryption.
- Independent storage.
- Integrity checking.
- Restoration testing.
- Cross-platform compatibility.
- Key and recovery management.

## 9. Research records

For every candidate, record:

- Software name.
- Official source.
- Current version and research date.
- Licence.
- Maintenance status.
- Supported operating systems.
- Offline capabilities.
- Installation and privilege requirements.
- Security findings.
- Known limitations.
- Research conclusion.
- Selection status.

Selection status must be one of:

- Under investigation.
- Suitable for testing.
- Approved for integration.
- Rejected.
- Deferred.

## 10. Selection principles

- Prefer established and maintained software.
- Prefer open-source licences compatible with project distribution.
- Never invent replacement cryptography.
- Do not bundle software without checking its licence.
- Do not silently install or update components.
- Verify downloads using trusted checksums or signatures.
- Record reasons for selection or rejection.
- Reassess security, maintenance and compatibility before any future integration or distribution.

Research findings must be documented before integration decisions are made.
