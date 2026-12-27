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
   <div class="topic-image-wrap">${topicArtwork(t.id)}</div>
   <div class="topic-copy">
    <a href="#" data-topic="${t.id}">${t.name}</a>
    <p>${t.summary} ${t.ready ? "" : "· Planned"}</p>
   </div>
   <span class="topic-arrow" aria-hidden="true">↗</span>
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
  <p>Work through the steps. Tick each one when you have completed it. Instructions are general; check the specific software's documentation before changing settings.</p>
  <ol class="steps">
   ${t.steps.map((s,i)=>`<li><label>
    <input type="checkbox" data-step="${i}" ${checked.includes(i)?"checked":""}>
    <span><strong>${s[0]}</strong><span class="step-detail">${s[1]}</span></span>
   </label></li>`).join("")}
  </ol>
  <h2>Verify your setup</h2><p>${t.verify}</p>
  <div class="notice"><strong>Important limitation</strong><br>${t.caution}</div>
  <p id="guide-status" class="muted">${state.done ? "Guide marked complete." : "Guide not yet completed."}</p>
  <button class="action" id="complete-guide">Mark guide complete</button>
  <button class="action" id="reset-guide">Reset guide progress</button>
 `;
 app.querySelectorAll("[data-step]").forEach(input => {
  input.addEventListener("change", () => {
   const steps = [...app.querySelectorAll("[data-step]:checked")].map(x=>Number(x.dataset.step));
   progress[id] = {steps, done:false};
   saveProgress();
   document.getElementById("guide-status").textContent = "Progress saved on this device.";
  });
 });
 document.getElementById("complete-guide").addEventListener("click", () => {
  const steps = [...app.querySelectorAll("[data-step]:checked")].map(x=>Number(x.dataset.step));
  if (steps.length !== t.steps.length) {
   document.getElementById("guide-status").textContent = "Complete all steps before marking this guide complete.";
   return;
  }
  progress[id] = {steps, done:true};
  saveProgress();
  document.getElementById("guide-status").textContent = "Guide marked complete on this device.";
 });
 document.getElementById("reset-guide").addEventListener("click", () => {
  delete progress[id];
  saveProgress();
  renderTopic(id);
 });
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
 if (view === "tools") {
  app.innerHTML = `<a href="#" class="back" data-view="home">← Dashboard</a>
   <p class="eyebrow">Software and utilities</p><h1>Tools</h1>
   <p class="intro">The tool catalogue will identify established software, explain what each tool does, and provide platform and licence information.</p>
   <p>Tool integrations are not yet enabled. No software is installed, downloaded or launched automatically.</p>
   <p class="muted">Initial focus: password management, authentication, file encryption and backup utilities.</p>`;
  return;
 }
 if (view === "recover") {
  app.innerHTML = `<a href="#" class="back" data-view="home">← Dashboard</a>
   <p class="eyebrow">Continuity</p><h1>Recovery</h1>
   <p class="intro">Recovery planning is part of security, not an afterthought.</p>
   <ul class="topic-list">
    <li><a href="#" data-topic="backup">Backup and restoration</a><p>Protect important information and test recovery.</p></li>
    <li><a href="#" data-topic="authentication">Authentication recovery</a><p>Plan for a lost phone, passkey or security key.</p></li>
    <li><a href="#" data-topic="incident">Incident response</a><p>Planned guide: suspected compromise and emergency actions.</p></li>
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

document.getElementById("platform").textContent =
 "Platform: " + (navigator.userAgent.includes("Linux") ? "Linux" : navigator.userAgent.includes("Windows") ? "Windows" : "Other");

renderView("home");
