import { NextResponse } from "next/server";
import { query } from "../../lib/db";

/**
 * GET /api/requests
 * يرجّع كل الطلبات مع اسم المواطن ونوع الطلب
 */
export async function GET() {
    try {
        const result = await query(`
      SELECT
        cr.citizen_national_id,
        c.citizen_name,
        cr.citizen_request_id,
        r.citizen_request_name,
        cr.citizen_request_date
      FROM civil_registry.citizen_request cr
      JOIN civil_registry.citizen c
        ON c.citizen_national_id = cr.citizen_national_id
      JOIN civil_registry.request r
        ON r.citizen_request_id = cr.citizen_request_id
      ORDER BY cr.citizen_request_date DESC;
    `);

        return NextResponse.json(result.rows);
    } catch (error) {
        console.error("DB error GET /api/requests:", error);
        return new NextResponse("Database error", { status: 500 });
    }
}

/**
 * POST /api/requests
 * إضافة طلب جديد لمواطن
 */
export async function POST(req) {
    try {
        const body = await req.json();
        const { nationalId, requestId } = body;

        if (!nationalId || !requestId) {
            return new NextResponse("Missing data", { status: 400 });
        }

        await query(
            `
                INSERT INTO civil_registry.citizen_request
                    (citizen_national_id, citizen_request_id)
                VALUES ($1, $2);

            `,
            [nationalId, requestId]
        );

        return NextResponse.json(
            { message: "Request added successfully" },
            { status: 201 }
        );
    } catch (error) {
        console.error("DB error POST /api/requests:", error);
        return new NextResponse("Database error", { status: 500 });
    }
}
