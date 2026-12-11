<p align="center">
  <a href="https://damagecheck.it"><img src="og.png" alt="damagecheck.it — MS Classic Damage Simulator" width="720"></a>
</p>

<h1 align="center">damagecheck.it</h1>

<p align="center">
  <b>A free damage &amp; accuracy calculator for MapleStory Classic World</b><br>
  See which monsters you can hit, how fast they die, where to train and which gear upgrade helps most.
</p>

<p align="center">
  <a href="https://damagecheck.it"><img alt="Open the site" src="https://img.shields.io/badge/open-damagecheck.it-f59e0b?style=for-the-badge"></a>
  <a href="https://ko-fi.com/damagecheck"><img alt="Support on Ko-fi" src="https://img.shields.io/badge/support-Ko--fi-ff5e5b?style=for-the-badge&logo=ko-fi&logoColor=white"></a>
</p>

---

## ✨ What it does

| | |
|---|---|
| 🎯 **Hit chance per monster** | Your real chance to hit every monster, and how much accuracy you still need for 100%. |
| ⚔️ **Hits to kill** | Damage range and the number of hits per monster for your class, skill and skill level. |
| 🗺️ **Best training spots** | Monsters ranked by EXP per hit and kill speed, with links to their maps. |
| 🛡️ **Gear upgrades** | Which piece of equipment adds the most damage or accuracy, with live market prices. |
| 🎒 **Ammo** | Throwing stars (including Snowball) and arrows for bows and crossbows. |
| 📸 **Stat import** | Read your stats straight from the game: share your screen, paste screenshots, or scan with your phone (beta). |
| 👤 **Your character** | Your character's picture from ClassicRank, per world. |
| 🎨 **Styles** | Several themes, plus a light version that switches on by itself when your browser has no hardware acceleration. |

## 🚀 Using it

Open **[damagecheck.it](https://damagecheck.it)**. You don't need to install anything or make an account.

1. Fill in your level, job and accuracy, or import them with **New scan**.
2. Add your gear (scan the item tooltips, or pick items from the list).
3. Look at the monster list, the top 5s and the gear tips.

Everything is saved in your own browser.

## 🔍 How the scanner works

All text reading happens **on your own device**. No screenshots are uploaded.

- **Computer:** [Tesseract](https://github.com/tesseract-ocr/tesseract) in WebAssembly, with its own model trained on MapleStory's fonts (`ocr/mscw.traineddata`). It reads item tooltips about twice as accurately as the standard English model.
- **Phone (beta):** a PaddleOCR text model running in [ONNX Runtime Web](https://onnxruntime.ai/), loaded only when you open the phone scanner. Short stat values are read by the MapleStory Tesseract model.

## 🧱 Built with

- Plain **HTML, CSS and JavaScript**: no framework, one fast page (`index.html`)
- **WebAssembly** for text recognition (Tesseract, ONNX Runtime Web)
- **GitHub Pages** for hosting, **GitHub Actions** for the market prices (every 6 hours) and visitor stats (hourly)
- Game data from **[MeowDB](https://meowdb.com/msclassic)**, prices from **[Cozy Markets](https://cozy.markets)**, character pictures from **ClassicRank**

## 📁 What's in this repo

```
index.html          the whole website (built and minified)
ocr/                text recognition: Tesseract worker, MapleStory model, phone scanner model
prices.json         market prices, updated by GitHub Actions
mscw_icons.json     item icons
scripts/            the scripts the GitHub Actions run (prices, stats)
stats/              visitor stats page
```

## 💬 Feedback

Found a wrong value, a missing item or a scan that went wrong? Use the **feedback** button on the site. Messages from the scanner come with what it read, which makes fixing much easier.

## ☕ Support

The site is free and has no ads. If it helped you, you can buy me a coffee on **[Ko-fi](https://ko-fi.com/damagecheck)**.

---

<p align="center"><sub>Fan-made tool. Not affiliated with Nexon or MapleStory. MapleStory is a trademark of Nexon.</sub></p>
