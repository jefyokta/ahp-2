import { useEffect, useState } from "react"
import { Briefcase, Users, Brain, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { usePage } from "@inertiajs/react"
import { PageProps, Priority } from "@/types"
import { Tabs } from "./tabs"



export const AnimatedFrameworks = () => {
    return (
        <div
            className={cn(
                "relative",
                "flex flex-col justify-between",
                "py-5 space-y-4",
                "rounded-md  ",
                // "dark:border-neutral-800/50 dark:bg-[#171717]",
                // "border-neutral-200"
            )}
        >
            <div className="w-full items-center flex px-5 flex-col">
                <div className="text-3xl text-center font-semibold text-neutral-900 dark:text-white">
                    Kriteria
                </div>
                <p className="text-sm text-muted-foreground text-center w-[70%]">
                    Setiap tenaga kesehatan dinilai berdasarkan tiga kriteria utama,
                    yaitu profesionalisme, kompetensi, serta pelayanan dan komunikasi,
                    yang masing-masing memiliki bobot sesuai tingkat kepentingannya.
                </p>
            </div>

            <FrameworkCard />

            <div className="px-4 pb-4">

                <div className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">

                </div>
            </div>
        </div>
    )
}

export default AnimatedFrameworks

const FrameworkCard = () => {

    const { priorities } = usePage<PageProps<{ priorities: Priority[]; }>>().props

    const criteria = priorities.filter(p => p.type === "criteria")
    const subcriteria = priorities.filter(p => p.type === "subcriteria")
    const additional = {
        "profesionalisme": {
            description:
                "Menilai sikap profesional tenaga kesehatan seperti kedisiplinan, tanggung jawab, dan etika kerja dalam menjalankan tugas.",
            icon: <Briefcase className="h-5 w-5 text-indigo-400" />,
        },
        "kompetensi": {
            description:
                "Mengukur kemampuan teknis dan pengetahuan tenaga kesehatan dalam menggunakan alat medis serta menangani situasi klinis.",
            icon: <Brain className="h-5 w-5 text-amber-400" />,
        },
        "pelayanan": {
            description:
                "Menilai kemampuan tenaga kesehatan dalam memberikan pelayanan yang ramah, cepat, serta komunikasi efektif dengan pasien.",
            icon: <Users className="h-5 w-5 text-emerald-400" />,
        },
    }



    const crits = criteria.map(c => ({
        name: c.name,
        weight: c.weight,
        children: subcriteria
            .filter(s => s.parent_id === c.id)
            .map(s => ({
                name: s.name,
                weight: s.weight,
            })),
    }))
    useEffect(() => {



        // cycleAnimations()
    }, [])


    return (
        <>
            <div
                className={cn(
                    "relative",
                    "flex flex-col items-center justify-center gap-1",
                    " h-full w-full"
                )}
            >
                <div className="  absolute top-0 flex h-full w-full items-center justify-center">
                    <div className="h-full w-[15rem]">
                        <svg
                            className="h-full w-full"
                            width="100%"
                            height="100%"
                            viewBox="0 0 100 100"
                            fill="none"
                        >
                            <g
                                stroke="currentColor"
                                strokeWidth="0.1"
                                className="text-neutral-400 dark:text-neutral-600"
                            >
                                <path d="M 1 0 v 5 q 0 5 5 5 h 39 q 5 0 5 5 v 71 q 0 5 5 5 h 39 q 5 0 5 5 v 5" />
                            </g>
                            <g mask="url(#framework-mask)">
                                <circle
                                    className="frameworkline framework-line"
                                    cx="0"
                                    cy="0"
                                    r="12"
                                    fill="url(#framework-blue-grad)"
                                />
                            </g>
                            <defs>
                                <mask id="framework-mask">
                                    <path
                                        d="M 1 0 v 5 q 0 5 5 5 h 39 q 5 0 5 5 v 71 q 0 5 5 5 h 39 q 5 0 5 5 v 5"
                                        strokeWidth="0.3"
                                        stroke="white"
                                    />
                                </mask>
                                <radialGradient id="framework-blue-grad" fx="1">
                                    <stop offset="0%" stopColor={"#3b82f6"} />
                                    <stop offset="100%" stopColor="transparent" />
                                </radialGradient>
                            </defs>
                        </svg>
                    </div>
                </div>

                <div className="w-full flex justify-center space-x-4">
                    <div className="flex justify-center space-x-3 p-6 ">
                        {crits.map((crit, i) => (
                            <div
                                key={i}
                                className={`rounded-xl max-h-max  w-96 ${(i + 1) % 2 == 0 ? "" : "mt-10"} bg-neutral-800/50 backdrop-blur-sm p-5 shadow-sm hover:shadow-md transition-all duration-200`}
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 rounded-lg bg-muted/60">
                                            {additional[crit.name.toLowerCase().split(" ")[0] as keyof typeof additional]?.icon}
                                        </div>
                                        <div>
                                            <h2 className="text-base font-semibold">{crit.name}</h2>
                                            <p className="text-xs text-muted-foreground pr-2">
                                                {additional[crit.name.toLowerCase().split(" ")[0] as keyof typeof additional]?.description || "-"}

                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-neutral-500">Weigth</div>
                                        <div className="text-sm font-semibold text-indigo-500">
                                            {crit.weight.toFixed(4)}
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t pt-3 mt-3 space-y-2">
                                    <span>Subkriteria</span>
                                    <div className="flex flex-col py-2 space-y-3">
                                        {crit.children.map((sub, j) => (
                                            <div
                                                key={j}
                                                className="flex items-center justify-between rounded-md bg-muted/40 px-3 py-2 hover:bg-muted/60 transition"
                                            >
                                                <span className="text-sm">{sub.name}</span>
                                                <div className="flex flex-col items-end">
                                                    <div className="text-[0.5em] text-neutral-500">Weight</div>
                                                    <div className="text-xs text-muted-foreground">
                                                        {sub.weight.toFixed(4)}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </>
    )
}


