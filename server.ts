import { env } from "cloudflare:workers";
export async function POST(request: Request) {
  const db = env.DB!;
  const { channel, slot, payload, match } = (await request.json()) as {
    channel: string;
    slot?: string;
    payload?: unknown;
    match?: boolean;
  };
  if (
    !/^[a-z0-9_-]{1,95}$/i.test(channel) ||
    JSON.stringify(payload ?? 0).length > 12000
  )
    return new Response(null, { status: 400 });
  const now = Date.now();
  if (match && slot) {
    let r = await db
      .prepare(
        "DELETE FROM events WHERE id=(SELECT id FROM events WHERE channel=? AND slot<>? AND stamp>? ORDER BY id LIMIT 1) RETURNING slot",
      )
      .bind(channel, slot, now - 8000)
      .first();
    if (!r)
      await db
        .prepare(
          "INSERT OR REPLACE INTO events(channel,slot,payload,stamp) VALUES(?,?,?,?)",
        )
        .bind(channel, slot, "0", now)
        .run();
    else
      await db
        .prepare("DELETE FROM events WHERE channel=? AND slot=?")
        .bind(channel, slot)
        .run();
    return Response.json(r || {});
  }
  if (slot && payload !== undefined)
    await db
      .prepare(
        "INSERT OR IGNORE INTO events(channel,slot,payload,stamp) VALUES(?,?,?,?)",
      )
      .bind(channel, slot, JSON.stringify(payload), now)
      .run();
  if (channel === "game21_") {
    const r = await db
      .prepare("SELECT count(*) AS length FROM events WHERE channel=?")
      .bind(channel)
      .first();
    return Response.json(r);
  }
  const rows = await db
    .prepare(
      "SELECT slot,payload,stamp FROM events WHERE channel=? ORDER BY id DESC LIMIT 1500",
    )
    .bind(channel)
    .all();
  return Response.json(
    rows.results
      .reverse()
      .map((r) => [r.slot, JSON.parse(String(r.payload)), r.stamp]),
  );
}
