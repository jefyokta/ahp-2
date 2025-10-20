'use client';

import * as React from 'react';
import { Crown, Pin } from 'lucide-react';
import {
    motion,
    LayoutGroup,
    AnimatePresence,
    type HTMLMotionProps,
    type Transition,
} from 'motion/react';
import { cn } from '@/lib/utils';

type PinListItem = {
    id: number;
    name: string;
    info: string;
    pinned: boolean;
};

type PinListProps = {
    items: PinListItem[];
    labels?: {
        pinned?: string;
        unpinned?: string;
    };
    transition?: Transition;
    labelMotionProps?: HTMLMotionProps<'p'>;
    className?: string;
    labelClassName?: string;
    pinnedSectionClassName?: string;
    unpinnedSectionClassName?: string;
    zIndexResetDelay?: number;
} & HTMLMotionProps<'div'>;

function PinList({
    items,
    labels = { pinned: 'Pinned Items', unpinned: 'Rank' },
    transition = { stiffness: 320, damping: 20, mass: 0.8, type: 'spring' },
    labelMotionProps = {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.22, ease: 'easeInOut' },
    },
    className,
    labelClassName,
    pinnedSectionClassName,
    unpinnedSectionClassName,
    zIndexResetDelay = 500,
    ...props
}: PinListProps) {
    const [listItems, setListItems] = React.useState(items);
    const [togglingGroup, setTogglingGroup] = React.useState<
        'pinned' | 'unpinned' | null
    >(null);
    const unpinned = listItems.filter((u) => !u.pinned);
    const rank = {
        "1": "bg-yellow-600/40",
        "2": "bg-gray-600/50",
        "3": ""
    }



    return (
        <motion.div className={cn('space-y-10', className)} {...props}>
            <LayoutGroup>

                <div>
                    <AnimatePresence>
                        {unpinned.length > 0 && (
                            <motion.p
                                layout
                                key="all-label"
                                className={cn(
                                    'font-medium px-3 text-neutral-500 dark:text-neutral-300 text-sm mb-2',
                                    labelClassName,
                                )}
                                {...labelMotionProps}
                            >
                                {labels.unpinned}
                            </motion.p>
                        )}
                    </AnimatePresence>
                    {unpinned.length > 0 && (
                        <div
                            className={cn(
                                'space-y-3 relative',
                                togglingGroup === 'unpinned' ? 'z-5' : 'z-10',
                                unpinnedSectionClassName,
                            )}
                        >
                            {unpinned.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    layoutId={`item-${item.id}`}
                                    //   onClick={() => toggleStatus(item.id)}
                                    transition={transition}
                                    className="flex items-center justify-between gap-5 rounded-2xl bg-neutral-200 dark:bg-neutral-800 p-2 group"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className={`rounded-lg ${rank[(i + 1).toString() as '1'] || "bg-background"} p-2`}>
                                            {rank[(i + 1).toString() as '1'] ?
                                                <Crown className="size-5 text-neutral-500 dark:text-neutral-400" />
                                                : <span>{}</span>}
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold">{item.name}</div>
                                            <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                                                {item.info}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-center size-8 rounded-full bg-neutral-400 dark:bg-neutral-600 opacity-0 group-hover:opacity-100 transition-opacity duration-250">
                                        <Pin className="size-4 text-white" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </LayoutGroup>
        </motion.div>
    );
}

export { PinList, type PinListProps, type PinListItem };
