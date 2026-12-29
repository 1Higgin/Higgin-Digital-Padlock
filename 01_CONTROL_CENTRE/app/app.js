const topics = [
{
 id:"passwords", name:"Password security", group:"Identity",
 summary:"Password managers, unique passwords and secure storage.",
 ready:true,
 intro:"Passwords protect access to accounts, devices and personal information. Reusing passwords creates a chain of risk: one compromised account can expose others.",
 why:"A password manager helps generate and store different passwords without requiring you to memorise every one.",
 steps:[
  ["Choose a password manager","Compare established options. Consider KeePassXC, Bitwarden and their platform support, licensing and recovery arrangements."],
  ["Install it from its authentic source","Check the developer and download location. Do not use an unofficial installer."],
  ["Create your database or account","Use a strong master password. Understand how recovery works before storing important credentials."],
  ["Create unique passwords","Use generated passwords for accounts instead of reusing existing ones."],
  ["Protect the password manager itself","Enable appropriate device protection and make a safe, tested backup." ]
 ],
 verify:"Confirm that you can unlock the manager and retrieve a test entry. Check that its backup can be restored.",
 caution:"A password manager cannot protect credentials entered into a compromised computer. Never put real passwords in this development project."
},
{
 id:"authentication", name:"Two-factor authentication (2FA)", group:"Identity",
 summary:"Authenticator apps, passkeys, security keys and recovery codes.",
 ready:true,
 intro:"Two-factor authentication adds another proof of identity beyond your password. The available methods differ in security, convenience and recovery requirements.",
 why:"A second factor can make a stolen password insufficient to access an account. Authenticator codes can still be phished; passkeys and hardware security keys offer stronger phishing resistance when supported.",
 steps:[
  ["Check the account's available methods","Look for passkeys, security keys, authenticator apps and recovery options in the account's security settings."],
  ["Choose a suitable method","Consider a passkey or security key where supported, or an authenticator app for time-based codes."],
  ["Prepare recovery first","Understand how to regain access if the phone or security key is lost."],
  ["Enable the chosen method","Follow the account provider's instructions. Never share QR codes, setup secrets or authentication codes."],
  ["Store recovery codes separately","Keep them somewhere accessible if the main device is unavailable, but protected from unauthorised access."],
  ["Test another login","Verify the new method works before relying on it. Confirm that recovery arrangements are usable."]
 ],
 verify:"Sign out and test a normal login. Confirm that the second factor works and recovery information is accessible.",
 caution:"Do not store all authentication factors and recovery information together without considering the consequences of losing that one location."
},
{
 id:"email", name:"Email security", group:"Identity",
 summary:"Protect email accounts, recovery routes and messages.",
 ready:true,
 intro:"Email accounts often control password resets and account recovery elsewhere. Losing access to one mailbox can therefore affect many other services.",
 why:"Protect the email account with a unique password, strong authentication and carefully maintained recovery methods.",
 steps:[
  ["Secure the email password","Use a unique password stored in a password manager."],
  ["Enable additional authentication","Use a supported authenticator, passkey or security key."],
  ["Review recovery methods","Check recovery email addresses and telephone numbers are current and protected."],
  ["Review active sessions","Sign out unfamiliar devices and review connected applications."],
  ["Check forwarding and filters","Look for unexpected forwarding addresses, rules or mailbox access."],
  ["Learn to recognise phishing","Check the sender and destination before following links or opening attachments."]
 ],
 verify:"Review account security settings, active sessions, recovery methods and forwarding rules.",
 caution:"Standard email encryption in transit and at rest does not necessarily mean messages are end-to-end encrypted."
},
{
 id:"device", name:"Device security", group:"Protection",
 summary:"Updates, screen locks, permissions, encryption and firewalls.",
 ready:true,
 intro:"The security of the computer or phone matters because it handles passwords, files and other sensitive information.",
 why:"Keeping software updated, restricting unnecessary access and protecting stored data reduce common risks.",
 steps:[
  ["Identify your operating system and version","Use the correct instructions for Linux, Windows or Android."],
  ["Install security updates","Use the operating system's trusted update mechanism."],
  ["Set a secure screen lock","Use a suitable password, PIN or biometric option with a strong fallback credential."],
  ["Check device encryption","Establish whether storage is encrypted and understand where recovery keys are held."],
  ["Review firewall protection","Check that the operating system firewall is enabled where appropriate."],
  ["Review applications and permissions","Remove software you no longer use and restrict unnecessary access."]
 ],
 verify:"Record which checks were actually completed. Mark unsupported or untested items as unknown, not secure.",
 caution:"Changing system security settings can affect access and recovery. Understand the consequences before modifying them."
},
{
 id:"malware", name:"Malware protection", group:"Protection",
 summary:"Malware, ransomware, suspicious downloads and prevention.",
 ready:true,
 intro:"Malware is software designed to perform unwanted or harmful actions. It includes spyware, ransomware, trojans and other threats.",
 why:"Prevention, software updates, cautious downloads and reliable backups reduce exposure and improve recovery options.",
 steps:[
  ["Keep the operating system updated","Install security updates from trusted sources."],
  ["Use reputable security protection","Understand what the installed protection actually detects and its limitations."],
  ["Download software carefully","Prefer authentic developer or distribution sources. Check signatures or hashes where available."],
  ["Avoid unexpected attachments and links","Treat unexpected requests for credentials or urgent payments with caution."],
  ["Keep independent backups","Protect important files from device failure and ransomware."],
  ["Know the first response","If compromise is suspected, stop using the affected device for sensitive activity and seek the appropriate recovery procedure."]
 ],
 verify:"Check that updates and available security protection are active. Do not interpret a clean scan as proof of no infection.",
 caution:"No antivirus or malware scan can guarantee that a device is clean."
},
{
 id:"encryption", name:"File encryption", group:"Protection",
 summary:"Protect files and understand encrypted storage.",
 ready:true,
 intro:"Encryption transforms readable information into a form that requires the correct key or password to access.",
 why:"It can protect stored information if a drive or device is lost or accessed without permission.",
 steps:[
  ["Identify what needs protection","Choose the files or folders that genuinely require encryption."],
  ["Choose established encryption software","Check its source, licence, platform support and recovery limitations."],
  ["Create an encrypted container or protected location","Follow the software's own setup instructions."],
  ["Choose and protect the password or key","Understand that losing the required secret may make recovery impossible."],
  ["Test access and closure","Open a test file, close it and unmount the encrypted storage correctly."],
  ["Plan an encrypted backup","Make sure the backup can be restored and the necessary key remains available."]
 ],
 verify:"Test both opening and closing the protected storage, then verify a separate backup.",
 caution:"Encryption does not protect information while it is open on a compromised device."
},
{
 id:"backup", name:"Backup and recovery", group:"Continuity",
 summary:"Independent copies, integrity checks and restoration.",
 ready:true,
 intro:"A backup is a separate copy of important information that can be restored if the original is lost, damaged or encrypted by ransomware.",
 why:"A backup is only useful if it is independent of the failure and can actually be restored.",
 steps:[
  ["Identify important data","List documents, photographs, project files and other information that would be difficult to replace."],
  ["Choose a separate destination","Avoid relying only on another folder on the same drive."],
  ["Protect sensitive backups","Use suitable encryption when backups contain private information."],
  ["Keep more than one independent copy","Consider different storage devices and locations according to the risk."],
  ["Verify the backup","Check that expected files exist and use checksums where appropriate."],
  ["Test restoration","Restore selected files to a separate location and confirm they open correctly."]
 ],
 verify:"Record the backup date and destination, and confirm that a sample restoration works.",
 caution:"A checksum confirms that a file matches a known reference. It does not prove the original file was trustworthy."
},

{
 id:"privacy", name:"Internet privacy", group:"Privacy",
 summary:"Browser settings, tracking, cookies, permissions and online exposure.",
 ready:true,
 intro:"Using the internet involves sharing information with websites, service providers and other organisations. Some information is necessary for a service to work; other information may be collected for advertising, profiling or analytics. Privacy protection means understanding and controlling that exposure where practical.",
 why:"Reducing unnecessary data collection can limit profiling, unwanted tracking and exposure of personal information. Privacy settings involve trade-offs: blocking everything can break websites, while allowing everything gives away more information than may be necessary.",
 steps:[
  ["Understand what information websites can receive","Websites can receive information such as your IP address, browser and device details, pages visited and information you submit. Cookies and similar technologies can remember activity. Some data is collected by the website itself; other data may be shared with third parties. Private browsing does not make you anonymous or hide activity from your internet provider."],
  ["Review browser privacy settings","Open your browser settings and find its privacy and security section. Review tracking protection, third-party cookies, site permissions and browsing-data controls. Use the browser's built-in protections first. Settings differ between browsers, so consult the browser's own help if an option is unclear."],
  ["Control website permissions","Review access to your camera, microphone, location, notifications and automatic downloads. Set permissions to ask before granting access where possible. Remove permissions for websites that no longer need them. A website should not need permanent access to your microphone or location merely because you visited it."],
  ["Understand cookies and site data","Cookies can keep you signed in, remember preferences or support tracking. Blocking all cookies may disrupt logins and shopping baskets. Consider restricting third-party cookies and clearing site data selectively. Understand that clearing cookies may sign you out and remove saved preferences."],
  ["Reduce unnecessary account and profile information","When creating accounts, check which information is genuinely required. Avoid publishing personal details such as your home address, telephone number or date of birth unless necessary. Review public profile visibility and remove information you no longer want displayed."],
  ["Review browser extensions","Extensions can sometimes read or change website information. Remove extensions you do not recognise or use. Check the publisher, purpose, permissions and update history before installing an extension. Fewer trusted extensions generally mean fewer additional parties with access to browsing activity."],
  ["Consider DNS and network privacy carefully","DNS services translate website names into network addresses. Some providers offer filtering or encrypted DNS, but the provider may still see DNS requests. Changing DNS does not make all internet traffic private. Understand who operates the service and what information its privacy policy says it retains."],
  ["Check your changes and maintain them","Revisit browser privacy and permission settings periodically, especially after installing extensions or major browser updates. Test frequently used websites after changing protections. If a site stops working, adjust that site's permission deliberately rather than disabling all privacy protection."]
 ],
 verify:"Review the browser's privacy settings, site permissions and extension list. Confirm that camera, microphone and location access are not granted unnecessarily. Check that unwanted extensions have been removed and that important websites still work. Record any settings you could not verify.",
 caution:"Private browsing mainly limits what is saved locally after a session; it does not make you anonymous. VPNs, encrypted DNS and tracker blockers each address different parts of privacy and have their own limitations. No single setting prevents all tracking or data collection."
},
{
 id:"network", name:"Network security", group:"Protection",
 summary:"Secure home Wi-Fi, routers, connected devices and network access.",
 ready:true,
 intro:"Your home router connects your devices to the internet and manages traffic between your local network and the outside world. Poor configuration can expose devices, accounts and personal information.",
 why:"A properly maintained router, secure Wi-Fi encryption and sensible network separation reduce opportunities for unauthorised access. Router security is an ongoing maintenance task, not a one-time password change.",
 steps:[
  ["Secure the router administrator account","Find the router's administration settings using its official instructions. Replace any default administrator password with a strong, unique password. Do not confuse this with the Wi-Fi password. Store it securely."],
  ["Use modern Wi-Fi encryption","Choose WPA3-Personal where all your devices support it. Otherwise use WPA2-Personal with AES/CCMP. A WPA2/WPA3 mixed mode may help with older devices. Avoid WEP, WPA and WPA-TKIP. Do not use an open network for ordinary home access."],
  ["Check firmware and manufacturer support","Find the router model and hardware version. Check for firmware updates through the router's trusted administration interface or the manufacturer's or internet provider's official instructions. Establish whether the model is still supported. An unsupported router may need replacing."],
  ["Disable WPS if it is not needed","Check whether Wi-Fi Protected Setup is enabled. Disable it where possible, particularly PIN-based WPS. Some routers offer limited control over this feature; consult the manufacturer's instructions."],
  ["Review connected devices","Inspect the router's connected-device list. Compare devices with your own computers, phones, televisions and smart equipment. Device names and MAC addresses can be misleading, especially where devices use private or randomised MAC addresses. Investigate before blocking anything."],
  ["Set up a guest Wi-Fi network","If supported, create a separate guest network with its own password. Enable guest isolation or the option that prevents guests accessing your home network. Test that a guest device cannot reach trusted local devices. A separate network name alone does not guarantee isolation."],
  ["Separate smart devices where practical","Consider placing internet-connected cameras, televisions and other IoT equipment on a guest network or separate VLAN where supported. Check that the separation still allows any required controller or service to work. VLAN configuration is more advanced and varies by router."],
  ["Review remote administration","Disable administration of the router from the internet unless there is a clear requirement. If remote access is genuinely necessary, use a properly secured method such as a VPN where supported. Do not expose the router's administration interface directly without understanding the risks."],
  ["Review UPnP and port forwarding","Inspect existing port-forwarding rules and remove entries you no longer need or cannot identify. Review whether UPnP is enabled. Disabling it can affect some games, communications and other applications, so check what relies on it before changing the setting. Never leave unexplained forwarding rules in place."],
  ["Back up the router configuration","If the router supports configuration export, save a backup after reviewing the settings. Store it securely because it may contain Wi-Fi credentials, network details or other sensitive information. Record the router model and firmware version, and understand how to restore the configuration."],
  ["NETWORK DEVICE DISCOVERY — Start with the router's device list","Use the router's connected-device or DHCP-client list as your first source. Record device names, connection type and addresses where available. A device list is a useful starting point, not a definitive inventory."],
  ["NETWORK DEVICE DISCOVERY — Identify unfamiliar devices carefully","Compare entries with your own computers, phones, televisions, printers and smart devices. Remember that private or randomised MAC addresses can make familiar devices appear unfamiliar. Check before blocking or disconnecting anything."],
  ["NETWORK DEVICE DISCOVERY — Understand network scanning","Tools such as Nmap can identify responding devices and exposed network services. Only scan networks and devices you own or have explicit permission to assess. Start with basic discovery; do not run intrusive scans or vulnerability scripts as a first step."],
  ["NETWORK PROTECTION TOOLS — Understand the available tools","WiFiman can help inspect Wi-Fi and network information. Nmap discovers hosts and services. Wireshark analyses network traffic. Pi-hole and NextDNS provide DNS filtering options. These tools have different purposes; none automatically makes a network secure."],
  ["NETWORK PROTECTION TOOLS — Choose tools carefully","Check the authentic download source, licence, platform support and privacy implications before installing anything. Packet captures in Wireshark can contain sensitive information. Do not capture or inspect other people's traffic without permission."],
  ["NETWORK MAINTENANCE — Keep a configuration record","Record the router model, hardware revision, firmware version and important security settings. Keep sensitive passwords and exported configuration files protected. Review the record after significant changes."],
  ["NETWORK MAINTENANCE — Plan recovery and troubleshooting","Know how to reconnect to the router, restore a saved configuration and contact the internet provider if necessary. Before a reset, understand that factory settings can remove passwords and connection details. Change one setting at a time and test afterwards."]

 ],
 verify:"Review each setting in the router interface. Confirm that the Wi-Fi uses WPA3 or WPA2-AES, administrator access is protected, firmware support is current, unnecessary remote access is disabled and connected devices are understood. Test guest isolation and any network separation you configure. Keep a record of checks and unresolved items.",
 caution:"Router interfaces and capabilities vary. Changing settings can disconnect devices or disrupt services. Keep a way to reconnect, understand how to restore the previous configuration, and change one setting at a time. Do not assume that a device is malicious merely because its name is unfamiliar. A successful check is not proof that the entire network is secure."
},

{
 id:"identity", name:"Digital identity protection", group:"Identity",
 summary:"Protect personal information, accounts and your identity from misuse.",
 ready:true,
 intro:"Your digital identity is the collection of information and accounts that represent you online. It can include your name, contact details, photographs, financial information, account history and information used to prove who you are.",
 why:"Criminals may misuse stolen personal information to impersonate someone, take over accounts, attempt financial fraud or trick other people. Reducing unnecessary exposure and securing important accounts makes misuse harder, although no individual can prevent every data breach.",
 steps:[
  ["Identify your important digital accounts","Make a private list of important accounts, starting with your main email, banking, shopping, government and mobile-provider accounts. Email deserves particular attention because it is often used to reset passwords elsewhere. Do not put passwords or recovery codes in an ordinary unprotected list."],
  ["Protect the accounts that control recovery","Use unique passwords and strong authentication on your main email and other important accounts. Review recovery email addresses, telephone numbers and trusted devices. If someone controls your email or phone account, they may be able to interfere with other account recovery processes."],
  ["Reduce personal information exposed publicly","Review social media profiles, public directories and old accounts. Remove information that is not needed, such as unnecessary contact details or personal history. Be cautious about publishing birthdays, family details, travel plans and information that could help someone answer account security questions."],
  ["Recognise impersonation and social engineering","Be suspicious of unexpected requests for money, account codes, identity documents or urgent action. A caller, message or email can claim to represent a bank, delivery company or government organisation. End the contact and use contact details from a source you already trust to check the claim."],
  ["Review financial and mobile-account safeguards","Check that banks and payment providers have current contact details and appropriate account alerts. Ask your mobile provider what protections are available against unauthorised SIM replacement or account changes. Never disclose one-time login codes to someone who contacts you unexpectedly."],
  ["Respond properly to a data breach","If a service reports that your information was exposed, establish what information was involved using the service's genuine website or contact channel. Change the affected password and any reused passwords, revoke unfamiliar sessions and enable stronger authentication. Be especially alert to follow-up phishing messages."],
  ["Check for signs of identity misuse","Look for unexpected account-opening messages, password-reset notices, financial activity, bills or correspondence. Contact the relevant organisation through its official channel if something is unfamiliar. Keep records of dates, messages and reference numbers when reporting suspected misuse."],
  ["Prepare a safe response plan","Keep a private record of how to contact important providers and what recovery steps they offer. Store identity documents and recovery information securely. In the UK, use the appropriate official reporting route for suspected fraud or identity misuse; do not rely on contact details supplied in a suspicious message."]
 ],
 verify:"Check the security and recovery settings of your most important accounts. Review public profile information, financial alerts and mobile-provider protections. Confirm that you know how to contact important providers through genuine channels and where to report suspected misuse.",
 caution:"You cannot guarantee that personal information will never be exposed. Do not upload identity documents to unfamiliar websites or send copies in response to unsolicited messages. A breach notification does not automatically mean identity fraud has occurred, but it should prompt proportionate checks."
},

{
 id:"assessment", name:"Security assessment", group:"Assessment",
 summary:"Review device protection, software, accounts, settings and backup readiness.",
 ready:true,
 intro:"A security assessment is a structured review of a computer, phone or home network. It gathers evidence about selected protections and identifies gaps that may need attention. It is not a magic scan that can certify a device as completely secure.",
 why:"People often assume that a device is protected because it has antivirus software or a firewall. A review checks several separate areas, including updates, accounts, encryption, permissions, network settings and backups. It also helps distinguish confirmed problems from things that have not been checked.",
 steps:[
  ["Define what you are assessing","Start with one device or network that you own or are authorised to examine. Record its type, operating system, version and purpose. Decide what you want to establish, such as whether updates are installed, storage is encrypted or a firewall is active. Do not scan systems without permission."],
  ["Check operating-system updates","Use the operating system's built-in update facility. Check whether security updates are available and whether the device is still supported. Record the date of the last successful update. An old device that no longer receives security fixes may need a replacement plan."],
  ["Review users and account privileges","List the accounts on the device and identify which have administrator privileges. Use an ordinary account for everyday work where practical. Remove accounts that are no longer needed only after confirming they are not used by another person or service. Never delete an account simply because its name is unfamiliar."],
  ["Check basic protection settings","Review firewall status, device encryption, screen locking and available malware protection. Use the operating system's own settings to establish what is enabled. Record unavailable or unclear results as unknown rather than assuming that the protection is active."],
  ["Review installed applications and permissions","Look at installed software and browser extensions. Identify applications that are no longer needed, unsupported or from an uncertain source. Check permissions and remove unwanted software through its normal uninstaller. Do not delete unfamiliar system components without identifying them first."],
  ["Review network and router protection","Check the router's administrator password, Wi-Fi encryption, firmware support and remote administration settings. Review connected devices carefully. If you use a network scanner, understand what it does and scan only networks you own or have permission to assess."],
  ["Check backup and recovery readiness","Identify where important data is backed up, whether the backup is separate from the main device and whether it is protected. Restore a small sample to a separate location. A backup that has never been tested should be recorded as unverified."],
  ["Record findings and prioritise action","Create a simple record with the item checked, evidence, result and next action. Use clear categories such as confirmed, needs attention, not checked and not applicable. Address serious problems first. Do not turn an unknown result into a pass merely to complete the assessment."],
  ["Repeat the assessment after important changes","Review again after major operating-system updates, new software, router changes or suspected security incidents. Keep previous records so that you can see what changed. Reassess unresolved items rather than assuming that an old result remains valid."]
 ],
 verify:"You should have a dated record showing the device assessed, checks performed, evidence observed, unresolved questions and planned actions. Confirm that at least one backup restoration has been tested. A completed assessment means the review was performed, not that every possible weakness has been found.",
 caution:"A basic assessment cannot detect every vulnerability, malicious program or compromise. Do not run unfamiliar scripts or aggressive scanning tools just to produce a score. Only assess systems you own or have explicit permission to examine. Keep sensitive system reports private because they may reveal useful information about your devices."
},

{
 id:"incident", name:"Incident response", group:"Continuity",
 summary:"Practical first steps when an account, device or personal information may be compromised.",
 ready:true,
 intro:"A security incident is an event that may affect the confidentiality, integrity or availability of your information. Examples include a stolen password, suspicious account activity, malware, a lost device or unauthorised access to a home network.",
 why:"The first actions can affect how much damage occurs and whether useful evidence is preserved. A calm, ordered response helps prevent further access, protects other accounts and avoids destructive actions that make investigation or recovery harder.",
 steps:[
  ["Recognise and record what happened","Write down what you noticed, when it happened, which device or account was involved and any messages or warnings displayed. Preserve relevant emails, screenshots and reference numbers where safe. Do not click links or call numbers contained in a suspicious warning to investigate it."],
  ["Use a trusted device for account recovery","If an account may be compromised, use a different device that you believe is safe. Visit the service through its known official address or application. Change the affected password to a unique one, enable strong authentication and review recovery details. If you cannot regain access, use the provider's official account-recovery process."],
  ["End unauthorised access","Review active sessions, signed-in devices, connected applications and app passwords. Sign out sessions you do not recognise and revoke access you cannot justify. Check email forwarding rules and recovery methods. Be careful not to remove a legitimate device or access method that you still need."],
  ["Protect financial accounts immediately","If banking, payment cards or financial information may be involved, contact the bank or payment provider using the number on the card or its genuine official website. Explain what happened and follow its instructions about freezing cards, stopping payments or securing access. Do not delay reporting suspected unauthorised transactions."],
  ["Isolate a device if malware or intrusion is suspected","If a computer appears infected or is behaving suspiciously, disconnect it from Wi-Fi and wired networks to reduce further communication. Do not use it to log into important accounts. Avoid plugging backup drives into it. If the device belongs to an employer or organisation, follow its incident procedure and contact its IT/security team."],
  ["Avoid destroying evidence or making rushed changes","Do not immediately wipe, reinstall or factory-reset a device if you may need to establish what happened. Do not run random cleanup tools or follow instructions from unsolicited helpers. Preserve useful records and seek qualified assistance if important data, financial accounts or work systems are involved."],
  ["Recover from a known-safe state","Use trusted recovery media or official vendor procedures where necessary. Reinstalling or resetting may be appropriate after the situation is understood, but first consider data preservation, recovery keys and backups. Restore files selectively from a backup known to pre-date the incident; do not blindly restore everything."],
  ["Check other accounts and devices","If a password was reused, change it anywhere else it was used, starting with important accounts. Review email, financial, shopping and mobile-provider accounts for unfamiliar activity. Warn affected contacts if your account was used to send fraudulent messages."],
  ["Report the incident and document recovery","Contact relevant providers, your organisation or the appropriate official reporting service. Keep a record of who you contacted, when, what they advised and any reference numbers. Once access is restored, update passwords, authentication and backups, then review how the incident occurred."]
 ],
 verify:"Confirm that affected accounts are under your control, recovery details are correct, unfamiliar sessions and access grants have been removed, and financial providers have been contacted where necessary. For a device incident, establish that the device is safe to use before entering sensitive credentials. Keep a written record of remaining risks.",
 caution:"Do not assume that a password change alone removes malware or ends every unauthorised session. Do not pay or communicate with extortionists without obtaining appropriate advice. Serious financial loss, identity misuse, ransomware, threats or work-system incidents may require specialist or official assistance. Recovery is not complete until access and backups have been checked."
},

{
 id:"advanced", name:"Advanced security", group:"Specialist",
 summary:"Deeper security design, threat modelling, system hardening and controlled technical investigation.",
 ready:true,
 intro:"Advanced security brings together several layers of protection rather than relying on one product or setting. It includes understanding threats, reducing unnecessary privileges, managing keys, separating systems, monitoring changes and testing recovery. These subjects require more technical knowledge and careful preparation.",
 why:"As the amount and importance of information increases, basic settings may not be enough. A structured design helps identify what needs protecting, who or what could threaten it, which controls are appropriate and how to detect or recover from failure. Complexity itself creates risk if controls cannot be maintained.",
 steps:[
  ["Define the assets and threats","List the information, devices and services that matter. Consider realistic threats such as theft, account compromise, malicious software, accidental deletion and unauthorised network access. Decide what the likely impact would be. A threat model is a practical prioritisation exercise, not a prediction of every possible attack."],
  ["Apply least privilege","Give user accounts, applications and services only the access they need. Avoid using an administrator account for ordinary tasks. Review application permissions and remove unnecessary services. Before changing system services or permissions, understand what depends on them and how to reverse the change."],
  ["Strengthen authentication and key management","Use unique credentials and phishing-resistant authentication where supported. Understand the difference between passwords, recovery codes, encryption keys and authentication tokens. Keep recovery material separate from the data it protects, with an appropriate backup. Never invent your own cryptographic algorithms."],
  ["Plan layered device and network protection","Use supported operating systems, timely security updates, firewall rules and appropriate device encryption. Separate less-trusted devices from important systems where practical. Document network changes and test that necessary services still work. Segmentation reduces some risks but does not make devices trustworthy by itself."],
  ["Understand logs and monitoring","Learn which operating-system, application and router logs are available and what they record. Logs can help identify unexpected changes or access, but they may be incomplete and can contain sensitive information. Protect log files, limit retention to a useful period and avoid treating an absence of alerts as proof that nothing happened."],
  ["Use technical diagnostic tools responsibly","Choose tools for a clearly defined purpose. Understand their permissions, data collection, licence, source and possible effect before use. Test unfamiliar tools in a disposable virtual machine or isolated test environment where practical. Only examine systems and traffic you own or are authorised to assess."],
  ["Protect backups and recovery keys","Maintain independent backups and test restoration. Protect backup media from routine access and ransomware. Keep encryption recovery keys accessible through a separate, secure recovery plan. A backup that depends on a key stored only on the failed device may be unusable."],
  ["Test changes in a controlled way","Make one change at a time, record the previous setting and define how you will check the result. Use non-production or test equipment for unfamiliar configurations. Avoid applying copied commands or scripts unless you understand what they do, what privileges they require and how to undo them."],
  ["Maintain the security design","Review software support, updates, accounts, access permissions, network rules and backup tests periodically. Remove controls that are no longer useful and replace unsupported components. Keep a short record of decisions and unresolved risks so the system remains understandable and maintainable."]
 ],
 verify:"Maintain a documented threat assessment, account and privilege review, network and device configuration record, tool inventory, and tested recovery procedure. Verify important controls through direct evidence. Record limitations and unresolved risks rather than assigning an unsupported claim that the system is secure.",
 caution:"Advanced tools can disrupt systems, expose private information or create new vulnerabilities when misconfigured. Do not perform penetration tests, vulnerability scans or traffic interception against systems without explicit authorisation. Use isolated test environments for learning. Strong security depends on sound design and maintenance, not the number of tools installed."
}
];


