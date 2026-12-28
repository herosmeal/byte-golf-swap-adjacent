import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const [n] = readdirSync("/input");
const t = readFileSync(`/input/${n}`, "utf8");
writeFileSync(`/output/${n}`, t.replace(/([^\n])([^\n])/gu, "$2$1"));
