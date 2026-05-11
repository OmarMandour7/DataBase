import { NextResponse } from "next/server";
import { query } from "../../lib/db";

export async function GET() {
    try {
        const result = await query(`
      SELECT 
        w.Husband_id,
        h.Citizen_Name AS husband_name,
        w.Wife_id,
        w.Citizen_Name AS wife_name,
        w.Marriage_date
      FROM civil_registry.Wives w
      JOIN civil_registry.Citizen h 
        ON h.Citizen_National_id = w.Husband_id
      JOIN civil_registry.Citizen f 
        ON f.Citizen_National_id = w.Wife_id;
    `);

        return NextResponse.json(result.rows);
    } catch (error) {
        console.error("DB error:", error);
        return new NextResponse("Database error", { status: 500 });
    }
}
