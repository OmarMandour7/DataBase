import { NextResponse } from "next/server";
import { query } from "../../lib/db";

export async function GET() {
    try {
        const result = await query(`
      SELECT
        cr.citizen_national_id,
        c.citizen_name,
        r.citizen_request_name,
        cr.citizen_request_id
      FROM civil_registry.citizen_request cr
      JOIN civil_registry.citizen c
        ON c.citizen_national_id = cr.citizen_national_id
      JOIN civil_registry.request r
        ON r.citizen_request_id = cr.citizen_request_id
      ORDER BY cr.citizen_request_id ASC
      LIMIT 5;
    `);

        return NextResponse.json(result.rows);
    } catch (err) {
        console.error(err);
        return new NextResponse("Error loading recent requests", { status: 500 });
    }
}
