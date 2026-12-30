import fs from "fs";
const f = fs.readdirSync("/input")[0];
const s = fs.readFileSync("/input/" + f, "utf8");
const r = s.split("\n").map(l => [...l].map((c, i, a) => a[i + (i % 2 ? -1 : 1)] ?? c).join("")).join("\n");
fs.writeFileSync("/output/" + f.slice(0, -3) + ".out", r);
