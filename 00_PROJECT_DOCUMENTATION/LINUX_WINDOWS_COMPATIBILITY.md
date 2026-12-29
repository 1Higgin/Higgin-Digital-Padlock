# HIGGIN DIGITAL PADLOCK
## Linux and Windows Compatibility Specification

Status: Proposed compatibility specification for the broader portable security toolkit. Linux Mint is the primary development environment; Windows compatibility remains unverified.

This specification concerns the proposed broader USB toolkit. It does not certify the compatibility of the separately released version 1.0.0 PWA.

## 1. Objective

Provide a consistent portable security toolkit supporting Linux Mint first and Windows second.

The application must identify platform-specific capabilities and limitations honestly.

## 2. Operating system support

### Linux
- Primary development and testing platform.
- Initial target: Linux Mint.
- Support normal user permissions wherever possible.
- Identify dependencies and system requirements.
- Document administrator requirements.

### Windows
- Secondary development and testing platform.
- Identify supported Windows versions and complete compatibility testing before any broader-toolkit release.
- Identify installation and administrator requirements.
- Document differences in application behaviour.

## 3. USB filesystem requirements

Evaluate:
- exFAT
- FAT32
- NTFS

Consider:
- Maximum file sizes.
- Linux and Windows compatibility.
- Executable permissions.
- Symbolic links and filesystem features.
- Reliability and recovery.
- Encryption compatibility.

Do not select a filesystem until testing is complete.

A filesystem alone does not provide encryption or secure access control.

## 4. Portable application requirements

- Avoid unnecessary installation.
- Keep application data separate from host system data.
- Use relative paths where practical.
- Detect the operating system and architecture.
- Check required dependencies.
- Report unavailable components clearly.
- Do not assume portable software requires no administrator privileges.

## 5. Security and permissions

- Never silently elevate privileges.
- Explain administrator requirements.
- Avoid unnecessary host system modifications.
- Require confirmation before sensitive operations.
- Do not store real credentials in application source files.
- Protect sensitive data independently of the USB filesystem.

## 6. Shared data and interoperability

- Use established formats where practical.
- Test shared data between Linux and Windows.
- Verify file integrity after transfers.
- Test encrypted storage compatibility.
- Document any platform-specific restrictions.
- Do not assume that a file readable on one platform is automatically safe or usable on another.

## 7. Offline operation

- Core functions must work without internet access where technically possible.
- No hidden background network activity.
- Updates must be user-initiated.
- Online-only functions must be clearly identified.
- Explain when an operation transmits information externally.

## 8. Testing requirements

Test on both platforms:

- USB detection.
- Application startup and shutdown.
- File access and permissions.
- Component detection.
- Offline operation.
- Encryption and decryption workflows.
- Backup and restoration.
- Integrity verification.
- Error handling.
- Recovery procedures.

Use dummy data during development.

## 9. Compatibility reporting

The application must distinguish:

- Supported.
- Partially supported.
- Unsupported.
- Requires installation.
- Requires administrator privileges.
- Requires network access.
- Not yet tested.

Never describe an untested feature as compatible.

## 10. Future broader-toolkit release requirements

Before any future broader-toolkit release:
- Complete Linux testing.
- Complete Windows testing.
- Document known limitations.
- Verify software licences.
- Review security implications.
- Test backup and recovery.
- Verify release files and checksums.

Production readiness must not be claimed until the required testing is complete.
