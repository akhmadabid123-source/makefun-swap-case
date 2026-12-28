import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name);
for (let index = 0; index < bytes.length; index++) {
  const byte = bytes[index];
  if (byte >= 65 && byte <= 90) {
    bytes[index] = byte + 32;
  }
  if (byte >= 97 && byte <= 122) {
    bytes[index] = byte - 32;
  }
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), bytes);
