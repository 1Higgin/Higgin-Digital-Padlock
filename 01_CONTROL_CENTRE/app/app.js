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
 summary:"Browser settings, tracking, cookies and metadata.",
 ready:false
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
 summary:"Data breaches, identity theft and account exposure.",
 ready:false
},
{
 id:"assessment", name:"Security assessment", group:"Assessment",
 summary:"System checks, permissions, vulnerabilities and file integrity.",
 ready:false
},
{
 id:"incident", name:"Incident response", group:"Continuity",
 summary:"What to do when an account or device may be compromised.",
 ready:false
},
{
 id:"advanced", name:"Advanced security", group:"Specialist",
 summary:"Forensics, specialist diagnostics and technical investigation.",
 ready:false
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
