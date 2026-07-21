import { config } from "dotenv";
config();

export const TENANT_ID = process.env.TENANT_ID;
export const CLIENT_ID = process.env.CLIENT_ID;
export const CLIENT_SECRET = process.env.CLIENT_SECRET;
export const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL ?? "";

export const STALE_DAYS_THRESHOLD = 7;
