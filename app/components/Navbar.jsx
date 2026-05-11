"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { name: "Citizens", href: "/citizens" },
        { name: "Citizen Requests", href: "/requests" },
        { name: "Death ", href: "/deaths" },
        { name: "Family ", href: "/family" },
    ];

    return (
        <nav className=" container bg-white border-b border-gray-200 shadow-sm py-4">
            <div className="   h-16 flex items-center justify-around gap-60">

                {/* Logo */}
                <div className="flex items-center ">
                    {/* إنت حط اللوجو هنا */}
                    <Link href={"/"}>
                        <img
                            src="/logo2.png"
                            alt="Civil Registry Logo"
                            className="h-20 w-auto"
                        />
                    </Link>


                </div>

                {/* Links */}
                <ul className="flex gap-10 text-lg font-medium">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href);

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`transition-colors ${
                                        isActive
                                            ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                                            : "text-gray-700 hover:text-blue-600"
                                    }`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </nav>
    );
}
