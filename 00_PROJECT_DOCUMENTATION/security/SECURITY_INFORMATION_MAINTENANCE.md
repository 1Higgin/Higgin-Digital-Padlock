# Security Information and Maintenance Policy

## 1. Purpose

HIGGIN DIGITAL PADLOCK provides educational information and practical guidance to help people understand and improve their digital security.

Cybersecurity is continually changing. New vulnerabilities, attack methods and defensive techniques emerge. Operating systems, applications, security tools, interfaces and recommended settings also change.

The project must therefore treat its security information as material requiring ongoing review, not as permanently valid instructions.

## 2. Information currency and limitations

The project aims to provide accurate, practical and understandable guidance based on reliable information available when each topic is reviewed.

However:
- A review cannot guarantee that every detail remains current indefinitely.
- A guide may become outdated after a software update, security advisory or change in recommended practice.
- Completing a guide does not guarantee that a device, account, network or file is secure.
- Security tools cannot detect or prevent every threat.
- Users must check current official guidance before making significant security changes.

The dashboard must display a concise version of this notice. Relevant individual lessons should also explain when instructions depend on a particular operating system, software version or provider.

## 3. Review triggers

A topic should be reviewed when:
- A significant vulnerability or security advisory affects its recommendations.
- An operating system or supported software version changes materially.
- A security tool changes its interface, features, licensing or recommended configuration.
- A recommended product becomes unsupported, unmaintained or unsuitable.
- A credible source identifies an error or unsafe instruction.
- A user reports a problem that may indicate inaccurate or confusing guidance.

## 4. Routine review

As a minimum, each published topic should receive a scheduled review at least every six months.

A scheduled review does not replace urgent action when a significant security issue is identified.

Reviews should consider:
- Technical accuracy.
- Current vendor and operating-system instructions.
- Beginner understanding and clarity.
- Safe installation, permissions and configuration.
- Practical verification and expected results.
- Risks, limitations and recovery procedures.
- Whether links, tools and referenced products remain appropriate.

## 5. Source quality

Prefer primary sources:
- Operating-system and software developer documentation.
- Official security advisories and vulnerability databases.
- Recognised national cybersecurity authorities.
- Technical documentation from the developers of recommended security tools.

Record the source title, organisation, URL and date accessed when practical.

Do not treat adverts, search snippets, anonymous claims or unverified social-media posts as sufficient evidence for important security instructions.

Where sources disagree, investigate the difference and explain relevant limitations rather than presenting uncertain advice as fact.

## 6. Review status

Use these statuses in the project review record:

- **Reviewed:** the topic has undergone a documented technical review.
- **Review due:** the next scheduled review date has arrived or passed.
- **Update required:** a known issue or change requires correction.
- **In progress:** a review has started but is not complete.
- **Not yet reviewed:** no documented review has been completed.

A topic must not be labelled reviewed merely because its text has passed a software validator. Automated checks establish structural or code correctness, not technical accuracy.

## 7. Review records

For every completed review, record:
- Topic name.
- Review date.
- Reviewer or review process.
- Sources checked and dates accessed.
- Significant findings.
- Changes made.
- Outstanding uncertainties or follow-up work.
- Next scheduled review date.

Keep significant changes in the project change history.

## 8. Initial review record

Review programme started: 27 December 2026.

| Topic | Status |
|---|---|
| Password Security | Reviewed |
| Two-Factor Authentication | Reviewed |
| Email Security | Reviewed |
| Device Security | Reviewed |
| Malware Protection | Reviewed |
| File Encryption | Reviewed |
| Backup and Recovery | Reviewed |
| Internet Privacy | Reviewed |
| Network Security | Reviewed |
| Digital Identity Protection | Reviewed |
| Security Assessment | Reviewed |
| Incident Response | Reviewed |
| Advanced Security | Reviewed |

### Completed reviews — 27 December 2026

**Malware Protection**
- Review process: Technical review of all six structured lessons.
- Sources checked: Microsoft Windows Security guidance, Google Play Protect guidance, Linux Mint update guidance and CISA ransomware guidance.
- Findings and changes: Clarified active antivirus provider checks on Windows, real-time protection and security intelligence updates. Reviewed software sourcing, malware precautions, backups and incident response.
- Outstanding limitation: Product interfaces and vendor recommendations can change; users must consult current official instructions.

**File Encryption**
- Review process: Technical review of all six structured lessons.
- Sources checked: VeraCrypt documentation and general encryption and backup guidance.
- Findings and changes: Reviewed software selection, container creation, key recovery, mounting, unmounting and encrypted backups. Added a warning that applications may create plaintext copies outside an encrypted container.
- Outstanding limitation: Exact procedures depend on the encryption software and operating system.

Next scheduled review: 27 June 2027, or earlier if a significant security advisory, product change or error requires attention.

