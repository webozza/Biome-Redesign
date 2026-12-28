// Run with the dashboard's existing environment. Dry-run unless --apply is set.
/* global fetch */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import console from "node:console";
import { URL } from "node:url";
import { createRequire } from "node:module";

const dashboard = path.resolve(import.meta.dirname, "../../biome-dashboard");
const admin = createRequire(path.join(dashboard, "package.json"))("firebase-admin");
const manifest = JSON.parse(fs.readFileSync(new URL("./phone-cutouts.json", import.meta.url)));
const apply = process.argv.includes("--apply");
const raw = (process.env.FIREBASE_SERVICE_ACCOUNT_JSON || "").trim().replace(/^['"]|['"]$/g, "");
const keyPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || process.env.GOOGLE_APPLICATION_CREDENTIALS;
let serviceAccount;
if (raw) {
  serviceAccount = JSON.parse(raw);
} else if (keyPath) {
  serviceAccount = JSON.parse(fs.readFileSync(path.resolve(dashboard, keyPath)));
} else {
  throw new Error("Use the dashboard's existing Firebase environment.");
}
if (serviceAccount.private_key?.includes("\\n")) {
  serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, "\n");
}
admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();
const ref = db.collection("websiteContent").doc("main");
const state = (await ref.get()).data();
if (state?.version !== manifest.version) throw new Error("Content catalog changed.");

const nextPublished = { ...state.published };
const nextDraft = { ...state.draft };
let draftUpdates = 0;
for (const item of manifest.replacements) {
  const current = state.published[item.id];
  const source = decodeURIComponent(new URL(current).pathname.split("/o/")[1] || "");
  if (source !== item.sourceObject) throw new Error(`Image ${item.id} changed; review before replacing.`);
  const filename = path.resolve(import.meta.dirname, "../dist", `.${item.path}`);
  if (!fs.existsSync(filename)) throw new Error(`Deploy the PNG first: ${item.path}`);
  const url = `https://www.biome-aura.com${item.path}`;
  const response = await fetch(url, { method: "HEAD" });
  if (!response.ok || !response.headers.get("content-type")?.includes("image/png")) {
    throw new Error(`PNG is not publicly available: ${item.path}`);
  }
  nextPublished[item.id] = url;
  // Leave any newer, unpublished image edits intact.
  if (nextDraft[item.id] === current) {
    nextDraft[item.id] = url;
    draftUpdates++;
  }
}
console.log(JSON.stringify({ apply, revision: state.revision, publishedImages: manifest.replacements.length, draftImages: draftUpdates }));
if (apply) {
  const backupPath = `/var/backups/biome-website/content-before-cutouts-rev-${state.revision}.json`;
  fs.writeFileSync(backupPath, JSON.stringify(state, null, 2), { mode: 0o600, flag: "wx" });
  await db.runTransaction(async (transaction) => {
    const current = (await transaction.get(ref)).data();
    if (current?.revision !== state.revision || current?.version !== state.version) {
      throw new Error("Content changed during preparation; no updates applied.");
    }
    const now = new Date().toISOString();
    const revision = state.revision + 1;
    transaction.update(ref, {
      published: nextPublished,
      draft: nextDraft,
      previous: state.published,
      revision,
      updatedAt: now,
      publishedAt: now,
    });
    transaction.set(ref.collection("history").doc(String(revision)), {
      action: "publish",
      actor: "maintenance:phone-background-removal",
      at: now,
      revision,
      fields: manifest.replacements.map((item) => item.id),
    });
  });
  console.log(`Published transparent PNGs. Backup: ${backupPath}`);
}
await admin.app().delete();
