'use client'

import { useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight, Menu, X } from 'lucide-react'

const navItems = [
   { label: 'صفحه اصلی', href: '/' },
   { label: 'دوره ها', href: '/courses' },
   { label: 'استخدام', href: '/join' },
   { label: 'کتاب‌ها', href: '/books' },
   { label: 'تماس با ما', href: '/about' },
]

const listVariants = {
   hidden: {},
   visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.16 },
   },
}

const itemVariants = {
   hidden: { opacity: 0, x: 28 },
   visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 180, damping: 18 },
   },
}

export default function MobileMenu({ className = '', isVisible = true }) {
   const [open, setOpen] = useState(false)

   return (
      <div className={`relative ${className}`}>
         <button
            type="button"
            aria-label={open ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="relative z-[62] flex h-10 w-10 items-center justify-center text-black"
         >
            {open ? <X size={24} /> : <Menu size={24} />}
         </button>

         {typeof document !== 'undefined' && createPortal(
            <AnimatePresence>
               {open && <>
                  <motion.button
                     type="button"
                     aria-label="بستن منو"
                     className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm"
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     onClick={() => setOpen(false)}
                  />
                  <motion.aside
                     dir="rtl"
                     aria-label="منوی اصلی"
                     className="fixed inset-y-0 right-0 z-[61] flex w-[min(20rem,85vw)] flex-col border-l border-black/10 bg-white p-5 text-black shadow-xl"
                     initial={{ x: '100%' }}
                     animate={{ x: 0 }}
                     exit={{ x: '100%' }}
                     transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                  >
                     <div className="mb-5 flex items-center justify-between border-b border-black/10 pb-4">
                        <span className="text-lg font-(family-name:--vazirb)">منو</span>
                        <button type="button" aria-label="بستن منو" onClick={() => setOpen(false)} className="p-2">
                           <X size={20} />
                        </button>
                     </div>
                     <motion.nav className="flex-1 space-y-1" variants={listVariants} initial="hidden" animate="visible" aria-label="لینک‌های منو">
                        {navItems.map((item, index) => (
                           <motion.div key={item.href + index} variants={itemVariants}>
                              <Link href={item.href} onClick={() => setOpen(false)} className="group font-(family-name:--vazirt) flex items-center rounded-md px-3 py-3 text-sm text-black/70 transition-colors hover:bg-black/5 hover:text-black">
                                 {item.label}
                                 <ChevronRight className="mr-auto rotate-180 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                              </Link>
                           </motion.div>
                        ))}
                     </motion.nav>
                  </motion.aside>
               </>}
            </AnimatePresence>,
            document.body
         )}
      </div>
   )
}