The statuses above describe this project's current audit programme. They do not imply that every external product, operating system or security recommendation has been independently certified as current.

## 9. Core principle

Security is an ongoing responsibility, not a one-time setup. The project must encourage users to maintain their systems, review their practices and respond to changing risks.


**Backup and Recovery**
- Review process: Technical review of all six structured lessons.
- Sources checked: UK NCSC data security guidance, NCSC offline backup guidance, NCSC ransomware-resistant backup guidance, NCSC malware and ransomware guidance, and the CISA StopRansomware Guide. Accessed 27 December 2026.
- Findings and changes: Added the 3-2-1 backup principle; clarified the distinction between synchronisation and independent backups; recommended offline or immutable copies; explained backup frequency in relation to acceptable data loss; and distinguished individual-file restoration from complete computer recovery.
- Technical assessment: The 3-2-1 approach is a resilience guideline, not a guarantee. Offline copies reduce exposure to connected-system attacks. Immutable storage depends on appropriate access controls and retention settings. Backup integrity and restoration must be tested.
- Outstanding limitation: Full-system recovery procedures depend on the operating system, hardware, backup software and available recovery media. Users must consult the relevant provider instructions. Backups should be checked for malware before restoration following a suspected compromise.



**Internet Privacy**
- Review process: Technical review of all eight lessons, covering browser data collection, tracking protections, permissions, cookies, account exposure, extensions, DNS and ongoing maintenance.
- Sources checked (accessed 28 December 2026):
  - UK Information Commissioner’s Office, storage and access technologies guidance (April 2026): https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/04/final-storage-and-access-technologies-guidance-published/
  - Mozilla Support, Enhanced Tracking Protection in Firefox: https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop
  - Google Chrome Help, cookie controls: https://support.google.com/chrome/answer/95647
  - Google Chrome Help, site permissions: https://support.google.com/chrome/answer/114662
  - Cloudflare, DNS over TLS: https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-tls/
  - UK NCSC, Virtual Private Networks: https://www.ncsc.gov.uk/collection/device-security-guidance/infrastructure/virtual-private-networks
- Findings and changes: Explained browser fingerprinting and why cookie controls alone do not prevent all tracking. Expanded VPN guidance to cover encrypted routing, public IP replacement, traffic scope, provider trust, split tunnelling, tracking limitations and the continued importance of HTTPS. Strengthened practical verification of browser protections, permissions, extensions, DNS and VPN status. DNS and VPN instructions are kept distinct.
- Technical assessment: Fingerprinting can use browser and device characteristics without relying on cookies. Browser protections can reduce some known techniques but cannot guarantee anonymity. A VPN protects only traffic routed through it and transfers some trust to its operator. It does not prevent account-based tracking, cookies, fingerprinting, phishing or malware. Encrypted DNS protects requests in transit to the selected resolver; that resolver still processes them.
- Limitations: Browser menus and features change. The NCSC VPN source is used for technical routing principles, not as an endorsement of consumer VPN providers. Users should check current official instructions. No single setting or tool prevents all tracking.
- Next scheduled review: 28 June 2027, or earlier if a major advisory, browser/provider change or credible error requires attention.

### Completed reviews — 28 December 2026

**Network Security**
- Review process: Technical review of all 17 structured lessons, covering router administration, Wi-Fi security, firmware, WPS, connected devices, guest networks, VLANs, remote administration, port forwarding, router backups, network discovery, security tools and recovery.
- Sources checked: Apple Support recommended Wi-Fi router settings; UK NCSC home network and router security guidance; Nmap Reference Guide and host discovery documentation; router manufacturer and broadband-provider guidance. Accessed 28 December 2026.
- Findings and changes: Clarified the distinction between local router administration and linked provider accounts; explained WPA2/WPA3 transition mode; strengthened firmware update verification; clarified guest-network isolation and VLAN firewall requirements; improved review of UPnP mappings; explained Nmap discovery limitations; added Wireshark guidance on HTTPS, visible connection metadata and capture permissions; expanded router recovery guidance to cover provider-dependent broadband, VLAN and telephone/VoIP settings.
- Technical assessment: A separate Wi-Fi network name does not prove isolation. VLAN separation requires appropriate firewall rules. Nmap host discovery cannot prove that every connected device has been found. Packet captures can contain sensitive information; HTTPS normally protects communication contents but does not conceal all connection metadata. Router reset and recovery behaviour varies by model and provider.
- Limitations: Router interfaces, firmware support and provider requirements vary. Network tools have different capabilities, permissions and privacy implications. The review does not constitute a penetration test or certify any router, network or third-party tool as secure. Users must check current official instructions and only examine networks and traffic they are authorised to access.
- Next scheduled review: 28 June 2027, or earlier if a major vulnerability, router/provider change or credible error requires attention.


