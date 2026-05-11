"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
    const [stats, setStats] = useState({
        citizens: 0,
        requests: 0,
        deaths: 0,
    });
    const [recentRequests, setRecentRequests] = useState([]);

    useEffect(() => {
        fetch("/api/dashboard")
            .then((r) => r.json())
            .then(setStats);

        fetch("/api/recent-requests")
            .then((r) => r.json())
            .then(setRecentRequests);
    }, []);


    return (
        <main className="container mx-auto px-6 py-10 max-w-7xl">

            {/* Header */}
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                    لوحة التحكم
                </h1>
                <p className="text-gray-500">
                    نظرة عامة على بيانات السجل المدني
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

                <StatCard
                    title="المواطنين"
                    value={stats.citizens}
                    color="blue"
                    href="/citizens"
                    icon="👤"
                />

                <StatCard
                    title="الطلبات"
                    value={stats.requests}
                    color="green"
                    href="/requests"
                    icon="📄"
                />

                <StatCard
                    title="الوفيات"
                    value={stats.deaths}
                    color="red"
                    href="/deaths"
                    icon="⚰️"
                />

            </div>
            {/* Recent Requests */}
            <div className="my-12 bg-white rounded-xl border shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">آخر الطلبات</h2>

                    <Link
                        href="/requests"
                        className="text-sm text-blue-600 hover:underline"
                    >
                        عرض الكل
                    </Link>
                </div>

                {recentRequests.length === 0 ? (
                    <p className="text-gray-500 text-sm">لا توجد طلبات حديثة</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                            <thead>
                            <tr className="text-gray-500 border-b">
                                <th className="py-2 ">الرقم القومي</th>
                                <th className="py-2 text-right">الاسم</th>
                                <th className="py-2 text-right">نوع الطلب</th>
                            </tr>
                            </thead>
                            <tbody>
                            {recentRequests.map((r, i) => (
                                <tr
                                    key={i}
                                    className="border-b last:border-0 hover:bg-gray-50"
                                >
                                    <td className="py-2 text-center">{r.citizen_national_id}</td>
                                    <td className="py-2 text-right ">{r.citizen_name}</td>
                                    <td className="py-2 text-right font-medium">
                                        {r.citizen_request_name}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">
                    إجراءات سريعة
                </h2>

                <div className="flex flex-wrap gap-4">
                    <QuickBtn href="/citizens" text="إدارة المواطنين" />
                    <QuickBtn href="/requests" text="إدارة الطلبات" />
                    <QuickBtn href="/deaths" text="سجل الوفيات" />
                    <QuickBtn href="/family" text=" القيد العائلي" />
                    <QuickBtn href="/birth-certificate" text=" شهاده ميلاد" />

                </div>
            </div>
            <div className="bg-white rounded-xl border shadow-sm p-6 my-5">
                <h2 className="text-3xl font-semibold mb-4">
                   ERD Diagram
                </h2>
                <div className="relative w-full overflow-hidden rounded-lg border border-gray-200"
                     style={{ paddingTop: "56.25%" }}>
                    <iframe
                        src="https://drive.google.com/file/d/19vO02dCSE5bpQMF-GDl5ooi7Lg5MZvIk/preview"
                        title="ER Diagram (Google Drive)"
                        className="absolute left-0 top-0 h-full w-full"
                        frameBorder="0"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                    />
                </div>


            </div>
            <div className="bg-white rounded-xl border shadow-sm p-6 my-5">
                <h2 className="text-3xl font-semibold mb-4">
                   Schema
                </h2>
                <div className="relative w-full overflow-hidden rounded-lg border border-gray-200"
                     style={{ paddingTop: "56.25%" }}>
                    <iframe
                        src="https://drive.google.com/file/d/1G0wChbmHUFie1CH0Ppf7obtnYxKpJmaW/preview"
                        title="ER Diagram (Google Drive)"
                        className="absolute left-0 top-0 h-full w-full"
                        frameBorder="0"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                    />
                </div>


            </div>
            <div className="bg-white rounded-xl border shadow-sm p-6 my-5">
                <h2 className="text-3xl font-semibold mb-4">
                    Database Queries
                </h2>
                <div className="relative w-full overflow-hidden rounded-lg border border-gray-200"
                     style={{ paddingTop: "56.25%" }}>
                    <iframe
                        src="https://drive.google.com/file/d/1lsAKPAzJedgr3DTQBDfxKLw2yIl2oLNK/preview"
                        title="ER Diagram (Google Drive)"
                        className="absolute left-0 top-0 h-full w-full"
                        frameBorder="0"
                        allow="autoplay; fullscreen"
                        allowFullScreen
                    />
                </div>


            </div>


        </main>
    );
}

/* ================= Components ================= */

function StatCard({title, value, color, href, icon}) {
    const colors = {
        blue: "bg-blue-50 text-blue-700",
        green: "bg-green-50 text-green-700",
        red: "bg-red-50 text-red-700",
    };

    return (
        <Link
            href={href}
            className="bg-white rounded-xl border shadow-sm p-6 hover:shadow-md transition"
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm mb-1">{title}</p>
                    <p className="text-3xl font-bold text-gray-800">{value}</p>
                </div>

                <div
                    className={`w-12 h-12 flex items-center justify-center rounded-full text-xl ${colors[color]}`}
                >
                    {icon}
                </div>
            </div>
        </Link>
    );
}

function QuickBtn({ href, text }) {
    return (
        <Link
            href={href}
            className="px-5 py-2.5 rounded-md bg-gray-800 text-white text-sm hover:bg-gray-700 transition"
        >
            {text}
        </Link>
    );
}
