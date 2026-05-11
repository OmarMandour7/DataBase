import { NextResponse } from "next/server";
import { query } from "../../lib/db";

/**
 * GET /api/family?fatherId=XXXXXXXXXXXXXX
 */
export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const fatherId = searchParams.get("fatherId");

        if (!fatherId) {
            return new NextResponse("Missing fatherId", { status: 400 });
        }

        // الأب
        const fatherRes = await query(
            `
      SELECT citizen_national_id, citizen_name
      FROM civil_registry.citizen
      WHERE citizen_national_id = $1
      `,
            [fatherId]
        );

        if (fatherRes.rows.length === 0) {
            return new NextResponse("Father not found", { status: 404 });
        }

        // الأم
        const motherRes = await query(
            `
                SELECT c.citizen_national_id, c.citizen_name
                FROM civil_registry.wives w
                         LEFT JOIN civil_registry.citizen c
                                   ON c.citizen_national_id = w.wife_id
                WHERE w.husband_id = $1

            `,
            [fatherId]
        );

        // الأبناء
        const childrenRes = await query(
            `
      SELECT
        c.citizen_national_id,
        c.citizen_name,
        ch.child_date
      FROM civil_registry.child ch
      JOIN civil_registry.citizen c
        ON c.citizen_national_id = ch.child_id
      WHERE ch.child_father_id = $1
      ORDER BY ch.child_date
      `,
            [fatherId]
        );

        return NextResponse.json({
            father: fatherRes.rows[0],
            mother: motherRes.rows[0] || null,
            children: childrenRes.rows,
        });
    } catch (err) {
        console.error(err);
        return new NextResponse("Family error", { status: 500 });
    }
}
