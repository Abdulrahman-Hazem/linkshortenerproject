import "dotenv/config";
import { sql } from "drizzle-orm";
import { db } from "../db/index";
import { links } from "../db/schema";

const exampleLinks = [
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "launch2026",
    original_url: "https://example.com/launch/2026",
    created_at: new Date("2026-05-30T08:15:00Z"),
    updated_at: new Date("2026-05-30T08:15:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "blog",
    original_url: "https://example.com/blog",
    created_at: new Date("2026-05-30T09:00:00Z"),
    updated_at: new Date("2026-05-30T09:00:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "pricing",
    original_url: "https://example.com/pricing",
    created_at: new Date("2026-05-30T09:30:00Z"),
    updated_at: new Date("2026-05-30T09:30:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "docs",
    original_url: "https://example.com/docs/getting-started",
    created_at: new Date("2026-05-30T10:00:00Z"),
    updated_at: new Date("2026-05-30T10:00:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "signup",
    original_url: "https://example.com/signup",
    created_at: new Date("2026-05-30T10:30:00Z"),
    updated_at: new Date("2026-05-30T10:30:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "help",
    original_url: "https://example.com/support",
    created_at: new Date("2026-05-30T11:00:00Z"),
    updated_at: new Date("2026-05-30T11:00:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "feature",
    original_url: "https://example.com/features",
    created_at: new Date("2026-05-30T11:15:00Z"),
    updated_at: new Date("2026-05-30T11:15:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "promo",
    original_url: "https://example.com/promo/spring",
    created_at: new Date("2026-05-30T11:45:00Z"),
    updated_at: new Date("2026-05-30T11:45:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "contact",
    original_url: "https://example.com/contact",
    created_at: new Date("2026-05-30T12:00:00Z"),
    updated_at: new Date("2026-05-30T12:00:00Z"),
  },
  {
    user_id: "user_3EOvj2HOUugczGdPmNa6OxG9rkY",
    short_code: "dashboard",
    original_url: "https://example.com/app/dashboard",
    created_at: new Date("2026-05-30T12:30:00Z"),
    updated_at: new Date("2026-05-30T12:30:00Z"),
  },
];

async function main() {
  console.log("Ensuring links table exists...");

  await db.execute(sql`
    create table if not exists links (
      id serial primary key,
      user_id varchar(256) not null,
      short_code varchar(128) not null unique,
      original_url text not null,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    )
  `);

  console.log("Inserting example link records...");

  const result = await db.insert(links).values(exampleLinks).execute();

  console.log(`Inserted ${result.rowCount ?? exampleLinks.length} rows.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
