"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function RequestsPage() {
    const [requests, setRequests] = useState([]);
    const [types, setTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [form, setForm] = useState({
        nationalId: "",
        requestId: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(null);
    const [submitError, setSubmitError] = useState(null);

    const router = useRouter();

    useEffect(() => {
        async function loadData() {
            try {
                const [reqRes, typeRes] = await Promise.all([
                    fetch("/api/requests"),
                    fetch("/api/request-types"),
                ]);

                if (!reqRes.ok || !typeRes.ok)
                    throw new Error("Failed to load data");

                setRequests(await reqRes.json());
                setTypes(await typeRes.json());
            } catch (err) {
                console.error(err);
                setError("Failed to load requests");
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitError(null);
        setSuccess(null);

        if (!form.nationalId || !form.requestId) {
            setSubmitError("من فضلك أدخل الرقم القومي ونوع الطلب");
            return;
        }

        try {
            setSubmitting(true);

            const res = await fetch("/api/requests", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nationalId: form.nationalId,
                    requestId: Number(form.requestId),
                }),
            });

            if (!res.ok) throw new Error("Failed to add request");

            setSuccess("تم إضافة الطلب بنجاح ✅");
            setForm({ nationalId: "", requestId: "" });

            // إعادة تحميل الطلبات
            const newReqs = await fetch("/api/requests").then((r) => r.json());
            setRequests(newReqs);
        } catch (err) {
            console.error(err);
            setSubmitError("حصل خطأ أثناء إضافة الطلب");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) return <p className="p-8">Loading...</p>;
    if (error) return <p className="p-8 text-red-600">{error}</p>;

    return (
        <main className="container mx-auto px-4 py-8 max-w-7xl bg-white">
            <h1 className="text-3xl font-semibold mb-6">Citizen Requests</h1>

            {/* جدول الطلبات */}
            <div className="overflow-x-auto rounded-lg border border-gray-200 mb-10">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                            National ID
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                            Citizen Name
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                            Request Type
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                            Request Date
                        </th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                    {requests.map((r) => (
                        <tr
                            key={`${r.citizen_national_id}-${r.citizen_request_id}`}
                            className="hover:bg-gray-50 cursor-pointer"
                            onClick={() => {
                                if (r.citizen_request_name === "شهاده ميلاد ") {
                                    router.push(`/birth-certificate`);
                                }

                                if (r.citizen_request_name === "شهادة وفاه") {
                                    router.push(`/deaths`);
                                }
                                if (r.citizen_request_name === "تعديل بيانات البطاقه الشخصيه") {
                                    router.push(`/citizens`);
                                }
                                if (r.citizen_request_name === "قيد عائلي") {
                                    router.push(`/family`);
                                }
                            }}
                        >

                        <td className="px-6 py-4 text-sm">{r.citizen_national_id}</td>
                            <td className="px-6 py-4 text-sm">{r.citizen_name}</td>
                            <td className="px-6 py-4 text-sm">
                                {r.citizen_request_name}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                                {new Date(r.citizen_request_date).toLocaleString("ar-EG", {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    second: "2-digit",
                                })}
                            </td>

                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* فورم إضافة Request */}
            <section className="border-t border-gray-200 pt-8">
                <h2 className="text-2xl font-semibold mb-4">Add New Request</h2>

                {submitError && (
                    <p className="mb-3 text-sm text-red-600">{submitError}</p>
                )}
                {success && (
                    <p className="mb-3 text-sm text-green-600">{success}</p>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border"
                >
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            National ID
                        </label>
                        <input
                            type="text"
                            value={form.nationalId}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, nationalId: e.target.value }))
                            }
                            className="w-full px-3 py-2 border rounded-md"
                            placeholder="14-digit national ID"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Request Type
                        </label>
                        <select
                            value={form.requestId}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, requestId: e.target.value }))
                            }
                            className="w-full px-3 py-2 border rounded-md"
                        >
                            <option value="">Select request</option>
                            {types.map((t) => (
                                <option
                                    key={t.citizen_request_id}
                                    value={t.citizen_request_id}
                                >
                                    {t.citizen_request_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="md:col-span-2 flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-5 py-2.5 bg-gray-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-60"
                        >
                            {submitting ? "Adding..." : "Add Request"}
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}
