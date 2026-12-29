import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name);
for (let i = 0; i < text.length; i++) {
  const code = text[i] | 32;
  if (code >= 97 && code <= 122) text[i] ^= 32;
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", text);
