import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { FloatingDock } from '@/Components/ui/floating-dock';
import { Link, usePage } from '@inertiajs/react';
import { Crown, SquareActivity, User2, UserPlus2 } from 'lucide-react';
import { PropsWithChildren, ReactNode, useState } from 'react';
import { ApplicationLayout } from './ApplicationLayout';
import { Profile } from '@/Components/ui/profiledropdown';
import DottedGlowBackground from '@/Components/ui/dotted-glow-background';
import { DottedBackground } from '@/Components/ui/dotted-bg';
import { Toaster } from 'sonner';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth.user;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <ApplicationLayout>
            <div className="min-h-screen">

                <main className='p-8 h-screen'>
                    <div className='rounded-3xl  h-full py-5  overflow-hidden relative '>
                        <div className="w-full h-full z-50 overflow-y-scroll">

                            {children}
                        </div>
                        <DottedBackground />
                    </div>
                </main>
                <div className="fixed bottom-0 z-[51] w-full">
                    <div className="relative w-full p-8 items-end flex justify-center">
                        <FloatingDock items={[{ title: "Dashboard", icon: <SquareActivity />, href: route('dashboard') },
                        { title: "Rank", icon: <Crown />, href: route('rank') },
                        { title: "Candidate", icon: <User2 />, href: route('health-workers.index') },
                        {
                            title: "Add Candidate", icon: <UserPlus2 />, href: route('health-workers.create')
                        }
                        ]} />
                        <Profile />

                    </div>
                </div>
            </div>
            <Toaster />
        </ApplicationLayout>
    );
}
