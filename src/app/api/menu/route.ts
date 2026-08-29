/**
 * GET /api/menu — exposes the content layer (categories + items) so the
 * concept's data can be consumed by the UI or any future client.
 * Content is static by design, so the route is fully static too.
 */
import { NextResponse } from "next/server";
import { menuCategories, menuItems } from "@/content/menu";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    ok: true,
    categories: menuCategories,
    items: menuItems,
  });
}
