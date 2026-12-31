# MTP Network Field Manual

**دفترچه میدانی شبکه، لینوکس و VoIP** — مرجع دوزبانه و آفلاین مهندسی شبکه و زیرساخت، ساخته‌شده توسط **مهدی ترکمان پری** (Network Engineer & Infrastructure Specialist).

**461 commands across 24 categories** covering Linux, systemd, network troubleshooting, DNS/DHCP, MikroTik RouterOS, Cisco switching and routing, OSPF/BGP and subnetting, VPN, firewall and hardening, VoIP (Asterisk / FreePBX / Issabel), packet capture, monitoring, backup, virtualization, web/TLS, wireless, IPv6, HA/QoS, automation and Git, Proxmox and Docker, databases and mail, LVM/RAID/NFS, and advanced security auditing.

## Live demo

**https://imlilmehdi.github.io/mtp-network-field-manual/**

Open it on phone or desktop. After the first load it can be installed as a PWA and used offline.

## Features

- **Bilingual Persian / English** with full RTL/LTR switching; Persian is the default.
- Every command explains **what it is for, why it helps, when to use it, risk level, safety/rollback notes, difficulty, and a filled example**.
- Instant search and filters by category, risk, difficulty, and favorites; one-click copy.
- **Interactive terminal labs:** 18 scenarios and 94 steps across network troubleshooting, Linux/systemd, MikroTik NAT, Cisco VLANs, VoIP/PJSIP, and Linux security. Type commands, get simulated output and instant correction, use progressive hints, skip with explanation, and receive a score out of 100 with a review list. Nothing runs on your real system.
- 5 zero-to-production workflows (40 detailed steps, each with copy-ready commands, explanation and verification), 17 practice drills, and a 20-question quiz.
- Favorites and practice progress saved locally; JSON/Markdown export; print/PDF.
- Clean card home menu, quick tools, and bottom navigation; dark/light themes; mobile layout with no overflowing text.
- Offline-first single file with PWA support for internet outages.
- Font Awesome icons embedded as offline SVG (no emoji, no CDN). Icons: Font Awesome Free (CC BY 4.0).

## How to run

### Option 1 — GitHub Pages (easiest)

Open the live demo above. No installation, account, or server is required.

### Option 2 — Offline single file

Download or clone this repository and open `index.html` in any modern browser (double-click it). No internet, build step, package manager, or server is required.

```bash
git clone https://github.com/imlilmehdi/mtp-network-field-manual.git
cd mtp-network-field-manual
# then open index.html in your browser
```

### Option 3 — Local server (optional, enables PWA install locally)

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Safety

High-risk commands are clearly marked. Before running anything on a real system, take a backup, confirm the target, and prepare a rollback plan. Use these commands only on systems you own or are explicitly authorized to administer. The interactive labs are simulations and never execute commands on your machine.

## Repository contents

| File | Purpose |
| --- | --- |
| `index.html` | The complete offline application (UI, data, labs, quiz) |
| `manifest.webmanifest` | PWA manifest |
| `sw.js` | Service worker for offline caching |
| `icon.svg` | App icon |
| `LICENSE` | Copyright notice |

## Author

**Mehdi Torkaman Pari** — Network Engineer & Infrastructure Specialist  
Website: https://mahditorkamanpari.ir · GitHub: https://github.com/imlilmehdi

Copyright © Mehdi Torkaman Pari. All rights reserved.
