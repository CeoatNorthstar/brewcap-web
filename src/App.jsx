import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #0a0a0a;
    --white: #f5f5f2;
    --gray-100: #f0efeb;
    --gray-200: #e0dfd9;
    --gray-300: #c8c6be;
    --gray-400: #9a9890;
    --gray-500: #6b6960;
    --gray-600: #4a4840;
    --gray-700: #2e2c28;
    --gray-800: #1c1a17;
    --border: rgba(10,10,10,0.1);
    --border-strong: rgba(10,10,10,0.2);
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --black: #f5f5f2;
      --white: #0c0c0a;
      --gray-100: #111110;
      --gray-200: #1a1917;
      --gray-300: #2a2926;
      --gray-400: #4a4845;
      --gray-500: #6e6c68;
      --gray-600: #9a9890;
      --gray-700: #c8c6be;
      --gray-800: #e0dfd9;
      --border: rgba(245,245,242,0.08);
      --border-strong: rgba(245,245,242,0.15);
    }
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--white);
    color: var(--black);
    line-height: 1.6;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  /* NAV */
  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 3rem;
    height: 60px;
    background: color-mix(in srgb, var(--white) 85%, transparent);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border-bottom: 1px solid var(--border);
  }

  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--black);
    text-decoration: none;
    letter-spacing: -0.01em;
  }

  .nav-links {
    display: flex;
    gap: 2.5rem;
    list-style: none;
  }

  .nav-links a {
    color: var(--gray-500);
    text-decoration: none;
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    transition: color 0.2s;
  }

  .nav-links a:hover { color: var(--black); }

  .nav-cta {
    background: var(--black);
    color: var(--white) !important;
    padding: 0.5rem 1.25rem !important;
    border-radius: 6px;
    transition: opacity 0.2s !important;
  }

  .nav-cta:hover { opacity: 0.8 !important; color: var(--white) !important; }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 7rem 3rem 4rem;
    gap: 4rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .hero-left { }

  .hero-tag {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gray-500);
    border: 1px solid var(--border-strong);
    padding: 0.35rem 0.85rem;
    border-radius: 3px;
    margin-bottom: 2rem;
  }

  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3rem, 5vw, 4.5rem);
    font-weight: 900;
    line-height: 1.0;
    letter-spacing: -0.03em;
    margin-bottom: 1.5rem;
    color: var(--black);
  }

  .hero h1 em {
    font-style: italic;
    color: var(--gray-500);
  }

  .hero-desc {
    font-size: 1.05rem;
    color: var(--gray-500);
    line-height: 1.8;
    max-width: 440px;
    margin-bottom: 2.5rem;
    font-weight: 300;
  }

  .hero-actions {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .btn-dark {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--black);
    color: var(--white);
    padding: 0.85rem 2rem;
    border-radius: 6px;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
    transition: opacity 0.2s;
    letter-spacing: 0.01em;
  }

  .btn-dark:hover { opacity: 0.75; }

  .btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--gray-500);
    padding: 0.85rem 0;
    font-size: 0.9rem;
    font-weight: 500;
    text-decoration: none;
    border-bottom: 1px solid var(--border-strong);
    transition: color 0.2s, border-color 0.2s;
  }

  .btn-ghost:hover { color: var(--black); border-color: var(--black); }

  /* HERO VISUAL */
  .hero-right {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .menubar-mockup {
    width: 100%;
    max-width: 420px;
    background: var(--gray-100);
    border: 1px solid var(--border-strong);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 40px 80px rgba(0,0,0,0.1), 0 8px 24px rgba(0,0,0,0.06);
  }

  .mockup-bar {
    background: var(--gray-200);
    padding: 0.6rem 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--border);
    font-size: 0.75rem;
    color: var(--gray-500);
    font-family: 'DM Mono', monospace;
  }

  .mockup-dots {
    display: flex;
    gap: 0.4rem;
  }

  .mockup-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--gray-300);
  }

  .mockup-body {
    padding: 1.5rem;
  }

  .mockup-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
    color: var(--black);
  }

  .mockup-stat {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.6rem 0;
    border-bottom: 1px solid var(--border);
    font-size: 0.85rem;
  }

  .mockup-stat-label { color: var(--gray-500); font-weight: 400; }
  .mockup-stat-val { color: var(--black); font-weight: 600; font-family: 'DM Mono', monospace; }

  .mockup-status {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--black);
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--black);
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .mockup-slider-wrap {
    margin-top: 1.25rem;
  }

  .mockup-slider-label {
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    color: var(--gray-500);
    margin-bottom: 0.6rem;
  }

  .mockup-slider-track {
    height: 4px;
    background: var(--gray-300);
    border-radius: 2px;
    position: relative;
    overflow: hidden;
  }

  .mockup-slider-fill {
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 80%;
    background: var(--black);
    border-radius: 2px;
  }

  /* DIVIDER */
  .divider {
    height: 1px;
    background: var(--border);
    margin: 0 3rem;
  }

  /* SECTION */
  .section {
    padding: 7rem 3rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .section-label {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gray-400);
    margin-bottom: 1rem;
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 900;
    letter-spacing: -0.025em;
    line-height: 1.05;
    margin-bottom: 1.25rem;
    color: var(--black);
  }

  .section-title em { font-style: italic; color: var(--gray-400); }

  .section-sub {
    font-size: 1rem;
    color: var(--gray-500);
    max-width: 480px;
    line-height: 1.8;
    font-weight: 300;
  }

  /* HOW IT WORKS */
  .how-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    margin-top: 5rem;
    align-items: start;
  }

  .how-steps {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .how-step {
    display: flex;
    gap: 1.5rem;
    padding: 2rem 0;
    border-bottom: 1px solid var(--border);
    cursor: pointer;
    transition: all 0.2s;
  }

  .how-step:first-child { border-top: 1px solid var(--border); }

  .how-step-num {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 900;
    color: var(--gray-300);
    min-width: 2.5rem;
    line-height: 1;
    transition: color 0.2s;
  }

  .how-step.active .how-step-num { color: var(--black); }

  .how-step-content h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.4rem;
    color: var(--black);
  }

  .how-step-content p {
    font-size: 0.88rem;
    color: var(--gray-500);
    line-height: 1.7;
    font-weight: 300;
  }

  .how-visual {
    position: sticky;
    top: 100px;
    background: var(--gray-100);
    border: 1px solid var(--border-strong);
    border-radius: 12px;
    padding: 2.5rem;
    min-height: 280px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .how-visual-title {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gray-400);
    margin-bottom: 1.5rem;
  }

  .battery-visual {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .battery-bar-wrap {
    position: relative;
    height: 48px;
    background: var(--gray-200);
    border-radius: 6px;
    overflow: hidden;
    border: 1px solid var(--border);
  }

  .battery-bar-fill {
    position: absolute;
    left: 0; top: 0; bottom: 0;
    background: var(--black);
    border-radius: 6px;
    transition: width 0.8s ease;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 0.75rem;
  }

  .battery-bar-pct {
    font-family: 'DM Mono', monospace;
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--white);
  }

  .battery-limit-line {
    position: absolute;
    top: 0; bottom: 0;
    width: 2px;
    background: var(--gray-400);
    transition: left 0.8s ease;
  }

  .battery-limit-label {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    margin-left: 6px;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    color: var(--gray-500);
    white-space: nowrap;
  }

  .battery-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.78rem;
    color: var(--gray-500);
    font-family: 'DM Mono', monospace;
  }

  /* FEATURES */
  .features-section {
    background: var(--gray-100);
    padding: 7rem 0;
  }

  .features-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 3rem;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    margin-top: 4rem;
    border: 1px solid var(--border-strong);
    border-radius: 12px;
    overflow: hidden;
    background: var(--border);
  }

  .feature-card {
    background: var(--white);
    padding: 2.25rem;
    transition: background 0.2s;
  }

  .feature-card:hover { background: var(--gray-100); }

  .feature-num {
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    color: var(--gray-400);
    margin-bottom: 1.25rem;
    letter-spacing: 0.05em;
  }

  .feature-card h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.6rem;
    color: var(--black);
    letter-spacing: -0.01em;
  }

  .feature-card p {
    font-size: 0.875rem;
    color: var(--gray-500);
    line-height: 1.75;
    font-weight: 300;
  }

  /* INSTALL */
  .install-steps {
    margin-top: 4rem;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .install-step {
    display: grid;
    grid-template-columns: 80px 1fr;
    gap: 2rem;
    padding: 2.5rem 0;
    border-bottom: 1px solid var(--border);
    align-items: start;
  }

  .install-step:first-child { border-top: 1px solid var(--border); }

  .install-step-num {
    font-family: 'Playfair Display', serif;
    font-size: 3rem;
    font-weight: 900;
    color: var(--gray-200);
    line-height: 1;
  }

  .install-step-body h3 {
    font-size: 1.05rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--black);
    letter-spacing: -0.01em;
  }

  .install-step-body p {
    font-size: 0.88rem;
    color: var(--gray-500);
    margin-bottom: 1rem;
    line-height: 1.7;
    font-weight: 300;
  }

  .code-block {
    background: var(--gray-800);
    border-radius: 8px;
    padding: 0.9rem 1.1rem;
    font-family: 'DM Mono', monospace;
    font-size: 0.82rem;
    color: var(--gray-100);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    border: 1px solid var(--border);
  }

  .code-prompt { color: var(--gray-500); margin-right: 0.5rem; user-select: none; }

  .copy-btn {
    background: transparent;
    border: 1px solid var(--gray-600);
    color: var(--gray-500);
    border-radius: 4px;
    padding: 0.25rem 0.65rem;
    font-size: 0.7rem;
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    flex-shrink: 0;
    letter-spacing: 0.02em;
  }

  .copy-btn:hover { border-color: var(--gray-400); color: var(--gray-200); }

  /* ERRORS */
  .error-list {
    margin-top: 4rem;
    display: flex;
    flex-direction: column;
    gap: 0;
    border-top: 1px solid var(--border);
  }

  .error-item {
    border-bottom: 1px solid var(--border);
  }

  .error-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    padding: 1.5rem 0;
    cursor: pointer;
    transition: all 0.2s;
    user-select: none;
  }

  .error-header:hover .error-title { color: var(--black); }

  .error-left {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex: 1;
  }

  .error-tag {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gray-400);
    border: 1px solid var(--border-strong);
    padding: 0.2rem 0.6rem;
    border-radius: 3px;
    flex-shrink: 0;
    font-family: 'DM Mono', monospace;
  }

  .error-title {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--gray-500);
    transition: color 0.2s;
    font-style: italic;
    font-family: 'DM Mono', monospace;
    line-height: 1.4;
  }

  .error-chevron {
    color: var(--gray-400);
    font-size: 0.8rem;
    transition: transform 0.25s;
    flex-shrink: 0;
  }

  .error-body {
    padding-bottom: 2rem;
    overflow: hidden;
  }

  .error-body p {
    font-size: 0.9rem;
    color: var(--gray-500);
    line-height: 1.75;
    margin-bottom: 1.25rem;
    font-weight: 300;
  }

  .fix-label {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--black);
    margin-bottom: 0.75rem;
  }

  .fix-steps {
    background: var(--gray-100);
    border: 1px solid var(--border-strong);
    border-radius: 8px;
    padding: 1.25rem 1.5rem;
  }

  .fix-steps ol { padding-left: 1.25rem; }

  .fix-steps li {
    font-size: 0.88rem;
    color: var(--gray-500);
    line-height: 1.8;
    font-weight: 300;
  }

  /* FAQ */
  .faq-list {
    margin-top: 4rem;
    border-top: 1px solid var(--border);
  }

  .faq-item {
    border-bottom: 1px solid var(--border);
  }

  .faq-q {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2rem;
    padding: 1.5rem 0;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 500;
    color: var(--black);
    user-select: none;
    transition: color 0.2s;
    letter-spacing: -0.01em;
  }

  .faq-chevron {
    color: var(--gray-400);
    font-size: 0.8rem;
    transition: transform 0.25s;
    flex-shrink: 0;
  }

  .faq-a {
    overflow: hidden;
  }

  .faq-a p {
    font-size: 0.9rem;
    color: var(--gray-500);
    line-height: 1.8;
    padding-bottom: 1.5rem;
    font-weight: 300;
  }

  /* FOOTER */
  .footer {
    border-top: 1px solid var(--border);
    padding: 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .footer-brand {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--black);
  }

  .footer-links {
    display: flex;
    gap: 2rem;
    list-style: none;
  }

  .footer-links a {
    font-size: 0.85rem;
    color: var(--gray-400);
    text-decoration: none;
    transition: color 0.2s;
  }

  .footer-links a:hover { color: var(--black); }

  .footer-copy {
    font-size: 0.78rem;
    color: var(--gray-400);
    font-family: 'DM Mono', monospace;
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .nav { padding: 0 1.5rem; }
    .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; padding: 6rem 1.5rem 3rem; gap: 3rem; }
    .hero-right { display: none; }
    .section { padding: 5rem 1.5rem; }
    .how-grid { grid-template-columns: 1fr; gap: 3rem; }
    .how-visual { position: static; }
    .features-section { padding: 5rem 0; }
    .features-inner { padding: 0 1.5rem; }
    .features-grid { grid-template-columns: 1fr; }
    .install-step { grid-template-columns: 50px 1fr; gap: 1rem; }
    .footer { flex-direction: column; gap: 1.5rem; text-align: center; padding: 2rem 1.5rem; }
    .footer-links { flex-wrap: wrap; justify-content: center; }
    .divider { margin: 0 1.5rem; }
  }
