import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

if (!getApps().length) {
  const localKeyPath = resolve(
    dirname(fileURLToPath(import.meta.url)),
    "../../fore-d2820-eed2c9770d2a.json"
  );
  const credential = existsSync(localKeyPath) ?
    cert(localKeyPath) :
    applicationDefault();

  initializeApp({ credential });
}
