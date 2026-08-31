#!/usr/bin/env node
import { randomBytes, scrypt as scryptCallback } from "node:crypto";

const KEYLEN = 32;
const N = 16_384;
const R = 8;
const P = 1;
const MAXMEM = 64 * 1024 * 1024;

const password = process.argv.slice(2).join(" ").trim();
if (!password) {
  console.error('Usage: pnpm hash-password "the-word"');
  process.exit(1);
}

const salt = randomBytes(16);
const key = await new Promise((resolve, reject) => {
  scryptCallback(
    password,
    salt,
    KEYLEN,
    { N, r: R, p: P, maxmem: MAXMEM },
    (error, derived) => {
      if (error) reject(error);
      else resolve(derived);
    },
  );
});

process.stdout.write(
  `GUIDE_PASSWORD_HASH=scrypt$${N}$${R}$${P}$${salt.toString("hex")}$${key.toString("hex")}\n`,
);
