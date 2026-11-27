export const dynamic = "force-dynamic";

// Lightweight health check: the game can start without a database.
// Database connectivity should be checked by a separate, explicitly configured service.
export async function GET() {
  return Response.json({ ok: true });
}
