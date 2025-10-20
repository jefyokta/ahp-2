import * as React from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDownIcon } from 'lucide-react'
import {
  Disclosure as DisclosurePrimitive,
  DisclosureButton as DisclosureButtonPrimitive,
  DisclosurePanel as DisclosurePanelPrimitive,
  type DisclosureProps as DisclosurePrimitiveProps,
  type DisclosureButtonProps as DisclosureButtonPrimitiveProps,
  type DisclosurePanelProps as DisclosurePanelPrimitiveProps,
} from '@/Components/ui/disclosure'
import { cn } from '@/lib/utils'

type AccordionProps<TTag extends React.ElementType = 'div'> =
  React.ComponentProps<TTag> & {
    children: React.ReactNode
    as?: TTag
  }

export function Accordion<TTag extends React.ElementType = 'div'>({
  as: Component = 'div',
  ...props
}: AccordionProps<TTag>) {
  return <Component data-slot="accordion" {...props} />
}

type AccordionItemProps<TTag extends React.ElementType = 'div'> =
  DisclosurePrimitiveProps<TTag>

export function AccordionItem<TTag extends React.ElementType = 'div'>({
  className,
  children,
  ...props
}: AccordionItemProps<TTag>) {
  return (
    <DisclosurePrimitive {...props}>
      {(bag) => (
        <div
          className={cn(
            'mb-3 overflow-hidden rounded-3xl hover:bg-neutral-800/50 bg-neutral-900/50 shadow-sm transition-colors ',
            className
          )}
        >
          {typeof children === 'function' ? children(bag) : children}
        </div>
      )}
    </DisclosurePrimitive>
  )
}

type AccordionButtonProps = DisclosureButtonPrimitiveProps & {
  showArrow?: boolean
}

export function AccordionButton({
  className,
  children,
  showArrow = true,
  ...props
}: AccordionButtonProps) {
  return (
    <DisclosureButtonPrimitive
      className={cn(
        'flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-foreground outline-none transition-all ',
        className
      )}
      {...props}
    >
      {(bag) => (
        <>
          {typeof children === 'function' ? children(bag) : children}
          {showArrow && (
            <motion.div
              animate={{ rotate: bag.open ? 180 : 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <ChevronDownIcon className="size-4 text-muted-foreground" />
            </motion.div>
          )}
        </>
      )}
    </DisclosureButtonPrimitive>
  )
}

type AccordionPanelProps<TTag extends React.ElementType = typeof motion.div> =
  DisclosurePanelPrimitiveProps<TTag>

export function AccordionPanel<TTag extends React.ElementType = typeof motion.div>({
  className,
  children,
  ...props
}: AccordionPanelProps<TTag>) {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <DisclosurePanelPrimitive<any> static {...props}>
      {(bag) => (
        <AnimatePresence initial={false}>
          {bag.open && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
                opacity: { duration: 0.25, ease: 'easeOut' },
              }}
              className={cn(
                'px-5 py-3 text-sm text-muted-foreground',
                className
              )}
            >
              {typeof children === 'function' ? children(bag) : children}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </DisclosurePanelPrimitive>
  )
}
