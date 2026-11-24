import admin from "firebase-admin";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

if (!admin.apps.length) {
  const localKeyPath = resolve(
    dirname(fileURLToPath(import.meta.url)),
    "../../fore-d2820-eed2c9770d2a.json"
  );
  const credential = existsSync(localKeyPath) ?
    admin.credential.cert(localKeyPath) :
    admin.credential.applicationDefault();

  admin.initializeApp({ credential });
}

export default admin;
