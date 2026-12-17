import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';
import type { IntakeSubmissionRow } from '@intake-core';
import { DEMO_FORM_ID } from '@intake-core';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (Platform.OS === 'web') {
    throw new Error('SQLite intake storage is mobile-only for this POC');
  }

  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync('agent-poc.db');
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS intake_submissions (
          id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
          draft_id TEXT NOT NULL,
          form_id TEXT NOT NULL,
          data_json TEXT NOT NULL,
          submitted_at TEXT NOT NULL
        );
      `);
      return db;
    })();
  }

  return dbPromise;
}

export async function saveIntakeSubmissionLocal(input: {
  draftId: string;
  formId?: string;
  data: Record<string, unknown>;
  submittedAt: string;
}): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO intake_submissions (draft_id, form_id, data_json, submitted_at)
     VALUES (?, ?, ?, ?)`,
    input.draftId,
    input.formId ?? DEMO_FORM_ID,
    JSON.stringify(input.data ?? {}),
    input.submittedAt
  );
}

export async function listIntakeSubmissionsLocal(): Promise<IntakeSubmissionRow[]> {
  const db = await getDb();
  return db.getAllAsync<IntakeSubmissionRow>(
    `SELECT id, draft_id, form_id, data_json, submitted_at
     FROM intake_submissions
     ORDER BY id DESC`
  );
}