import { usePage, router, Head } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/Components/ui/card";
import { Trash2, Briefcase, Users, Brain } from "lucide-react";
import Authenticated from "@/Layouts/AuthenticatedLayout";
import { PageProps, Priority, Workers } from "@/types";
import { toast } from "sonner";



export default function HealthWorkersIndex() {
    const { workers, priorities } = usePage<
        PageProps<{ workers: Workers, priorities: Priority[] }>
    >().props;

    const handleDelete = (id: number) => {
        router.delete(route("health-workers.destroy", id), {
            onSuccess: () => toast.success("Tenaga kesehatan berhasil dihapus"),
            onError: () => toast.error("Gagal menghapus data"),
        });
    };

    return (
        <Authenticated>
            <Head title="Tenaga Kerja" />

            <div className="px-8 space-y-5 ">
                <div>
                    <h1 className="text-3xl mt-3 text-center font-semibold text-neutral-900 dark:text-white">Daftar Tenaga Kesehatan</h1>
                    <p className="text-sm text-muted-foreground text-center">
                        Data hasil seleksi dengan metode AHP.
                    </p>
                </div>
                <div className="p-8 z-50 overflow-y-scroll [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

                    {workers.length === 0 ? (
                        <p className="text-sm text-muted-foreground tex-center">
                            Belum ada data tenaga kesehatan.
                        </p>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ">
                            {workers.map((hw) => (
                                <Card
                                    key={hw.id}
                                    className="relative bg-muted/40 hover:bg-muted/60 transition-all z-50"
                                >
                                    <CardHeader className="pb-3">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-lg font-semibold">
                                                {hw.name}
                                            </CardTitle>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-red-500 hover:text-red-600 hover:bg-red-100/30"
                                                onClick={() => handleDelete(hw.id)}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                        <CardDescription>
                                            ID #{hw.id}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent className="text-sm space-y-2">
                                        <div className="flex items-center justify-between border-b pb-1">
                                            <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                                                <Briefcase className="size-4 text-indigo-400" />
                                                <span>Profesionalisme</span>
                                            </div>
                                            <span className="font-medium">
                                                {priorities.find(r => r.id == hw.profesionalism)?.name}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between border-b pb-1">
                                            <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                                                <Brain className="size-4 text-amber-400" />
                                                <span>Kompetensi</span>
                                            </div>
                                            <span className="font-medium">
                                                {priorities.find(r => r.id == hw.competence)?.name}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                                                <Users className="size-4 text-emerald-400" />
                                                <span>Pelayanan & Komunikasi</span>
                                            </div>
                                            <span className="font-medium">
                                                {priorities.find(r => r.id == hw.service)?.name}
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Authenticated>
    );
}