const stepLessons = {
 passwords: [
  {
   what: "A password manager is an application that stores login details in an encrypted database or protected online vault. It can generate a different password for every account, so you do not have to memorise them all.",
   why: "Reusing passwords creates a chain reaction. If one website is breached, attackers may try the same password on your email, banking and other accounts.",
   how: [
    "Compare password managers before choosing one. KeePassXC stores an encrypted database locally; Bitwarden offers a hosted vault and self-hosting options. Their operating models and recovery arrangements differ. Check how each protects access to the vault, what recovery options exist, and whether you can securely export your credentials if you need to change managers.",
    "Check that the project is genuine, actively maintained and available for your operating system. Use the developer's official website or your operating system's trusted software repository.",
    "Read the licence and understand where the database or vault is stored. Consider whether you need access on multiple devices and how you would recover access if one device failed.",
    "Do not import all your passwords until you have tested the manager with a non-critical account."
   ],
   check: "You can explain where your password database is stored, unlock it, find a test entry and identify how you would restore it from a backup.",
   caution: "A password manager becomes an important point of control. Protect its master password, device and backups. A local database can be lost if no separate backup exists; a hosted service has different availability and account-recovery risks."
  },
  {
   what: "The authentic source is the software publisher's own distribution channel or a trusted operating-system repository. Search results and download buttons on third-party websites can lead to repackaged or misleading installers.",
   why: "A fake or modified installer could contain malware or steal the credentials you intend to protect.",
   how: [
    "Navigate to the project website by entering its known address or using a trusted software catalogue.",
    "Check the product name, publisher and supported operating system. Be wary of advertisements that imitate the genuine download page.",
    "On Linux, prefer the official distribution repository or the developer's documented package source. On Windows, use the publisher's official installer and check its publisher information.",
    "If the developer publishes a digital signature or checksum, learn how to verify it before relying on the download."
   ],
   check: "You can identify the publisher and explain why the download source is trustworthy. The installed application name and publisher match the intended product.",
   caution: "A website using HTTPS does not by itself prove that the software is safe. Do not install a password manager from an unsolicited email attachment or an unknown download site."
  },
  {
   what: "The database or account is the protected place where your credentials are stored. A local encrypted database and an online account are not the same thing: they have different storage, synchronisation and recovery arrangements.",
   why: "If you lose the master password or the only copy of a local database, you may lose access to every credential stored in it.",
   how: [
    "For a local database such as KeePassXC, create a new database and read the application's explanation of its master password and key-file options.",
    "For a hosted manager, create the account through the genuine service website or application and review its account-recovery policy.",
    "Choose a long, unique master password that you do not use anywhere else. Do not use a password that is already stored inside the new manager.",
    "Before adding important credentials, make a backup or understand the provider's recovery process. Test the process with non-critical data first."
   ],
   check: "Close and reopen the application. Confirm that you can unlock the database or vault and retrieve a test entry.",
   caution: "Some encrypted databases cannot be recovered if the master password and required key material are lost. Do not assume that a provider can reset an encryption password and recover the original contents."
  },
  {
   what: "A unique password is one that is used for only one account. A password generator creates a random combination of characters, or a suitably long passphrase, so that guessing or reusing it is harder.",
   why: "A breach at one service should not give an attacker the password needed to enter another service.",
   how: [
    "Use the password manager's built-in generator rather than inventing predictable variations of an old password.",
    "Prefer a long, randomly generated password. Current NIST guidance requires at least 15 characters for a password used alone, while allowing a minimum of eight when it is used as part of multi-factor authentication. Choose the longest length the website supports.",
    "Save the generated password directly into the correct manager entry and update the password on the genuine website.",
    "Prioritise your main email, financial accounts and accounts that can reset other passwords."
   ],
   check: "The account accepts the new password, and the manager contains the correct entry. Confirm that the same password is not being used for another account.",
   caution: "Never paste real passwords into this development project, a chat, an ordinary document or an untrusted website. Websites should not require arbitrary mixtures of uppercase letters, numbers and symbols. Length and randomness matter more than predictable complexity tricks. Routine password changes are unnecessary when a password remains secure; change it promptly if it is compromised, exposed or suspected of being stolen."
  },
  {
   what: "The manager itself needs protection. Its master password unlocks access to the stored credentials, while backups protect against loss or damage to the database.",
   why: "If someone gains access to an unlocked manager, they may gain access to many accounts. If the database is lost, you may be locked out of those accounts.",
   how: [
    "Use a strong device login and lock the screen whenever you leave the computer or phone unattended.",
    "Set the manager to lock automatically after an appropriate period of inactivity.",
    "Create a backup using the application's documented method. Store it separately from the main device and protect it against unauthorised access.",
    "For a local database, test restoring a copy to a separate location. For a hosted service, understand how to export and securely retain an emergency copy if appropriate.",
    "Keep recovery information separate enough that losing the device does not also destroy the only route to recovery."
   ],
   check: "The manager locks when expected, requires authentication to reopen, and a backup can be restored and unlocked.",
   caution: "A backup containing credentials is highly sensitive. Do not leave an unencrypted database on a shared computer or ordinary USB drive. A backup that has never been restored is not yet a proven recovery method."
  }
 ],
 authentication: [
  {
   what: "Two-factor authentication requires two different types of proof when signing in. Common categories are something you know (a password), something you have (a security key or phone) and something you are (a biometric characteristic). Two passwords are not two different factors.",
   why: "If an attacker steals your password, a properly configured second factor can prevent that password alone from being enough to access the account.",
   how: [
    "Open the account's genuine security settings by typing its known website address or using its official application.",
    "Find the section called two-step verification, multi-factor authentication, passkeys or security keys. Names differ between providers.",
    "Check which methods are supported and whether the account offers recovery codes or another recovery route.",
    "Prioritise your main email and financial accounts because they can be used to reset or access other services."
   ],
   check: "The account's security page shows that an additional sign-in method is enabled. Do not assume it is enabled merely because you opened the settings page.",
   caution: "Some accounts offer methods that are more resistant to phishing than others. Availability varies by service and device."
  },
  {
   what: "Authentication methods have different security properties. A passkey is a phishing-resistant FIDO credential that can replace a password and provide passwordless sign-in; it is not simply another second factor. A FIDO2 security key can support passwordless sign-in or, where the service allows, act as a second factor. Authenticator apps generate short-lived codes, but these can still be captured by phishing. SMS codes face additional risks including interception and telephone-number takeover.",
   why: "Choosing a method that suits the account and your ability to recover access is better than enabling a method you cannot maintain or replace.",
   how: [
    "Prefer a passkey or FIDO2 security key where the account supports it and you can keep a safe recovery route.",
    "If those options are unavailable, consider a reputable authenticator application that supports the account's method.",
    "Treat SMS as a fallback where stronger options are unavailable, rather than assuming all methods offer equal protection.",
    "Check whether the method works on your Linux, Windows or Android devices before depending on it."
   ],
   check: "You know which method is active, which device or key it uses, and what you would do if that device or key were lost.",
   caution: "A passkey synchronised through an account has different recovery dependencies from a separate hardware security key. Understand those dependencies before choosing. If an account sends an unexpected sign-in approval request, deny it. Never approve a request you did not initiate."
  },
  {
   what: "Recovery is the process of regaining access when the normal sign-in method is lost, damaged or unavailable. It may involve backup codes, another registered key, a trusted device or the service provider's account-recovery process.",
   why: "Enabling strong authentication without planning for loss can lock the legitimate account holder out.",
   how: [
    "Read the provider's recovery instructions before enabling the new method.",
    "If you use a hardware security key, register a spare key as well where the service permits it. Store the spare separately in a secure location. Also check whether another supported sign-in method is available.",
    "Generate recovery codes if offered. Store them somewhere secure and separate from the device used for normal sign-in.",
    "Confirm that your recovery email address and telephone number are current and protected.",
    "Do not remove your existing sign-in method until the new method and recovery route have both been tested."
   ],
   check: "You can locate the recovery instructions and identify a usable alternative if your main phone or security key is unavailable.",
   caution: "Recovery codes may provide access to the account. Anyone who obtains them may be able to bypass the normal second-factor device. Do not store them in an unprotected note or photograph."
  },
  {
   what: "Enabling a method links an authenticator, passkey or security key to the account. The provider normally displays instructions or a setup process that must be completed before the method becomes active.",
   why: "An incomplete setup can create the impression that an account is protected when the new method has not actually been registered.",
   how: [
    "Follow the account provider's instructions from its genuine security settings.",
    "For an authenticator app, scan the displayed QR code only with the authenticator you have deliberately chosen. If manual setup is offered, protect the secret key.",
    "For a hardware key, follow the provider's registration prompt and touch or insert the key when instructed.",
    "For a passkey, check which device or password manager will store it and how it will be available on your other devices.",
    "Never send a setup QR code, secret key, one-time code or approval prompt to another person."
   ],
   check: "The provider confirms registration and offers the new method as an available sign-in option. Test it before signing out of your only working session.",
   caution: "A person who obtains an authenticator setup secret may be able to generate the same codes. Treat setup screens and QR codes as confidential credentials."
  },
  {
   what: "Recovery codes are usually one-time codes that can be used when the normal second factor is unavailable. They are a backup access method, not ordinary notes or harmless reference numbers.",
   why: "They can prevent permanent account loss, but anyone who steals them may be able to use them to gain access.",
   how: [
    "Generate the codes through the account's genuine security settings.",
    "Follow the provider's instructions for storing or printing them. Keep them away from the phone or security key used for normal authentication.",
    "Use a secure physical location or an appropriately protected digital store. Avoid an unprotected photograph, email or cloud document.",
    "If a code is used, follow the provider's instructions for generating a replacement set.",
    "Do not share recovery codes with anyone claiming to be support staff."
   ],
   check: "You know where the recovery codes are stored, can access them if your main device is unavailable, and understand how to replace a used set.",
   caution: "Never test a recovery code casually if doing so could consume a one-time code. Follow the provider's test or recovery guidance."
  },
  {
   what: "A test login checks that the new method works during a real sign-in, rather than merely appearing in a settings list. Recovery testing checks that you have a second route if the primary method fails.",
   why: "A method that has not been tested may fail when you need it most. Common causes include an incorrect device time, lost authenticator access or an unregistered key.",
   how: [
    "Keep your current signed-in session open while preparing the test, so you do not accidentally lock yourself out.",
    "Use a separate browser session or another device to sign in through the provider's genuine website.",
    "Complete the normal password and second-factor prompts. Check that the correct device or key is requested.",
    "Confirm that your recovery route is available without unnecessarily consuming a one-time recovery code.",
    "Only remove old authentication methods after the new method and recovery arrangements are confirmed."
   ],
   check: "A fresh sign-in succeeds using the new method, and you can explain how you would recover access if that method were lost.",
   caution: "Do not sign out of every device before testing. If the test fails, use the still-open trusted session and the provider's official instructions to correct the setup."
  }
 ],
"email": [
  {
    "what": "Your email password protects more than the mailbox. Many services use email to reset passwords, approve changes and recover accounts. A compromised mailbox can therefore expose other accounts.",
    "why": "A password reused elsewhere can be guessed or obtained from a breach and then tried against your email account.",
    "how": [
      "Use a password manager to generate a long, unique password for this mailbox.",
      "Open the provider's genuine website or app directly. Do not use a security link in an unexpected email.",
      "Change the password in the account's security settings. Do not reuse an old password or a variation of another password.",
      "Update the password manager entry and check that you can still sign in before ending your current session."
    ],
    "check": "The mailbox has a unique password, stored securely, and you can sign in with it.",
    "caution": "Changing a password does not necessarily end every existing session or revoke every application password. Review sessions and connected apps separately."
  },
  {
    "what": "Additional authentication requires something beyond the password. This may be a passkey, physical security key, authenticator app code or, less securely, a text message.",
    "why": "A stolen password alone should not be enough to enter the account. Passkeys and security keys can also provide strong resistance to fake sign-in websites.",
    "how": [
      "Find the provider's security or sign-in settings by opening its genuine website or app directly.",
      "Look for two-step verification, multi-factor authentication, passkeys or security keys.",
      "Where supported, consider a passkey or a FIDO2 security key. An authenticator app is another option. SMS is generally a weaker fallback.",
      "Follow the provider's registration process and give the new method a recognisable name.",
      "Keep an existing trusted session open until you have tested the new method and confirmed a recovery route."
    ],
    "check": "The account lists the intended authentication method, and a fresh sign-in test confirms it works.",
    "caution": "Do not remove your old method until the replacement and recovery arrangements work. Never give a sign-in code to someone who contacts you."
  },
  {
    "what": "Recovery methods are the alternative email addresses, phone numbers, backup codes or other routes a provider uses when normal sign-in fails.",
    "why": "An attacker who controls a recovery address or phone number may be able to take over the mailbox even without knowing its normal password.",
    "how": [
      "Open the provider's genuine account security settings and locate recovery information.",
      "Check every recovery email address and telephone number. Remove entries you do not recognise.",
      "Make sure each recovery account has its own strong password and additional authentication. Protect recovery accounts to at least the same standard as your main mailbox, because access to them may allow someone to reset your password.",
      "Review backup codes or other recovery options. Store them securely and separately from the device used for normal sign-in.",
      "If you change a recovery method, follow the provider's confirmation process and check that the new route is available."
    ],
    "check": "You recognise every recovery method and can explain how you would regain access if your normal device were lost.",
    "caution": "Removing an old recovery method before confirming a replacement can lock you out. Recovery procedures vary between providers."
  },
  {
    "what": "An active session is a device or browser that is currently signed in. Connected applications may also have permission to read, send or manage mailbox data.",
    "why": "An unfamiliar session or unnecessary application permission can allow someone else to access messages even after you change your password.",
    "how": [
      "Open the provider's genuine security settings and find recent activity, devices or active sessions.",
      "Check device names, approximate locations, browsers and activity times. Location information can be imprecise, so investigate unfamiliar entries rather than relying on location alone.",
      "Sign out sessions you cannot identify after checking whether they could be your own devices.",
      "Review connected applications, app passwords and third-party access. Revoke anything you do not recognise or no longer use.",
      "Change the password and follow the provider's account-compromise guidance if you find convincing evidence of unauthorised access."
    ],
    "check": "You have reviewed the listed sessions and connected applications and dealt with entries you cannot account for.",
    "caution": "Signing out sessions may interrupt your own devices. Do not assume a password change automatically revokes every token or application permission."
  },
  {
    "what": "Mailbox rules can automatically forward, redirect, delete, archive or hide messages. Attackers sometimes create rules to conceal security warnings or copy incoming mail elsewhere.",
    "why": "A mailbox can remain exposed through a forwarding address or hidden rule even after its password has been changed.",
    "how": [
      "Open the mailbox settings directly and find forwarding, filters, rules and automatic replies.",
      "Read each rule carefully. Look for unfamiliar addresses, automatic deletion, unexpected forwarding or rules that hide security notifications.",
      "Check whether forwarding is enabled and whether the destination is one you recognise and still control.",
      "Remove suspicious rules and forwarding destinations. If the provider offers an audit or activity history, review recent changes.",
      "Review the mailbox again after securing the account, particularly if you suspect someone else had access."
    ],
    "check": "Forwarding destinations and rules are understood, and no unexplained rule remains enabled.",
    "caution": "Some legitimate rules are complex. Record a rule's purpose before deleting it, and do not remove work or service rules without understanding their effect."
  },
  {
    "what": "Phishing is an attempt to trick you into revealing information, approving access, sending money or opening harmful content. Messages can imitate banks, delivery companies, colleagues and genuine services.",
    "why": "A message can look convincing while its link leads to a fake sign-in page or its attachment contains harmful content.",
    "how": [
      "Pause when a message creates urgency, threatens account closure, requests payment or asks for a password or sign-in code.",
      "Check the full sender address, but do not treat it as proof of identity. Addresses and display names can be spoofed, and genuine accounts can be compromised. Verify unusual requests through a separate, previously known contact method.",
      "Do not use an unexpected sign-in link. Open the service through a saved bookmark, its official app or an address you type yourself. Treat QR codes in unexpected messages with the same caution: scan only when you have independently verified where they lead, and inspect the destination before entering information.",
      "Treat unexpected attachments as untrusted. Confirm with the sender through a separate known contact method before opening them.",
      "Report or mark suspicious messages using the provider's reporting facility, then delete them if appropriate."
    ],
    "check": "You can explain how you would independently reach the service and verify an unexpected request before acting.",
    "caution": "A padlock or HTTPS address does not prove a website is genuine. Do not enter credentials simply because a page looks professional."
  }
],
"device": [
  {
    "what": "An operating system is the main software controlling a computer or phone. Its name, version and support status determine which updates and security instructions apply.",
    "why": "Instructions for Linux, Windows and Android are not interchangeable. An unsupported version may no longer receive important security fixes.",
    "how": [
      "On Linux Mint, open System Info to identify the Mint release and desktop, and use Update Manager to inspect system updates.",
      "On Windows, open Settings, then System and About to identify the Windows edition and version.",
      "On Android, open Settings and look for About phone or About device. Menu names vary by manufacturer.",
      "Check the operating system's official support information to establish whether that version and device still receive security updates.",
      "Record the device, operating system and version so that future instructions match the correct system."
    ],
    "check": "You know the device's operating system, version and whether the manufacturer or distribution still supports it.",
    "caution": "Do not assume that a device is supported just because it still starts or receives occasional application updates. Manufacturer support periods differ."
  },
  {
    "what": "Security updates fix known weaknesses in operating systems and software. They may also update drivers, firmware and security components.",
    "why": "Attackers can exploit publicly known weaknesses on devices that have not been updated.",
    "how": [
      "On Linux Mint, open Update Manager, refresh the package information and review the offered updates before installing them.",
      "On Windows, open Settings, then Windows Update, and use Check for updates.",
      "On Android, check both the system update section and the Google Play system update section where available. Manufacturer menus vary.",
      "Use the device's normal trusted update mechanism. Read any important restart or compatibility notice before proceeding.",
      "Restart when requested, then return to the update screen to check whether further updates or errors remain."
    ],
    "check": "The device reports that available security updates have been installed, or you have recorded why an update is unavailable.",
    "caution": "Back up important work before major upgrades. Do not install operating-system update packages from unsolicited websites or adverts."
  },
  {
    "what": "A screen lock prevents casual access when a device is unattended. A PIN, password or biometric feature controls how the lock is released.",
    "why": "An unattended unlocked device can expose messages, accounts, saved passwords and files.",
    "how": [
      "Open the device's security or lock-screen settings.",
      "Choose a PIN or password that is not easily guessed, such as a birthday or a simple repeated sequence.",
      "Set the screen to lock automatically after a sensible period of inactivity.",
      "Where biometrics are available, understand the fallback PIN or password and make sure it is strong.",
      "Check whether notifications on the locked screen reveal message contents or other private information, and reduce previews if needed."
    ],
    "check": "The device locks automatically and requires the intended credential to unlock. Lock-screen notifications reveal only what you are comfortable displaying.",
    "caution": "Biometrics do not remove the need for a strong fallback credential. Do not choose a lock method that you cannot reliably remember or recover."
  },
  {
    "what": "Device encryption makes stored information unreadable without the required key or credential. Full-disk or device encryption protects data if storage is removed or the device is lost.",
    "why": "A screen lock alone may not protect data on a powered-off device if its storage is not encrypted.",
    "how": [
      "Check the device's encryption status in its operating-system security settings. Do not assume encryption is enabled merely because a password is required at login.",
      "On Windows, check Device Encryption or BitLocker availability and status. Editions and hardware support differ.",
      "On Linux Mint, full-disk encryption is commonly implemented using LUKS. Check the disk layout using the system disk utility or obtain knowledgeable help interpreting it. Do not assume that an encrypted home folder or individual encrypted files means the entire disk is encrypted. Do not change partitions or encryption settings merely to investigate.",
      "On Android, consult the device's security settings and manufacturer documentation for encryption status.",
      "Find out how recovery keys or recovery credentials are stored. Keep recovery information somewhere safe and separate from the device."
    ],
    "check": "You know whether the device's storage is encrypted and where the recovery information is held, or you have marked the status as unknown.",
    "caution": "Do not enable, disable or alter disk encryption without a verified backup and a recovery plan. Losing the recovery key can make data permanently inaccessible."
  },
  {
    "what": "A firewall controls network connections entering or leaving a device according to rules. It can reduce unwanted network access, but it is not a substitute for updates or safe behaviour.",
    "why": "A correctly configured firewall can limit exposure of network services, especially when using unfamiliar networks.",
    "how": [
      "On Linux Mint, open the Firewall Configuration application if installed. Linux Mint commonly uses the Uncomplicated Firewall (UFW) underneath.",
      "On Windows, open Windows Security and locate Firewall and network protection. Check the status for the active network profile.",
      "On Android, firewall controls vary by manufacturer and version. Do not install an unknown firewall app just because the device has no visible firewall menu.",
      "Keep the normal protective defaults unless you understand why a change is needed. Review any application or service allowed through the firewall.",
      "Do not open incoming ports or disable the firewall to solve an application problem without understanding the network exposure this creates."
    ],
    "check": "You have identified the available firewall protection and checked its status for the current device or network profile.",
    "caution": "Firewall menus and capabilities differ. A firewall showing as enabled does not prove that every rule is appropriate or that the device is secure."
  },
  {
    "what": "Applications can request access to files, cameras, microphones, location, contacts and other device features. Installed software can also become unsafe if it is abandoned or comes from an untrusted source.",
    "why": "Removing unnecessary software and limiting permissions reduces the amount of access available if an application is compromised or misused.",
    "how": [
      "Review the installed application list and identify programs you no longer use or cannot identify.",
      "On Linux Mint, prefer Software Manager and trusted package repositories. Linux does not provide one universal permissions dashboard for every application. Flatpak applications have sandbox permissions, while traditional packages use different system access controls. Do not grant administrator privileges to software unless you understand why they are required.",
      "On Windows, prefer Microsoft Store or the genuine software developer's website. Review app permissions in Settings and uninstall software you do not need.",
      "On Android, review app permissions in Settings, especially camera, microphone, location, contacts and accessibility access. Restrict permissions that are not needed.",
      "Check that applications still receive updates. Remove unwanted browser extensions and applications, and restart the device if an uninstall requests it."
    ],
    "check": "You recognise the installed applications and have reviewed the sensitive permissions granted to them.",
    "caution": "Do not remove system components simply because their names are unfamiliar. Some applications need permissions to perform their stated function; understand the impact before revoking them."
  }
],
"malware": [
  {
    "what": "Operating-system security updates repair weaknesses in the software that malware may exploit. Updates also improve built-in security components.",
    "why": "An old, vulnerable system is easier to attack, even if you use careful browsing and reputable applications.",
    "how": [
      "Use the trusted update mechanism for your operating system rather than a download link in an unexpected message.",
      "On Linux Mint, use Update Manager and install supported security updates from the configured repositories.",
      "On Windows, use Windows Update and review Windows Security for protection status.",
      "On Android, check system updates and Google Play system updates where the device supports them.",
      "Restart when required and check again for remaining updates. If the device is no longer supported, plan a supported replacement or operating-system migration."
    ],
    "check": "The operating system is receiving updates and available security updates have been applied, or its unsupported status is recorded.",
    "caution": "An updated system can still be infected. Updates reduce known weaknesses; they do not detect every malicious program."
  },
  {
    "what": "Security protection may include antivirus scanning, real-time monitoring, reputation checks, application controls and built-in operating-system defences. Different tools detect different threats.",
    "why": "A suitable, maintained protection system can detect or block some malicious files and activity before they cause damage.",
    "how": [
      "On Windows, open Windows Security, select Virus and threat protection, and use Manage providers to identify the active antivirus product. Open that product's own settings and confirm its real-time protection is enabled and its malware definitions or security intelligence are up to date. If Microsoft Defender is the active provider, check its settings and Protection updates in Windows Security. Do not assume Defender must be active when another antivirus product is providing protection.",
      "On Linux Mint, understand that Linux is not immune to malware. Keep the system updated, use trusted repositories and assess whether scanning is needed for your use case.",
      "On Android, open Google Play and inspect Play Protect. Check that app scanning is enabled where available.",
      "Before installing a third-party security product, verify the genuine developer, official download source, licence, update policy, privacy terms and operating-system compatibility.",
      "Use one properly configured real-time antivirus product on Windows unless you have a specific, understood reason for a different arrangement. Avoid stacking products that conflict."
    ],
    "check": "You can identify which protection is active, what it covers and where its status is reported.",
    "caution": "No security product detects every threat. Avoid fake antivirus adverts, unsolicited support calls and tools promising guaranteed cleaning."
  },
  {
    "what": "A software download is a file or installer obtained from a website, store or repository. A genuine-looking download page can still distribute altered or malicious software.",
    "why": "Trojans and other malware are often disguised as useful applications, updates, documents or cracked software.",
    "how": [
      "Prefer the operating-system distribution repositories or official application stores where practical.",
      "Otherwise, navigate to the developer's genuine website yourself rather than using sponsored adverts or unsolicited download links.",
      "Check the application name, developer, supported operating system and release information before downloading.",
      "Where the developer publishes a digital signature or cryptographic hash, use the developer's official instructions to verify it. A hash is useful only when compared with a trusted value obtained independently.",
      "Do not bypass security warnings or run an installer as administrator or root unless you understand why that privilege is necessary."
    ],
    "check": "You can identify the source of installed software and explain how you would verify a new download before running it.",
    "caution": "A valid signature or matching hash supports file integrity or publisher identity; it does not guarantee that software is harmless. Avoid pirated software and unofficial repackaged installers."
  },
  {
    "what": "Malicious links and attachments can lead to fake websites, credential theft, unwanted downloads or code execution. Some harmful documents exploit software weaknesses or trick users into enabling active content.",
    "why": "A file or link can be dangerous even when the message appears to come from someone you know.",
    "how": [
      "Treat unexpected attachments, shared files and urgent links as untrusted until you verify the request.",
      "Contact the apparent sender through a separate, known method if the message is unusual or requests money, credentials or sensitive information.",
      "Open important services using a saved bookmark or by typing the known address, rather than following an unexpected sign-in link.",
      "Do not enable macros, scripts, editing or other active content just because a document asks you to do so.",
      "If you downloaded a suspicious file, do not open it. Delete it if safe to do so and use your security software's scanning or quarantine facility."
    ],
    "check": "You have a clear method for checking unexpected messages and know not to enable active content simply to view a document.",
    "caution": "File previews and security scans are not perfect. If you suspect a file has already executed, treat the situation as a possible incident rather than assuming deletion has solved it."
  },
  {
    "what": "A backup is a separate copy of important information. An independent backup is protected from ordinary changes to the original files, including accidental deletion or ransomware.",
    "why": "Malware can encrypt or delete files and may also target backups that remain permanently connected or accessible with the same account.",
    "how": [
      "Identify the documents, photographs and project files that would be difficult or impossible to replace.",
      "Choose a backup destination separate from the device's normal storage, such as an external drive or a properly protected backup system.",
      "Keep at least one backup disconnected or otherwise protected from routine write access when practical.",
      "Use a schedule appropriate to how often your files change. Wait for the backup process to finish and check its reported result.",
      "Test restoring a small, non-critical file to a separate location. Confirm that the restored copy opens correctly."
    ],
    "check": "You know where the backup is, when it was last completed and how to restore a test file.",
    "caution": "A connected drive can be affected by ransomware. A backup that has never been restored in a test is not a proven recovery plan."
  },
  {
    "what": "An incident is a suspected or confirmed security compromise, such as a malicious program running, an account being taken over or files being encrypted unexpectedly.",
    "why": "Continuing to use a compromised device for banking, passwords or account recovery can expose more information and spread the damage.",
    "how": [
      "Stop using the affected device for sensitive activity. Do not enter new passwords or payment details on it.",
      "If a device appears actively compromised, disconnect it from Wi-Fi or wired networking where safe and practical. Do not power it off automatically if specialist investigation or evidence preservation may be needed.",
      "Use a separate, trusted device to secure important accounts. Start with email and other accounts that control password resets; change credentials and revoke suspicious sessions.",
      "Preserve useful evidence such as warning messages, suspicious filenames and the time you noticed the problem. Do not delete everything before understanding what happened.",
      "Follow the operating-system provider's or a trusted incident-response specialist's recovery guidance. Restore files only from backups you believe were not affected.",
      "After recovery, update the system, review account access and check that the restored data and protection measures work."
    ],
    "check": "You know the first actions to take, how to use a separate trusted device for account security and where to find reliable recovery guidance.",
    "caution": "Do not assume that a clean scan proves a device is safe. For suspected ransomware, financial fraud or sensitive data exposure, avoid improvised fixes that may destroy evidence or worsen the situation."
  }
],
"encryption": [
  {
    "what": "Not every file needs the same level of protection. Consider the harm that could result if someone obtained the information, and whether the information is already protected by the device or service.",
    "why": "Choosing what genuinely needs protection helps you select an appropriate method without creating unnecessary complexity or making files difficult to recover.",
    "how": [
      "List the files and folders containing sensitive information, such as financial records, identity documents or private project material.",
      "Identify where each copy is stored: computer, removable drive, phone or cloud service.",
      "Consider who might access the device or storage if it were lost, stolen or shared.",
      "Decide whether you need individual file encryption, an encrypted container or full-device encryption.",
      "Keep a separate recovery plan for important information before changing how it is stored."
    ],
    "check": "You have identified the information requiring protection and the locations where copies exist.",
    "caution": "Encryption does not prevent someone from accessing a file while it is open on an already compromised or unlocked device."
  },
  {
    "what": "Encryption software uses cryptographic methods to protect information. An encrypted container behaves like a protected storage area that can be opened with the correct password or key.",
    "why": "The software and its configuration determine how securely information is protected and whether it can be recovered on your devices.",
    "how": [
      "Identify the software's genuine developer and official download or distribution source.",
      "Check its licence, platform support, maintenance history and whether the project is still maintained.",
      "Read the documentation for supported encryption formats and recovery arrangements.",
      "Check whether the software is compatible with the operating systems on which you need to access the data.",
      "Prefer established, independently reviewed software. Avoid unfamiliar tools promoted through adverts or unsolicited messages."
    ],
    "check": "You can identify the software developer, official source, licence, supported platforms and recovery limitations.",
    "caution": "Open-source does not automatically mean secure, and a familiar product name does not prove that a download is genuine. Verify the source."
  },
  {
    "what": "An encrypted container or protected location stores files in encrypted form. It may appear as a file, virtual drive or protected volume depending on the software.",
    "why": "A correctly configured container can protect a group of files without requiring you to encrypt each file individually.",
    "how": [
      "Read the software's official instructions before creating the container.",
      "Choose a storage location with enough free space and consider how it will be backed up.",
      "Select a documented encryption format and suitable settings recommended by the software.",
      "Create the container with a strong password or key and give it a recognisable filename that does not reveal sensitive contents.",
      "Mount or open it using the software, copy in a non-sensitive test file and confirm that the file is accessible while the container is open."
    ],
    "check": "The container opens successfully, accepts a test file and is stored in the intended location.",
    "caution": "Do not experiment with unfamiliar advanced settings on the only copy of important data. Container formats may not be compatible with every application or operating system."
  },
  {
    "what": "The encryption password or key is the secret that allows access to protected information. Some software also supports key files or recovery keys.",
    "why": "If the required secret is lost and no valid recovery method exists, the encrypted information may be permanently inaccessible.",
    "how": [
      "Use a long, unique password generated or stored with a reputable password manager.",
      "Read whether the software supports recovery keys, key files or other recovery arrangements.",
      "Store recovery information separately from the encrypted container and protect it against unauthorised access.",
      "Keep a secure record of which software and format were used, without recording the password beside the encrypted files.",
      "Make sure you understand how authorised users can recover access if your normal device becomes unavailable."
    ],
    "check": "You know which password or key is required, where the recovery information is stored and how to access it if needed.",
    "caution": "Do not assume the software developer can reset an encryption password. Strong encryption is specifically designed to prevent access without the required secret."
  },
  {
    "what": "Opening protected storage makes its contents available to the operating system. Closing or unmounting it properly ends that access and returns the stored information to its protected state.",
    "why": "Leaving protected storage open unnecessarily increases the time during which files are accessible to other software or someone using the device.",
    "how": [
      "Open the container using the software's normal mount or unlock procedure.",
      "Open a harmless test file and confirm that it is readable.",
      "Close applications that are using files inside the protected location.",
      "Use the software's unmount, dismount or close function rather than simply removing the container file.",
      "Wait for confirmation that the volume has closed before disconnecting removable storage or shutting down."
    ],
    "check": "You have successfully opened the protected location, accessed a test file and closed or unmounted it correctly.",
    "caution": "Do not unplug a drive or force-close encryption software while data is being written. This can cause data loss or filesystem damage. Unmounting does not automatically remove or encrypt copies applications may have created outside the container, such as temporary files, caches, thumbnails, exports or separate backups. Protect those locations separately."
  },
  {
    "what": "An encrypted backup is a separate copy of protected information that remains encrypted while stored. It must preserve both the data and the ability to recover the encryption key.",
    "why": "A backup can be stolen or exposed just like the original. Encryption protects its contents, but a backup is useless if its recovery secret is lost.",
    "how": [
      "Choose a backup destination separate from the original encrypted storage.",
      "Decide whether to back up the encrypted container itself or the original files using a documented encrypted backup method.",
      "Copy the data using the software's recommended procedure and wait for the operation to finish.",
      "Store the required password or recovery key securely and separately from the backup copy.",
      "Test restoring a copy to a different location and opening it with the recovery information before relying on it."
    ],
    "check": "You have a separate encrypted backup and have demonstrated that a test restoration can be opened.",
    "caution": "Copying an encrypted container while it is mounted or being changed may produce an inconsistent backup. Follow the software's instructions for safe copying."
  }
],
"backup": [
  {
    "what": "Important data is information that would be difficult, expensive or impossible to replace. It can include documents, photographs, project source files, configuration records and personal archives.",
    "why": "A backup plan should protect information that matters, rather than merely copying everything without knowing what needs to be recovered.",
    "how": [
      "List the folders and files that would matter most if the computer or drive failed.",
      "Include project databases, application data and configuration files where appropriate, not just visible documents.",
      "Identify information that can be downloaded or recreated and distinguish it from unique personal data.",
      "Record where the original information is stored and how frequently it changes.",
      "Set a priority for the information that must be restored first after a failure. Decide how much recent work you could afford to lose, then choose a backup frequency that fits: frequently changing important files may need daily or more frequent backups, while static archives may need less frequent backups. Check that the chosen schedule actually runs and reports failures."
    ],
    "check": "You have a clear list of important information and know where the original copies are stored.",
    "caution": "A backup of a shortcut or empty application folder does not necessarily contain the underlying data. Check what is actually being copied."
  },
  {
    "what": "A separate backup destination is storage independent of the original data. It might be an external drive, another computer or a properly configured backup service.",
    "why": "A second folder on the same physical drive will usually be lost if that drive fails. A separate device provides better protection against hardware failure.",
    "how": [
      "Choose a destination with sufficient capacity for the files and future changes.",
      "Prefer a separate physical drive or another genuinely independent storage system.",
      "Connect the destination and confirm its name, capacity and filesystem before copying.",
      "Use a backup tool or a clearly organised folder structure so that copies can be identified and restored.",
      "After copying, safely eject removable storage when appropriate and store it securely."
    ],
    "check": "The backup destination is separate from the original storage and contains the expected files.",
    "caution": "A second partition on the same physical disk is not independent protection against disk failure. Removable drives can also be lost, stolen or damaged."
  },
  {
    "what": "Backup encryption protects copied data if the backup drive or destination is accessed by someone else. It can be provided by encrypted storage or by backup software.",
    "why": "Backups may contain years of personal information and can be more exposed than the original device if they are stored elsewhere.",
    "how": [
      "Identify whether the backup destination already uses full-drive encryption.",
      "Check whether the backup software supports encryption and what method it uses.",
      "Choose a strong, unique password and understand how the backup software stores or derives its encryption key.",
      "Store recovery information separately and securely, not only on the device holding the backup.",
      "Perform a small test restoration to confirm that the password and recovery process work."
    ],
    "check": "You know whether the backup is encrypted, which method protects it and how to recover access.",
    "caution": "Encryption can make recovery impossible if the password or key is lost. Do not enable it on the only backup copy without first establishing a recovery route."
  },
  {
    "what": "Independent copies are backups that are not all exposed to the same failure. Different devices, locations and connection arrangements can reduce shared risks.",
    "why": "A fire, theft, ransomware infection or electrical fault can destroy several copies if they are stored together or permanently connected.",
    "how": [
      "Use the 3-2-1 principle as a starting point: keep at least three copies of important data, on at least two separate storage devices or systems, with one copy kept off-site. Keep a working copy on the main device and maintain separate backups.",
      "Where practical, maintain another copy in a different physical location or a properly protected remote destination.",
      "Disconnect an external backup drive after the backup finishes when it is not needed.",
      "Use different accounts or access controls where appropriate so that one compromised account cannot reach every copy. Do not confuse synchronisation with backup: synchronised deletion, corruption or ransomware-encrypted files may spread to other devices. Use a backup system that retains recoverable earlier versions or snapshots. Keep at least one backup offline or immutable where practical. An immutable backup is protected against alteration or deletion for a defined period.",
      "Review the copies periodically and replace failed or outdated storage."
    ],
    "check": "You can identify at least two separate copies and explain which risks each one protects against.",
    "caution": "Multiple copies stored together or permanently writable from the same compromised computer may all be affected by one incident. More copies are not automatically more independent."
  },
  {
    "what": "Backup verification checks that the expected files were copied correctly. A checksum is a calculated value that can help detect whether a file has changed.",
    "why": "A backup operation can report completion while files are missing, unreadable or different from the originals.",
    "how": [
      "Check the backup software's completion report and look for skipped files or errors.",
      "Compare the expected folder and file counts with the destination.",
      "Open a selection of ordinary backed-up files to check that they are readable.",
      "Where appropriate, calculate a checksum such as SHA-256 for an original file and its copied version, then compare the results.",
      "Keep a record of the backup date, destination and any files that could not be copied."
    ],
    "check": "You have checked that expected files exist and that selected files open or match their original checksums.",
    "caution": "A checksum only shows whether two files match a reference value. It does not prove the original was safe, complete or free from malware."
  },
  {
    "what": "Restoration is the process of copying backed-up information back to a usable location. A restore test checks that the backup can actually be recovered.",
    "why": "A backup that cannot be restored is not a reliable recovery method. Testing reveals missing files, damaged storage, forgotten passwords and software compatibility problems.",
    "how": [
      "Choose a small, non-critical file or folder for the first test.",
      "Restore it to a new temporary location rather than overwriting the original.",
      "Open the restored file with the appropriate application and check that its contents are usable.",
      "If encryption is involved, confirm that the recovery password or key works.",
      "Record the result and repeat the test periodically, especially after changing backup software or storage devices. Understand that restoring individual files is different from recovering a complete computer. Full system recovery may require a system image or operating-system recovery media, reinstalling applications, restoring configuration and user data, and checking hardware and software compatibility. Read the backup provider's recovery instructions and make sure you can access any required recovery media, passwords and encryption keys before an emergency."
    ],
    "check": "You have restored a test file to a separate location and confirmed that it opens correctly.",
    "caution": "Do not perform an experimental restore over your only original copy. For a full system recovery, follow the backup tool's documented procedure and verify that the backup is suitable for that purpose."
  }
],
"privacy": [
  {
    "what": "When you visit a website, the site and parts of the network infrastructure can receive information needed to deliver the service. This can include your IP address, browser details, pages requested and information you submit. Websites may also combine browser and device characteristics, such as screen dimensions, language, time zone, operating system and graphics capabilities, to create a browser fingerprint that helps distinguish your browser from others.",
    "why": "Understanding what is visible helps you distinguish necessary technical information from optional tracking, profiling and data collection.",
    "how": [
      "Understand that your IP address can reveal an approximate network location and identify the internet connection being used.",
      "Recognise that cookies and similar storage can remember sign-ins, preferences and activity.",
      "Remember that websites can collect information you enter into forms, search boxes and account profiles.",
      "Understand that your internet provider and network operator may see some connection information even when website content is encrypted.",
      "Do not assume private browsing hides your activity from websites, employers, network operators or internet providers."
    ],
    "check": "You can explain the difference between information a website receives, information stored in your browser and information visible to network operators.",
    "caution": "The exact information collected varies by site, browser and network. Avoid claims that every website can see every detail of your device. Fingerprinting can continue even when cookies are blocked or cleared, although browser protections can reduce some known fingerprinting techniques."
  },
  {
    "what": "Browser privacy settings control features such as tracking protection, third-party cookies, security warnings and the storage of browsing data.",
    "why": "The browser is the main interface between you and websites. Its built-in protections can reduce some tracking and unsafe behaviour without installing extra software.",
    "how": [
      "Open the browser's settings and locate its Privacy and Security section.",
      "Review tracking protection and choose a suitable level. Stronger blocking may affect some websites.",
      "Review third-party cookie settings and consider restricting them.",
      "Check browsing-data controls so you understand what is stored locally and how it can be cleared.",
      "Use the browser's own help pages to understand unfamiliar settings before changing them."
    ],
    "check": "You have reviewed the browser's tracking, cookie and browsing-data settings and understand the main trade-offs.",
    "caution": "Browser menus and protection levels vary. Blocking a category of storage may disrupt logins, payments or site features."
  },
  {
    "what": "Website permissions control whether a site can use features such as your camera, microphone, location, notifications or automatic downloads.",
    "why": "Granting unnecessary access can expose information or interrupt you with unwanted notifications.",
    "how": [
      "Open the browser's site settings or permissions page.",
      "Review camera, microphone and location access separately.",
      "Remove permanent permission from websites that no longer need it.",
      "Set permissions to ask before granting access where practical.",
      "Check notification permissions and remove unfamiliar or unwanted sites."
    ],
    "check": "You have reviewed sensitive site permissions and removed access that is no longer required.",
    "caution": "Some legitimate services need temporary access to perform a task. Grant only the permission needed, and revoke it afterwards if it is no longer required."
  },
  {
    "what": "Cookies are small pieces of data stored by websites. They can support sign-ins and preferences, while third-party cookies and similar technologies can also support tracking across sites.",
    "why": "Understanding cookies lets you reduce unnecessary tracking without breaking every website you use.",
    "how": [
      "Review the browser's cookie settings and identify whether third-party cookies are allowed or restricted.",
      "Consider blocking or restricting third-party cookies while allowing necessary first-party site storage.",
      "Review site-specific exceptions rather than making broad changes whenever one website has a problem.",
      "Clear site data selectively if a site is behaving incorrectly or you want to remove stored information.",
      "Expect that clearing cookies may sign you out or remove preferences, shopping baskets and other saved site state."
    ],
    "check": "You understand which cookie controls are enabled and can explain the likely effect of clearing site data.",
    "caution": "Cookie controls do not prevent every tracking method. Websites may use other techniques, and blocking all cookies can disrupt ordinary services."
  },
  {
    "what": "Online accounts and public profiles can expose information you provide, including names, photographs, contact details, interests and location information.",
    "why": "Information shared publicly can be copied, indexed, combined with other information or retained after you delete the original post.",
    "how": [
      "Review the profile information held by important online accounts.",
      "Check which details are publicly visible and which are restricted to approved contacts.",
      "Remove optional personal information that is not needed for the service.",
      "Review old posts, photographs and shared documents for details you no longer want public.",
      "Before submitting information to a new service, check why it is requested and whether the service genuinely needs it."
    ],
    "check": "You have reviewed public profile visibility and identified information you do not need to disclose.",
    "caution": "Deleting information from a profile does not guarantee that copies, screenshots or archived versions elsewhere have disappeared."
  },
  {
    "what": "Browser extensions add functions to a browser. Depending on their permissions, they may read or change website content and access browsing information.",
    "why": "An extension can create a significant privacy and security risk if it is malicious, abandoned or given broader permissions than necessary.",
    "how": [
      "Open the browser's extensions or add-ons page.",
      "Remove extensions you do not recognise or no longer use.",
      "For extensions you keep, check the publisher, purpose, permissions and recent maintenance history.",
      "Install new extensions only from the browser's official extension store or the developer's verified source.",
      "Review permissions again after updates, especially if an extension requests broader access than before."
    ],
    "check": "You recognise the extensions that remain installed and understand the permissions they require.",
    "caution": "A high user rating or large download count is not proof that an extension is trustworthy. An extension update can change its behaviour or permissions."
  },
  {
    "what": "DNS translates a website name into the network address needed to connect. Some DNS services support encrypted DNS or filtering, but the DNS provider still processes the requests it receives. A virtual private network (VPN) creates an encrypted connection to a VPN provider or network. It can replace the public IP address seen by destination websites with the VPN server address, but only traffic routed through the VPN is covered.",
    "why": "Choosing a DNS service can affect privacy, filtering and reliability, but it does not hide all browsing activity or encrypt every part of an internet connection.",
    "how": [
      "Identify which DNS service your device or router currently uses.",
      "Understand the difference between ordinary DNS, DNS over HTTPS and DNS over TLS.",
      "Check who operates an alternative provider and read its privacy and data-retention information.",
      "Use the operating system or browser's documented settings if you decide to enable encrypted DNS.",
      "After changing DNS, check that normal browsing and any required local network services still work.",
      "If considering a VPN, investigate who operates it, how it is funded, what connection information it collects and how it handles logging. Check which applications and traffic it actually routes, including any split-tunnelling settings. Remember that using a VPN transfers some trust to its operator, which may see your originating IP address and connection metadata. A VPN does not prevent account-based tracking, cookies, browser fingerprinting, phishing or malware. HTTPS remains important because the VPN does not replace encryption between your browser and the website."
    ],
    "check": "You know which DNS service is being used and understand what information it may receive.",
    "caution": "Encrypted DNS protects DNS requests in transit to the selected provider; it does not make all traffic anonymous. The provider may still see requests, and the website can still see the connection."
  },
  {
    "what": "Privacy settings need periodic review because browsers, websites and extensions change. A setting that worked previously may be reset or behave differently after an update.",
    "why": "A one-time review cannot guarantee that future changes will preserve your preferred privacy controls.",
    "how": [
      "Revisit browser privacy and site-permission settings after major browser updates.",
      "Review installed extensions periodically and remove those you no longer need.",
      "Check camera, microphone, location and notification permissions for unfamiliar websites.",
      "Test frequently used websites after making changes so you can identify problems.",
      "If a site stops working, adjust that site's permission or exception deliberately instead of disabling all privacy protection.",
      "Keep a short record of important settings so you can restore them if the browser profile is reset."
    ],
    "check": "You have checked the actual tracking-protection and cookie settings, reviewed site permissions and extensions, and tested important websites. Where available, you have checked the browser protection dashboard or indicator to see which protections are active. If using encrypted DNS or a VPN, you have confirmed the configured provider and connection status using the relevant operating-system, browser or provider controls. You have recorded anything you could not verify.",
    "caution": "No single browser setting, VPN, DNS service or extension prevents all tracking. Treat privacy as reducing particular forms of exposure, not becoming invisible."
  }
],
  "network": [
    {
      "what": "The router administrator account controls the router's configuration. It is separate from the Wi-Fi password used by devices to join the network.",
      "why": "Someone with administrator access may be able to change Wi-Fi passwords, DNS settings, firewall rules and connected-device controls. A default or reused administrator password makes unauthorised changes easier.",
      "how": [
        "Find the router's model and its official administration instructions. Use the address or application specified by the manufacturer or internet provider.",
        "Connect to your own home network and open the router's administration interface.",
        "Find the administrator account or management-password setting. Do not confuse it with the wireless network password.",
        "Replace any default or reused password with a unique, strong password. Use the router's password-length and character requirements.",
        "Save the change and sign in again to confirm it works. Store the new password securely. If router management is linked to a manufacturer or provider account, protect that account with multi-factor authentication where available. Do not assume the router supports MFA for its local administrator login."
      ],
      "check": "Confirm that the old default password no longer works and the new administrator password does. Check that ordinary Wi-Fi devices can still connect.",
      "caution": "Do not change unfamiliar administrator, WAN or connection settings while experimenting. Some routers supplied by internet providers have provider-managed settings. Keep the official recovery instructions available."
    },
    {
      "what": "Wi-Fi encryption protects wireless communications between compatible devices and the router. WPA3-Personal is the newer home-network standard; WPA2-Personal using AES/CCMP remains a widely supported alternative.",
      "why": "Without suitable wireless protection, nearby people may be able to connect to the network or intercept information that is not otherwise protected. Older standards such as WEP and WPA-TKIP are obsolete.",
      "how": [
        "Open the router's wireless or Wi-Fi security settings.",
        "Find the security mode for each wireless band or network name. Check the main, guest and IoT networks separately if they have independent security settings.",
        "Choose WPA3-Personal if all the devices that need to connect support it.",
        "If some devices do not support WPA3, consider WPA2-Personal with AES/CCMP or a WPA2/WPA3 transition mode if the router provides one. Transition mode allows compatible devices to use different supported security modes; it is not the same as requiring WPA3 on every device.",
        "Avoid WEP, original WPA and WPA-TKIP. Do not select an open network for normal home use.",
        "Save the setting and reconnect your devices. Some older devices may need updated software or different network settings."
      ],
      "check": "Reopen the router settings and confirm the selected security mode. Test that your important devices reconnect successfully.",
      "caution": "Changing the security mode can disconnect older devices. WPA2 with AES/CCMP is not the same as WPA2 with TKIP. Router menus use different wording, so consult the manufacturer's explanation if the encryption option is unclear."
    },
    {
      "what": "Router firmware is the software that operates the router. It controls networking functions, security features and the administration interface. Manufacturers issue updates to correct faults and security vulnerabilities.",
      "why": "A router can remain exposed even when its Wi-Fi password is strong. If the manufacturer no longer supports the model, newly discovered weaknesses may never be fixed.",
      "how": [
        "Record the router's model, hardware revision and current firmware version. Similar model names can have different hardware revisions.",
        "Check the manufacturer's official support pages or your internet provider's instructions for that exact model.",
        "Look for firmware updates and the product's support status.",
        "If the router updates automatically, find out how its update status is reported, when it last updated successfully and which firmware version is currently installed.",
        "Use only the update method recommended for that router. Do not install firmware intended for a different model or hardware revision.",
        "If the router is no longer supported, investigate a supported replacement rather than assuming that old firmware is safe."
      ],
      "check": "Record the firmware version and the date you checked it. Confirm whether the router is supported and whether an update is available or has been installed. An enabled automatic-update setting alone does not prove that the latest update has been applied.",
      "caution": "An interrupted or incorrect firmware update can make a router unusable. Do not unplug it during an update. Avoid unofficial firmware unless you understand the technical and recovery implications."
    },
    {
      "what": "Wi-Fi Protected Setup (WPS) is a feature designed to make connecting devices easier. Depending on the router, it may use a push-button method or a PIN.",
      "why": "Some WPS implementations, particularly PIN-based arrangements, have had security weaknesses. Disabling WPS removes a connection method that many households do not need.",
      "how": [
        "Open the router's Wi-Fi or wireless security settings.",
        "Find WPS, Wi-Fi Protected Setup or a similarly named option.",
        "Check whether the router offers separate controls for push-button and PIN methods.",
        "If you do not need WPS, disable it using the router's documented procedure.",
        "Reconnect devices using the normal Wi-Fi network name and password."
      ],
      "check": "Reopen the settings and confirm that WPS is disabled. Check that your devices can still connect using the normal password.",
      "caution": "Some routers provide limited control over WPS or use different terminology. Do not assume a displayed WPS button means the feature is disabled. Consult the exact model's instructions."
    },
    {
      "what": "A connected-device list shows equipment that the router currently recognises or has recently assigned a network address. It may include device names, IP addresses, MAC addresses and connection types.",
      "why": "Reviewing the list helps you understand which equipment is using your network and may reveal a device you do not recognise. It is an inventory aid, not a definitive security test.",
      "how": [
        "Open the router's connected devices, client list or DHCP client list.",
        "Record the entries, including names, addresses and whether they are connected by Wi-Fi or cable.",
        "Compare the entries with your own computers, phones, televisions, printers and smart devices.",
        "Check devices while connecting or disconnecting one of your own items so you can see how the router reports it.",
        "Investigate uncertain entries using the device manufacturer's information or the device's own network settings.",
        "Only block or disconnect an entry when you have reasonable evidence that it is not a device you need."
      ],
      "check": "You should be able to explain the devices you recognise and identify which entries remain uncertain. Record unknown entries for further investigation rather than labelling them malicious.",
      "caution": "Device names can be blank, generic or misleading. Phones and computers may use private or randomised MAC addresses, causing the same device to appear under different addresses. An unfamiliar entry is not proof of intrusion."
    },
    {
      "what": "A guest Wi-Fi network is an additional wireless network intended for visitors or less-trusted devices. Some routers can prevent guest devices from reaching computers and equipment on the main home network.",
      "why": "Separating visitors from trusted devices can reduce unnecessary access to shared files, printers and local services. A separate network name alone does not guarantee separation.",
      "how": [
        "Check whether your router supports a guest network and read its instructions.",
        "Enable the guest network and give it a distinct network name.",
        "Set a strong password that is different from the main Wi-Fi password.",
        "Look for guest isolation, client isolation or an option preventing access to the local network.",
        "Enable the isolation option if available and appropriate for your needs.",
        "Connect a spare or guest device to the guest network.",
        "Test whether that device can access the router's normal administration page or trusted devices on your main network, using a harmless test such as checking access to a known shared device."
      ],
      "check": "Confirm that guest isolation is enabled in the router settings. Test access to a known trusted local device where possible, but remember that its own firewall may block the test. A failed connection alone does not prove that the guest network is isolated.",
      "caution": "Guest-network behaviour differs between routers. Some guest networks still allow access to local devices or other guest clients. Test the actual result rather than relying on the network name."
    },
    {
      "what": "Network separation places devices into different network areas so that not every device can communicate directly with every other device. Guest networks and VLANs are two possible methods.",
      "why": "Smart televisions, cameras and other internet-connected equipment may have different security and update capabilities from computers containing important personal information. Separation can limit what a compromised device can reach.",
      "how": [
        "List the smart devices you want to separate and identify what they need to communicate with.",
        "Check whether your router supports guest-network isolation or VLAN configuration.",
        "For a simple home setup, consider a guest or IoT network if the router provides one specifically for this purpose.",
        "For VLANs, understand that the router, switches and wireless access points may all need compatible configuration.",
        "Define which network areas may communicate and which should be blocked.",
        "Make one change at a time and test essential functions, such as a phone controlling a smart television or camera.",
        "Keep a record of the original settings and how to reverse the change."
      ],
      "check": "Test both the intended separation and the services that should continue to work. Confirm that a device on the less-trusted network cannot reach protected devices where isolation is intended.",
      "caution": "A different network name is not necessarily a separate security boundary. VLANs separate network traffic logically, but firewall rules must control which networks can communicate. Where appropriate, block access by default and allow only the specific connections required. Incorrect rules can disconnect equipment or expose protected devices. Do not copy advanced configurations without understanding them."
    },
    {
      "what": "Remote administration allows a router's management interface to be accessed from outside the home network. This is different from remotely using devices through a properly configured VPN.",
      "why": "An administration interface exposed to the internet gives attackers another route to attempt logins or exploit software weaknesses. Most households do not need direct internet access to router management.",
      "how": [
        "Open the router's administration or remote management settings.",
        "Look for remote administration, WAN management, web access from the internet or a similar option.",
        "If you do not have a clear need for it, disable access from the internet.",
        "Use local access from your home network for ordinary router maintenance.",
        "If remote access is genuinely necessary, investigate whether the router supports a properly secured VPN and follow its official setup guidance.",
        "Do not expose the administration interface directly through port forwarding as a shortcut."
      ],
      "check": "Confirm that internet-based router administration is disabled if you do not need it. Check that you can still access the router locally.",
      "caution": "Some provider-managed routers have limited settings. A VPN also needs secure configuration and maintenance. Disabling remote administration does not disable ordinary internet access for devices on your home network."
    },
    {
      "what": "Port forwarding directs incoming network connections on selected ports to a particular device inside your network. UPnP allows compatible applications and devices to request port mappings automatically.",
      "why": "Forwarded ports can make an internal service reachable from the internet. Unnecessary or forgotten rules can expose software that was never intended to be publicly accessible.",
      "how": [
        "Open the router's port forwarding, NAT or virtual server settings.",
        "Record each existing rule, including the internal device, protocol, port and stated purpose.",
        "Identify which application or service needs each rule. Check its official documentation.",
        "Remove a rule only when you understand that it is no longer needed.",
        "Find the UPnP setting and establish whether any of your applications depend on it.",
        "If you decide to disable UPnP, test games, communications and other services that may rely on automatic port mapping.",
        "Avoid creating new forwarding rules unless there is a clear requirement and you understand the exposure."
      ],
      "check": "Review the saved rules and confirm that each remaining entry has a known purpose and intended device. If the router displays active UPnP mappings separately, review those as well and investigate entries you cannot identify. Test any application affected by a change.",
      "caution": "Disabling UPnP can affect some applications. Removing a required rule can break a service, while leaving an unnecessary rule can expose it. Do not forward ports to unfamiliar devices or services."
    },
    {
      "what": "A router configuration backup is an exported copy of settings. It may include network names, Wi-Fi credentials, connection details, firewall rules and other sensitive information.",
      "why": "A backup can make recovery easier after a failed configuration change or router replacement. It is useful only if it can be restored to compatible equipment and is protected from unauthorised access.",
      "how": [
        "Check whether the router provides a configuration export or backup feature.",
        "Read the instructions and identify whether the exported file contains sensitive information.",
        "Save a backup after reviewing the router's security settings.",
        "Store the file somewhere protected, not in a public folder or an unencrypted location accessible to everyone.",
        "Record the router model, hardware revision and firmware version alongside the backup.",
        "Read the restoration instructions so you know what equipment and access are required."
      ],
      "check": "Confirm that the backup file exists, has a sensible date and is stored securely. Check the manufacturer's instructions for how it can be restored.",
      "caution": "A configuration file may contain credentials or other sensitive network details. Do not upload it to public websites or send it to strangers. A backup from one router model or firmware version may not work on another."
    },
    {
      "what": "The router's device list is usually the simplest starting point for discovering equipment on your local network. DHCP is the mechanism commonly used to assign local IP addresses to devices.",
      "why": "Starting with the router's own information helps beginners understand their network before installing specialist scanning software. It also provides context for interpreting later results.",
      "how": [
        "Sign in to your own router using its official instructions.",
        "Find the connected-device, DHCP-client or network-map page.",
        "Record device names, local IP addresses, MAC addresses and connection types where shown.",
        "Compare the entries with the devices you own.",
        "On a computer or phone, you can also inspect its own network settings to compare its assigned address with the router's entry.",
        "Note that sleeping devices may disappear from the active list or remain in a recent-device history."
      ],
      "check": "Identify your own computer and at least one other known device in the router list. Record any entries you cannot yet identify.",
      "caution": "The list may be incomplete or out of date. A device can use a private address, change its address or be displayed under a generic name. Do not block entries solely because you do not recognise the label."
    },
    {
      "what": "Device identification combines several clues, including device names, IP addresses, MAC addresses, manufacturer information and the times devices connect. A MAC address identifies a network interface at the local network level, but it is not always a permanent identifier.",
      "why": "Careful identification helps avoid disconnecting your own equipment or accusing a harmless device of being unauthorised. It also helps build a more accurate inventory.",
      "how": [
        "Start with an entry you do not recognise in the router's device list.",
        "Check whether its connection time matches a device you recently switched on.",
        "Inspect the network settings on your own phones, computers and smart devices for their current local address.",
        "Compare the addresses and connection types, remembering that private or randomised MAC addresses may change.",
        "If necessary, disconnect one of your own devices briefly and see whether the router entry changes.",
        "Keep uncertain entries marked as unknown until you have better evidence."
      ],
      "check": "You should have a reason for each device identification, such as a matching address or a controlled connect/disconnect test.",
      "caution": "MAC vendor lookups are clues, not proof of ownership. Addresses can be randomised or spoofed. Never treat an unfamiliar name or manufacturer as conclusive evidence of an attack."
    },
    {
      "what": "Nmap is a network discovery and security auditing tool. It can identify responding hosts and, when specifically requested, examine which network services appear to be listening on them.",
      "why": "It can help an authorised user understand which devices are visible and which services may be exposed. A network scan does not automatically identify malware or prove that a device is secure.",
      "how": [
        "Install Nmap only from its official project source or your operating system's trusted software repository.",
        "Before scanning, establish the local network range from your router or computer's network settings.",
        "For a basic discovery exercise, use Nmap's host-discovery option on a network you own or are explicitly authorised to assess.",
        "For example, after identifying your actual local subnet, a basic command has this form: nmap -sn 192.168.1.0/24. Replace the example range with your own confirmed network range.",
        "Review which hosts respond and compare them with your router's device list.",
        "Only move on to service detection for a specific device when you have permission and understand what the scan tests."
      ],
      "check": "Compare the discovery results with known devices and record differences. Devices may not respond to discovery probes even when connected because firewalls or other network settings can suppress responses. Nmap's -sn option performs host discovery without a port scan; it is not a complete security assessment.",
      "caution": "Only scan networks and devices you own or have explicit permission to assess. Do not scan public networks, workplaces or neighbours' equipment. Avoid aggressive scan options and vulnerability scripts as a beginner. Results can be incomplete or misleading."
    },
    {
      "what": "WiFiman, Nmap, Wireshark, Pi-hole and NextDNS have different roles. WiFiman provides network and Wi-Fi information; Nmap discovers hosts and services; Wireshark analyses captured network traffic; Pi-hole and NextDNS offer DNS filtering.",
      "why": "Choosing a tool based on its actual function avoids installing software that does not solve the problem. None of these tools automatically secures a network or replaces sound router configuration.",
      "how": [
        "Write down the question you want to answer before selecting a tool.",
        "For a basic view of Wi-Fi or connected devices, investigate the features and platform support of WiFiman.",
        "For authorised host and service discovery, investigate Nmap.",
        "For learning how network traffic works, investigate Wireshark and begin with sample captures or your own test traffic. HTTPS normally protects the contents of web communications, but some connection metadata, such as IP addresses, timing and traffic volumes, may remain visible. Packet capture may require elevated permissions, depending on the operating system and configuration.",
        "For blocking selected domains through DNS, compare Pi-hole and NextDNS, including their hosting and privacy models.",
        "Read the official documentation and understand what information each tool collects or can reveal before using it."
      ],
      "check": "Be able to explain the purpose of the selected tool, the information it can provide and what it cannot establish.",
      "caution": "Network analysis tools can expose private addresses, browsing-related metadata or other sensitive information. DNS filtering is not the same as antivirus or a firewall. A tool's presence does not prove that protection is working."
    },
    {
      "what": "A trustworthy tool should have an identifiable publisher, a genuine download source, clear licensing, supported platforms and understandable permissions. Different tools also have different privacy implications.",
      "why": "Fake downloads, abandoned software and excessive permissions can create the very security problems that a tool is intended to help investigate.",
      "how": [
        "Find the tool through its official project website or a trusted operating-system repository.",
        "Check the publisher, supported operating systems, release history and licence.",
        "Read what permissions or elevated privileges the tool needs and why.",
        "Check whether it sends diagnostic data, stores captures or uses an external account or service.",
        "Read the official installation and removal instructions before installing it.",
        "For Wireshark, understand that packet captures may contain sensitive data. Store captures privately and delete them when no longer needed."
      ],
      "check": "Record the tool name, publisher, source, version and purpose. Confirm that the installed version matches the genuine project or repository release.",
      "caution": "Do not install a tool simply because a search result or video recommends it. Avoid repackaged installers and unexplained scripts. Capturing other people's traffic without permission can violate privacy and law."
    },
    {
      "what": "A network configuration record documents the router and the important settings that control the network. It is a reference for maintenance and recovery, not a list of passwords to leave exposed.",
      "why": "Without a record, it can be difficult to distinguish a deliberate setting from an accidental change or remember how a working network was configured.",
      "how": [
        "Record the router manufacturer, exact model and hardware revision.",
        "Record the firmware version and the date you checked manufacturer support.",
        "Note the Wi-Fi security mode, guest-network status and whether remote administration is disabled.",
        "Record important network separation and port-forwarding decisions without exposing secrets.",
        "Store administrator credentials and exported configuration files separately in a protected location.",
        "Update the record after significant changes."
      ],
      "check": "Confirm that the record matches the current router settings and that sensitive credentials are not written into an ordinary unprotected document.",
      "caution": "Network records can reveal useful information to an attacker. Protect them like other sensitive household information and do not publish router configuration screenshots."
    },
    {
      "what": "Router recovery means knowing how to regain access and restore a working configuration after a mistake, failure or replacement. A factory reset usually removes customised settings.",
      "why": "A poorly planned change can disconnect devices or interrupt internet access. Recovery planning prevents a small configuration mistake from becoming a prolonged outage.",
      "how": [
        "Keep the router's official manual and internet provider's connection instructions available.",
        "Know how to connect to the router locally and how to access its administration interface.",
        "Keep a protected configuration backup if the router supports one.",
        "Before changing a setting, record its previous value and make one change at a time.",
        "After each change, test internet access and the devices or services that depend on it.",
        "If access is lost, follow the manufacturer's documented recovery procedure. Understand the consequences before using a factory reset.",
        "Depending on the provider, router and broadband service, recovery may require broadband login details, connection settings such as VLAN configuration, or telephone and VoIP settings. Ask your provider which details or settings apply and how to restore them. Some provider-supplied routers may retrieve their settings automatically, but do not assume this."
      ],
      "check": "Confirm that you know how to reconnect to the router, where the backup is stored and how to contact your provider. Record any recovery limitations.",
      "caution": "A factory reset may remove Wi-Fi names, passwords, provider settings and custom firewall rules. Do not reset a router casually or assume a saved configuration can be restored to different hardware."
    }
  ],
  "identity": [
    {
      "what": "An account inventory is a private record of the online services that hold information about you. Important accounts include your main email, banking, mobile provider, government services, shopping, cloud storage and social media.",
      "why": "Some accounts control access to others. An email account may receive password-reset links, while a mobile account may control the telephone number used for verification. Losing control of one important account can therefore affect several others.",
      "how": [
        "Start with the accounts you use most often and those that contain financial, identity or private information.",
        "Record the service name, the genuine website or application, the recovery method and whether strong authentication is enabled.",
        "Mark accounts that can reset or recover other accounts. Give particular attention to your main email and mobile-provider account.",
        "Do not put passwords, full payment details, identity-document numbers or recovery codes in an ordinary spreadsheet or unprotected note.",
        "Include old accounts that may still contain personal information. Close an account only after checking whether it is needed for purchases, records or recovery."
      ],
      "check": "You have a private inventory of important accounts, know which accounts control recovery and have identified any important accounts whose security settings remain unchecked.",
      "caution": "An inventory itself contains sensitive information. Store it in a protected location and do not share it with someone who contacts you unexpectedly."
    },
    {
      "what": "Account recovery settings are the alternative email addresses, telephone numbers, passkeys, security keys, recovery codes and trusted devices that a service can use to confirm your identity or restore access.",
      "why": "A strong password is not enough if an attacker can change the recovery email, intercept a recovery message or use an old telephone number. Outdated recovery details can also lock the genuine owner out.",
      "how": [
        "Open the service by typing its known address or using its genuine application. Do not follow a recovery link in an unexpected message.",
        "Find the security, sign-in or account-recovery section.",
        "Check each recovery email address and telephone number. Remove details you no longer control, but make sure a working recovery method remains.",
        "Review passkeys, security keys, trusted devices and recovery codes. Remove only devices or methods you can identify as obsolete or unauthorised.",
        "Where supported, add a second independent recovery method and store any recovery codes securely away from the device they protect.",
        "If changing recovery details triggers a confirmation process, follow the service's official instructions and check that the new method works."
      ],
      "check": "The recovery details are current, belong to you and can be accessed. You know where recovery codes are stored and how to use the provider's official recovery procedure.",
      "caution": "Do not remove your only working recovery method before adding and testing another. Never give a recovery code or one-time login code to a caller or message sender."
    },
    {
      "what": "Your digital footprint is the information about you that can be found through websites, social networks, public posts, directories, old accounts and information shared by other people. Some information is deliberately published; other information is collected or exposed indirectly.",
      "why": "Information such as your full date of birth, address, family relationships, workplace or travel plans can help criminals construct convincing impersonation attempts. Removing unnecessary public information reduces exposure, although it cannot erase every copy already collected.",
      "how": [
        "Search for your name and common variations using a search engine. Review results without entering sensitive information into unfamiliar services.",
        "Check public social-media profile fields, old posts, photographs, public contact details and information visible to people who are not your approved contacts.",
        "Change unnecessary profile details to private or remove them. Review audience settings for older posts as well as new ones.",
        "Review old accounts and close those you no longer need through the service's genuine account settings.",
        "Where a website publishes personal information, use its official removal or privacy-request procedure. Search-engine removal does not necessarily remove the original information.",
        "Avoid publishing real-time travel details, security answers, identity documents or unnecessary information about family members."
      ],
      "check": "You have reviewed the main places where your information is publicly visible, changed unnecessary exposure and recorded removal requests that remain unresolved.",
      "caution": "Do not pay an unfamiliar data-removal company or give it identity documents without checking its identity, terms and privacy practices. Public information may have been copied elsewhere and cannot always be removed."
    },
    {
      "what": "Social engineering is the manipulation of people into revealing information, transferring money, installing software or granting access. Impersonation is a common method: a criminal may pretend to be a bank, government department, delivery company, employer, relative or technical support worker.",
      "why": "A convincing message can exploit urgency, fear, authority or familiarity. Caller ID, email display names and logos can be imitated, so appearance alone does not prove who is contacting you.",
      "how": [
        "Treat unexpected requests for money, passwords, one-time codes, remote access or identity documents as unverified.",
        "Pause when a message claims that an account will be closed, a payment is urgent or a relative is in immediate trouble.",
        "Do not use telephone numbers, links or payment details supplied in the suspicious contact.",
        "End the conversation and contact the organisation using a number on a genuine bank card, a previously verified document or its official website.",
        "For a request apparently from a relative or colleague, verify it through a separate known contact method.",
        "Report suspicious messages using the reporting facility provided by the genuine service or your telephone provider."
      ],
      "check": "You can explain how to verify an unexpected request independently and have identified the reporting facility for suspicious messages on the services you use.",
      "caution": "A genuine organisation may contact customers, but you should not rely on the incoming contact to prove its identity. Never install remote-access software because an unsolicited caller tells you to."
    },
    {
      "what": "A mobile telephone account controls services associated with your number and SIM or eSIM. A SIM-swap or number-transfer fraud occurs when someone improperly takes control of a number, potentially receiving calls and text messages intended for you.",
      "why": "If a service uses text messages for password recovery or login verification, control of your number may help an attacker interfere with those accounts. A sudden loss of mobile service can have innocent causes, but unexplained loss should be checked promptly.",
      "how": [
        "Sign in to your mobile provider through its genuine website or application and review the account contact details.",
        "Ask the provider what protections it offers against unauthorised SIM replacement, number transfer and account changes.",
        "Set a strong, unique password for the mobile-provider account and enable its strongest suitable authentication.",
        "Use an account PIN or additional verification if the provider offers it. Do not reuse your telephone voicemail PIN as an account password.",
        "Where important services support passkeys or authenticator-based methods, consider reducing reliance on text-message codes.",
        "If your number unexpectedly stops working, contact your provider promptly using another telephone or its verified support channel.",
        "If you suspect an unauthorised SIM or number transfer, contact your provider immediately from another telephone or its verified support channel. Tell it you suspect SIM-swap fraud and ask it to secure the account and explain how to restore control of your number.",
        "Secure important accounts, starting with your email account. From a trusted device, change passwords for affected accounts, review recovery details and sign-in sessions, and remove access you cannot recognise.",
        "Contact your bank or payment provider if financial accounts or transactions may be at risk. Report suspected fraud through the official reporting service for your UK nation."
      ],
      "check": "You know how your provider verifies SIM or number-transfer requests, have secured the provider account and know how to report an unexplained loss of service.",
      "caution": "A loss of signal does not prove a SIM-swap attack; network faults and device problems can cause similar symptoms. Verify the cause with the provider before making account changes."
    },
    {
      "what": "Financial account safeguards include transaction notifications, account access controls, payment-card protections and the contact details a bank or payment provider uses to reach you.",
      "why": "Prompt notification can help you recognise unfamiliar activity. Accurate contact details also help a provider reach you about suspicious transactions or account restrictions.",
      "how": [
        "Open your bank or payment provider's genuine application or website, rather than following an unexpected message.",
        "Review telephone numbers, email addresses and other contact details held by the provider.",
        "Find transaction alerts and security notifications. Enable useful alerts where available and understand whether they cover card payments, transfers or account changes.",
        "Review recent transactions and report anything you do not recognise using the provider's official process.",
        "Ask your provider what additional account safeguards are available, including controls for new payees, payment limits or card use.",
        "If you are concerned about identity misuse, obtain guidance from the relevant UK official service and consider checking your credit reports through recognised credit reference agencies."
      ],
      "check": "Your contact details are current, useful transaction alerts are enabled where available and you know the official route for reporting an unfamiliar transaction.",
      "caution": "An alert is not a guarantee that fraud will be prevented. Do not assume a transaction is genuine because a message appears to come from your bank; verify it inside the genuine banking service."
    },
    {
      "what": "A data breach occurs when information held by an organisation is accessed, disclosed, altered or lost without proper authorisation. A breach may expose contact details, passwords, identity information or other records, depending on the incident.",
      "why": "Exposed information can be used for targeted phishing, password attacks or impersonation. Reused passwords create additional risk because a password exposed by one service may be tried on other services.",
      "how": [
        "If a service reports a breach, go to its genuine website independently and read what information the organisation says was affected.",
        "Establish whether passwords, payment details, identity information or only less sensitive contact information were involved.",
        "Change the affected password and any other account password where the same or a similar password was reused.",
        "Review active sessions, trusted devices, connected applications and account-recovery details. End access you cannot recognise or justify.",
        "Enable stronger authentication if available and monitor important accounts for unusual activity.",
        "Be alert for follow-up messages that use details from the breach to make a fraudulent request appear convincing."
      ],
      "check": "You know what information the organisation says was exposed, have changed affected or reused passwords, reviewed account access and recorded any remaining actions.",
      "caution": "A breach notification does not automatically mean someone has used your identity. Do not follow links in unsolicited breach warnings or pay someone who claims they can remove your information from a breach."
    },
    {
      "what": "Identity misuse includes using another person's personal information to impersonate them, access services, attempt financial activity or create accounts in their name. Warning signs can include unfamiliar account-opening correspondence, unexpected password resets, unexplained bills or financial activity.",
      "why": "Early reporting gives the affected organisation an opportunity to investigate, restrict access and explain what evidence is needed. Delayed action can make it harder to establish what happened.",
      "how": [
        "Record what you noticed, when it occurred, which organisation was involved and any reference numbers. Preserve relevant messages and correspondence.",
        "Contact the organisation through a verified official channel. Explain that you suspect identity misuse and ask it to secure the affected account or application.",
        "Contact your bank or payment provider immediately if financial accounts or transactions may be affected.",
        "Check important email, mobile-provider and financial accounts for unfamiliar recovery changes, sessions or transactions.",
        "In England, Wales and Northern Ireland, report fraud and cyber crime through Report Fraud at reportfraud.police.uk. Report Fraud has replaced Action Fraud.",
        "In Scotland, report fraud and cyber crime directly to Police Scotland on 101. Do not use Report Fraud for Scottish incidents.",
        "If a crime is in progress or someone is in immediate danger, call 999. For a non-emergency police matter, use 101.",
        "If identity documents may have been lost or misused, contact the issuing organisation through its official channel and follow its advice.",
        "Keep a dated record of reports, advice, reference numbers and actions still outstanding."
      ],
      "check": "You have a written incident record, have contacted the relevant organisations through genuine channels and know which official reporting route applies to the suspected misuse.",
      "caution": "Do not assume every unfamiliar letter or account message proves identity fraud. Verify it with the named organisation independently. Do not send identity documents to an unsolicited helper or a website you have not verified."
    }
  ],
  "assessment": [
    {
      "what": "The scope of a security assessment defines exactly which device, account, application or network is being reviewed, what questions the review will answer and what is outside its boundaries.",
      "why": "A review without a clear scope can become an unsafe collection of random scans and settings changes. Defining the target prevents accidental examination of other people's systems and makes the results meaningful.",
      "how": [
        "Choose one device or network that you own or are explicitly authorised to assess.",
        "Record the device type, operating system, version, owner and purpose. For a network, identify the router and the local network you are responsible for.",
        "Write down the questions you want to answer, such as whether updates are current, encryption is enabled or backups can be restored.",
        "Decide which checks are safe to perform yourself and which require a qualified technician or system administrator.",
        "Set boundaries: do not access other people's accounts, intercept traffic or scan systems beyond the agreed scope.",
        "Record the date and any limitations, such as settings you cannot access or equipment you cannot identify.",
        "List the hardware, operating systems, applications and accounts included in the assessment. Record device models and software versions where available."
      ],
      "check": "The assessment has a defined target, permission, purpose and list of checks. You can identify what is deliberately outside its scope.",
      "caution": "A home Wi-Fi connection does not give you permission to examine every device or service reachable through it. Ownership and explicit authorisation matter."
    },
    {
      "what": "Operating-system support is the period during which the publisher provides security fixes and other maintenance for a particular version. An installed update level and the device's support status are related but different questions.",
      "why": "A device can report that it is fully updated while still running an operating system that no longer receives security fixes. Unsupported systems may accumulate weaknesses that cannot be corrected through ordinary updates.",
      "how": [
        "Find the operating system name, edition and version in its built-in About or System Information page.",
        "Check the publisher's official support lifecycle information for that exact version and edition.",
        "Open the built-in update facility and check for pending security updates.",
        "Record the date of the last successful update and any error messages.",
        "If the operating system is unsupported, plan a supported upgrade, a suitable replacement or a reduction in how the device is used.",
        "Before a major upgrade, check application compatibility and make a separate backup of important data."
      ],
      "check": "You have recorded the exact operating-system version, checked its support status using the publisher's information and confirmed whether updates are pending.",
      "caution": "Do not rely on a search-result snippet or an old article for support dates. Confirm the exact edition and version on the publisher's current official documentation."
    },
    {
      "what": "An account and privilege review checks who can sign in to a device and what each account is allowed to do. An administrator account can make system-wide changes, while a standard user account normally has more limited permissions.",
      "why": "Unnecessary administrator access increases the potential impact of mistakes or compromised applications. Forgotten accounts and old remote-access methods can also leave access available when it is no longer required.",
      "how": [
        "Open the operating system's user or account settings and review the accounts listed.",
        "Identify which accounts are administrator accounts and which are standard users.",
        "Confirm that each account belongs to a known person or has a documented system purpose.",
        "Use a standard account for everyday activity where practical, keeping administrator access for tasks that genuinely require it.",
        "Review guest accounts and remote sign-in options. Disable access only when you understand who or what depends on it.",
        "Remove an obsolete account only after confirming ownership, required files and recovery implications. Back up any data that must be retained."
      ],
      "check": "You can identify the known users, administrator accounts and any unexplained access. Unresolved accounts are recorded for investigation rather than deleted blindly.",
      "caution": "Do not disable built-in system accounts or remove another person's account without understanding its purpose and obtaining the necessary permission. You could make the device unusable or lose data."
    },
    {
      "what": "A security-control review checks the actual state of protections such as the firewall, malware protection, storage encryption and automatic screen locking. These controls address different risks and should not be treated as interchangeable.",
      "why": "Installing a security application does not prove that every protection is enabled or working. A firewall controls network connections, malware protection looks for malicious software and encryption protects stored data against certain forms of unauthorised access.",
      "how": [
        "Use the operating system's built-in security or settings interface to check firewall status.",
        "Check the installed malware-protection facility for its current status, update state and recent warnings.",
        "Find the device-encryption or disk-encryption setting and establish whether the main storage is encrypted.",
        "Check automatic screen locking and the sign-in requirement after the device has been idle.",
        "If encryption is enabled, establish where the recovery key is stored and whether it can be retrieved independently of the device.",
        "Record the exact evidence shown by the system. If a setting is unavailable or unclear, mark it unknown and seek reliable documentation."
      ],
      "check": "You have recorded the observed status of the firewall, malware protection, storage encryption and screen locking, including any controls that you could not verify.",
      "caution": "Do not enable or disable unfamiliar security controls merely to make the assessment look complete. Encryption changes can create a risk of data loss if recovery keys are unavailable."
    },
    {
      "what": "Application permissions determine which parts of a device an application can access, such as files, camera, microphone, location, contacts or background activity. Browser extensions can also receive access to websites and browsing information.",
      "why": "An application with more access than it needs can expose information if it is misused or compromised. Unnecessary permissions increase the amount of data and functionality an application can reach.",
      "how": [
        "Open the operating system's privacy or application-permissions settings.",
        "Review permissions for applications that can access the camera, microphone, location, contacts or sensitive files.",
        "Compare each permission with the application's actual purpose. An application may need a permission only while a particular feature is being used.",
        "Remove permissions that are clearly unnecessary, then test the application to confirm that required functions still work.",
        "Review browser extensions and their requested access to websites. Remove extensions that are no longer needed or whose publisher and purpose you cannot establish.",
        "Record applications whose permissions are unclear and investigate them through the publisher's genuine documentation.",
        "Check whether important applications, browsers and extensions are supported and receiving updates. Use genuine update facilities or the operating system software manager.",
        "Record failed updates and unsupported applications for action. Remove unnecessary software only through its normal uninstaller after confirming it is not needed."
      ],
      "check": "You have reviewed the most sensitive application permissions and browser extensions, changed clearly unnecessary access and confirmed that essential functions still work.",
      "caution": "Some permissions are necessary for legitimate features. Do not revoke system or accessibility permissions without understanding their purpose, especially where another person relies on the device."
    },
    {
      "what": "A network assessment reviews the security of the router, Wi-Fi settings, connected-device list and relevant network services. It begins with the equipment and settings you administer, not with aggressive scanning.",
      "why": "A weak router password, obsolete Wi-Fi encryption, unsupported firmware or unnecessary remote access can expose the home network. An unfamiliar device entry may also be a legitimate phone, television or device using a private or randomised network address.",
      "how": [
        "Identify the router model and consult its official instructions or the internet provider's guidance.",
        "Review the router administrator password, Wi-Fi encryption mode, firmware support and remote-management settings.",
        "Look at the router's connected-device list and compare entries with devices you own. Check device names and connection details where available.",
        "Do not assume an unfamiliar name is an intruder. Private or randomised MAC addresses and generic manufacturer names can make legitimate devices difficult to recognise.",
        "If a network discovery tool is needed, choose a reputable tool, read its documentation and use it only on a network you own or have explicit permission to assess.",
        "Record settings and unresolved devices. Avoid changing router configuration until you understand the effect and have a recovery route."
      ],
      "check": "You have reviewed the router's main security settings, compared connected devices with known equipment and recorded any entries or settings that need further investigation.",
      "caution": "A device list is not a definitive intrusion detector. Do not scan networks outside your authority or run intrusive vulnerability tests on a home router as a beginner."
    },
    {
      "what": "A backup assessment checks whether important information is copied to a separate location and whether it can actually be restored. The existence of a backup file or a successful backup notification is not proof that recovery will work.",
      "why": "Hardware failure, accidental deletion, theft, ransomware or a damaged account can make the original data unavailable. A backup connected permanently to the main device may also be affected by the same incident.",
      "how": [
        "Identify the files and information that would be difficult or impossible to replace.",
        "Record where each backup is stored and whether it is separate from the device being protected.",
        "Check when the last backup completed and whether the backup software reported any errors.",
        "Consider whether the backup is protected against unauthorised access and whether ransomware on the main device could also alter or delete it.",
        "Choose a small, non-critical sample file and restore it to a separate test folder rather than overwriting the original.",
        "Open the restored file and confirm that it is usable. Record the date, result and any limitations of the test.",
        "Make sure encryption recovery keys and backup passwords are stored separately and can be retrieved when needed."
      ],
      "check": "You know where the backups are stored, when they last completed and whether a sample restoration succeeded. Any untested backup is clearly marked unverified.",
      "caution": "Never test restoration by overwriting your only original copy. Do not connect backup media to a device suspected of malware infection until it has been assessed."
    },
    {
      "what": "An assessment report turns observations into decisions. It records what was checked, the evidence found, the result, the risk and the action needed. A useful report distinguishes confirmed problems from items that remain unknown.",
      "why": "A single pass score can hide serious gaps and give false confidence. Clear evidence allows you to prioritise problems, track improvements and explain what has not been examined.",
      "how": [
        "Create a private report with the device or network assessed, its operating-system version and the date of the review.",
        "For each check, record the item, the evidence observed and one of four results: confirmed, needs attention, not checked or not applicable.",
        "Describe the risk in plain language and state what action would reduce it.",
        "Prioritise issues that could cause serious loss or unauthorised access, such as unsupported systems, compromised important accounts or missing recoverable backups.",
        "Assign a realistic next action and review date. Seek qualified help where a change could affect important data or services.",
        "Keep previous reports so you can compare changes. Protect the report because it may reveal device names, software versions and network details."
      ],
      "check": "The report contains dated evidence, clear results, unresolved questions and prioritised actions. Unknown items have not been incorrectly marked as passed.",
      "caution": "A completed report is evidence that a review took place, not certification that the system is secure. Do not publish detailed system or network reports publicly."
    },
    {
      "what": "A security assessment is a snapshot of a system at a particular time. Devices, software, accounts and threats change, so important checks need to be repeated.",
      "why": "A result that was accurate months ago may no longer describe the current system. Updates, new applications, router changes, new accounts and security incidents can all alter the risks.",
      "how": [
        "Choose a sensible review interval for the importance and use of the device or network.",
        "Repeat relevant checks after major operating-system updates, significant software or router changes, new equipment or suspected security incidents.",
        "Compare new evidence with the previous assessment and record what has changed.",
        "Recheck unresolved problems rather than assuming an old warning has disappeared.",
        "Update the inventory, findings and planned actions. Record the date and any checks that could not be completed.",
        "Keep previous reports securely so you can track progress and identify recurring problems."
      ],
      "check": "You have a dated follow-up assessment, compared it with the previous record and identified new, resolved and outstanding issues.",
      "caution": "Repeating an assessment does not guarantee that every weakness will be found. Do not treat an old report as proof of current security."
    }
  ],


  incident: [
    {
      "what": "Incident response begins by recognising that something may have gone wrong. Warning signs include unexpected account activity, unfamiliar password-reset messages, missing files, unusual device behaviour, unexpected financial transactions or reports that an account has sent messages you did not write.",
      "why": "Early recognition can limit further access and financial loss. However, an alert is not automatically proof of an attack: genuine provider messages, technical faults and scams can look similar.",
      "how": [
        "Consider what happened and which account, device or information may be affected.",
        "Do not click links, open attachments or call telephone numbers supplied in an unexpected warning.",
        "Check the situation through the service's genuine application or a known official website address.",
        "Record the date, time, affected service, device and exact warning or behaviour.",
        "Preserve relevant messages, screenshots and reference numbers where safe. Keep original messages rather than forwarding suspicious attachments.",
        "If there is immediate danger, significant financial loss or a serious threat, contact the appropriate emergency or specialist service."
      ],
      "check": "You have identified the suspected incident, recorded the available facts and separated confirmed observations from assumptions.",
      "caution": "Do not investigate by replying to suspicious messages or using contact details contained in them. Avoid accusing a person or organisation without evidence."
    },
    {
      "what": "A trusted device is one that you have reasonable grounds to believe is not compromised. It may be another computer or phone that is updated, protected and not showing suspicious behaviour.",
      "why": "Changing passwords on a compromised device can expose the new credentials to the same attacker. Account recovery should be carried out through a separate device where possible.",
      "how": [
        "Choose a separate device that you control and that is not showing signs of compromise.",
        "Update that device and use its normal security protection before accessing important accounts.",
        "Open the provider's genuine application or type its known official address yourself.",
        "Use the provider's official recovery process if you cannot sign in.",
        "Change the affected password to a unique password that is not used elsewhere.",
        "Enable strong multi-factor authentication where available and check that recovery details belong to you.",
        "If no device can reasonably be trusted, seek assistance from the provider or a qualified technician before entering further credentials."
      ],
      "check": "You have recovered or secured the affected account using a separate device and confirmed that its recovery details are correct.",
      "caution": "A device that merely appears normal is not guaranteed to be clean. Do not use a suspected infected device to change passwords or access banking."
    },
    {
      "what": "Account sessions are the devices and applications currently signed in to a service. Connected applications, app passwords, forwarding rules and recovery methods can provide additional routes into an account.",
      "why": "Changing a password may not automatically terminate every existing session or remove every form of unauthorised access. Attackers may also establish forwarding rules or add another recovery method.",
      "how": [
        "Use a trusted device to open the account's genuine security or privacy settings.",
        "Review signed-in devices, active sessions and recent sign-in activity.",
        "Sign out sessions you cannot identify or no longer need, using the provider's controls.",
        "Review connected applications, app passwords and third-party access grants. Revoke access that is unfamiliar or no longer justified.",
        "Check email forwarding, inbox rules, recovery addresses, telephone numbers and authentication methods.",
        "Check that your own devices and recovery methods remain available before removing anything.",
        "After securing the account, review activity again for changes you did not make."
      ],
      "check": "Unrecognised sessions and unjustified access grants have been removed, and account recovery and forwarding settings are under your control.",
      "caution": "Device names and locations in sign-in histories can be inaccurate. Do not remove a legitimate recovery method without first establishing a replacement."
    },
    {
      "what": "Financial account protection means contacting the bank, card issuer or payment provider through a genuine channel when payment details, banking access or financial information may have been exposed.",
      "why": "Unauthorised payments and account changes can continue while a person investigates the cause. Prompt contact gives the provider an opportunity to apply its own protective procedures.",
      "how": [
        "Use the telephone number printed on your bank card or the provider's genuine official website or application.",
        "Explain what happened, when you noticed it and which account or payment method may be affected.",
        "Identify any transactions, payees, cards or account changes you do not recognise.",
        "Follow the provider's instructions about freezing cards, blocking payments, changing access or replacing compromised details.",
        "Ask whether any further action is needed to protect linked accounts or recurring payments.",
        "Record the date, time, person or department contacted and any case reference.",
        "Continue monitoring statements and alerts for further activity."
      ],
      "check": "The relevant provider has been contacted through a genuine channel and you have recorded its instructions and any reference number.",
      "caution": "Never disclose a full password, PIN or one-time authentication code to an unsolicited caller. Do not delay reporting a suspected unauthorised transaction while trying to establish how it happened."
    },
    {
      "what": "Isolation means temporarily disconnecting a suspected compromised device from networks so that it has less opportunity to communicate with other systems or remote services.",
      "why": "A compromised device may send information, receive further instructions or affect shared resources. Disconnecting it can reduce some risks while the situation is assessed.",
      "how": [
        "If safe to do so, disconnect Wi-Fi using the device's normal network control.",
        "Unplug its Ethernet network cable if one is connected.",
        "Do not connect backup drives, USB storage or other devices to the suspected computer.",
        "Do not use it to access email, banking, password managers or other important accounts.",
        "Record what you observed and what isolation action you took.",
        "If the device belongs to an employer or organisation, follow its incident procedure and contact its IT or security team.",
        "Seek qualified assistance if the device contains important information or the signs suggest serious compromise."
      ],
      "check": "The suspected device is disconnected from ordinary network access and is not being used to access sensitive accounts.",
      "caution": "Disconnecting a device does not remove malware. Do not automatically power off, wipe or reset it: these actions may destroy evidence or complicate recovery. If an organisation's incident-response team is responsible, follow its instructions. If there is immediate danger to people or critical services, prioritise safety and contact emergency services."
    },
    {
      "what": "Digital evidence includes original messages, account alerts, transaction records, file timestamps, screenshots and other information that may help establish what happened. Evidence can be lost through deletion, resets or poorly chosen cleanup actions.",
      "why": "A reliable record can help providers, technicians, insurers or investigators understand the incident. Destructive changes made too early can remove useful information or make recovery harder.",
      "how": [
        "Write a simple timeline of what you noticed and the actions taken.",
        "Keep relevant original emails and messages where safe; do not open suspicious attachments to preserve them.",
        "Save screenshots of relevant warnings and account activity without exposing private information unnecessarily.",
        "Record transaction references, provider case numbers and important contact details.",
        "Avoid wiping, reinstalling or factory-resetting a device until the need to preserve information has been considered.",
        "Do not run random cleanup scripts or tools recommended by unsolicited helpers.",
        "For work devices, serious crime, major financial loss or complex incidents, ask the responsible organisation or an appropriate specialist how evidence should be preserved."
      ],
      "check": "You have a dated record of observations and actions, with relevant original evidence retained safely where practical.",
      "caution": "Do not collect or copy information from systems you do not own or have permission to examine. Evidence files may contain private information; store them securely."
    },
    {
      "what": "A known-safe recovery state is a device or system rebuilt or restored using trusted installation sources, official recovery procedures and backups believed to pre-date the incident.",
      "why": "Restoring compromised files or applications can reintroduce the original problem. A rushed reset may also destroy information or leave a device unusable if encryption keys and recovery details are missing.",
      "how": [
        "Establish what was affected and whether specialist advice is needed before wiping or reinstalling.",
        "Identify the official operating-system recovery or installation procedure for the device.",
        "Confirm that required licences, account credentials, encryption recovery keys and installation media are available.",
        "Identify backups that were created before the suspected incident and consider whether they could also have been exposed.",
        "Reinstall or reset only when the recovery plan is understood and important data has been considered.",
        "Install system updates and security protection before restoring ordinary use.",
        "Restore selected files from a suitable backup and check them before returning them to their normal locations.",
        "Change important credentials from a trusted device and verify that account sessions and recovery settings are secure."
      ],
      "check": "The recovery source is trusted, important recovery information is available and restored data has been checked before normal use resumes.",
      "caution": "A factory reset is not proof that every compromise has been removed, particularly where firmware, other devices or online accounts may also be affected. Never overwrite the only copy of important data."
    },
    {
      "what": "Credential reuse means using the same password or secret for more than one account. When one service is compromised, reused credentials may allow attempts against other services.",
      "why": "An incident involving one account can therefore affect accounts that were not directly breached. Email, mobile-provider and password-manager accounts are especially important because they may control recovery for other services.",
      "how": [
        "Make a list of important accounts that used the affected password or a similar password.",
        "Start with email, password management, banking, mobile-provider and other accounts that control recovery.",
        "Use a trusted device and each provider's genuine website or application.",
        "Give every affected account a separate, strong password.",
        "Enable multi-factor authentication and review recovery details where available.",
        "Check sign-in activity and connected applications on other important accounts.",
        "If fraudulent messages were sent from your account, warn affected contacts through a separate trusted communication channel."
      ],
      "check": "You have identified and changed reused credentials on important accounts and checked other services for suspicious access.",
      "caution": "Do not send a list of passwords or account details to anyone offering unsolicited help. A password manager can help create unique credentials, but its own account and recovery arrangements must also be protected."
    },
    {
      "what": "Incident reporting means notifying the organisations that can take relevant action, such as an account provider, bank, employer, mobile operator or official reporting service. A recovery record documents the actions taken and what remains unresolved.",
      "why": "Different organisations control different parts of an incident. A bank may stop payments, a provider may secure an account, and an employer may need to protect its wider systems. A clear record prevents important actions from being forgotten.",
      "how": [
        "Identify which providers, organisations or people are directly affected.",
        "Contact each through a genuine website, application, card number or previously verified contact route.",
        "Give a factual account of what happened, the dates involved and the actions already taken.",
        "For suspected fraud or cybercrime in England, Wales or Northern Ireland, use Report Fraud at reportfraud.police.uk. In Scotland, contact Police Scotland on 101. In an emergency, call 999. For other incidents, follow the relevant provider, employer or official service's reporting process.",
        "Keep case references, dates, instructions and copies of relevant correspondence.",
        "Record which accounts and devices have been secured, which backups have been checked and which questions remain unresolved.",
        "Review the cause and consider practical changes that could reduce the chance or impact of a similar incident."
      ],
      "check": "Relevant organisations have been contacted, reporting routes have been considered and a dated recovery record identifies completed and outstanding actions.",
      "caution": "Reporting arrangements vary by incident type and UK nation. A report or reference number does not itself mean that an account, device or financial loss has been resolved."
    }
  ],
  advanced: [
    {
      "what": "Threat modelling is a structured way to identify what needs protecting, who or what might threaten it, how an incident could occur and what the consequences would be. Assets include information, accounts, devices, services and the ability to recover them.",
      "why": "Security resources are limited. Identifying realistic threats and their potential impact helps prioritise controls instead of installing tools without a clear purpose.",
      "how": [
        "List the information, devices, accounts and services that matter.",
        "Identify the people or events that could cause harm, including theft, phishing, malicious software, accidental deletion and equipment failure.",
        "For each realistic threat, consider how it could happen and what information or service would be affected.",
        "Estimate likelihood and impact using simple descriptions such as low, medium or high; do not pretend these are precise measurements.",
        "Record existing protections and any gaps that would make the consequences worse.",
        "Choose practical controls that reduce the most important risks and record why they were selected.",
        "Review the model when devices, services, users or circumstances change."
      ],
      "check": "You have a written list of important assets, realistic threats, possible consequences, existing controls and prioritised gaps.",
      "caution": "A threat model is a prioritisation aid, not a prediction of every attack. Do not publish detailed information about valuable assets or weaknesses."
    },
    {
      "what": "Least privilege means giving a user, application or service only the permissions required for its intended task. An administrator account can make system-wide changes, while a standard user account normally has more limited authority.",
      "why": "If an ordinary application or account is compromised, unnecessary privileges can increase the damage it can cause. Limiting permissions reduces the number of actions available to a compromised process.",
      "how": [
        "Identify the accounts used on the device and distinguish standard users from administrators.",
        "Use a standard account for everyday work where the operating system supports it.",
        "Use administrator privileges only when a task genuinely requires them.",
        "Review application permissions and remove access that is unnecessary for the application's purpose.",
        "Review services and startup applications before disabling anything; establish what depends on them.",
        "Keep at least one properly protected administrative recovery route.",
        "Record changes and test ordinary device functions afterwards."
      ],
      "check": "Everyday work uses appropriately limited permissions and administrative access is restricted to justified tasks.",
      "caution": "Removing permissions or disabling services without understanding their purpose can break software or prevent sign-in. Do not remove your only working administrator account."
    },
    {
      "what": "Authentication establishes that a user or device is entitled to access a service. Key management concerns the creation, storage, use, backup and replacement of cryptographic keys. Passwords, authentication tokens, recovery codes and encryption keys perform different jobs.",
      "why": "Strong encryption or authentication can fail operationally if recovery material is lost, exposed or stored alongside the information it protects. A secure design must account for both access and recovery.",
      "how": [
        "Use unique passwords and multi-factor authentication for important accounts.",
        "Prefer phishing-resistant authentication methods where the service and device support them.",
        "Understand which recovery codes, tokens or keys are needed if a device or authenticator is lost.",
        "Store recovery material in a separate, protected location with a clear recovery procedure.",
        "Limit who can access encryption keys and avoid sending them through ordinary unprotected messages.",
        "Keep appropriate backup copies of essential recovery material and test that it can be retrieved.",
        "Use established, maintained cryptographic software rather than designing your own encryption algorithm."
      ],
      "check": "You can explain the difference between passwords, authentication factors and encryption keys, and have a tested way to recover essential access.",
      "caution": "A lost encryption key may make protected data permanently inaccessible. Do not experiment with key rotation or replacement on the only copy of important encrypted data."
    },
    {
      "what": "Layered protection uses several different controls so that failure of one does not automatically defeat every other control. Examples include supported software, device encryption, account authentication, firewalls, network separation and independent backups.",
      "why": "No single product or setting prevents every threat. Independent layers can reduce the likelihood that one mistake or compromise leads to complete loss.",
      "how": [
        "Start with supported operating systems and timely security updates.",
        "Use built-in firewall and malware protection appropriate to the operating system.",
        "Protect important accounts with unique credentials and strong authentication.",
        "Enable device encryption where appropriate and confirm that recovery keys are safely stored.",
        "Separate less-trusted devices from important systems where the equipment supports meaningful network separation.",
        "Maintain backups that are not permanently writable from the main device.",
        "Test that the controls work together and that essential services remain available."
      ],
      "check": "You have identified the main protection layers, understand what each one does and have checked that important functions still work.",
      "caution": "More products do not automatically mean better security. Overlapping tools can conflict, consume resources or create configuration problems. Network separation is not a substitute for securing each device."
    },
    {
      "what": "Security logs are records created by operating systems, applications, routers and other services. Monitoring means reviewing relevant records and alerts for changes or activity that may need investigation.",
      "why": "Logs can provide evidence of sign-ins, errors, configuration changes and unusual activity. Without appropriate records, it may be difficult to understand what happened or when.",
      "how": [
        "Identify which built-in logs are available on the operating system and important services.",
        "Learn the difference between normal system events, warnings and security-related events.",
        "Check dates, times, device names and account names when reviewing an entry.",
        "Compare an unexpected event with your own activity before deciding that it is malicious.",
        "Protect log files from unauthorised access and avoid collecting more personal information than necessary.",
        "Choose a sensible retention period and remove old records securely when they are no longer useful.",
        "Record important findings and investigate recurring or unexplained events using trusted documentation or qualified assistance."
      ],
      "check": "You know where relevant logs are located, what they can show and how to protect and review them.",
      "caution": "Logs may be incomplete, inaccurate or difficult to interpret. An absence of alerts does not prove that no compromise occurred. Do not publish logs containing usernames, addresses or other private information."
    },
    {
      "what": "Diagnostic tools help examine a defined technical question. Examples include operating-system security utilities, network discovery tools, packet analysers, vulnerability scanners and configuration review tools. They differ in what they inspect and the permissions they require.",
      "why": "Using the wrong tool or misunderstanding its output can create false confidence, expose private information or disrupt a system. A tool is useful only when its purpose and limitations are understood.",
      "how": [
        "Write down the specific question you need the tool to answer before selecting software.",
        "Check the developer, official download source, licence, supported platforms and update history.",
        "Read what information the tool collects, what permissions it needs and whether results are transmitted elsewhere.",
        "Prefer built-in operating-system tools or well-documented software from its genuine source.",
        "Start with a read-only or low-impact function where possible.",
        "Use a disposable virtual machine or isolated test environment to learn unfamiliar tools.",
        "Save relevant results securely and interpret them using the tool's official documentation.",
        "Only examine devices, networks and traffic that you own or have explicit permission to assess."
      ],
      "check": "The tool has a defined purpose, trusted source, understood permissions and documented limitations. Its use is authorised.",
      "caution": "A scan result is not proof that a system is secure or compromised. Do not run penetration tests, intrusive scans or traffic interception against systems without explicit permission."
    },
    {
      "what": "A resilient backup arrangement keeps recoverable copies of important information separate from the main device. Recovery keys and credentials are also part of the recovery system because encrypted backups may be useless without them.",
      "why": "Ransomware, theft, hardware failure and accidental deletion can affect original files. A permanently connected, writable backup may be affected by the same incident.",
      "how": [
        "Identify important data and decide how much loss or interruption would be acceptable.",
        "Keep more than one backup where practical, using separate storage or locations.",
        "Include a copy that is disconnected or otherwise protected from routine modification by the main device.",
        "Protect backup media and accounts against unauthorised access.",
        "Store encryption recovery keys and backup passwords separately from the only copy of the data.",
        "Check backup logs and dates for errors rather than relying only on success notifications.",
        "Restore a small, non-critical sample into a separate test folder and confirm that it opens correctly.",
        "Record the test date, result and any remaining recovery limitations."
      ],
      "check": "Important data has independent backup protection, recovery information is accessible and a sample restoration has been tested.",
      "caution": "Never test restoration by overwriting the only original copy. Do not connect backup media to a device suspected of malware infection before the situation has been assessed."
    },
    {
      "what": "Controlled testing means making security changes in a deliberate way, with a known starting point, a limited change and a method of checking the result. A test environment is separate from the equipment or data relied upon for everyday use.",
      "why": "Unfamiliar commands, scripts and configurations can disable services, expose systems or destroy data. Testing one change at a time makes the cause of a problem easier to identify and reverse.",
      "how": [
        "Prefer a spare device, disposable virtual machine or isolated test environment for unfamiliar experiments.",
        "Back up important data and record the existing configuration before changing anything.",
        "Read commands and scripts before running them; identify what they change and whether administrator privileges are requested.",
        "Make one change at a time and record exactly what was done.",
        "Define the expected result and a safe way to test it.",
        "Check ordinary functions and security settings after the change.",
        "If the result is unexpected, use the documented rollback method or restore the recorded previous configuration.",
        "Do not move experimental settings into everyday use until their effects and recovery method are understood."
      ],
      "check": "Each test has a recorded starting state, limited change, expected result and workable reversal procedure.",
      "caution": "A virtual machine is not automatically isolated from every host resource or network. Do not run unknown scripts or commands with administrator privileges simply because they are described as security tools."
    },
    {
      "what": "Security maintenance keeps protections effective as software, devices, accounts and threats change. It includes updates, access reviews, backup tests, configuration checks and removing components that are no longer supported.",
      "why": "A well-configured system can become vulnerable when updates stop, accounts remain unused, recovery methods become outdated or changes are made without documentation.",
      "how": [
        "Keep an inventory of important devices, operating systems, applications and security tools.",
        "Check that operating systems, browsers and important applications remain supported and receive security updates.",
        "Review user accounts, administrator access, application permissions and connected services periodically.",
        "Review important device, firewall and network settings after significant changes.",
        "Check backup completion and perform sample restoration tests on a sensible schedule.",
        "Remove obsolete or unnecessary software through its normal supported removal process.",
        "Record important configuration decisions, outstanding weaknesses and recovery procedures.",
        "Repeat the review after major changes, suspected incidents or changes in the importance of the system."
      ],
      "check": "You have a current maintenance record covering software support, updates, accounts, permissions, configuration and tested recovery.",
      "caution": "Maintenance is continuous, not a one-time certification. Do not disable security controls merely to remove warnings without understanding the cause and consequences."
    }
  ],

};

