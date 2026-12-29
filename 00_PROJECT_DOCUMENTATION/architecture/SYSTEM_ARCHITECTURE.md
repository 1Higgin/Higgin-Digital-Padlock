# HIGGIN DIGITAL PADLOCK
## System Architecture

**Status:** Proposed architecture for the broader portable security toolkit. Not implemented. The separately scoped version 1.0.0 PWA has been released.

This document describes the proposed USB-based toolkit and its operating-system integrations. It does not describe the implementation architecture of the released educational PWA.

## 1. Architecture objectives

The system will be a portable security control centre with a common interface and separate operating-system-specific components.

Priorities:
- Offline operation.
- Separation of sensitive data from development files.
- Minimal installation requirements.
- Explicit user consent.
- Independent backups.
- Verifiable application components.
- Clear failure reporting.
- Maintainability and portability.

## 2. Main components

### Control Centre
The graphical entry point. It will display available features, detect the operating system, identify supporting components, show warnings and results, and request confirmation before sensitive operations.

### Linux components
Initially developed and tested on Linux Mint. These may include Linux security checks, application integration, filesystem checks, backup workflows and diagnostic functions.

### Windows components
A separate implementation for Windows, with Windows-specific security checks, application integration, diagnostics and backup workflows.

Linux commands and assumptions must never be silently reused on Windows.

### Shared components
Where technically safe, both platforms may share documentation, configuration formats, encrypted data formats, integrity manifests and educational material.

Shared components must be tested on both platforms.

## 3. Project structure

The project separates documentation, applications, security tools, testing and releases.

## 4. USB filesystem

The filesystem has not yet been selected.

exFAT is a candidate because modern Linux and Windows systems support it.

Considerations:
- exFAT does not preserve normal Linux executable permissions.
- Linux scripts can be invoked through an appropriate interpreter.
- FAT32 has a maximum individual file size of 4 GB.
- ext4 is not natively supported by Windows.
- exFAT does not provide encryption.

The final choice requires practical testing.

## 5. Application launch process

The proposed launch sequence:

1. User explicitly starts the application.
2. Launcher identifies operating system and architecture.
3. Launcher checks required files and component versions.
4. Integrity checks use trusted reference information.
5. Available features are displayed.
6. Missing or unsupported components are identified.
7. Sensitive operations require explicit confirmation.

No autorun, automatic unlocking, silent installation or background network activity.

## 6. Component classifications

Every feature or integrated application must be classified as:

- Portable: runs without conventional installation.
- Host-assisted: uses software already installed.
- Installation-required: needs installation.
- Administrator-required: needs elevated permissions.
- Online-required: needs an internet connection.
- Unavailable: cannot operate on the current system.

The interface must display these requirements.

## 7. Data separation

The project must distinguish:

- Source code and development documentation.
- Portable application binaries.
- Public reference material.
- User configuration.
- Sensitive personal data.
- Encrypted vaults.
- Backup copies.

Sensitive personal data must not be placed in the Git repository.

## 8. Updates

Updates will be manual and user-initiated.

The process must identify the component and version, record its official source and licence, verify available checksums and signatures, explain the update before installation or replacement, and preserve a recoverable previous version where practical.

A checksum downloaded from the same untrusted source as a binary does not independently establish authenticity.

## 9. Backup architecture

Backups must be independent of the original data.

The design should support:
- A separate physical storage destination.
- Encryption where appropriate.
- Integrity verification.
- Version information.
- Restoration testing.

A second project copy on the same physical drive is not an independent backup.

## 10. Security boundaries

The application will not:
- Implement custom cryptographic algorithms.
- Automatically execute privileged commands.
- Silently modify host security settings.
- Scan third-party networks without authorisation.
- Claim comprehensive security from limited checks.
- Store real credentials in development files.

## 11. Future architecture decisions

Still to be researched:
- Programming language and GUI framework.
- USB filesystem.
- Application packaging method.
- Password-manager integration.
- Encryption software selection.
- Windows portability strategy.
- Update and signature-verification workflow.

These decisions require research and prototype testing before implementation.

## 12. Integrity and trusted software sources

The USB drive must be treated as writable storage that could be modified or tampered with.

Before an application or update is executed:
- Verify available digital signatures against independently authenticated trusted keys.
- Where signatures are unavailable, use trusted reference checksums obtained independently of the download source.
- Do not treat a checksum from the same untrusted source as proof of authenticity.
- Distinguish corruption detection from authenticity verification.
- Never describe an unverified component as trusted or verified.

Unexpected changes to application files must be reported. Unverified components must not be executed automatically.

## 13. Privileged operations and update recovery

Privileged operations must follow least-privilege principles.

Before requesting elevated permissions, the system must:
- Explain the specific operation.
- Explain why elevated permissions are required.
- Identify the expected changes.
- Obtain explicit user confirmation immediately before the operation.

Updates must be verified before replacing existing components.

The update process must account for interruption or failure. It should preserve a recoverable previous version where practical and must not execute partially updated components.
