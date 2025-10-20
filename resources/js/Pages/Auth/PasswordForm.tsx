import { useForm } from "@inertiajs/react"
import { Button } from "@/Components/ui/button"
import { Input } from "@/Components/ui/input"
import { toast } from "sonner"

export default function PasswordForm() {
    const {
        data,
        setData,
        put,
        processing,
        errors,
        reset,
    } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        put(route("password.update"), {
            onSuccess: () => {
                reset()
                toast.success("Berhasil mengganti password")
            },
        })
    }

    return (
        <div className="w-full h-96 relative rounded-2xl p-8 text-neutral-200 bg-neutral-950">
            <h2 className="text-xl font-semibold mb-4">Ubah Password</h2>
            <form onSubmit={handleSubmit} className="space-y-5 max-w-md">
                <div>
                    <label className="text-sm font-medium">Password Sekarang</label>
                    <Input
                        type="password"
                        value={data.current_password}
                        onChange={(e) => setData("current_password", e.target.value)}
                        placeholder="••••••••"
                        className="mt-1"
                    />
                    {errors.current_password && (
                        <p className="text-sm text-red-400 mt-1">
                            {errors.current_password}
                        </p>
                    )}
                </div>

                <div>
                    <label className="text-sm font-medium">Password Baru</label>
                    <Input
                        type="password"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        placeholder="••••••••"
                        className="mt-1"
                    />
                    {errors.password && (
                        <p className="text-sm text-red-400 mt-1">
                            {errors.password}
                        </p>
                    )}
                </div>

                <div>
                    <label className="text-sm font-medium">
                        Konfirmasi Password Baru
                    </label>
                    <Input
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                        placeholder="••••••••"
                        className="mt-1"
                    />
                </div>

                <div className="pt-4">
                    <Button type="submit" disabled={processing}>
                        Ubah Password
                    </Button>
                </div>
            </form>
        </div>
    )
}
