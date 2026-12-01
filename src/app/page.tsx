import React from "react";
import { readDb } from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const db = readDb();
  return (
    <HomeClient
      opportunities={db.opportunities}
      events={db.events}
      announcements={db.announcements}
    />
  );
}
