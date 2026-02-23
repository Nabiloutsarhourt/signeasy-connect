// Global type definitions for Cloudflare D1
declare global {
  type D1Database = any; // From @cloudflare/workers-types
  
  interface Env {
    DB: D1Database;
    API_REST_URL: string;
    API_KEY: string;
    NODE_ENV: string;
  }
  
  var DB: D1Database | undefined;
}

export {};
