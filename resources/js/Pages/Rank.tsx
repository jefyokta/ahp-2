import { Accordion, AccordionButton, AccordionItem, AccordionPanel } from "@/Components/ui/accordion"
import Authenticated from "@/Layouts/AuthenticatedLayout"
import { cn } from "@/lib/utils"
import { PageProps, Priority, Workers } from "@/types"
import { Head, usePage } from "@inertiajs/react"
import { Crown } from "lucide-react"

export default function RankingAccordion() {
    const rankColor = {
        1: "bg-yellow-500/20 text-yellow-600 dark:text-yellow-300",
        2: "bg-gray-500/30 text-gray-400",
        3: "bg-amber-800/30 text-amber-300",
    }

    const { workers, priorities } = usePage<
        PageProps<{ workers: Workers; priorities: Priority[] }>
    >().props
    const calcWeightedScore = (subId: number) => {
        const sub = priorities.find((p) => p.id === subId)
        if (!sub) return { name: "", score: 0 }

        const parent = priorities.find((p) => p.id === sub.parent_id)
        if (!parent) {
            return { name: sub.name, score: sub.weight }
        }

        return {
            name: sub.name,
            score: parent.weight * sub.weight,
        }
    }

    const rankedWorkers = workers
        .map((w) => {
            const professionalism = calcWeightedScore(w.profesionalism)
            const competence = calcWeightedScore(w.competence)
            const service = calcWeightedScore(w.service)

            const total =
                professionalism.score +
                competence.score +
                service.score

            return {
                ...w,
                professionalism,
                competence,
                service,
                total,
            }
        })
        .sort((a, b) => b.total - a.total)

    return (
        <Authenticated>
            <Head title="Rangking AHP" />

            <div className="text-3xl mt-3 text-center font-semibold text-neutral-900 dark:text-white">
                Ranking
            </div>
            <p className="text-sm text-muted-foreground text-center">
                Peringkat Tenaga Kesehatan berdasarkan hasil perhitungan AHP.
            </p>

            <div className="px-8 py-8 flex justify-center w-full">
                <Accordion className="w-full max-w-3xl z-[49] py-5">
                    {rankedWorkers.map((item, i) => (
                        <AccordionItem
                            key={item.id}
                            className="rounded-xl overflow-hidden border border-neutral-200/20 dark:border-neutral-800/50"
                        >
                            <AccordionButton
                                className={cn(
                                    "flex items-center justify-between w-full px-6 py-4 text-left transition-all duration-200 hover:bg-muted/50",
                                    "focus-visible:ring-2 focus-visible:ring-indigo-500"
                                )}
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className={cn(
                                            "flex items-center justify-center w-9 h-9 rounded-lg font-medium",
                                            rankColor[(i + 1) as 1] || "bg-muted text-muted-foreground"
                                        )}
                                    >
                                        {rankColor[(i + 1) as 1] ? (
                                            <Crown className="w-4 h-4" />
                                        ) : (
                                            <span>{i + 1}</span>
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{item.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            Total skor:{" "}
                                            <span className="font-medium text-foreground">
                                                {item.total.toFixed(4)}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </AccordionButton>

                            <AccordionPanel className="px-6 py-4 space-y-2">
                                <p className="text-sm text-muted-foreground">
                                    Detail penilaian:
                                </p>
                                <ul className="text-sm space-y-1">
                                    <li className="flex justify-between">
                                        <span>Profesionalisme</span>
                                        <div className="space-x-2 flex justify-between">
                                            <span className="text-muted-foreground">
                                                {item.professionalism.name}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {item.professionalism.score.toFixed(4)}
                                            </span>
                                        </div>

                                    </li>
                                    <li className="flex justify-between">
                                        <span>Kompetensi & Keterampilan</span>
                                        <div className="space-x-2 flex justify-between">
                                            <span className="text-muted-foreground">
                                                {item.competence.name}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {item.competence.score.toFixed(4)}
                                            </span>
                                        </div>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>Pelayanan & Komunikasi</span>
                                        <div className="space-x-2 flex justify-between">
                                            <span className="text-muted-foreground">
                                                {item.service.name}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {item.service.score.toFixed(4)}
                                            </span>
                                        </div>

                                    </li>
                                </ul>
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </Authenticated>
    )
}
