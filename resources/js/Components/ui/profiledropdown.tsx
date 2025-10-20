import { useState, useEffect } from "react";
import {
    ChevronUp,
    Settings,
    DoorOpen,
} from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, usePage } from "@inertiajs/react";
import { PageProps } from "@/types";
import { Avatar, AvatarFallback } from "./avatar";

import {
    MorphingDialog,
    MorphingDialogTrigger,
    MorphingDialogContainer,
    MorphingDialogContent,
    MorphingDialogClose,
    MorphingDialogTitle,
    MorphingDialogDescription,
} from "@/Components/morphing-dialog";
import { Tabs } from "./tabs";
import { Button } from "./button";
import { Input } from "./input";
import AccountForm from "@/Pages/Auth/AccountForm";
import PasswordForm from "@/Pages/Auth/PasswordForm";


export function Profile() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const { post } = useForm()

    const { user } = usePage<PageProps>().props.auth;
    const handleLogout = () => {
        post("logout")

    }
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-8 max-w-md overflow-hidden rounded-3xl bg-white shadow-lg dark:bg-neutral-800"
            >
                <motion.div
                    className="p-2 px-4 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors duration-200"
                    transition={{ duration: 0.2 }}
                >
                    <div className="flex items-center">
                        <motion.div
                            className="relative w-12 h-12 mr-4"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                            <div className="absolute inset-1 rounded-full overflow-hidden">
                                <div className="w-full h-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                                    <Avatar>
                                        <AvatarFallback>
                                            {user.name ? user.name[0] : "?"}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                            </div>
                        </motion.div>
                        <div className="flex-1">
                            <h2 className="text-md font-bold text-neutral-900 dark:text-white">
                                {user.name}
                            </h2>
                            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
                                {user.email}
                            </p>
                        </div>
                        <motion.button
                            className="text-neutral-500 dark:text-neutral-400 ml-2"
                            onClick={() => setIsOpen(!isOpen)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <motion.div
                                animate={{ rotate: isOpen ? 0 : 180 }}
                                transition={{ duration: 0.3 }}
                            >
                                <ChevronUp className="w-5 h-5" />
                            </motion.div>
                        </motion.button>
                    </div>
                </motion.div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="p-4 space-y-2 border-b border-neutral-200 dark:border-neutral-700">
                                <MorphingDialog>
                                    <MorphingDialogTrigger className="w-full">
                                        <motion.div
                                            className="flex cursor-pointer items-center justify-between p-2 rounded-lg transition-all duration-200 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 hover:pl-6"
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <div className="flex items-center">
                                                <Settings className="w-5 h-5 mr-3" />
                                                <span>Settings</span>
                                            </div>
                                        </motion.div>
                                    </MorphingDialogTrigger>

                                    <MorphingDialogContainer>
                                        <MorphingDialogContent className="w-[480px] bg-white dark:bg-neutral-900 rounded-3xl p-8 relative shadow-xl h-auto">
                                            <MorphingDialogClose className="absolute top-6 right-6 text-neutral-500 hover:text-neutral-800" />
                                            <MorphingDialogTitle className="text-xl font-semibold mb-2">
                                                <div className="flex items-center">
                                                    <Settings className="w-5 h-5 mr-3" />
                                                    <span>
                                                        Settings
                                                    </span>
                                                </div>
                                            </MorphingDialogTitle>
                                            <MorphingDialogDescription className="text-sm text-neutral-600 dark:text-neutral-300">
                                                Update Akun Anda
                                            </MorphingDialogDescription>
                                            <div className=" ">
                                                <TabsDemo />
                                            </div>
                                        </MorphingDialogContent>
                                    </MorphingDialogContainer>
                                </MorphingDialog>

                                <MorphingDialog>
                                    <MorphingDialogTrigger className="w-full">
                                        <motion.div
                                            className="flex cursor-pointer items-center justify-between p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:pl-6 transition-all duration-200"
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <div className="flex items-center">
                                                <DoorOpen className="w-5 h-5 mr-3" />
                                                <span>Sign out</span>
                                            </div>
                                        </motion.div>
                                    </MorphingDialogTrigger>

                                    <MorphingDialogContainer>
                                        <MorphingDialogContent className="w-[400px] bg-white dark:bg-neutral-900 rounded-3xl p-8 relative shadow-xl">
                                            <MorphingDialogClose className="absolute top-6 right-6 text-neutral-500 hover:text-neutral-800" />
                                            <MorphingDialogTitle className="text-xl font-semibold mb-2">
                                                <div className="flex items-center">
                                                    <DoorOpen className="w-5 h-5 mr-3" />
                                                    <span>
                                                        Sign Out
                                                    </span>
                                                </div>
                                            </MorphingDialogTitle>
                                            <MorphingDialogDescription className="text-sm text-neutral-600 dark:text-neutral-300 mb-6">
                                                Apakah kamu yakin ingin keluar dari akun ini?
                                            </MorphingDialogDescription>
                                            <div className="flex justify-end space-x-3">
                                                <MorphingDialogClose className="!static">
                                                    <span
                                                        // onClick={() => console.log("cancel")}
                                                        className="px-4 py-2 rounded-lg border dark:border-neutral-700"
                                                    >
                                                        Batal
                                                    </span>
                                                </MorphingDialogClose>
                                                <button
                                                    onClick={handleLogout}
                                                    className="px-4 py-2 bg-red-500 text-white rounded-lg"
                                                >
                                                    Keluar
                                                </button>
                                            </div>
                                        </MorphingDialogContent>
                                    </MorphingDialogContainer>
                                </MorphingDialog>
                            </div>

                            <div className="p-4 flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors duration-200">
                                <div className="flex items-center">
                                    <motion.div
                                        className="w-6 h-6 mr-2 bg-white dark:bg-neutral-700 rounded-full flex items-center justify-center shadow-sm"
                                        whileHover={{ scale: 1.1, rotate: 10 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
                                                fill={theme === "light" ? "black" : "white"}
                                            />
                                            <path
                                                d="M12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17Z"
                                                fill={theme === "light" ? "black" : "white"}
                                            />
                                        </svg>
                                    </motion.div>
                                    <span className="text-neutral-900 dark:text-white font-medium">
                                        AHP App
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </>
    );
}

export function TabsDemo() {
    const { auth } = usePage<PageProps>().props

    const {
        data: account,
        setData: setAccount,
        post: postAccount,
        processing: processingAccount,
        errors: accountErrors,
    } = useForm({
        name: auth.user.name || "",
        email: auth.user.email || "",
    })

    const {
        data: password,
        setData: setPassword,
        post: postPassword,
        processing: processingPassword,
        errors: passwordErrors,
        reset: resetPassword,
    } = useForm({
        current_password: "",
        new_password: "",
        new_password_confirmation: "",
    })

    const handleAccountSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        postAccount("/profile/update")
    }

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        postPassword("/profile/password")
    }

    const tabs = [
        {
            title: "Akun",
            value: "account",
            content: (
                <AccountForm />
                // <div className="w-full relative h-96   rounded-2xl p-8 text-neutral-200  bg-neutral-950">
                //     <h2 className="text-2xl font-semibold ">Informasi Akun</h2>
                //     <form onSubmit={handleAccountSubmit} className="space-y-5 max-w-md">
                //         <div>
                //             <label className="text-sm font-medium">Nama Lengkap</label>
                //             <Input
                //                 value={account.name}
                //                 onChange={(e) => setAccount("name", e.target.value)}
                //                 placeholder="Masukkan nama"
                //                 className="mt-1"
                //             />
                //             {accountErrors.name && (
                //                 <p className="text-sm text-red-400 mt-1">
                //                     {accountErrors.name}
                //                 </p>
                //             )}
                //         </div>

                //         <div>
                //             <label className="text-sm font-medium">Alamat Email</label>
                //             <Input
                //                 value={account.email}
                //                 onChange={(e) => setAccount("email", e.target.value)}
                //                 placeholder="Masukkan email"
                //                 type="email"
                //                 className="mt-1"
                //             />
                //             {accountErrors.email && (
                //                 <p className="text-sm text-red-400 mt-1">
                //                     {accountErrors.email}
                //                 </p>
                //             )}
                //         </div>
                //         <div className="pt-4">
                //             <Button type="submit" disabled={processingAccount}>
                //                 Simpan Perubahan
                //             </Button>
                //         </div>
                //     </form>
                // </div>
            ),
        },
        {
            title: "Update Password",
            value: "password",
            content: (
                <PasswordForm />
                // <div className="w-full h-96  relative  rounded-2xl p-8  text-neutral-200 bg-gradient-to-br bg-neutral-950">
                //     <h2 className="text-xl font-semibold ">Ubah Password</h2>
                //     <form onSubmit={handlePasswordSubmit} className="space-y-5 max-w-md">
                //         <div>
                //             <label className="text-sm font-medium">Password Sekarang</label>
                //             <Input
                //                 type="password"
                //                 value={password.current_password}
                //                 onChange={(e) => setPassword("current_password", e.target.value)}
                //                 placeholder="••••••••"
                //                 className="mt-1"
                //             />
                //             {passwordErrors.current_password && (
                //                 <p className="text-sm text-red-400 mt-1">
                //                     {passwordErrors.current_password}
                //                 </p>
                //             )}
                //         </div>

                //         <div>
                //             <label className="text-sm font-medium">Password Baru</label>
                //             <Input
                //                 type="password"
                //                 value={password.new_password}
                //                 onChange={(e) => setPassword("new_password", e.target.value)}
                //                 placeholder="••••••••"
                //                 className="mt-1"
                //             />
                //             {passwordErrors.new_password && (
                //                 <p className="text-sm text-red-400 mt-1">
                //                     {passwordErrors.new_password}
                //                 </p>
                //             )}
                //         </div>

                //         <div>
                //             <label className="text-sm font-medium">
                //                 Konfirmasi Password Baru
                //             </label>
                //             <Input
                //                 type="password"
                //                 value={password.new_password_confirmation}
                //                 onChange={(e) =>
                //                     setPassword("new_password_confirmation", e.target.value)
                //                 }
                //                 placeholder="••••••••"
                //                 className="mt-1"
                //             />
                //         </div>

                //         <div className="pt-4">
                //             <Button type="submit" disabled={processingPassword}>
                //                 Ubah Password
                //             </Button>
                //         </div>
                //     </form>
                // </div>
            ),
        },
    ]

    return (
        <div className="min-h-96 [perspective:1000px] overflow-scroll relative flex flex-col max-w-5xl mx-auto w-full items-start justify-start">
            <Tabs tabs={tabs} />
        </div>
    )
}




