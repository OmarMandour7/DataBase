// app/birth-certificate/page.jsx
"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function BirthCertificatePage() {

    const [nationalId, setNationalId] = useState("");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function handleSearch(e) {
        if (e && e.preventDefault) e.preventDefault();

        setError(null);
        setData(null);

        const cleaned = (nationalId || "").replace(/\D/g, "").trim();

        if (cleaned.length !== 14) {
            setError("National ID must contain exactly 14 digits.");
            return;
        }

        try {
            setLoading(true);
            const params = new URLSearchParams({ nationalId: cleaned });
            const res = await fetch(`/api/birth-certificate?${params.toString()}`);

            if (!res.ok) {
                let msg = `Failed to fetch certificate (status ${res.status})`;
                try {
                    const body = await res.json();
                    if (body && typeof body === "object" && body.message) msg = body.message;
                    else if (typeof body === "string") msg = body;
                } catch {
                    const txt = await res.text().catch(() => null);
                    if (txt) msg = txt;
                }
                setError(msg);
                return;
            }

            const json = await res.json();
            if (!json) {
                setError("No record found for the provided National ID.");
            } else {
                setData(json);
            }
        } catch (err) {
            console.error(err);
            setError("An unexpected error occurred while searching. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="container mx-auto px-4 py-8 max-w-7xl bg-white">
            <h1 className="text-3xl font-semibold mb-6">Birth Certificate Lookup</h1>

            {/* Search Form */}
            <section className="mb-10">
                {error && (
                    <p className="mb-3 text-sm text-red-600">{error}</p>
                )}

                <form
                    onSubmit={handleSearch}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border"
                >
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            National ID Number
                        </label>
                        <input
                            type="text"
                            inputMode="numeric"
                            pattern="\d{14}"
                            maxLength={14}
                            value={nationalId}
                            onChange={(e) => setNationalId(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md"
                            placeholder="Enter 14-digit National ID"
                        />
                    </div>

                    <div className="md:col-span-2 flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2.5 bg-gray-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-60"
                        >
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </div>
                </form>
            </section>

            {/* Results Section */}
            {data && (
                <section className="border-t border-gray-200 pt-8">
                    <h2 className="text-2xl font-semibold mb-4">Birth Certificate</h2>

                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                                        Full Name
                                    </th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                                        National ID
                                    </th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                                        Date of Birth
                                    </th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                                        Gender
                                    </th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                                        Place of Birth
                                    </th>
                                    <th className="px-6 py-3 text-xs font-medium text-gray-700 uppercase">
                                        Address
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm">{data.citizen_name || "—"}</td>
                                    <td className="px-6 py-4 text-sm">{data.citizen_national_id || "—"}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {data.citizen_birth_date
                                            ? new Date(data.citizen_birth_date).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric"
                                            })
                                            : "—"}
                                    </td>
                                    <td className="px-6 py-4 text-sm">{data.gender_name || "—"}</td>
                                    <td className="px-6 py-4 text-sm">{data.gov_name || "Not recorded"}</td>
                                    <td className="px-6 py-4 text-sm">{data.citizen_address_name || "غير مسجل"}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="mt-4 text-xs text-center text-gray-500">
                        This document is officially issued by the Civil Registry
                    </p>
                </section>
            )}
        </main>
    );
}