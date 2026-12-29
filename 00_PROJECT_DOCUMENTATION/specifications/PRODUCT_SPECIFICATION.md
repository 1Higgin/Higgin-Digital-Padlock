# HIGGIN DIGITAL PADLOCK
## Product Specification

**Status:** Proposed specification for the broader portable security toolkit. The version 1.0.0 educational PWA has been released separately; the toolkit specified here has not yet been implemented.

This specification concerns the proposed broader USB-based toolkit, not the released educational PWA. Its Linux, Windows, USB, encryption and recovery requirements describe future development objectives.

## 1. Product definition

HIGGIN DIGITAL PADLOCK is a portable, offline-first personal digital security and privacy control centre.

It will bring together established security applications, practical security checks, privacy tools, encrypted storage, backup procedures and recovery guidance.

It will initially target Linux Mint, followed by Windows compatibility.

## 2. Intended users

Initial target: an individual who wants greater control over personal digital security without depending on cloud platforms, subscriptions or external services.

Possible future target: general public distribution, subject to security testing and release review.

## 3. Core requirements

- Offline operation by default.
- Explicit user permission for internet access.
- Open-source software preferred.
- No compulsory accounts, subscriptions or cloud services.
- No compulsory external APIs.
- Portable operation wherever technically practical.
- Clear graphical interface.
- Separate Linux and Windows support components.
- Shared data formats wherever safe and interoperable.
- Independent backup and integrity verification.
- Transparent reporting of limitations and failures.

## 4. Platform priorities

1. Linux Mint – first development and testing platform.
2. Windows – second platform.
3. Other platforms – considered only after the first two are established.

## 5. Hardware

The intended distribution medium is an ordinary USB flash drive.

Capacity and filesystem will be selected after measuring application requirements and testing cross-platform compatibility.

The USB drive itself must not be treated as encrypted storage unless encryption is separately implemented and verified.

## 6. Operating principles

- Never automatically unlock sensitive storage.
- Never automatically execute on USB insertion.
- Never silently install software.
- Never make privileged changes without explicit consent.
- Explain what each tool accesses and changes.
- Use established cryptographic software rather than custom cryptography.
- Distinguish a completed check from a failed, incomplete or unavailable check.
- Never describe a device as completely secure based on a limited scan.

## 7. Data protection

Development repositories must not contain real passwords, recovery codes, private keys, personal documents or other secrets.

Development and testing will use dummy data.

Backups must be independent of the original data and must be verified. Restoration must be tested rather than assumed.

## 8. Product limitations

A portable toolkit cannot guarantee protection against a compromised host computer.

A hostile or infected computer may capture keystrokes, screen contents, clipboard contents or secrets while a vault is unlocked.

Portable applications may still require installation, administrator privileges, drivers or operating-system support.

## 9. Future broader-toolkit release conditions

The following conditions apply to any future public release of the broader portable security toolkit. They do not describe the already published version 1.0.0 educational PWA.

No public release until:

- Security and privacy review is complete.
- Component sources and licences are documented.
- Linux and Windows compatibility has been tested.
- Backup and recovery procedures have been tested.
- Destructive operations have safeguards.
- Documentation accurately describes limitations.

## 10. Data handling and transparency

Before a tool is used, users must be able to understand:
- What information it reads.
- What information it creates or changes.
- Where information is stored.
- Whether information is transmitted outside the computer.
- Whether temporary files, logs or cached information may remain.

Sensitive information must not be unnecessarily retained on the host computer.

## 11. USB reliability and capacity

The selected USB drive must provide sufficient capacity for applications, updates, configuration and any intended local data.

Testing must consider:
- Application and update storage requirements.
- Free space required during updates.
- USB failure, damage and wear.
- Safe removal and unexpected disconnection.
- The availability of independent backups.

The USB drive must never be treated as the sole copy of important personal data.

## 12. Acceptance testing

Before release, testing must demonstrate:
- Offline operation with network access disconnected.
- Correct identification of supported and unsupported operating systems.
- Integrity verification and appropriate handling of modified components.
- Safe handling of insufficient storage space.
- Recovery from interrupted updates where supported.
- Appropriate permission requests and confirmation before privileged operations.
- Clear reporting of failed, incomplete and unavailable checks.
- Backup restoration using a separate storage destination.
- Accurate disclosure of data access, storage and transmission.

Testing results and known limitations must be documented before release.
