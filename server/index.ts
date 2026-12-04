import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { openDatabase } from "./database.js";
import { createApp } from "./app.js";

const builtClient = resolve(process.cwd(), "dist");
if (!process.env.STATIC_DIR && existsSync(resolve(builtClient, "index.html"))) {
  process.env.STATIC_DIR = builtClient;
}

const db = openDatabase();
const app = createApp(db);
const port = Number(process.env.PORT ?? 3001);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}

const server = app.listen(port, "0.0.0.0", () => {
  console.log(`Midway service API listening on port ${port}`);
});

function shutdown() {
  server.close((error) => {
    db.close();
    if (error) {
      console.error("Server shutdown failed.", error);
      process.exitCode = 1;
    }
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
