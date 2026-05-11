import { NextResponse } from "next/server";
import { query } from "../../lib/db";

export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const nationalId = searchParams.get("nationalId");

    if (!nationalId) {
        return new NextResponse("Missing nationalId", { status: 400 });
    }

    try {
        const result = await query(
            `
                SELECT
                    c.citizen_national_id,
                    c.citizen_name,
                    c.citizen_birth_date,
                    g.gender_name,
                    gov.gov_name,
                    a.citizen_address_name
                FROM civil_registry.citizen c
                         JOIN civil_registry.gender g
                              ON g.gender_id = c.citizen_gender_id
                         LEFT JOIN civil_registry.citizen_address a
                                   ON a.citizen_national_id = c.citizen_national_id
                         LEFT JOIN civil_registry.governrate gov
                                   ON gov.gov_id = a.citizen_gov_id
                WHERE c.citizen_national_id = $1
                ORDER BY a.citizen_address_date DESC
                    LIMIT 1;

            `,
            [nationalId]
        );

        return NextResponse.json(result.rows[0] || null);
    } catch (err) {
        console.error(err);
        return new NextResponse("Database error", { status: 500 });
    }
}