const app = document.getElementById("app");
const progressKey = "higgin-padlock-progress-v1";
let progress = JSON.parse(localStorage.getItem(progressKey) || "{}");
let currentView = "home";

function saveProgress() {
 localStorage.setItem(progressKey, JSON.stringify(progress));
}

function completedCount() {
 return topics.filter(t => t.ready && progress[t.id]?.done).length;
}


function topicArtwork(id) {
 const artwork = {
  passwords: "password-security.webp",
  authentication: "account-protection.webp",
  email: "email-security.webp",
  device: "device-security.webp",
  malware: "malware-protection.webp",
  encryption: "data-protection.webp",
  backup: "backup-recovery.webp",
  privacy: "internet-privacy.webp",
  network: "network-security.webp",
  identity: "digital-identity.webp"
 };
 const labels = {
  assessment: "SECURITY ASSESSMENT",
  incident: "INCIDENT RESPONSE",
  advanced: "ADVANCED SECURITY"
 };
 if (artwork[id]) {
  return `<img class="topic-image" src="assets/artwork/${artwork[id]}" alt="" loading="lazy">`;
 }
 return `<div class="topic-image-placeholder">${labels[id] || "SECURITY"}</div>`;
}

function topicLink(t) {
 return `<li class="topic-card topic-${t.id}" data-topic="${t.id}">
   <div class="topic-heading">
    <a href="#" data-topic="${t.id}">${t.name}</a>
    <span class="topic-arrow" aria-hidden="true">↗</span>
   </div>
   <div class="topic-body">
    <div class="topic-image-wrap">${topicArtwork(t.id)}</div>
    <div class="topic-copy">
     <p>${t.summary} ${t.ready ? "" : "· Planned"}</p>
    </div>
   </div>
  </li>`;
}

