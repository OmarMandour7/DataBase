import { NextResponse } from "next/server";
import { query } from "../../lib/db";

export async function GET() {
    try {
        const result = await query(`
      SELECT 
        Citizen_Request_id,
        Citizen_Request_Name
      FROM civil_registry.Request
      ORDER BY Citizen_Request_id;
    `);

        return NextResponse.json(result.rows);
    } catch (error) {
        console.error("DB error:", error);
        return new NextResponse("Database error", { status: 500 });
    }
}
