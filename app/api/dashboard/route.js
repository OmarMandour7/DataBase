import { NextResponse } from "next/server";
import { query } from "../../lib/db";

export async function GET() {
    try {
        const citizens = await query(
            "SELECT COUNT(*) FROM civil_registry.citizen"
        );
        const requests = await query(
            "SELECT COUNT(*) FROM civil_registry.citizen_request"
        );
        const deaths = await query(
            "SELECT COUNT(*) FROM civil_registry.citizen_death"
        );

        return NextResponse.json({
            citizens: Number(citizens.rows[0].count),
            requests: Number(requests.rows[0].count),
            deaths: Number(deaths.rows[0].count),
        });
    } catch (err) {
        console.error(err);
        return new NextResponse("Dashboard error", { status: 500 });
    }
}