`;

const features = [
  { num: "01", title: "Sailing Mode", body: "Stop charging at your set limit (default 80%) and run directly from the power adapter. Your battery holds at the cap — no cycling, no wear. Pure SMC-level control." },
  { num: "02", title: "Travel Mode", body: "One-click override to charge to 100% before a trip. When you're back, flip it off and return to your healthy 80% limit." },
  { num: "03", title: "Real-time Power Draw", body: "See exactly how many Watts your Mac is consuming right now — displayed live in the menu bar. Know if you're running light (8W) or heavy (40W+)." },
  { num: "04", title: "Capacity Fade Tracking", body: "Monitor battery health trends over time with graphs showing capacity degradation. Watch your battery age and understand the impact of your charging habits." },
  { num: "05", title: "MagSafe LED Integration", body: "BrewCap syncs with your MagSafe LED for instant visual feedback on charge state — orange for charging, green for capped." },
  { num: "06", title: "Heat Protection", body: "Auto-pause charging if your battery temperature climbs too high. Resumes automatically once it cools down. Keeps thermals safe during heavy workloads." },
  { num: "07", title: "Cycle Count & Battery Age", body: "Know exactly how many charge cycles you've used and how old your battery is. Track the two most critical battery health metrics in one place." },
  { num: "08", title: "Usage Intensity Indicator", body: "See if you're running Light, Moderate, or Heavy load based on real-time power metrics. Helps you understand what drains your battery fastest." },
  { num: "09", title: "Charge Session History", body: "Every charge session is logged with timestamps, duration, power draw, and temperature. Review your charging patterns with interactive graphs." },
  { num: "10", title: "CSV Export", body: "Export all your battery data as CSV for deeper analysis in Excel, Numbers, or custom scripts. Full transparency, no lock-in." },
  { num: "11", title: "Event Log", body: "Debug-level logging of every battery event — SMC calls, charge state changes, temperature spikes. Perfect for power users who want to know everything." },
  { num: "12", title: "Dynamic Menu Bar", body: "Fully customizable — cycle between percentage, time remaining, or power draw (Watts). Color-coded coffee cup icon changes based on battery state." },
];

const howSteps = [
  {
    title: "You set a charge limit",
    body: "Use the slider in the main window to pick your ceiling — 80% by default. BrewCap saves this persistently and reads it every time it checks your battery.",
  },
  {
    title: "BrewCap monitors in the background",
    body: "Every 10 seconds, BrewCap reads your battery level via IOKit. It sits invisibly in the menu bar using no noticeable system resources.",
  },
  {
    title: "Charging stops at your limit",
    body: "Once your battery hits the cap, BrewCap stops the charge and switches the MacBook to draw power directly from the adapter — the battery holds at the limit.",
  },
  {
    title: "Unplug and use battery normally",
    body: "When you unplug, your Mac switches to battery as usual. BrewCap keeps watching and is ready to apply the limit again next time you plug in.",
  },
];

const errors = [
  {
    tag: "GATEKEEPER",
    title: '"BrewCap cannot be opened because it is from an unidentified developer"',
    body: "macOS shows this for any app outside the App Store or without a paid notarization certificate. BrewCap is safe — this is Gatekeeper doing its job.",
    fix: [
      "Close the warning dialog.",
      "Find BrewCap in your Applications folder.",
      "Right-click (or Control-click) the BrewCap icon.",
      'Select "Open" from the context menu.',
      'Click "Open" again in the confirmation dialog.',
      "BrewCap opens and the warning won't appear again.",
    ],
  },
  {
    tag: "QUARANTINE",
    title: '"BrewCap is damaged and can\'t be opened. You should move it to the Trash."',
    body: "Not actually damaged. macOS quarantines unsigned apps downloaded from the internet. Running a single command removes the quarantine flag.",
    fix: null,
    code: "xattr -cr /Applications/BrewCap.app",
  },
  {
    tag: "HOMEBREW",
    title: '"brew: command not found"',
    body: "Homebrew isn't installed or isn't in your shell's PATH. Common on Apple Silicon Macs where Homebrew installs to /opt/homebrew instead of /usr/local.",
    fix: [
      "Install Homebrew using the command in Step 1 of the install guide above.",
      'On Apple Silicon, add Homebrew to your PATH by running the command below, then restart Terminal.',
    ],
    code: 'echo \'eval "$(/opt/homebrew/bin/brew shellenv)"\' >> ~/.zprofile && eval "$(/opt/homebrew/bin/brew shellenv)"',
  },
  {
    tag: "TAP",
    title: '"Error: Cask \'brewcap\' is unavailable"',
    body: "The BrewCap tap hasn't been added to Homebrew yet. Run the tap command first, then install.",
    fix: ["Run brew tap CeoatNorthstar/brewcap", "Then run brew install --cask brewcap again."],
  },
  {
    tag: "PERMISSIONS",
    title: "Notifications from BrewCap aren't appearing",
    body: "macOS requires notification permissions to be granted manually for apps installed outside the App Store.",
    fix: [
      "Open System Settings.",
      "Go to Notifications.",
      "Find BrewCap in the list and enable Allow Notifications.",
      "Quit and reopen BrewCap from the menu bar.",
    ],
  },
];

const faqs = [
  {
    q: "Does BrewCap actually stop charging, or just send a notification?",
    a: "BrewCap actually stops charging using direct SMC (System Management Controller) commands. When your battery hits the limit, it cuts the charge circuit at the hardware level and switches your Mac to run directly off the power adapter — the battery stays at the cap without cycling. This is true hardware-level control, the same method used by AlDente and other professional battery tools.",
  },
  {
    q: "Why limit to 80%?",
    a: "Lithium-ion batteries degrade faster when held at high charge levels for extended periods. Keeping your battery between 20–80% significantly extends its total lifespan. For a MacBook that stays plugged in most of the day, this makes a measurable difference over months and years.",
  },
  {
    q: "Does it work on Apple Silicon — M1, M2, M3, M4?",
    a: "Yes. BrewCap is compiled as a universal binary and runs natively on both Apple Silicon and Intel Macs. Requires macOS 13 Ventura or later.",
  },
  {
    q: "Is BrewCap free?",
    a: "Completely free. No subscriptions, no paywalled features, no in-app purchases. BrewCap is a personal project shared openly.",
  },
  {
    q: "How do I update BrewCap?",
    a: 'Since it\'s installed via Homebrew, updating is one command: brew upgrade --cask brewcap',
  },
  {
    q: "How do I uninstall BrewCap?",
    a: "Run brew uninstall --cask brewcap in Terminal. This removes the app completely.",
  },
];

function CodeLine({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="code-block">
      <span>
        <span className="code-prompt">$</span> {code}
      </span>
      <button className="copy-btn" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}

function Accordion({ items, type }) {
  const [open, setOpen] = useState(null);
  const toggle = (i) => setOpen(open === i ? null : i);

  if (type === "error") {
    return (
      <div className="error-list">
        {items.map((item, i) => (
          <div key={i} className="error-item">
            <div className="error-header" onClick={() => toggle(i)}>
              <div className="error-left">
                <span className="error-tag">{item.tag}</span>
                <span className="error-title">{item.title}</span>
              </div>
              <span className="error-chevron" style={{ transform: open === i ? "rotate(180deg)" : "none" }}>▼</span>
            </div>
            {open === i && (
              <div className="error-body">
                <p>{item.body}</p>
                {item.fix && (
                  <>
                    <div className="fix-label">How to fix</div>
                    <div className="fix-steps">
                      <ol>{item.fix.map((s, j) => <li key={j}>{s}</li>)}</ol>
                    </div>
                  </>
                )}
                {item.code && <div style={{ marginTop: "1rem" }}><CodeLine code={item.code} /></div>}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div key={i} className="faq-item">
          <div className="faq-q" onClick={() => toggle(i)}>
            {item.q}
            <span className="faq-chevron" style={{ transform: open === i ? "rotate(180deg)" : "none" }}>▼</span>
          </div>
          {open === i && (
            <div className="faq-a">
              <p>{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function HowItWorks() {
  const [active, setActive] = useState(0);
  const filledPcts = [30, 62, 80, 55];
  const limitPct = 80;

  return (
    <div className="how-grid">
      <div className="how-steps">
        {howSteps.map((step, i) => (
          <div key={i} className={`how-step ${active === i ? "active" : ""}`} onClick={() => setActive(i)}>
            <div className="how-step-num">0{i + 1}</div>
            <div className="how-step-content">
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </div>
        ))}
      </div>
      <div>
        <div className="how-visual">
          <div className="how-visual-title">Battery State — Step 0{active + 1}</div>
          <div className="battery-visual">
            <div className="battery-bar-wrap">
              <div className="battery-bar-fill" style={{ width: `${filledPcts[active]}%` }}>
                {filledPcts[active] > 20 && <span className="battery-bar-pct">{filledPcts[active]}%</span>}
              </div>
              <div className="battery-limit-line" style={{ left: `${limitPct}%` }}>
                <span className="battery-limit-label">Limit</span>
              </div>
            </div>
            <div className="battery-meta">
              <span>0%</span>
              <span style={{ position: "relative", left: "-10px" }}>80% limit</span>
              <span>100%</span>
            </div>
            <div style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--gray-500)", fontFamily: "'DM Mono', monospace" }}>
              {active === 0 && "Charging · 30% · 24°C"}
              {active === 1 && "Charging · 62% · 26°C"}
              {active === 2 && "Capped · Drawing from adapter · 80%"}
              {active === 3 && "On battery · 55% · 22°C"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BrewCap() {
  return (
    <>
      <style>{style}</style>

      {/* NAV */}
      <nav className="nav">
        <a href="#" className="nav-logo">BrewCap</a>
        <ul className="nav-links">
          <li><a href="#how">How it works</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#install">Install</a></li>
          <li><a href="#errors">Troubleshoot</a></li>
          <li><a href="#install" className="nav-cta">Download</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="hero">
          <div className="hero-left">
            <div className="hero-tag">macOS 13+ · Free · Open Source</div>
            <h1>Keep your battery<br /><em>healthy for longer.</em></h1>
            <p className="hero-desc">
              BrewCap takes native battery management to the next level. Combining hardware-level SMC control with deep analytics, it gives you full control over your MacBook's charging and battery health.
            </p>
            <div className="hero-actions">
              <a href="#install" className="btn-dark">Install via Homebrew</a>
              <a href="https://github.com/CeoatNorthstar/BrewCap/releases" className="btn-ghost" target="_blank" rel="noreferrer">View on GitHub →</a>
            </div>
          </div>

          {/* MENU BAR MOCKUP */}
          <div className="hero-right">
            <div className="menubar-mockup">
              <div className="mockup-bar">
                <div className="mockup-dots">
                  <div className="mockup-dot" />
                  <div className="mockup-dot" />
                  <div className="mockup-dot" />
                </div>
                <span>BrewCap</span>
                <span>v1.0</span>
              </div>
              <div className="mockup-body">
                <div className="mockup-title">BrewCap</div>
                <div className="mockup-stat">
                  <span className="mockup-stat-label">Battery</span>
                  <span className="mockup-stat-val">78%</span>
                </div>
                <div className="mockup-stat">
                  <span className="mockup-stat-label">Status</span>
                  <span className="mockup-status">
                    <span className="status-dot" />
                    Charging
                  </span>
                </div>
                <div className="mockup-stat">
                  <span className="mockup-stat-label">Temperature</span>
                  <span className="mockup-stat-val">27°C</span>
                </div>
                <div className="mockup-slider-wrap">
                  <div className="mockup-slider-label">
                    <span>Charge limit</span>
                    <span>80%</span>
                  </div>
                  <div className="mockup-slider-track">
                    <div className="mockup-slider-fill" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* HOW IT WORKS */}
      <section id="how" className="section">
        <div className="section-label">How it works</div>
        <h2 className="section-title">Not just a notification.<br /><em>Actual charge control.</em></h2>
        <p className="section-sub">BrewCap intercepts the charge circuit at your set limit via SMC commands and switches your Mac to draw power from the adapter directly — the battery parks at the cap. Plus deep analytics to monitor health over time.</p>
        <HowItWorks />
      </section>

      <div className="divider" />

      {/* FEATURES */}
      <div className="features-section" id="features">
        <div className="features-inner">
          <div className="section-label">Features</div>
          <h2 className="section-title">Everything it does.</h2>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-num">{f.num}</div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* INSTALL */}
      <section id="install" className="section">
        <div className="section-label">Install</div>
        <h2 className="section-title">Up in three commands.</h2>
        <p className="section-sub">BrewCap is distributed via a personal Homebrew tap. Requires Homebrew and macOS 13 Ventura or later.</p>

        <div className="install-steps">
          <div className="install-step">
            <div className="install-step-num">1</div>
            <div className="install-step-body">
              <h3>Install Homebrew</h3>
              <p>Skip this step if you already have Homebrew installed. Open Terminal and run:</p>
              <CodeLine code='/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"' />
            </div>
          </div>
          <div className="install-step">
            <div className="install-step-num">2</div>
            <div className="install-step-body">
              <h3>Add the BrewCap tap</h3>
              <p>Tells Homebrew where to find BrewCap.</p>
              <CodeLine code="brew tap CeoatNorthstar/brewcap" />
            </div>
          </div>
          <div className="install-step">
            <div className="install-step-num">3</div>
            <div className="install-step-body">
              <h3>Install</h3>
              <p>Download and install the app.</p>
              <CodeLine code="brew install --cask brewcap" />
            </div>
          </div>
          <div className="install-step">
            <div className="install-step-num" style={{ color: "var(--black)" }}>—</div>
            <div className="install-step-body">
              <h3>First launch</h3>
              <p>Open BrewCap from your Applications folder. macOS may show a security warning since the app is distributed outside the App Store — see the Troubleshoot section below for a one-time fix.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ERRORS */}
      <section id="errors" className="section">
        <div className="section-label">Troubleshoot</div>
        <h2 className="section-title">Common errors<br /><em>and how to fix them.</em></h2>
        <p className="section-sub">Click any error to expand the fix.</p>
        <Accordion items={errors} type="error" />
      </section>

      <div className="divider" />

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="section-label">FAQ</div>
        <h2 className="section-title">Questions.</h2>
        <Accordion items={faqs} type="faq" />
      </section>

      <div className="divider" />

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">BrewCap</div>
        <ul className="footer-links">
          <li><a href="https://github.com/CeoatNorthstar/BrewCap" target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href="https://github.com/CeoatNorthstar/BrewCap/releases" target="_blank" rel="noreferrer">Releases</a></li>
          <li><a href="#install">Install</a></li>
          <li><a href="#errors">Troubleshoot</a></li>
        </ul>
        <div className="footer-copy">brewcap.app</div>
      </footer>
    </>
  );
}
