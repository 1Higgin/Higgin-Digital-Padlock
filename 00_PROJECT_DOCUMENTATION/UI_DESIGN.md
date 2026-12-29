# HIGGIN DIGITAL PADLOCK
## User Interface Design Specification

Status: Proposed interface specification for the broader portable security toolkit. The version 1.0.0 PWA has a separate implemented interface.

## 1. Design principles

- Keep the interface simple, clear and consistent.
- Avoid unnecessary panels, cards, borders and decorative elements.
- Use clear text labels and straightforward navigation.
- Organise complex functions across separate pages.
- Minimise typing through sensible defaults and selectable options.
- Make important warnings visible without overwhelming the user.
- Never use colour alone to communicate security status.
- Provide clear explanations before sensitive operations.
- Maintain consistent behaviour across Linux and Windows.
- Do not hide important limitations or unavailable features.

## 2. Navigation

### Released PWA v1.0.0 navigation

The released version 1.0.0 PWA uses five main navigation areas:

- Dashboard
- Learn
- Protect
- Tools
- Recover

### Proposed broader-toolkit navigation

The broader portable security toolkit is proposed to have ten main divisions:

IDENTITY
- Password & Identity Vault
- Authentication Centre

PROTECTION
- Secure File Vault
- Security Health Check
- Privacy Centre
- Network & Device Security

CONTINUITY
- Backup & Protection
- Emergency Recovery

INFORMATION
- Privacy & Data Management
- Security Knowledge Centre

Additional navigation:
- Dashboard
- Settings
- About

## 3. Dashboard

The dashboard should provide a concise overview of:

- Operating system and platform.
- USB and application status.
- Available and unavailable components.
- Backup verification status.
- Important security findings.
- Current network status.
- Outstanding warnings or recommended actions.

Do not present a single universal security score.
Clearly distinguish verified results, warnings, unknown states and unavailable checks.

## 4. Individual division pages

Each division should follow a consistent layout:

- Clear page title and purpose.
- Short explanation of what the function does.
- Available operations and tools.
- Current operational status.
- Relevant warnings and limitations.
- Clear results from completed operations.
- Help and guidance where needed.

Each operation must explain:

- What it will do.
- Which files, devices or settings it will access.
- Whether administrator privileges are required.
- Whether network access is required.
- Any significant risks or limitations.

## 5. Actions and confirmations

- Use clear action labels describing the intended operation.
- Require explicit confirmation before destructive operations.
- Require confirmation before modifying security settings.
- Require confirmation before deleting or overwriting files.
- Never automatically unlock encrypted storage.
- Never automatically export passwords or recovery information.
- Explain the consequences of an action before confirmation.
- Provide cancellation wherever technically possible.
- Report success or failure accurately.
- Never report an operation as successful without verification.

## 6. Status indicators and reporting

Use consistent status descriptions throughout the application:

- VERIFIED: A defined check completed successfully.
- WARNING: A condition requiring user attention was detected.
- FAILED: A defined operation or check failed.
- UNKNOWN: The application cannot establish the current state.
- UNAVAILABLE: The required component or capability is not available.
- NOT CHECKED: No check has been performed.

Reporting requirements:

- Explain what each status means.
- Show when a check was last performed.
- Identify the component or resource checked.
- Distinguish detected problems from general recommendations.
- Never imply that a limited check proves complete security.
- Provide useful details without exposing passwords or secrets.

## 7. Accessibility and usability

- Use readable text and sufficient contrast.
- Support keyboard navigation.
- Use descriptive labels for controls.
- Do not rely on colour alone.
- Keep navigation predictable.
- Avoid unnecessary animations and visual distractions.
- Provide clear error messages and practical explanations.
- Make important operations easy to locate.
- Avoid requiring users to remember complex command sequences.
- Allow users to cancel operations where possible.

## 8. Linux and Windows compatibility

- Maintain a consistent overall interface on both platforms.
- Clearly identify the current operating system.
- Show which components are supported on the current platform.
- Explain platform-specific limitations.
- Identify functions requiring installation or administrator privileges.
- Do not display unavailable functions as operational.
- Provide equivalent workflows where technically practical.
- Explain when a feature behaves differently between platforms.

## 9. Help and transparency

- Provide contextual help for each division.
- Explain technical terms in understandable language.
- Identify the software used by each function.
- Provide software version and licence information.
- Explain where supporting documentation can be found.
- Disclose known limitations and compatibility issues.
- Explain how to obtain updates from trusted sources.
- Never make unsupported claims about security or privacy.
