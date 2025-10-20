import { ApplicationLayout } from "@/Layouts/ApplicationLayout";
import { Head, Link } from "@inertiajs/react";
import { ArrowRightIcon } from "lucide-react";
import React from "react";


const Hero3: React.FC = () => {
    const features = [
        "No credit card required",
        "Free 14-day trial",
        "Cancel anytime",
    ];

    return (
        <ApplicationLayout>
            <Head title="AHP App" />

            <div className="bg-white dark:bg-black w-full h-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <header className="py-6">
                        <nav className="flex items-center justify-between">
                            <div className="text-2xl font-bold text-black dark:text-white">
                                AHP App
                            </div>
                            <div className="hidden md:flex items-center space-x-8">

                                <Link href={route('login')} className="bg-black dark:bg-white text-white dark:text-black px-6 py-2 rounded-md hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
                                    Login
                                </Link>
                            </div>
                        </nav>
                    </header>
                    <main className="py-20 lg:py-32  h-screen">
                        <div className="text-center">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white leading-tight">
                                AHP App
                                <br />
                                <span className="text-gray-600 dark:text-gray-400">
                                    Tenaga Kerja Kesehatan
                                </span>
                            </h1>
                            <p className="mt-6 text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                                Membantu menentukan tenaga kesehatan terbaik berdasarkan kriteria
                                profesionalisme, kompetensi, serta pelayanan dan komunikasi.
                                Dengan metode <span className="font-semibold">Analytical Hierarchy Process (AHP)</span>,
                                proses penilaian menjadi lebih objektif, transparan, dan terukur.
                            </p>

                            <div className="mt-8 flex flex-wrap justify-center gap-6">

                            </div>

                            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href={route("login")} className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-md font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                                    Login
                                    <ArrowRightIcon className="h-5 w-5" />
                                </Link>
                            </div>


                        </div>
                    </main>
                </div>
            </div>
        </ApplicationLayout>
    );
};

export default Hero3;
