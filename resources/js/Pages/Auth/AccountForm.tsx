import { useForm, usePage } from "@inertiajs/react"
import { Button } from "@/Components/ui/button"
import { Input } from "@/Components/ui/input"
import { PageProps } from "@/types"
import { useEffect } from "react"
import { toast } from "sonner"

export default function AccountForm() {
    const { auth } = usePage<PageProps>().props

    const {
        data,
        setData,
        patch,
        processing,
        errors,
        recentlySuccessful,
        reset
    } = useForm({
        name: auth.user.name || "",
        email: auth.user.email || "",
    })

    useEffect(() => {
        if (recentlySuccessful) {
            toast.success("Berhasil Update Akun")
        }
     }, [recentlySuccessful])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        patch(route('profile.update'))
    }

    return (
        <div className="w-full relative h-96 rounded-2xl p-8 text-neutral-200 bg-neutral-950">
            <h2 className="text-2xl font-semibold mb-4">Informasi Akun</h2>
            <form onSubmit={handleSubmit} className="space-y-5 max-w-md">
                <div>
                    <label className="text-sm font-medium">Nama Lengkap</label>
                    <Input
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        placeholder="Masukkan nama"
                        className="mt-1"
                    />
                    {errors.name && (
                        <p className="text-sm text-red-400 mt-1">{errors.name}</p>
                    )}
                </div>

                <div>
                    <label className="text-sm font-medium">Alamat Email</label>
                    <Input
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        placeholder="Masukkan email"
                        type="email"
                        className="mt-1"
                    />
                    {errors.email && (
                        <p className="text-sm text-red-400 mt-1">{errors.email}</p>
                    )}
                </div>

                <div className="pt-4">
                    <Button type="submit" disabled={processing}>
                        Simpan Perubahan
                    </Button>
                </div>
            </form>
        </div>
    )
}
