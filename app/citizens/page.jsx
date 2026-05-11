"use client";

import { useEffect, useState } from "react";

export default function CitizensPage() {
    const [citizens, setCitizens] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    // state للفورم
    const [form, setForm] = useState({
        nationalId: "",
        name: "",
        birthDate: "",
        genderId: "1",
        address: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);
    const [submitSuccess, setSubmitSuccess] = useState(null);

    useEffect(() => {
        async function fetchCitizens() {
            try {
                const res = await fetch("/api/citizens");
                if (!res.ok) throw new Error("Failed to fetch citizens");
                const data = await res.json();
                setCitizens(data);
            } catch (err) {
                console.error(err);
                setError("Failed to load data. Please try again later.");
            } finally {
                setLoading(false);
            }
        }

        fetchCitizens();
    }, []);

    const filteredCitizens = citizens.filter((citizen) =>
        citizen.citizen_name
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitError(null);
        setSubmitSuccess(null);

        // validation بسيط
        if (!form.nationalId || !form.name || !form.birthDate || !form.address) {
            setSubmitError("من فضلك املا كل الخانات الأساسية.");
            return;
        }

        if (form.nationalId.length !== 14) {
            setSubmitError("الرقم القومي لازم يكون 14 رقم.");
            return;
        }

        try {
            setSubmitting(true);

            const res = await fetch("/api/citizens", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    nationalId: form.nationalId,
                    name: form.name,
                    birthDate: form.birthDate,
                    genderId: Number(form.genderId),
                    address: form.address,
                }),
            });

            if (!res.ok) {
                const text = await res.text();
                throw new Error(text || "Failed to add citizen");
            }

            // نجيب السطر الجديد اللي رجع من الـ API
            const newCitizen = await res.json();

            // نزوده في الليست في الفرونت
            setCitizens((prev) => [...prev, newCitizen]);

            setSubmitSuccess("تم إضافة المواطن بنجاح ✅");
            setForm({
                nationalId: "",
                name: "",
                birthDate: "",
                genderId: "1",
                address: "",
            });
        } catch (err) {
            console.error(err);
            setSubmitError("حصل خطأ أثناء الإضافة، جرّب تاني.");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-lg text-gray-600">Loading citizens data...</p>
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
        <main className="container mx-auto px-4 py-4 max-w-7xl bg-white">
            {/* form لإضافة مواطن جديد */}
            <section className=" py-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Add New Citizen
                </h2>
                <p className="text-gray-600 mb-4 text-sm">
                    Fill the form below to add a new citizen record.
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
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            National ID
                        </label>
                        <input
                            type="text"
                            value={form.nationalId}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, nationalId: e.target.value }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="14-digit national ID"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, name: e.target.value }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Citizen full name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Date of Birth
                        </label>
                        <input
                            type="date"
                            value={form.birthDate}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, birthDate: e.target.value }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Gender
                        </label>
                        <select
                            value={form.genderId}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, genderId: e.target.value }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="1">Male</option>
                            <option value="2">Female</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Address
                        </label>
                        <input
                            type="text"
                            value={form.address}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, address: e.target.value }))
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Citizen address"
                        />
                    </div>

                    <div className="md:col-span-2 flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex items-center px-5 py-2.5 bg-gray-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                        >
                            {submitting ? "Adding..." : "Add Citizen"}
                        </button>
                    </div>
                </form>
            </section>
            <div className="mb-8">
                <h1 className="text-3xl font-semibold text-gray-900 mb-2">
                     Browse Citizens
                </h1>
                <p className="text-gray-600">
                    Browse and search citizen records
                </p>
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full max-w-md px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        aria-label="Search citizens by name"
                    />
                </div>
            </div>



            {/* table */}
            {filteredCitizens.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">
                        No citizens found matching your search.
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
                                Date of Birth
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                Gender
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                                Address
                            </th>
                        </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                        {filteredCitizens.map((citizen) => (
                            <tr
                                key={citizen.citizen_national_id}
                                className="hover:bg-gray-50 transition-colors"
                            >
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {citizen.citizen_national_id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {citizen.citizen_name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                    {citizen.citizen_birth_date
                                        ? new Date(citizen.citizen_birth_date).toLocaleDateString('en-US')
                                        : "N/A"}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                    {citizen.citizen_gender_id == 1 ? "Male" : "Female"}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                    {citizen.citizen_address_name}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}


        </main>
    );
}
