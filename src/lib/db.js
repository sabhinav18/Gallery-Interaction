import { init } from "@instantdb/react";

// Initialize InstantDB
// You can get your App ID from https://www.instantdb.com/
const APP_ID = import.meta.env.VITE_INSTANT_APP_ID || "demo-app-id";

export const db = init({ appId: APP_ID });