**Digital Identity Protection**
- Review process: Technical review of all eight structured lessons, covering account inventories, recovery methods, digital footprints, social engineering, SIM-swap fraud, financial safeguards, data breaches and identity misuse.
- Sources checked (accessed 28 December 2026): UK National Cyber Security Centre, SIM-swap fraud guidance (December 2026); Report Fraud service launch and FAQs; Police Scotland contact and crime-reporting guidance.
- Findings and changes: Added practical response instructions for suspected SIM-swap fraud, including contacting the mobile provider, securing important accounts, changing affected passwords, reviewing account recovery and sign-in sessions, and contacting financial providers where necessary. Clarified UK fraud-reporting routes: Report Fraud for England, Wales and Northern Ireland, and Police Scotland on 101 for Scotland. Added emergency and non-emergency police contact distinctions.
- Technical assessment: A sudden loss of mobile service is a warning sign but does not establish that a SIM swap has occurred. Compromised telephone numbers can expose SMS-based recovery and verification. Account recovery details, active sessions and important financial accounts should be reviewed promptly if a transfer is suspected. Reporting routes differ between UK nations.
- Limitations: Provider protections and account-recovery procedures vary. Reporting arrangements and official guidance can change. The review does not guarantee prevention of identity fraud or recovery of compromised accounts.
- Next scheduled review: 28 June 2027, or earlier if a major advisory, reporting-route change or credible error requires attention.


**Security Assessment**
- Review process: Technical review of all nine structured lessons, covering assessment scope and authorisation, operating-system support, account privileges, security controls, application permissions, network security, backup restoration, evidence-based reporting and repeat assessments.
- Sources checked (accessed 28 December 2026): UK National Cyber Security Centre guidance on risk management, device security and backups; Microsoft Windows lifecycle and security guidance; relevant operating-system and software-provider documentation.
- Findings and changes: No corrections were necessary. Existing guidance appropriately distinguishes installed update status from operating-system support, observed security settings from assumed protection, and confirmed findings from unknown or untested items. Backup restoration is tested without overwriting original data. Reports record evidence, limitations and prioritised actions.
- Technical assessment: A security assessment is a time-specific review, not a penetration test or certification. Device discovery, antivirus status, firewall settings and backup notifications each have limitations. Significant system changes and suspected incidents justify reassessment.
- Limitations: Operating-system interfaces, support periods, hardware capabilities and provider instructions vary. A review cannot identify every vulnerability or guarantee that controls work as expected. Users should consult current official guidance and seek qualified assistance where changes could affect important systems or data.
- Next scheduled review: 28 June 2027, or earlier if a major vulnerability, operating-system change or credible error requires attention.

**Incident Response**
- Review process: Technical review of all nine lessons, covering incident recognition, account recovery, active sessions, financial protection, device isolation, evidence preservation, system recovery, credential reuse and reporting.
- Sources checked (accessed 28 December 2026): UK NCSC guidance on hacked accounts, ransomware and incident response; Microsoft malware recovery guidance; official Report Fraud and Police Scotland reporting information.
- Findings and changes: Clarified that disconnecting a device does not remove malware and that automatic shutdown, wiping or resetting may destroy evidence or complicate recovery. Added guidance to follow organisational incident-response instructions and prioritise immediate safety. Specified UK reporting routes for suspected fraud and cybercrime.
- Technical assessment: Incident response depends on the nature and severity of the incident. Evidence should be preserved where appropriate, compromised accounts secured using a trusted device, and recovery performed from trusted sources. Reporting does not itself confirm that an incident is resolved.
- Limitations: Reporting routes, provider procedures and recovery options can change. Some incidents require specialist assistance. These guides cannot guarantee detection, containment or recovery.
- Next scheduled review: 28 June 2027, or earlier if a major advisory, reporting-route change or credible error requires attention.

**Advanced Security**
- Review process: Technical review of all nine lessons, covering threat modelling, least privilege, authentication and key management, layered protection, security logging, diagnostic tools, resilient backups, controlled testing and ongoing maintenance.
- Sources checked (accessed 28 December 2026): UK National Cyber Security Centre guidance on threat modelling, security monitoring and backups; NIST guidance on least privilege and access control; relevant operating-system and security-tool documentation.
- Findings and changes: No corrections were necessary. Existing lessons provide appropriate explanations, practical procedures, verification steps and cautions. They distinguish risk estimates from precise predictions, diagnostic results from proof of security, and backup notifications from successful restoration tests.
- Technical assessment: The guidance appropriately promotes established cryptographic software, restricted privileges, protected recovery material, authorised testing and independent backups. Virtual machines and diagnostic tools have limitations and must not be treated as guarantees of isolation or security.
- Limitations: Tool capabilities, operating-system controls and technical requirements vary. These lessons are educational guidance, not a penetration test, security certification or guarantee of protection.
- Next scheduled review: 28 June 2027, or earlier if a major vulnerability, technology change or credible error requires attention.
