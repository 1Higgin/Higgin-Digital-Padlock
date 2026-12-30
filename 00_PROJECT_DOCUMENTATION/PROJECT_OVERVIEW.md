# Project Overview

## 1. What is HIGGIN DIGITAL PADLOCK?

HIGGIN DIGITAL PADLOCK is a broader project focused on portable personal digital security and privacy. Its longer-term aim is to provide an organised interface for selected security tools, device-security checks, file protection, privacy settings and recovery preparation.

The first public release, version 1.0.0, was published on 29 December 2026 as an installable Progressive Web App (PWA).

The released application is a security learning and information centre. It contains 13 security topics, 101 lessons and a Security Tools Library with 39 entries across 11 categories. It provides learning material, tool information and local learning-progress tracking. It does not itself perform the security operations described by every listed tool.

## 2. The problem it addresses

Digital protection is often fragmented across separate applications, operating-system settings, browser controls, backup tools and recovery procedures.

The project aims to make these activities easier to understand and manage without creating dependence on a single cloud provider or subscription service.

## 3. Intended users

- Individuals who want greater control over their digital security.
- People who prefer local storage and offline-capable tools.
- Users of Linux Mint and Windows.
- Users who want understandable security information rather than unexplained scores.

## 4. Operating principles

1. Offline operation is the default.
2. Online checks and updates require deliberate user action.
3. Established security software is preferred over custom cryptography.
4. Sensitive actions require clear explanation and approval.
5. The user retains control of passwords, keys and recovery material.
6. Backups must be independent and periodically tested.
7. The interface must distinguish verified results from unknown or unavailable checks.

## 5. Intended platforms

Linux Mint is the initial development platform. Windows compatibility is a subsequent development objective.

The project will distinguish between:
- Portable features requiring no installation.
- Features requiring host software.
- Features requiring administrator privileges.
- Features requiring an internet connection.
- Features unavailable on a particular platform.

## 6. What the project is not

It is not:
- A replacement for operating-system security.
- A guarantee against malware or compromise.
- A new cryptographic algorithm or password-storage format.
- A way to make an untrusted computer safe.
- A system that automatically repairs or changes a computer without approval.

## 7. Development approach

Development will proceed incrementally. Research, design and dummy-data testing come before handling real personal information.

No existing password database, operating-system configuration or personal security setup may be changed without explicit approval.

## 8. Long-term objective

Create a reliable, understandable and portable security toolkit that works across supported computers, remains useful offline and gives the user clear control over its operations.


## Version 1.0.0 distribution update — 30 December 2026

The released educational PWA has an additional portable USB distribution.

The release ZIP includes `START_HERE.html`, which provides an entry page
for launching `app/index.html` from an extracted USB folder.

Two distinct usage methods are supported:

- **USB launch:** Open the extracted package's `START_HERE.html` and
  launch the application as a local website.
- **PWA installation:** Open the HTTPS application address in a supported
  browser and use its installation option.

Direct USB file launch does not provide service-worker caching or PWA
installation. External reference links require internet access. Saved
progress from local-file use may depend on browser behaviour.

A launch test on DATA32 using Linux Mint and a browser succeeded on
30 December 2026. This was a basic launch test, not a complete
cross-platform compatibility test.