function renderHome() {
 const ready = topics.filter(t => t.ready);
 const planned = topics.filter(t => !t.ready);
 const completed = completedCount();
 const percent = Math.round((completed / ready.length) * 100);
 const remaining = ready.length - completed;

 app.innerHTML = `
  <section class="hero">
   <div class="hero-copy">
    <p class="eyebrow">Your personal security hub</p>
    <h1>Your digital<br><span>security centre</span></h1>
    <p class="hero-tagline">Learn <i>·</i> Protect <i>·</i> Stay safe</p>
    <p class="intro">Understand the risks, follow practical guides and find the right tools for your security.</p>
   </div>

   <div class="hero-art" aria-hidden="true">
    <svg viewBox="0 0 440 280">
     <defs>
      <linearGradient id="shieldGlow" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0" stop-color="#38d9ff"/>
       <stop offset="1" stop-color="#5546e8"/>
      </linearGradient>
      <radialGradient id="heroLight">
       <stop stop-color="#087bdc" stop-opacity=".45"/>
       <stop offset="1" stop-color="#080d19" stop-opacity="0"/>
      </radialGradient>
     </defs>
     <ellipse cx="220" cy="142" rx="205" ry="125" fill="url(#heroLight)"/>
     <ellipse cx="220" cy="145" rx="190" ry="56" fill="none" stroke="#087fdb" stroke-width="2" opacity=".65" transform="rotate(-13 220 145)"/>
     <ellipse cx="220" cy="145" rx="165" ry="43" fill="none" stroke="#39d9ff" stroke-width="2" opacity=".7" transform="rotate(13 220 145)"/>
     <path d="M220 23 320 61v76c0 64-43 104-100 132-57-28-100-68-100-132V61Z" fill="#0b2850" stroke="url(#shieldGlow)" stroke-width="7"/>
     <path d="M220 39 304 71v65c0 51-34 84-84 110-50-26-84-59-84-110V71Z" fill="#102f65" stroke="#63dfff" stroke-width="2"/>
     <rect x="170" y="122" width="100" height="79" rx="13" fill="#38bdf8" stroke="#c3f5ff" stroke-width="4"/>
     <path d="M190 122V99a30 30 0 0 1 60 0v23" fill="none" stroke="#a8efff" stroke-width="12"/>
     <circle cx="220" cy="157" r="11" fill="#09234b"/>
     <path d="M220 166v16" stroke="#09234b" stroke-width="8" stroke-linecap="round"/>
     <circle cx="42" cy="118" r="4" fill="#51dfff"/>
     <circle cx="390" cy="87" r="5" fill="#9a8bff"/>
     <circle cx="355" cy="218" r="3" fill="#51dfff"/>
    </svg>
   </div>

   <div class="hero-points">
    <p><span>✓</span> Keep your accounts safe</p>
    <p><span>✓</span> Protect your devices</p>
    <p><span>✓</span> Secure your data</p>
    <p><span>✓</span> Be prepared</p>
   </div>
  </section>

  <p class="local-note"><strong>Security information changes constantly.</strong> These guides are reviewed and maintained, but instructions can become outdated as threats, software and operating systems change. Check current official guidance before making important security changes. Keep devices and applications updated, review your security practices regularly, and remember that no guide can guarantee complete security.</p>

  <div class="search-heading">
   <div>
    <p class="eyebrow">Explore the security library</p>
    <h2>What do you want to secure?</h2>
   </div>
   <input class="search" id="search" type="search"
    placeholder="Search passwords, encryption, backups...">
  </div>

  <section class="subject-section">
   <div class="section-heading">
    <h2>Everyday security</h2>
    <span>START HERE</span>
   </div>
   <ul class="topic-list" id="ready-list">${ready.map(topicLink).join("")}</ul>
  </section>

  <section class="subject-section planned-section">
   <div class="section-heading">
    <h2>More security subjects</h2>
    <span>COMING NEXT</span>
   </div>
   <ul class="topic-list" id="planned-list">${planned.map(topicLink).join("")}</ul>
  </section>

  <section class="dashboard-bottom">
   <div class="progress-panel">
    <div class="progress-ring" role="img"
     aria-label="${percent}% of starter guides completed"
     style="--progress:${percent}%">
     <span>${percent}%</span>
    </div>
    <div class="progress-copy">
     <h3>Your progress</h3>
     <p><strong>${completed}</strong> of ${ready.length} starter guides completed</p>
     <div class="progress-track"><span style="width:${percent}%"></span></div>
     <p class="progress-remaining">${remaining === 0 ? "All starter guides completed." : `${remaining} starter guides remaining`}</p>
    </div>
   </div>
   <div class="quick-panel">
    <h3>Quick access</h3>
    <a href="#" data-view="learn">Explore all guides <span>↗</span></a>
    <a href="#" data-view="tools">Security tools <span>↗</span></a>
    <a href="#" data-view="recover">Recovery centre <span>↗</span></a>
   </div>
   <div class="control-panel">
    <div class="control-symbol">✓</div>
    <div>
     <h3>You're in control</h3>
     <p>Build good security habits, one step at a time.</p>
     <p class="local-note">Your progress stays in this browser, not an online service.</p>
    </div>
   </div>
  </section>
  <p class="local-note">Your progress is stored locally in this browser. It is not sent to an online service.</p>
 `;

 document.getElementById("search").addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll(".topic-list li").forEach(li => {
   li.hidden = !li.textContent.toLowerCase().includes(q);
  });
 });
}

