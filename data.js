// Course content for Defense in Depth. Each layer = one "track".
window.LAYERS = [
{
  id:"foundations", n:0, name:"Foundations", short:"How networks and computers talk", img:"img/foundations.webp", hue:"cyan",
  big:"You can't protect what you don't understand. Every security job sits on top of networking and operating-system basics.",
  minute:"Before any security tool makes sense, you need the plumbing: how data moves (IP, DNS, TCP/UDP, ports), how computers are organized (operating systems, users, permissions), and the shared vocabulary of security (the CIA triad, risk, threat, vulnerability). Learn these once and every other layer gets easier.",
  concepts:[
    {t:"The CIA triad", b:"Confidentiality keeps data secret, Integrity keeps it correct, Availability keeps it reachable. Every control you will ever learn protects at least one of the three.", a:"Pick one app you use daily and name one thing that would break each part of CIA."},
    {t:"The OSI model", b:"Seven layers from Physical (cables) up to Application (the web page). Attacks and defenses are usually described by the layer they live on, so this is your map.", a:"Memorize: Please Do Not Throw Sausage Pizza Away (Physical, Data link, Network, Transport, Session, Presentation, Application)."},
    {t:"IP, DNS and ports", b:"An IP address is a house address, DNS is the phone book that turns names into addresses, and a port is the door number for a service (443 for HTTPS, 22 for SSH).", a:"Run nslookup google.com and note the IP it returns."},
    {t:"TCP vs UDP", b:"TCP shakes hands (SYN, SYN-ACK, ACK) and guarantees ordered delivery. UDP just sends, which is faster but has no guarantees. Many scans and floods abuse the handshake.", a:"Watch a TCP handshake in Wireshark on any website visit."},
    {t:"Risk = threat x vulnerability x impact", b:"A threat is who or what could hurt you, a vulnerability is the weakness, and impact is how bad it would be. Security work is mostly deciding which risks to reduce first.", a:"List three risks for your own home Wi-Fi and rank them."}
  ],
  roles:[["IT Support / Help Desk","$45k\u2013$65k"],["Junior Network Admin","$55k\u2013$75k"]],
  certs:["CompTIA A+","CompTIA Network+","CompTIA Security+"],
  tools:["Wireshark","nslookup / dig","ping & traceroute","Linux terminal","Packet Tracer"],
  project:{title:"Map your home network", objective:"Find every device on your home network and understand how traffic leaves it.", steps:["Log in to your router and list every connected device","Note each device's IP and MAC address","Run traceroute to google.com and count the hops","Capture 60 seconds of traffic in Wireshark and find one DNS query","Write a one-page diagram of what you found"], insight:"Senior engineers always start with an inventory. You cannot defend a device you did not know existed."},
  quiz:[
    {q:"Which port does HTTPS use by default?", o:["21","80","443","3389"], a:2},
    {q:"DNS is best described as\u2026", o:["An encryption method","The internet's phone book","A type of firewall","A malware family"], a:1},
    {q:"A ransomware attack that locks your files mainly hurts which part of CIA?", o:["Confidentiality","Integrity","Availability"], a:2}
  ]
},
{
  id:"physical", n:1, name:"Physical Security", short:"Locks, badges, cameras", img:"img/physical.webp", hue:"slate",
  big:"If someone can walk up and touch the server, most digital controls stop mattering.",
  minute:"Physical security protects buildings, rooms, and hardware. It covers access badges, locks, guards, cameras, visitor logs, and secure disposal of old drives. It is the bottom layer of defense in depth and the one people forget most.",
  concepts:[
    {t:"Access badges & mantraps", b:"Badge readers log who entered and when. A mantrap is two doors where only one opens at a time, which stops one person holding the door for another.", a:"Next time you enter an office, notice whether anyone checks that only you went through."},
    {t:"Tailgating", b:"An attacker walks in right behind an employee, often carrying boxes so people hold the door. It is cheap, common, and stopped mainly by training and turnstiles.", a:"Write a one-line policy employees could follow when a stranger follows them in."},
    {t:"CCTV & monitoring", b:"Cameras deter attackers and give evidence after an incident. They only help if someone reviews footage and the recordings are kept long enough.", a:"Find out how long your building keeps camera footage."},
    {t:"Secure disposal", b:"Deleting files does not erase them. Old drives must be wiped, degaussed, or shredded, with a certificate of destruction.", a:"Look up the NIST 800-88 media sanitization levels: Clear, Purge, Destroy."}
  ],
  roles:[["Physical Security Specialist","$50k\u2013$80k"],["Security Facilities Coordinator","$50k\u2013$75k"]],
  certs:["ASIS PSP","CompTIA Security+"],
  tools:["Badge systems","CCTV / VMS","Visitor management","Asset tags"],
  project:{title:"Walk-through audit", objective:"Audit the physical security of a space you have permission to review (home, club, small office).", steps:["List every entry point, including windows and loading doors","Note which doors log access and which just lock","Check where network gear and printers sit","Find how old laptops and drives get disposed of","Write three fixes ranked by cost"], insight:"Physical gaps are often the cheapest fixes on any risk register. A $20 lock can beat a $20,000 tool."},
  quiz:[
    {q:"Following an employee through a secure door without badging is called\u2026", o:["Phishing","Tailgating","Spoofing","Pivoting"], a:1},
    {q:"Which is NOT enough to sanitize a hard drive before disposal?", o:["Shredding","Degaussing","Moving files to the recycle bin","A certified wipe"], a:2}
  ]
},
{
  id:"perimeter", n:2, name:"Perimeter Security", short:"Firewalls and the network edge", img:"img/perimeter.webp", hue:"amber",
  big:"The perimeter filters what comes in and goes out. It is no longer the whole defense, but it still stops a lot of noise.",
  minute:"Perimeter security sits where your network meets the internet: firewalls, a DMZ for public servers, email and web filtering, DDoS protection, and VPN gateways. Modern companies have many edges (cloud, home workers), so the perimeter is now one layer among many.",
  concepts:[
    {t:"Firewalls", b:"A firewall allows or blocks traffic by rules like source, destination, and port. Next-gen firewalls also look inside traffic to recognize apps and threats.", a:"Open your computer's firewall settings and read three of its rules."},
    {t:"DMZ", b:"A demilitarized zone is a separate network for public-facing servers like websites. If one is hacked, the attacker still can't reach the internal network directly.", a:"Sketch internet \u2192 firewall \u2192 DMZ (web server) \u2192 firewall \u2192 internal network."},
    {t:"Email & web gateways", b:"These scan inbound email for phishing and malware and block risky websites. Most attacks still start with an email.", a:"Look at the full headers of one spam email and find the sending server."},
    {t:"DDoS protection", b:"A distributed denial-of-service floods you with traffic until you go offline. Providers absorb it at the edge before it reaches you.", a:"Read one public post-mortem of a DDoS attack."}
  ],
  roles:[["Firewall Engineer","$85k\u2013$125k"],["Network Security Engineer","$95k\u2013$140k"]],
  certs:["CompTIA Security+","Palo Alto PCNSA","Fortinet NSE 4","Cisco CCNA"],
  tools:["Palo Alto","Fortinet","pfSense","Cloudflare","Proofpoint"],
  project:{title:"Build a home lab firewall", objective:"Install pfSense in a virtual machine and control traffic between two virtual networks.", steps:["Install VirtualBox and download pfSense","Create a LAN and a WAN virtual network","Add a rule that blocks one website for the LAN","Turn on logging and find your blocked attempt","Document every rule and why it exists"], insight:"Every firewall rule needs an owner and a reason. Old 'allow any' rules nobody remembers are how breaches walk in."},
  quiz:[
    {q:"Where should a public web server usually live?", o:["Internal network","DMZ","On a user's laptop"], a:1},
    {q:"What does a DDoS attack mostly target?", o:["Confidentiality","Integrity","Availability"], a:2}
  ]
},
{
  id:"network", n:3, name:"Network Security", short:"Segmentation, VPNs, detection", img:"img/network.webp", hue:"cyan",
  big:"Assume someone gets in. Good network design keeps them in one small room instead of the whole building.",
  minute:"Network security controls traffic inside your environment. Segmentation splits the network into zones, network access control decides which devices may connect, IDS/IPS watch for attack patterns, and VPNs encrypt traffic between sites and remote users.",
  concepts:[
    {t:"Segmentation & VLANs", b:"VLANs split one physical network into many logical ones. Keep printers, guests, servers, and payment systems apart so one compromise can't spread.", a:"Look up how your router's guest network isolates guests from your devices."},
    {t:"Lateral movement", b:"After the first foothold, attackers hop from machine to machine looking for admin accounts and data. Segmentation and monitoring east-west traffic slow them down.", a:"Read the MITRE ATT&CK 'Lateral Movement' tactic page."},
    {t:"IDS vs IPS", b:"An intrusion detection system alerts on suspicious traffic. An intrusion prevention system sits in line and blocks it. Snort and Suricata are free examples.", a:"Read three Snort rules and translate each into plain English."},
    {t:"VPN & Zero Trust access", b:"A VPN creates an encrypted tunnel into the network. Zero Trust network access goes further and checks the user and device for every app, instead of trusting anyone on the network.", a:"Compare a VPN with Zero Trust in two sentences each."},
    {t:"Secure Wi-Fi", b:"Use WPA3, separate guest networks, and enterprise authentication (802.1X) at work. Watch for rogue access points pretending to be yours.", a:"Check which Wi-Fi security mode your home network uses."}
  ],
  roles:[["Network Security Analyst","$75k\u2013$110k"],["Network Security Engineer","$95k\u2013$140k"],["Security Architect","$140k\u2013$200k"]],
  certs:["CompTIA Network+","CompTIA Security+","Cisco CCNA","CCNP Security"],
  tools:["Suricata","Zeek","Nmap","Wireshark","Cisco ISE"],
  project:{title:"Segment a small network", objective:"Design a network where a hacked guest device cannot reach payroll.", steps:["Draw four zones: Guest, Users, Servers, Payment","Decide which zones may talk to which, and on what ports","Write the firewall rules between zones","Scan from Guest with Nmap and confirm nothing else is reachable","Add one IDS alert you would want to see"], insight:"Senior engineers design for the breach. The question is not 'can they get in' but 'how far can they go once they do'."},
  quiz:[
    {q:"Moving from one compromised machine to others is called\u2026", o:["Privilege escalation","Lateral movement","Exfiltration"], a:1},
    {q:"Which one blocks traffic in line rather than just alerting?", o:["IDS","IPS","SIEM"], a:1}
  ]
},
{
  id:"endpoint", n:4, name:"Endpoint Security", short:"Laptops, phones and servers", img:"img/endpoint.webp", hue:"teal",
  big:"Endpoints are where people click, so they are where most attacks land.",
  minute:"Endpoint security hardens and watches every device: laptops, phones, and servers. It covers patching, secure configuration, antivirus and EDR (endpoint detection and response), disk encryption, and mobile device management.",
  concepts:[
    {t:"Patching", b:"Most breaches use known bugs that already have fixes. A fast, reliable patch process is one of the highest-value controls there is.", a:"Check when your laptop last installed updates."},
    {t:"EDR", b:"Endpoint Detection and Response records what processes do and can isolate a machine with one click. It replaced classic antivirus in most companies.", a:"Watch a five-minute demo of CrowdStrike, SentinelOne, or Microsoft Defender for Endpoint."},
    {t:"Hardening & baselines", b:"Turn off what you don't need, remove admin rights from daily users, and follow a baseline like the CIS Benchmarks.", a:"Download one CIS Benchmark and read its first ten recommendations."},
    {t:"Disk encryption", b:"BitLocker and FileVault make a stolen laptop's data unreadable. Without encryption, a lost laptop becomes a data breach.", a:"Confirm your own disk encryption is on."},
    {t:"MDM", b:"Mobile Device Management pushes settings, enforces passcodes, and can wipe a lost phone. Intune and Jamf are common.", a:"Find which MDM your employer uses and what it can see."}
  ],
  roles:[["Endpoint Security Engineer","$90k\u2013$130k"],["Systems Administrator","$70k\u2013$100k"],["Vulnerability Analyst","$75k\u2013$110k"]],
  certs:["CompTIA Security+","Microsoft SC-200","Microsoft MD-102"],
  tools:["Microsoft Defender","CrowdStrike Falcon","Intune","Jamf","Tenable Nessus"],
  project:{title:"Harden a Windows VM", objective:"Take a default Windows virtual machine and bring it up to a security baseline.", steps:["Create a Windows VM and run a Nessus or OpenVAS scan","Apply updates and remove local admin from your daily user","Turn on BitLocker and Defender","Apply five CIS Benchmark settings","Rescan and compare the before and after"], insight:"Measure before and after. A screenshot of fewer findings is the kind of evidence hiring managers love."},
  quiz:[
    {q:"What does EDR add over classic antivirus?", o:["A faster CPU","Recording behaviour and responding remotely","Email filtering"], a:1},
    {q:"A stolen laptop's data stays safe mainly because of\u2026", o:["A strong Wi-Fi password","Full disk encryption","A screen saver"], a:1}
  ]
},
{
  id:"application", n:5, name:"Application Security", short:"Secure code and pipelines", img:"img/application.webp", hue:"violet",
  big:"Bugs in code are doors you build yourself. AppSec finds them before attackers do.",
  minute:"Application security protects the software you build and buy. It covers secure coding, the OWASP Top 10, code review, automated scanning (SAST, DAST, SCA), secrets management, and security checks inside the CI/CD pipeline.",
  concepts:[
    {t:"OWASP Top 10", b:"A list of the most common web app risks: broken access control, injection, insecure design, misconfiguration, vulnerable components, and more. It is the starting syllabus for AppSec.", a:"Read the #1 item, Broken Access Control, and one real example of it."},
    {t:"Injection", b:"When user input is treated as code. SQL injection can dump a whole database. The fix is parameterized queries and never trusting input.", a:"Try the free SQL injection lab on PortSwigger Web Security Academy."},
    {t:"SAST, DAST, SCA", b:"SAST reads source code, DAST attacks the running app, and SCA checks the open-source libraries you depend on for known bugs.", a:"Run a free SCA scan (like npm audit or Dependabot) on any project."},
    {t:"Secrets management", b:"Passwords and API keys in code end up on GitHub. Use a vault and rotate anything that leaked.", a:"Search GitHub for 'password=' and see how common leaked secrets are."},
    {t:"Shift left & DevSecOps", b:"Put security checks into the pipeline so every change is scanned automatically, instead of a big review before launch.", a:"Sketch a pipeline: commit \u2192 build \u2192 scan \u2192 test \u2192 deploy, and mark where security fits."}
  ],
  roles:[["Application Security Engineer","$120k\u2013$170k"],["DevSecOps Engineer","$120k\u2013$165k"],["Secure Code Reviewer","$100k\u2013$150k"]],
  certs:["GIAC GWEB","CSSLP","Burp Suite Certified Practitioner"],
  tools:["Burp Suite","OWASP ZAP","Semgrep","Snyk","GitHub Advanced Security"],
  project:{title:"Break and fix a web app", objective:"Find and fix three vulnerabilities in a deliberately vulnerable app.", steps:["Run OWASP Juice Shop locally","Find one injection and one access control bug","Scan the code with Semgrep","Write the fix for one bug","Add a scan step to a GitHub Actions pipeline"], insight:"Developers trust security people who bring a fix, not just a finding. Always pair the problem with the patch."},
  quiz:[
    {q:"Which tool type checks your open-source libraries for known bugs?", o:["SAST","DAST","SCA"], a:2},
    {q:"The main fix for SQL injection is\u2026", o:["A bigger server","Parameterized queries","Longer passwords"], a:1}
  ]
},
{
  id:"data", n:6, name:"Data Security", short:"Classify, encrypt, back up", img:"img/data.webp", hue:"amber",
  big:"Data is what attackers actually want. Know where it lives, who can touch it, and how to get it back.",
  minute:"Data security protects information at rest, in transit, and in use. You classify data by sensitivity, encrypt it, limit who can read it, stop it from leaking (DLP), and keep tested backups so ransomware can't hold you hostage.",
  concepts:[
    {t:"Data classification", b:"Label data Public, Internal, Confidential, or Restricted. Controls follow the label, so you don't spend the same effort guarding a lunch menu and payroll.", a:"Classify ten files on your computer using those four labels."},
    {t:"Encryption at rest & in transit", b:"At rest protects stored data (disks, databases). In transit protects data moving over networks (TLS). Key management is the hard part.", a:"Click the padlock on any website and read its certificate details."},
    {t:"Data Loss Prevention", b:"DLP watches email, uploads, and USB drives for sensitive data like card numbers leaving the company and blocks or warns.", a:"Write one DLP rule in plain English for credit card numbers."},
    {t:"Backups & the 3-2-1 rule", b:"Three copies, on two kinds of media, one offsite. Add one offline or immutable copy for ransomware, and test restores.", a:"Restore one file from your own backup today."},
    {t:"Privacy laws", b:"GDPR, CCPA, and HIPAA set rules for personal data. Security teams help prove the company follows them.", a:"Read GDPR Article 32, 'Security of processing'."}
  ],
  roles:[["Data Security Analyst","$85k\u2013$120k"],["Privacy Analyst","$80k\u2013$120k"],["Data Protection Officer","$130k\u2013$190k"]],
  certs:["CIPP/US or CIPP/E","CIPT","CompTIA Security+"],
  tools:["Microsoft Purview","Varonis","Veeam","AWS KMS","HashiCorp Vault"],
  project:{title:"Data inventory", objective:"Build a simple data map for a pretend small business.", steps:["List five data types the business holds (customers, payroll, etc.)","Classify each and note where it is stored","Mark who has access to each","Choose an encryption and backup control for each","Write the restore test you'd run every quarter"], insight:"Backups you've never restored are hopes, not backups. Test the restore."},
  quiz:[
    {q:"In the 3-2-1 backup rule, the '1' means\u2026", o:["One admin","One copy offsite","One day retention"], a:1},
    {q:"TLS protects data\u2026", o:["At rest","In transit","In the recycle bin"], a:1}
  ]
},
{
  id:"identity", n:7, name:"Identity & Access", short:"Who you are, what you can touch", img:"img/identity.webp", hue:"teal",
  big:"Identity is the new perimeter. Most breaches start with a stolen login, not a broken firewall.",
  minute:"Identity and Access Management (IAM) proves who someone is (authentication), decides what they may do (authorization), and keeps that tidy over time. Key ideas: MFA, single sign-on, least privilege, role-based access, privileged access management, and regular access reviews.",
  concepts:[
    {t:"Authentication vs authorization", b:"Authentication answers 'who are you?' Authorization answers 'what are you allowed to do?' Mixing them up causes real bugs.", a:"Give one everyday example of each from your bank app."},
    {t:"MFA & passkeys", b:"Multi-factor needs two of: something you know, have, or are. Phishing-resistant options like passkeys and security keys beat SMS codes.", a:"Turn on a passkey or authenticator app for your main email."},
    {t:"Least privilege & RBAC", b:"Give people only the access their job needs. Role-based access control groups permissions by job role so access is consistent and reviewable.", a:"List the roles in a small clinic and what each should access."},
    {t:"SSO, Active Directory & Entra ID", b:"Single sign-on lets one strong login unlock many apps. Active Directory runs on-prem identity; Microsoft Entra ID runs it in the cloud. Most companies run both.", a:"Compare AD and Entra ID across authentication, devices, and policies."},
    {t:"Access reviews & PAM", b:"Managers regularly confirm who still needs access. Privileged Access Management vaults admin passwords and gives admin rights just in time.", a:"Find one account you no longer use and delete it."}
  ],
  roles:[["IAM Analyst","$75k\u2013$110k"],["IAM Engineer","$110k\u2013$155k"],["Identity Architect","$145k\u2013$195k"]],
  certs:["Microsoft SC-300","Okta Certified Professional","CompTIA Security+","CISSP (later)"],
  tools:["Microsoft Entra ID","Active Directory","Okta","CyberArk","SailPoint"],
  project:{title:"Least-privilege AWS account", objective:"Set up an AWS free-tier account the way a security team would.", steps:["Lock away the root user and turn on MFA","Create IAM Identity Center users and two groups","Give one group read-only access to S3","Write a custom least-privilege policy for one bucket","Turn on CloudTrail and find your own login event"], insight:"Design so that one stolen credential cannot become a full breach. Small blast radius is the goal."},
  quiz:[
    {q:"Which MFA method resists phishing best?", o:["SMS code","Email link","Passkey / security key"], a:2},
    {q:"Giving users only the access their job needs is\u2026", o:["Defense in depth","Least privilege","Separation of duties"], a:1},
    {q:"'What are you allowed to do?' is\u2026", o:["Authentication","Authorization","Accounting"], a:1}
  ]
},
{
  id:"cloud", n:8, name:"Cloud Security", short:"AWS, Azure, containers", img:"img/cloud.webp", hue:"cyan",
  big:"In the cloud, a single wrong setting can expose millions of records. Misconfiguration is the top cloud risk.",
  minute:"Cloud security protects workloads in AWS, Azure, and Google Cloud. You need the shared responsibility model, secure identity, network design (VPCs, security groups), logging, posture management (CSPM), and container and Kubernetes security.",
  concepts:[
    {t:"Shared responsibility", b:"The provider secures the cloud (data centers, hardware). You secure what you put in it: data, identities, settings. Most cloud breaches are on the customer side.", a:"Draw the split for IaaS, PaaS, and SaaS."},
    {t:"Misconfiguration", b:"Public storage buckets, open security groups, and over-powered roles cause most cloud incidents. Posture tools (CSPM) scan for them continuously.", a:"Read one news story about a leaked public S3 bucket."},
    {t:"VPCs & security groups", b:"A VPC is your private network in the cloud with public and private subnets. Security groups act as per-server firewalls.", a:"Sketch a VPC with a public load balancer and private app servers."},
    {t:"Cloud logging", b:"CloudTrail, Azure Activity Logs, and VPC Flow Logs record who did what. Without them, you can't investigate anything.", a:"Turn on CloudTrail in a free-tier account and read one event."},
    {t:"Containers & Kubernetes", b:"Scan images for vulnerabilities, don't run as root, limit pod permissions, and isolate namespaces.", a:"Run a free image scan with Trivy on any public Docker image."}
  ],
  roles:[["Cloud Security Analyst","$95k\u2013$135k"],["Cloud Security Engineer","$130k\u2013$180k"],["Cloud Security Architect","$160k\u2013$220k"]],
  certs:["AWS Security Specialty","Azure AZ-500","CCSK","CCSP"],
  tools:["AWS GuardDuty","Security Hub","Microsoft Defender for Cloud","Wiz","Trivy"],
  project:{title:"Investigate a leaked key", objective:"Simulate a compromised access key in AWS and contain it.", steps:["Create a test IAM user and key with limited rights","Use the key to list buckets from the CLI","Find the activity in CloudTrail","Disable the key and revoke sessions","Write a short incident timeline"], insight:"Containment beats perfection. Disable first, investigate second, rotate everything third."},
  quiz:[
    {q:"Under shared responsibility, who secures your S3 bucket settings?", o:["The cloud provider","You, the customer","Nobody"], a:1},
    {q:"The #1 cause of cloud breaches is\u2026", o:["Zero-day exploits","Misconfiguration","Solar flares"], a:1}
  ]
},
{
  id:"soc", n:9, name:"SOC & Incident Response", short:"Detect, investigate, respond", img:"img/soc.webp", hue:"amber",
  big:"Prevention eventually fails. The SOC makes sure you notice fast and respond well.",
  minute:"A Security Operations Center watches logs from endpoints, network, identity, cloud, and apps in a SIEM. Analysts triage alerts, investigate, and escalate. Incident response follows a playbook: prepare, detect, contain, eradicate, recover, and learn.",
  concepts:[
    {t:"SIEM", b:"A SIEM collects logs from everywhere and runs detection rules across them. Splunk, Microsoft Sentinel, and Elastic are common. More context means better detection.", a:"Try the free Splunk Boss of the SOC dataset or the Sentinel training lab."},
    {t:"Alert triage", b:"Tier 1 analysts decide fast: real threat, false positive, or needs more digging. Good notes and consistent steps matter more than speed alone.", a:"Write a five-step checklist for triaging a 'suspicious login' alert."},
    {t:"MITRE ATT&CK", b:"A public map of real attacker tactics and techniques. SOCs use it to name what they see and find gaps in detection.", a:"Pick one technique, like T1566 Phishing, and read how to detect it."},
    {t:"Incident response lifecycle", b:"NIST describes Preparation; Detection & Analysis; Containment, Eradication & Recovery; and Post-Incident Activity. Lessons learned is the step teams skip most.", a:"Read a public incident report and map it to these phases."},
    {t:"Threat intelligence", b:"Information about attackers' tools, infrastructure, and behaviour. Use it to tune detections, not just to block lists of IPs.", a:"Subscribe to one free threat intel feed, like CISA advisories."}
  ],
  roles:[["SOC Analyst Tier 1","$60k\u2013$85k"],["SOC Analyst Tier 2 / IR","$85k\u2013$120k"],["Detection Engineer","$120k\u2013$165k"],["IR Lead / DFIR","$130k\u2013$180k"]],
  certs:["CompTIA CySA+","Blue Team Level 1","Microsoft SC-200","GIAC GCIH"],
  tools:["Splunk","Microsoft Sentinel","Elastic","CrowdStrike","TheHive"],
  project:{title:"Run a phishing investigation", objective:"Investigate a sample phishing email end to end like a Tier 1 analyst.", steps:["Download a sample phishing email (.eml) from a public training set","Pull the sender, links, and attachment hashes","Check them in VirusTotal and URLScan","Decide: contain, escalate, or close","Write a ticket with evidence and next steps"], insight:"A great ticket lets the next analyst pick up without asking you a single question."},
  quiz:[
    {q:"Which tool collects logs from many sources and runs detections?", o:["EDR","SIEM","VPN"], a:1},
    {q:"The NIST IR phase most often skipped is\u2026", o:["Detection","Containment","Post-incident lessons learned"], a:2}
  ]
},
{
  id:"offensive", n:10, name:"Offensive Security", short:"Red team and pentesting", img:"img/offensive.webp", hue:"red",
  big:"To defend well, think like an attacker. Ethical hackers break in with permission so the bad ones can't.",
  minute:"Offensive security tests defenses by attacking them legally. Penetration testers find and prove vulnerabilities within a scope. Red teams emulate real adversaries end to end. Everything starts with written authorization and rules of engagement.",
  concepts:[
    {t:"Authorization first", b:"Testing without written permission is a crime. Every engagement has a scope, rules of engagement, and a signed agreement.", a:"Read a sample rules of engagement document."},
    {t:"Pentest phases", b:"Reconnaissance, scanning, gaining access, maintaining access, and reporting. The report is the product the client pays for.", a:"Map one Hack The Box or TryHackMe room to these phases."},
    {t:"Recon & scanning", b:"Gather public info (OSINT), then scan for live hosts, open ports, and services with tools like Nmap.", a:"Scan your own lab with nmap -sV and read the results."},
    {t:"Red vs blue vs purple", b:"Red attacks, blue defends, purple teams sit together so each attack becomes a better detection.", a:"Write one red action and the blue detection that would catch it."},
    {t:"Reporting", b:"Rate each finding by risk, show evidence, and give clear fixes. Executives read the summary; engineers read the details.", a:"Read a public sample pentest report."}
  ],
  roles:[["Junior Penetration Tester","$75k\u2013$100k"],["Penetration Tester","$100k\u2013$145k"],["Red Team Operator","$130k\u2013$185k"]],
  certs:["CompTIA PenTest+","eJPT","OSCP","PNPT"],
  tools:["Nmap","Burp Suite","Metasploit","BloodHound","Kali Linux"],
  project:{title:"Your first box", objective:"Complete one beginner box on TryHackMe or Hack The Box and write it up.", steps:["Pick a beginner box and note the scope","Run recon and an Nmap scan","Find and exploit one vulnerability","Escalate to admin or root","Write a short professional report with fixes"], insight:"Your write-ups are your portfolio. Hiring managers read reports, not screenshots of flags."},
  quiz:[
    {q:"What must exist before any penetration test begins?", o:["A cool hacker name","Written authorization and scope","A zero-day exploit"], a:1},
    {q:"Teams that combine attack and defense in real time are\u2026", o:["Red","Blue","Purple"], a:2}
  ]
},
{
  id:"grc", n:11, name:"Governance, Risk & Compliance", short:"Policies, frameworks, audits", img:"img/grc.webp", hue:"violet",
  big:"GRC turns security into decisions leadership can make: what risk we accept, what we fix, and how we prove it.",
  minute:"Governance sets direction and policy, risk management finds and ranks risks, and compliance proves you meet frameworks and laws. You'll work with NIST CSF 2.0, ISO 27001, SOC 2, PCI DSS, HIPAA, and regulations like NIS2 and DORA. Strong communication matters as much as technical depth.",
  concepts:[
    {t:"NIST CSF 2.0", b:"Six functions: Govern, Identify, Protect, Detect, Respond, Recover. It's the most common way to describe a security program to executives.", a:"Rate a small company from 1\u20135 on each of the six functions."},
    {t:"ISO 27001 & SOC 2", b:"ISO 27001 certifies an information security management system. SOC 2 is an auditor's report on controls, very common for SaaS vendors.", a:"Read the list of ISO 27001 Annex A control themes."},
    {t:"Risk register", b:"A living list of risks with likelihood, impact, owner, and treatment: mitigate, transfer, avoid, or accept.", a:"Write three risks for a dental office with an owner for each."},
    {t:"Policies & controls", b:"Policies say what must happen, standards say how, and controls are the actual safeguards. Auditors test the controls.", a:"Draft a one-page acceptable use policy."},
    {t:"KPIs, KRIs & audits", b:"KPIs measure how well the program runs; KRIs warn when risk is rising. Internal audit checks that controls work as described.", a:"Pick one KPI and one KRI for a patching program."}
  ],
  roles:[["GRC Analyst","$75k\u2013$110k"],["IT Auditor","$80k\u2013$120k"],["GRC Manager","$130k\u2013$175k"],["CISO","$200k+"]],
  certs:["CompTIA Security+","ISACA CISA","ISACA CRISC","CISSP","ISO 27001 Lead Implementer"],
  tools:["ServiceNow GRC","Archer","Vanta","Drata","Excel (still!)"],
  project:{title:"Mini security assessment", objective:"Assess a pretend 20-person company against NIST CSF 2.0.", steps:["Write a two-paragraph company profile","Score each CSF function with evidence","Build a risk register with five risks","Choose a treatment and owner for each","Write a one-page executive summary"], insight:"Executives don't buy controls, they buy reduced risk. Always tie a finding to business impact."},
  quiz:[
    {q:"Which is NOT one of the NIST CSF 2.0 functions?", o:["Govern","Detect","Exploit","Recover"], a:2},
    {q:"Buying cyber insurance is which risk treatment?", o:["Avoid","Transfer","Accept"], a:1}
  ]
},
{
  id:"human", n:12, name:"The Human Layer", short:"Awareness and culture", img:"img/human.webp", hue:"teal",
  big:"People are not the weakest link. Untrained people are. Good training turns staff into sensors.",
  minute:"The human layer covers security awareness, phishing simulations, social engineering defense, and a culture where people report mistakes quickly. It wraps every other layer, because every layer has people operating it.",
  concepts:[
    {t:"Phishing", b:"Fake messages that trick people into clicking, paying, or sharing logins. Look for urgency, odd senders, and links that don't match.", a:"Hover over a link in a suspicious email and compare the real URL."},
    {t:"Social engineering", b:"Pretexting, vishing (voice), and smishing (text) manipulate trust. Attackers research targets on LinkedIn first.", a:"Check what a stranger could learn about your job from your public profiles."},
    {t:"Awareness programs", b:"Short, frequent training beats one annual video. Measure report rates, not just click rates.", a:"Design a 3-minute monthly micro-lesson topic list."},
    {t:"Just culture", b:"If people fear blame, they hide mistakes. Thank the person who reports a click quickly; that report can stop a breach.", a:"Write the message you'd send to someone who reported clicking a phish."}
  ],
  roles:[["Security Awareness Specialist","$70k\u2013$105k"],["Social Engineering Tester","$90k\u2013$130k"]],
  certs:["SANS SSAP","CompTIA Security+"],
  tools:["KnowBe4","Proofpoint Security Awareness","GoPhish"],
  project:{title:"Run a mini awareness campaign", objective:"Design a one-month awareness campaign for a small team (no real phishing without permission).", steps:["Pick four weekly topics","Write a short tip for each week","Create a simple 'report phish' instruction","Plan how you'll measure success","Present it as a one-page plan"], insight:"The best metric is how fast people report, not how few click. Fast reports shrink incidents."},
  quiz:[
    {q:"A phishing attempt over a phone call is called\u2026", o:["Smishing","Vishing","Whaling"], a:1},
    {q:"The best awareness metric is usually\u2026", o:["Click rate only","Report rate and speed","Training hours"], a:1}
  ]
}
];

