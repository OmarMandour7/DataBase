import { NextResponse } from "next/server";
import { query } from "../../lib/db";

// GET: يرجع كل المواطنين (مع address لو حابب تعمل JOIN بعدين)
export async function GET() {
    try {
        const result = await query(`
            SELECT
                c.citizen_national_id,
                c.citizen_name,
                c.citizen_birth_date,
                c.citizen_gender_id,
                a.citizen_address_name
            FROM civil_registry.citizen c
                     LEFT JOIN civil_registry.citizen_address a
                               ON a.citizen_national_id = c.citizen_national_id
            ORDER BY c.citizen_name ASC;
        `);

        return NextResponse.json(result.rows);
    } catch (error) {
        console.error("DB error:", error);
        return new NextResponse("Database error", { status: 500 });
    }
}

// POST: إضافة مواطن جديد + عنوانه
export async function POST(req) {
    try {
        const body = await req.json();
        const { nationalId, name, birthDate, genderId, address } = body;

        if (!nationalId || !name || !birthDate || !genderId || !address) {
            return new NextResponse("Missing required fields", { status: 400 });
        }

        // 1) insert citizen
        await query(
            `
      INSERT INTO civil_registry.citizen
      (citizen_national_id, citizen_name, citizen_birth_date, citizen_gender_id)
      VALUES ($1, $2, $3, $4)
      `,
            [nationalId, name, birthDate, genderId]
        );

        // 2) insert address (هنحط gov_id = 1 كـ test، عدّله زي ما تحب)
        await query(
            `
      INSERT INTO civil_registry.citizen_address
      (citizen_national_id, citizen_address_name, citizen_address_date, citizen_gov_id)
      VALUES ($1, $2, CURRENT_DATE, 1)
      `,
            [nationalId, address]
        );

        // نرجّع السطر اللي اتضاف عشان نضيفه في الواجهة
        const result = await query(
            `
      SELECT 
        c.citizen_national_id,
        c.citizen_name,
        c.citizen_birth_date,
        c.citizen_gender_id,
        a.citizen_address_name
      FROM civil_registry.citizen c
      LEFT JOIN civil_registry.citizen_address a
        ON a.citizen_national_id = c.citizen_national_id
      WHERE c.citizen_national_id = $1
      `,
            [nationalId]
        );

        return NextResponse.json(result.rows[0], { status: 201 });
    } catch (error) {
        console.error("DB error in POST /api/citizens:", error);
        return new NextResponse("Database error", { status: 500 });
    }
}
