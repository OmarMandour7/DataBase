import { NextResponse } from "next/server";
import { query } from "../../lib/db";

/* GET: عرض كل المتوفين */
export async function GET() {
    const result = await query(`
    SELECT
      citizen_national_id,
      citizen_name,
      citizen_death_date
    FROM civil_registry.citizen_death
    ORDER BY citizen_death_date DESC;
  `);

    return NextResponse.json(result.rows);
}

/* POST: إضافة متوفي بالرقم القومي فقط */
export async function POST(req) {
    const { nationalId } = await req.json();

    if (!nationalId) {
        return new NextResponse("Missing nationalId", { status: 400 });
    }

    // نجيب البيانات من citizen
    const citizen = await query(
        `
    SELECT citizen_national_id, citizen_name, citizen_gender_id
    FROM civil_registry.citizen
    WHERE citizen_national_id = $1
    `,
        [nationalId]
    );

    if (citizen.rows.length === 0) {
        return new NextResponse("Citizen not found", { status: 404 });
    }

    const c = citizen.rows[0];

    // نضيفه في citizen_death
    await query(
        `
    INSERT INTO civil_registry.citizen_death
      (citizen_national_id, citizen_name, citizen_death_date, citizen_gender_id)
    VALUES ($1, $2, CURRENT_DATE, $3)
    `,
        [c.citizen_national_id, c.citizen_name, c.citizen_gender_id]
    );

    return NextResponse.json({ message: "تم تسجيل الوفاة بنجاح" });
}