window.PATH = [
  {stage:"Start", time:"0\u20133 months", title:"Build the base", what:"Networking, Linux, Windows, and security basics.", layers:["foundations","physical","human"], certs:"A+ / Network+ / Security+", jobs:"Help Desk, IT Support"},
  {stage:"Entry", time:"3\u201312 months", title:"Pick a lane and get hands-on", what:"Home labs, TryHackMe, one portfolio project per layer you like.", layers:["soc","identity","endpoint","grc"], certs:"Security+, CySA+, SC-200 or SC-300", jobs:"SOC Analyst T1, IAM Analyst, GRC Analyst, Jr. Vulnerability Analyst"},
  {stage:"Mid", time:"1\u20134 years", title:"Go deep in one specialty", what:"Own real systems, lead investigations or audits, write detections or policies.", layers:["network","perimeter","cloud","application","data","offensive"], certs:"AWS Security, AZ-500, OSCP, CISA, CRISC", jobs:"Security Engineer, Cloud Security, Pentester, IT Auditor"},
  {stage:"Senior", time:"4\u20138 years", title:"Design and lead", what:"Architect defenses across layers, mentor people, talk risk with executives.", layers:["cloud","grc","soc"], certs:"CISSP, CISM, CCSP", jobs:"Security Architect, GRC Manager, IR Lead, Detection Lead"},
  {stage:"Leader", time:"8+ years", title:"Run the program", what:"Own strategy, budget, and board reporting across every layer.", layers:["grc"], certs:"CISSP, CISM, MBA (optional)", jobs:"Director of Security, CISO"}
];

window.TERMS = [
  ["Zero Trust","Never trust, always verify: check user, device, and context for every request."],
  ["Zero-day","A vulnerability attackers exploit before a fix exists."],
  ["CVE","A public ID for a known vulnerability, like CVE-2021-44228 (Log4Shell)."],
  ["CVSS","A 0\u201310 severity score for vulnerabilities."],
  ["IOC","Indicator of compromise: evidence like a bad IP, hash, or domain."],
  ["Ransomware","Malware that encrypts data and demands payment."],
  ["Blast radius","How much damage one compromised account or system can cause."],
  ["Defense in depth","Layered controls so one failure doesn't mean a breach."],
  ["Hash","A fixed fingerprint of data; any change gives a new hash."],
  ["Least privilege","Only the access needed to do the job, nothing more."],
  ["Phishing","Deceptive messages that trick people into giving access."],
  ["SIEM","System that centralizes logs and runs detection rules."],
  ["EDR","Tool that records and responds to activity on endpoints."],
  ["MFA","Logging in with two or more kinds of proof."],
  ["Threat actor","The person or group behind an attack."],
  ["Lateral movement","Spreading from one compromised system to others."]
];