function renderTopic(id) {
 const t = topics.find(x => x.id === id);
 if (!t) return renderHome();

 if (!t.ready) {
  app.innerHTML = `<a href="#" class="back" data-view="home">← Dashboard</a>
   <p class="eyebrow">${t.group}</p><h1>${t.name}</h1>
   <p class="intro">${t.summary}</p>
   <p>This subject is included in the adoption plan. Its full guide is scheduled for a later build stage.</p>`;
  return;
 }

 const state = progress[id] || {steps:[]};
 const checked = state.steps || [];
 const read = state.read || [];
 const verified = state.verified || [];
 const guideLessons = stepLessons[id] || [];

 app.innerHTML = `
  <a href="#" class="back" data-view="home">← All subjects</a>
  <div class="guide-artwork-header">
   <div class="guide-artwork-image">${topicArtwork(id)}</div>
   <div class="guide-artwork-copy">
    <p class="eyebrow">${t.group} · Guided security setup</p>
    <h1>${t.name}</h1>
    <p class="intro">${t.intro}</p>
   </div>
  </div>
  <h2>Why this matters</h2><p>${t.why}</p>
  <h2>Guided setup</h2>
  <p>Read the explanation for each step, carry out the action, then record whether you have checked the result. Reading a lesson does not complete the security action.</p>
  <ol class="steps">
   ${t.steps.map((s,i)=>{
    const lesson = guideLessons[i];
    return `<li class="guide-step">
     <div class="step-row">
      <label class="step-action">
       <input type="checkbox" data-step="${i}" ${checked.includes(i)?"checked":""}>
       <span class="step-content"><strong>${s[0]}</strong><span class="step-detail">${s[1]}</span></span>
      </label>
     </div>
     ${lesson ? `<details class="step-learning">
      <summary>Learn how and why</summary>
      <div class="lesson-content">
       <h3>What it is</h3><p>${lesson.what}</p>
       <h3>Why it matters</h3><p>${lesson.why}</p>
       <h3>How to do it</h3><ol>${lesson.how.map(item=>`<li>${item}</li>`).join("")}</ol>
       <h3>How to check</h3><p>${lesson.check}</p>
       <h3>Important cautions</h3><p>${lesson.caution}</p>
       <button type="button" class="lesson-read" data-read="${i}">${read.includes(i)?"Lesson marked as read":"Mark lesson as read"}</button>
      </div>
     </details>` : `<p class="lesson-pending">Detailed step-by-step lesson not yet added.</p>`}
     <label class="step-verified">
      <input type="checkbox" data-verified="${i}" ${verified.includes(i)?"checked":""}>
      <span>${verified.includes(i)?"Result checked":"I have checked that this works"}</span>
     </label>
    </li>`;
   }).join("")}
  </ol>
  <h2>Verify your setup</h2><p>${t.verify}</p>
  <div class="notice"><strong>Important limitation</strong><br>${t.caution}</div>
  <p id="guide-status" class="muted">${state.done ? "Guide actions marked complete. Verification records are shown separately." : "Guide not yet completed."}</p>
  <button class="action" id="complete-guide">Mark guide complete</button>
  <button class="action" id="reset-guide">Reset guide progress</button>
 `;

 function updateState(changes) {
  progress[id] = {...(progress[id] || {steps:[]}), ...changes};
  saveProgress();
 }

 app.querySelectorAll("[data-step]").forEach(input => {
  input.addEventListener("change", () => {
   const steps = [...app.querySelectorAll("[data-step]:checked")].map(x=>Number(x.dataset.step));
   updateState({steps, done:false});
   document.getElementById("guide-status").textContent = "Action progress saved on this device.";
  });
 });

 app.querySelectorAll("[data-verified]").forEach(input => {
  input.addEventListener("change", () => {
   const current = progress[id]?.verified || [];
   const index = Number(input.dataset.verified);
   const next = input.checked
    ? [...new Set([...current,index])]
    : current.filter(x=>x!==index);
   updateState({verified:next});
   input.nextElementSibling.textContent = input.checked
    ? "Result checked"
    : "I have checked that this works";
   document.getElementById("guide-status").textContent = "Verification record saved on this device.";
  });
 });

 app.querySelectorAll("[data-read]").forEach(button => {
  button.addEventListener("click", () => {
   const current = progress[id]?.read || [];
   const index = Number(button.dataset.read);
   const next = [...new Set([...current,index])];
   updateState({read:next});
   button.textContent = "Lesson marked as read";
   document.getElementById("guide-status").textContent = "Learning progress saved separately from action progress.";
  });
 });

 document.getElementById("complete-guide").addEventListener("click", () => {
  const steps = [...app.querySelectorAll("[data-step]:checked")].map(x=>Number(x.dataset.step));
  if (steps.length !== t.steps.length) {
   document.getElementById("guide-status").textContent = "Complete all practical actions before marking this guide complete.";
   return;
  }
  updateState({steps, done:true});
  document.getElementById("guide-status").textContent = "All practical actions marked complete. Check the separate verification records before relying on the setup.";
 });

 document.getElementById("reset-guide").addEventListener("click", () => {
  delete progress[id];
  saveProgress();
  renderTopic(id);
 });
}

