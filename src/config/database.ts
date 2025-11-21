import sqlite3 from "sqlite3";

sqlite3.verbose();
export const db = new sqlite3.Database("./src/database/database.db");
