// app/deaths/page.jsx
"use client";

import { useEffect, useState } from "react";

export default function DeathsPage() {
    const [deaths, setDeaths] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    // Form state
    const [nationalId, setNationalId] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);
    const [submitSuccess, setSubmitSuccess] = useState(null);

    async function loadDeaths() {
        try {
            const res = await fetch("/api/deaths");
            if (!res.ok) throw new Error("Failed to fetch deaths");
            const data = await res.json();
            setDeaths(data);
        } catch (err) {
            console.error(err);
            setError("Failed to load data. Please try again later.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadDeaths();
    }, []);

    const filteredDeaths = deaths.filter((death) =>
        death.citizen_name?.toLowerCase().includes(search.toLowerCase()) ||
        death.citizen_national_id?.includes(search)
    );

    async function handleAdd(e) {
        e.preventDefault();
        setSubmitError(null);
        setSubmitSuccess(null);

        if (nationalId.length !== 14) {
            setSubmitError("National ID must contain exactly 14 digits.");
            return;
        }

        try {
            setSubmitting(true);

            const res = await fetch("/api/deaths", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nationalId }),
            });

            if (!res.ok) {
                const text = await res.text();
                throw new Error(text);
            }

            setSubmitSuccess("Death record added successfully ✅");
            setNationalId("");
            loadDeaths();
        } catch (err) {
            console.error(err);
            setSubmitError("An error occurred or the National ID is not found.");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-lg text-gray-600">Loading deaths data...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-lg text-red-600 font-medium">{error}</p>
            </div>
        );
    }

    return (
        <main className="container mx-auto px-4 py-8 max-w-7xl bg-white">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">
                    Death Registry
                </h1>
                <p className="text-gray-600">
                    Browse and search death records
                </p>
            </div>

            {/* Search */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by name or National ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full max-w-md px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    aria-label="Search deaths by name or ID"
                />
            </div>

            {/* Table */}
            {filteredDeaths.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">
                        No death records found matching your search.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-lg shadow-sm border border-gray-200 mb-10">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    National ID
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Full Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                    Date of Death
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredDeaths.map((d) => (
                                <tr
                                    key={d.citizen_national_id}
                                    className="hover:bg-gray-50 transition-colors"
                                >
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {d.citizen_national_id}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {d.citizen_name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                        {d.citizen_death_date
                                            ? new Date(d.citizen_death_date).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric"
                                            })
                                            : "N/A"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Add Death Record Form */}
            <section className="border-t border-gray-200 pt-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Add Death Record
                </h2>
                <p className="text-gray-600 mb-4 text-sm">
                    Enter the National ID of a citizen to record their death.
                </p>

                {submitError && (
                    <p className="mb-3 text-sm text-red-600 font-medium">
                        {submitError}
                    </p>
                )}
                {submitSuccess && (
                    <p className="mb-3 text-sm text-green-600 font-medium">
                        {submitSuccess}
                    </p>
                )}

                <form
                    onSubmit={handleAdd}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            National ID
                        </label>
                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={14}
                            placeholder="Enter 14-digit National ID"
                            value={nationalId}
                            onChange={(e) => setNationalId(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="md:col-span-2 flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex items-center px-5 py-2.5 bg-gray-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                        >
                            {submitting ? "Adding..." : "Add Death Record"}
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}