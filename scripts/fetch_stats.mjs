// Fetches the visitor numbers from GoatCounter (server side, so no browser extension can get in between)
// and saves them ENCRYPTED in stats/data.json. The stats page asks for the passphrase and decrypts in the browser.
// Secrets (GitHub → Settings → Secrets and variables → Actions): GOAT_TOKEN (GoatCounter API token), STATS_PASS (your passphrase).
import { webcrypto as crypto } from "node:crypto";
import { writeFileSync, mkdirSync } from "node:fs";

const SITE = "damagecheck";
const API = `https://${SITE}.goatcounter.com/api/v0`;
const TOKEN = process.env.GOAT_TOKEN, PASS = process.env.STATS_PASS;
if (!TOKEN || !PASS){ console.error("GOAT_TOKEN and STATS_PASS secrets are needed."); process.exit(1); }

const wait = ms => new Promise(r => setTimeout(r, ms));
const day = d => d.toISOString().slice(0, 10);
const log = [];
async function get(path, params, tries = 0){
  const u = new URL(API + path); Object.entries(params || {}).forEach(([k, v]) => u.searchParams.set(k, v));
  await wait(400);
  const r = await fetch(u, {headers:{Authorization:"Bearer " + TOKEN, "Content-Type":"application/json"}});
  if (r.status === 429 && tries < 4){ await wait(3000 * (tries + 1)); return get(path, params, tries + 1); }
  const txt = await r.text();
  log.push(`${path} ${u.searchParams.get("start")}: HTTP ${r.status}, ${txt.length} bytes`);
  if (r.status === 401 || r.status === 403){ console.error("Token not accepted:", txt); process.exit(1); }
  if (!txt.trim()){ if (tries < 2){ await wait(2000); return get(path, params, tries + 1); } return {}; }
  try { return JSON.parse(txt); } catch(e){ return {}; }
}

const out = {t:Date.now(), ranges:{}};
for (const range of [1, 7, 30, 90, 365]){
  const start = new Date(Date.now() - (range - 1) * 864e5), p = {start:day(start), end:day(new Date(Date.now() + 864e5))};
  const R = {start:p.start};
  R.tot = await get("/stats/total", p);
  R.hits = await get("/stats/hits", {...p, limit:20, daily:true});
  for (const k of ["toprefs", "locations", "browsers", "systems", "sizes", "campaigns"]) R[k] = await get("/stats/" + k, {...p, limit:20});
  out.ranges[range] = R;
}
out.log = log;
console.log(log.join("\n"));

// AES-GCM with a key from the passphrase (PBKDF2-SHA256)
const enc = new TextEncoder(), salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey("raw", enc.encode(PASS), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey({name:"PBKDF2", salt, iterations:200000, hash:"SHA-256"}, base, {name:"AES-GCM", length:256}, false, ["encrypt"]);
const data = new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM", iv}, key, enc.encode(JSON.stringify(out))));
const b64 = a => Buffer.from(a).toString("base64");
mkdirSync("stats", {recursive:true});
writeFileSync("stats/data.json", JSON.stringify({v:1, t:out.t, salt:b64(salt), iv:b64(iv), data:b64(data)}));
console.log("Saved stats/data.json");
