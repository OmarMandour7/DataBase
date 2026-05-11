import { NextResponse } from "next/server";
import { query } from "../../lib/db";

export async function GET() {
    try {
        const result = await query(`
      SELECT 
        c.Child_id,
        child.Citizen_Name AS child_name,
        father.Citizen_Name AS father_name,
        mother.Citizen_Name AS mother_name,
        c.Child_date
      FROM civil_registry.Child c
      JOIN civil_registry.Citizen child 
        ON child.Citizen_National_id = c.Child_id
      JOIN civil_registry.Citizen father 
        ON father.Citizen_National_id = c.Child_Father_id
      JOIN civil_registry.Citizen mother 
        ON mother.Citizen_National_id = c.Child_Mother_id;
    `);

        return NextResponse.json(result.rows);
    } catch (error) {
        console.error("DB error:", error);
        return new NextResponse("Database error", { status: 500 });
    }
}