function renderTools() {
 const library = window.HIGGIN_TOOL_LIBRARY || [];
 const categories = [...new Set(library.map(tool => tool.category))];
 const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
 }[char]));

 const referenceLinks = tool => String(tool.reference || "")
  .split(";")
  .map((item, index) => {
   const match = item.trim().match(/^(.*?):\s*(https?:\/\/\S+)$/);
   if (!match) return "";
   return `<a href="${esc(match[2])}" target="_blank" rel="noopener noreferrer">${esc(match[1] || `Reference ${index + 1}`)} ↗</a>`;
  })
  .filter(Boolean)
  .join(" <span>·</span> ");

 const toolIconByCategory = {
  "Password managers": "password.svg",
  "Two-factor authentication": "authenticator.svg",
  "File and drive encryption": "encryption.svg",
  "Device and malware protection": "protection.svg",
  "Firewall and network protection": "network.svg",
  "Backup and recovery": "backup.svg",
  "Browser and privacy tools": "browser.svg",
  "Secure communications": "communications.svg",
  "File integrity and secure deletion": "integrity.svg",
  "Security checks and breach lookup": "investigation.svg",
  "Advanced and specialist tools": "general.svg"
 };
 const toolIconByName = {
  "Mozilla Firefox": "firefox.svg",
  "KeePassXC": "password.svg"
 };

 app.innerHTML = `<a href="#" class="back" data-view="home">← Dashboard</a>
  <p class="eyebrow">Software, utilities and practical guides</p>
  <h1>Security Tools Library</h1>
  <p class="intro">Understand what each tool does, whether it is suitable for your device, how to use it safely, and how to check and recover from problems.</p>
  <p class="tool-warning"><strong>Before using a tool:</strong> read its privacy and safety information. Some online services receive information you submit and may share results. Never upload confidential files, passwords, recovery codes or private links unless you understand the consequences.</p>
  <label class="tool-search-label" for="tool-search">Find a tool</label>
  <input id="tool-search" class="tool-search" type="search" placeholder="Search by name, purpose or category">
  <p id="tool-result-count" class="muted tool-result-count">${library.length} tools listed</p>
  <p class="muted tool-review-note">Catalogue review: 28 December 2026. Software, services, features and privacy terms can change. Check official guidance before installation or important changes.</p>
  ${categories.map(category => {
   const entries = library.filter(tool => tool.category === category);
   return `<section class="tool-group" data-tool-group>
    <h2>${esc(category)}</h2>
    ${entries.map(tool => `<article class="tool-entry" data-tool-entry>
     <details class="tool-detail">
      <summary><span class="tool-title"><img class="tool-icon" src="assets/tool-icons/${toolIconByName[tool.name] || toolIconByCategory[tool.category] || "general.svg"}" alt="" aria-hidden="true"><a class="tool-name-link" href="${esc(tool.url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${esc(tool.name)} ↗</a></span><span class="tool-level">${esc(tool.level)}</span></summary>
      <div class="tool-detail-content">
       <p><strong>What it does:</strong> ${esc(tool.purpose)}</p>
       <dl class="tool-facts">
        <div><dt>Platforms</dt><dd>${esc(tool.platforms)}</dd></div>
        <div><dt>Cost</dt><dd>${esc(tool.cost)}</dd></div>
        <div><dt>Account</dt><dd>${esc(tool.account)}</dd></div>
        <div><dt>Internet</dt><dd>${esc(tool.internet)}</dd></div>
        <div><dt>Licence</dt><dd>${esc(tool.licence)}</dd></div>
       </dl>
       <h3>How to use it</h3>
       <ol>${(tool.steps || []).map(step => `<li>${esc(step)}</li>`).join("")}</ol>
       <h3>Privacy and safety</h3>
       <p>${esc(tool.privacy)}</p>
       <h3>Limitations</h3>
       <p>${esc(tool.limits)}</p>
       <h3>How to verify</h3>
       <p>${esc(tool.verify)}</p>
       <h3>Recovery and problems</h3>
       <p>${esc(tool.recovery)}</p>
       <p class="tool-links"><a href="${esc(tool.url)}" target="_blank" rel="noopener noreferrer">Official website or project ↗</a></p>
       ${referenceLinks(tool) ? `<p class="tool-links">${referenceLinks(tool)}</p>` : ""}
      </div>
     </details>
    </article>`).join("")}
   </section>`;
  }).join("")}
  <p class="tool-end-note">A tool is only useful when it answers a defined question. A scan, score or clean result is not proof that a device, file, account or website is secure. Reading a guide does not itself mean that a precaution has been completed or verified.</p>`;
}

