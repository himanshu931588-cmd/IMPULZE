# ⚡ IMPULZE — Student-Driven Tech Community Web Portal

> **Connect. Create. Collaborate. Grow.**  
> A student-driven tech community built to bring together curious minds, passionate learners, and future innovators through hackathons, hands-on workshops, open-source labs, and industry mentorship.

🌐 **Live Site (GitHub Pages):** [https://implulze.xyz/](https://implulze.xyz/)

---

## 🌟 Key Features & Experience

1. **Interactive Hero Logo Stage (`index.html`, `main.js`, `three-scene.js`)**:
   - Interactive **IMPULZE** wordmark with a draggable/keyboard-accessible capsule slider `E`, 3D cylindrical word drum, mosaic canvas & star-iris reveal, and vertical verb ticker.
   - **Sunlit Studio Video Backdrop (`public/studio-bg.mp4`)** paired with **3D WebGL Sunbeam Dust Motes (`three-scene.js`)** synchronized with cursor parallax, scroll depth, and logo slider scrubbing.
   - Crisp top navigation bar with full **IMPULZE** wordmark, sound-effects toggle (`Web Audio API`), and single-line **Join Us** CTA.

2. **Founding Builders & Launch Content**:
   - **Day-1 Wave & Founding Member Perks**: Highlights early access to Core & Campus Lead roles, voting rights on the inaugural workshop, direct access to the 6-member core team, and Day-1 squad/repo onboarding.
   - **What You Can Build Here**: Four Day-1 starter project & open-source tracks (*Campus Study & RAG Copilot*, *IMPULZE CLI & Event Toolkit*, *HackSprint Squad Finder*, and *Peer Demo & Code Review Hub*).
   - **2027 Launch Roadmap**: Chronological milestone cards (*Jan 2027: Community Kickoff AMA*, *Feb 2027: First Hands-On Workshop*, *Mar 2027: IMPULZE HackSprint 2027*) with category filters and WhatsApp **Notify Me** buttons.
   - **Interactive First-Event Poll & Topic Request Box**: Visitors can vote on the first event (*GenAI Workshop*, *Mini Hackathon*, *Open Source Intro*, *Career AMA*) or submit custom topic suggestions with live percentage bars and `localStorage` persistence.

3. **"IMPULZE OS" Interactive Terminal (`main.js`)**:
   - Embedded command-line console supporting `help`, `about`, `mission`, `events`, `ca`, `warp`, `whatsapp`, `insta`, `linkedin`, and `clear`, plus clickable command chips.

4. **Core Squad & Partner / Contact Hub (`team.html`, `contact.html`)**:
   - **Core Squad**: Profiles with photos, roles, and LinkedIn/GitHub links for the 6 student leads.
   - **Partner & Contact (`#contact` and `/contact`)**: Inquiry category tabs (*Sponsorship & Partnerships*, *Campus Chapter / Collaboration*, *Speaker / Mentor*, *General Query*), one-click email copy (`devimpulze@gmail.com`), 24–48 hour reply SLA, core points of contact (*Shreyash Satsangi* & *Himanshu Mishra*), **Request Sponsorship Deck** pre-fill, and a lightweight 5-field inquiry form.

5. **Design System (`styles.css`)**:
   - Built in an Obsidian (`#07060A`), Warm Cream (`#F3ECE0`), and Electric Coral (`#FF5353`) palette using `Space Grotesk`, `Orbitron`, `Cormorant Garamond`, and `JetBrains Mono`.

---

## 🚀 Quick Start (Running Locally)

### Option 1: Built-in Node Server (Recommended)
```bash
node server.js
```
Then open your browser and visit:
- **Home:** `http://localhost:3000`
- **About:** `http://localhost:3000/about`
- **Programs & Starter Tracks:** `http://localhost:3000/programs`
- **2027 Roadmap & Poll:** `http://localhost:3000/events`
- **Core Squad:** `http://localhost:3000/team`
- **Community & Perks:** `http://localhost:3000/community`
- **Partner & Contact:** `http://localhost:3000/contact`

### Option 2: Direct Browser Open
You can also open `index.html` directly in Chrome, Edge, Firefox, or Safari.

---

## 📂 Project Structure

```text
IMPULZE/
├── index.html              # Main landing page (hero stage, perks, tracks, roadmap, poll, team, contact)
├── about.html              # Mission, Campus Ambassador callout, and IMPULZE OS terminal
├── programs.html           # Core program tracks and Day-1 starter project ideas
├── events.html             # 2027 Launch Roadmap and interactive first-event poll
├── team.html               # 6-member Core Squad profiles and Campus Lead callout
├── community.html          # Official channels, Founding Builders signals, perks, and FAQs
├── contact.html            # Dedicated Partner & Contact route (/contact)
├── styles.css              # Design tokens, glassmorphism cards, responsive layout & typography
├── main.js                 # Audio synthesizer, logo slider, terminal, poll, modals & contact form
├── three-scene.js          # Three.js r128 atmospheric 3D sunbeam dust motes engine
├── server.js               # Zero-dependency local Node.js HTTP server (with HTTP 206 video range support)
├── package.json            # Project manifest
├── CNAME                   # Custom domain for GitHub Pages (implulze.xyz)
└── public/
    ├── impulze-logo.jpg    # Official IMPULZE brand logo
    ├── studio-bg.mp4       # Ambient studio background video
    ├── team-deepak.jpg     # Team profile photo
    ├── team-himanshu.jpg   # Team profile photo
    ├── team-samayra.jpg    # Team profile photo
    ├── team-shreyash.jpg   # Team profile photo
    └── team-virakshab.jpg  # Team profile photo
```

---

## 🌐 Official Links & Contact
- **Live Website (GitHub Pages):** [https://implulze.xyz/](https://implulze.xyz/)
- **Email:** [devimpulze@gmail.com](mailto:devimpulze@gmail.com)
- **WhatsApp Community:** [https://chat.whatsapp.com/IpTfIdTS9Bm5WBO43zczS9](https://chat.whatsapp.com/IpTfIdTS9Bm5WBO43zczS9)
- **Instagram:** [https://www.instagram.com/devimpulze/](https://www.instagram.com/devimpulze/)
- **LinkedIn:** [https://www.linkedin.com/company/144152111/](https://www.linkedin.com/company/144152111/)
