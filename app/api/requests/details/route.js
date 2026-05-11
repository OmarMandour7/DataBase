import { NextResponse } from "next/server";
import { query } from "../../../lib/db";

export async function GET(req) {
    const { searchParams } = new URL(req.url);

    const nationalId = searchParams.get("nationalId");
    const requestId = searchParams.get("requestId");
    const dateTime = searchParams.get("dateTime"); // 👈 اسم جديد

    const result = await query(
        `
            SELECT
                c.citizen_name,
                cr.citizen_national_id,
                r.citizen_request_name
            FROM civil_registry.citizen_request cr
                     JOIN civil_registry.citizen c
                          ON c.citizen_national_id = cr.citizen_national_id
                     JOIN civil_registry.request r
                          ON r.citizen_request_id = cr.citizen_request_id
            WHERE
                cr.citizen_national_id = $1
              AND cr.citizen_request_id = $2
                LIMIT 1;
        `,
        [nationalId, requestId]
    );


    return NextResponse.json(result.rows[0] || null);
}