function renderView(view) {
 currentView = view;
 document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.dataset.view === view));
 if (view === "home") return renderHome();
 if (view === "learn" || view === "protect") {
  const list = view === "learn" ? topics : topics.filter(t => ["Identity","Protection","Privacy"].includes(t.group));
  app.innerHTML = `<a href="#" class="back" data-view="home">← Dashboard</a>
   <p class="eyebrow">Security library</p><h1>${view === "learn" ? "Learn" : "Protect"}</h1>
   <p class="intro">${view === "learn" ? "Understand the risks, technologies and practical choices." : "Explore practical ways to protect accounts, devices and information."}</p>
   <ul class="topic-list">${list.map(topicLink).join("")}</ul>`;
  return;
 }
 if (view === "tools") return renderTools();
 if (view === "recover") {
  app.innerHTML = `<a href="#" class="back" data-view="home">← Dashboard</a>
   <p class="eyebrow">Continuity</p><h1>Recovery</h1>
   <p class="intro">Recovery planning is part of security, not an afterthought.</p>
   <ul class="topic-list">
    <li><a href="#" data-topic="backup">Backup and restoration</a><p>Protect important information and test recovery.</p></li>
    <li><a href="#" data-topic="authentication">Authentication recovery</a><p>Plan for a lost phone, passkey or security key.</p></li>
    <li><a href="#" data-topic="incident">Incident response</a><p>Practical response to suspected compromise and emergency actions.</p></li>
   </ul>`;
 }
}

document.addEventListener("click", e => {
 const topic = e.target.closest("[data-topic]");
 const view = e.target.closest("[data-view]");
 if (topic) {
  e.preventDefault();
  renderTopic(topic.dataset.topic);
  return;
 }
 if (view) {
  e.preventDefault();
  renderView(view.dataset.view);
 }
});

document.addEventListener("input", e => {
 const search = e.target.closest("#tool-search");
 if (!search) return;
 const query = search.value.trim().toLowerCase();
 let visible = 0;
 document.querySelectorAll("[data-tool-entry]").forEach(entry => {
  const match = entry.textContent.toLowerCase().includes(query);
  entry.hidden = !match;
  if (match) visible++;
 });
 document.querySelectorAll("[data-tool-group]").forEach(group => {
  group.hidden = !group.querySelector("[data-tool-entry]:not([hidden])");
 });
 const count = document.getElementById("tool-result-count");
 if (count) count.textContent = `${visible} tool${visible === 1 ? "" : "s"} shown`;
});

document.getElementById("platform").textContent =
 "Platform: " + (navigator.userAgent.includes("Linux") ? "Linux" : navigator.userAgent.includes("Windows") ? "Windows" : "Other");

renderView("home");
