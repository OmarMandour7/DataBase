"use client";

import {useEffect, useState} from "react";

export default function FamilyPage() {
    const [fatherId, setFatherId] = useState("");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [marriages, setMarriages] = useState([]);
    useEffect(() => {
        fetch("/api/marriages")
            .then((r) => r.json())
            .then(setMarriages)
            .catch(() => console.error("Failed to load marriages"));
    }, []);

    async function handleSearch() {
        setError(null);
        setData(null);

        if (fatherId.length !== 14) {
            setError("من فضلك أدخل رقم قومي صحيح");
            return;
        }

        try {
            setLoading(true);
            const res = await fetch(`/api/family?fatherId=${fatherId}`);

            if (!res.ok) {
                throw new Error("Family not found");
            }

            const json = await res.json();
            setData(json);
        } catch {
            setError("لا توجد بيانات لهذا الرقم القومي");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="container mx-auto px-6 py-10 max-w-6xl">
            <h1 className="text-3xl font-semibold mb-6">
                قيد عائلي
            </h1>

            {/* Search */}
            <div className="flex gap-3 mb-8">
                <input
                    type="text"
                    value={fatherId}
                    onChange={(e) => setFatherId(e.target.value)}
                    placeholder="أدخل الرقم القومي للأب"
                    className="border px-4 py-2 rounded-md w-80"
                />
                <button
                    onClick={handleSearch}
                    className="px-6 py-2 bg-gray-800 text-white rounded-md"
                >
                    بحث
                </button>
            </div>

            {loading && <p>جاري البحث...</p>}
            {error && <p className="text-red-600">{error}</p>}

            {/* Result */}
            {data && (
                <div className="bg-white border rounded-lg p-6">

                    {/* Parents */}
                    <h2 className="text-xl font-semibold mb-4">
                        بيانات الوالدين
                    </h2>

                    <table className="min-w-full text-sm mb-8 border">
                        <tbody>
                        <tr className="border-b">
                            <td className="p-3 font-medium">الأب</td>
                            <td className="p-3">{data.father.citizen_name}</td>
                            <td className="p-3">{data.father.citizen_national_id}</td>
                        </tr>
                        <tr>
                            <td className="p-3 font-medium">الأم</td>
                            <td className="p-3">
                                {data.mother?.citizen_name || "—"}
                            </td>
                            <td className="p-3">
                                {data.mother?.citizen_national_id || "—"}
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    {/* Children */}
                    <h2 className="text-xl font-semibold mb-4">
                        الأبناء
                    </h2>

                    {data.children.length === 0 ? (
                        <p>لا يوجد أبناء</p>
                    ) : (
                        <table className="min-w-full text-sm border">
                            <thead className="bg-gray-50">
                            <tr>
                                <th className="p-3 text-right">الرقم القومي</th>
                                <th className="p-3 text-right">اسم الابن</th>
                                <th className="p-3 text-right">تاريخ الميلاد</th>
                            </tr>
                            </thead>
                            <tbody>
                            {data.children.map((ch) => (
                                <tr key={ch.citizen_national_id} className="border-t">
                                    <td className="p-3 text-right">{ch.citizen_national_id}</td>
                                    <td className="p-3 text-right">{ch.citizen_name}</td>
                                    <td className="p-3 text-right">
                                        {new Date(ch.child_date).toLocaleDateString("ar-EG")}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
            {/* جدول كل الأزواج */}
            <div className="mt-12 bg-white border rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">
                    جميع الأزواج المسجلين
                </h2>

                {marriages.length === 0 ? (
                    <p className="text-gray-500">لا يوجد ازواج مسجلة</p>
                ) : (
                    <table className="min-w-full text-sm border">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="p-3 text-right">الأب</th>
                            <th className="p-3 text-right">الرقم القومي</th>
                            <th className="p-3 text-right">الأم</th>
                            <th className="p-3 text-right">رقمها القومي</th>
                            <th className="p-3 text-right">تاريخ الزواج</th>
                        </tr>
                        </thead>
                        <tbody>
                        {marriages.map((m) => (
                            <tr key={`${m.husband_id}-${m.wife_id}`} className="border-t">
                                <td className="p-3 text-right ">{m.husband_name}</td>
                                <td className="p-3 text-right ">{m.husband_id}</td>
                                <td className="p-3 text-right ">{m.wife_name}</td>
                                <td className="p-3 text-right ">{m.wife_id}</td>
                                <td className="p-3 text-right">
                                    {new Date(m.marriage_date).toLocaleDateString("ar-EG")}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>


        </main>
    );
}
