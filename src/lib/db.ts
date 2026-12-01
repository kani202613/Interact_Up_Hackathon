import fs from "node:fs";
import path from "node:path";
import { DatabaseState, PublicUser, UserRecord } from "./types";
import { createInitialSeed } from "./seed";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_PATH = path.join(DATA_DIR, "interactup-db.json");

// Simple in-process async mutex so concurrent API writes never clobber each other
let writeQueue: Promise<void> = Promise.resolve();

function ensureDbFile(): DatabaseState {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial = createInitialSeed();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  const raw = fs.readFileSync(DB_PATH, "utf8");
  try {
    return JSON.parse(raw) as DatabaseState;
  } catch {
    const fallback = createInitialSeed();
    fs.writeFileSync(DB_PATH, JSON.stringify(fallback, null, 2), "utf8");
    return fallback;
  }
}

export function readDb(): DatabaseState {
  return ensureDbFile();
}

export async function updateDb<T>(
  mutator: (db: DatabaseState) => T | Promise<T>
): Promise<T> {
  let result!: T;
  const task = writeQueue.then(async () => {
    const db = ensureDbFile();
    result = await mutator(db);
    const tmpPath = `${DB_PATH}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), "utf8");
    fs.renameSync(tmpPath, DB_PATH);
  });
  writeQueue = task.catch(() => undefined);
  await task;
  return result;
}

export function toPublicUser(user: UserRecord): PublicUser {
  const { passwordHash: _ignored, ...rest } = user;
  void _ignored;
  return rest;
}

export function resetDbToSeed(): DatabaseState {
  const initial = createInitialSeed();
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
  return initial;
}
