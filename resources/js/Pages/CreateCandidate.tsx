import { Head, useForm, usePage } from "@inertiajs/react"
import { Button } from "@/Components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/Components/ui/card"
import {
    Field,
    FieldError,
    FieldLegend,
    FieldSet,
} from "@/Components/ui/field"
import { Input } from "@/Components/ui/input"
import {
    RadioGroup,
    RadioGroupItem,
} from "@/Components/ui/radio-group"
import Authenticated from "@/Layouts/AuthenticatedLayout"
import { PageProps, Priority } from "@/types"
import { useEffect } from "react"
import { toast } from "sonner"

export default function HealthWorkerForm() {
    const { priorities } = usePage<PageProps<{ priorities: Priority[] }>>().props

    const criteria = priorities.filter(p => p.type === "criteria")
    const subcriteria = priorities.filter(p => p.type === "subcriteria")

    const { data, setData, post, processing, errors, reset, recentlySuccessful } = useForm({
        name: "",
        competence: "",
        service: "",
        profesionalism: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        post(route("health-workers.store"))
    }

    useEffect(() => {
        if (recentlySuccessful) {
            toast.success("Berhasil menambahkan tenaga kesehatan")
            reset()
        }
    }, [recentlySuccessful])

    return (
        <Authenticated>
            <Head title="Tambah Kandidat"/>
            <div className="md:w-full p-8 rounded-xl bg-muted/50 flex-1 z-50">
                <CardHeader className="z-50">
                    <CardTitle className="z-50">Tambah Tenaga Kesehatan</CardTitle>
                    <CardDescription className="z-50">
                        Pilih subkriteria untuk setiap kategori penilaian.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form
                        id="health-worker-form"
                        onSubmit={handleSubmit}
                        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 z-"
                    >
                        <div className="md:col-span-2 lg:col-span-3 z-50">
                            <FieldSet data-invalid={!!errors.name}>
                                <FieldLegend>Nama</FieldLegend>
                                <Input
                                    value={data.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                    placeholder="Nama lengkap"
                                />
                                {errors.name && <FieldError errors={[{ message: errors.name }]} />}
                            </FieldSet>
                        </div>

                        {criteria.map((crit) => {
                            const fieldKey =
                                crit.name.toLowerCase().includes("kompetensi") || crit.name.toLowerCase().includes("keterampilan")
                                    ? "competence"
                                    : crit.name.toLowerCase().includes("pelayanan")
                                        ? "service"
                                        : "profesionalism"

                            return (
                                <div
                                    key={crit.id}
                                    className="rounded-lg z-50 border bg-muted/30 p-4 flex flex-col justify-between"
                                >
                                    <div>
                                        <h3 className="text-base font-semibold mb-1">{crit.name}</h3>
                                        <p className="text-xs text-muted-foreground mb-3">
                                            Bobot: {crit.weight.toFixed(4)}
                                        </p>

                                        <RadioGroup
                                            name={fieldKey}
                                            value={data[fieldKey] ?? ""}
                                            onValueChange={(val) => setData(fieldKey, val)}
                                            className="grid gap-2"
                                        >
                                            {subcriteria
                                                .filter((sub) => sub.parent_id === crit.id)
                                                .map((sub) => (
                                                    <label
                                                        key={sub.id}
                                                        htmlFor={`radio-${sub.id}`}
                                                        className="flex items-center justify-between rounded-md bg-background/50 px-3 py-2 cursor-pointer hover:bg-background/80 transition text-sm"
                                                    >
                                                        <div>
                                                            <p>{sub.name}</p>
                                                            <p className="text-xs text-slate-500">Bobot: {sub.weight.toFixed(4)}</p>
                                                        </div>
                                                        <RadioGroupItem
                                                            value={sub.id.toString()}
                                                            id={`radio-${sub.id}`}
                                                        />
                                                    </label>
                                                ))}
                                        </RadioGroup>
                                    </div>
                                </div>
                            )
                        })}
                    </form>
                </CardContent>

                <CardFooter>
                    <Field orientation="horizontal" className="z-50">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => reset()}
                            disabled={processing}
                        >
                            Reset
                        </Button>
                        <Button
                            type="submit"
                            form="health-worker-form"
                            disabled={processing}
                        >
                            Simpan
                        </Button>
                    </Field>
                </CardFooter>
            </div>
        </Authenticated>
    )
}
