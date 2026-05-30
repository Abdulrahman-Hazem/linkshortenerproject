import "dotenv/config";
import { db } from "../db/index";

async function main() {
  const result = await db.execute(
    "select column_name from information_schema.columns where table_name = 'links' and column_name in ('url', 'original_url')",
  );

  const cols = result.rows.map((row: any) => row.column_name);

  if (cols.includes("url") && !cols.includes("original_url")) {
    await db.execute("ALTER TABLE links RENAME COLUMN url TO original_url");
    console.log("Renamed url -> original_url");
  } else if (cols.includes("original_url")) {
    console.log("original_url already exists");
  } else {
    console.log("No url/original_url column found, skipping rename");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
