import { NextResponse } from "next/server";
import { query } from "../../lib/db";

/**
 * GET /api/marriages
 * يرجّع كل الأزواج المسجلين
 */
export async function GET() {
    try {
        const result = await query(`
      SELECT
        w.husband_id,
        h.citizen_name AS husband_name,
        w.wife_id,
        wi.citizen_name AS wife_name,
        w.marriage_date
      FROM civil_registry.wives w
      JOIN civil_registry.citizen h
        ON h.citizen_national_id = w.husband_id
      JOIN civil_registry.citizen wi
        ON wi.citizen_national_id = w.wife_id
      ORDER BY w.marriage_date DESC
    `);

        return NextResponse.json(result.rows);
    } catch (err) {
        console.error(err);
        return new NextResponse("Marriages error", { status: 500 });
    }
}
