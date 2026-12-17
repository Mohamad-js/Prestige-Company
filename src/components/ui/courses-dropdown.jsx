"use client";

import { useEffect, useRef, useState } from "react";

export function CoursesDropdown({ courses, selectedId, onSelect }) {
   const [isOpen, setIsOpen] = useState(false);
   const [hasEntered, setHasEntered] = useState(false);
   const dropdownRef = useRef(null);

   useEffect(() => {
      if (isOpen || !hasEntered) return;

      const resetEntrance = window.setTimeout(() => setHasEntered(false), 500);
      return () => window.clearTimeout(resetEntrance);
   }, [isOpen, hasEntered]);

   function toggleDropdown() {
      if (!isOpen) setHasEntered(true);
      setIsOpen(!isOpen);
   }

   useEffect(() => {
      if (!isOpen) return;

      function closeOnOutsideClick(event) {
         if (!dropdownRef.current?.contains(event.target)) {
            setIsOpen(false);
         }
      }

      document.addEventListener("pointerdown", closeOnOutsideClick);
      return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
   }, [isOpen]);

   return (
      <div
         ref={dropdownRef}
         dir="rtl"
         className="relative z-[100] isolate p-5 max-w-md"
      >
         <div
            className={`absolute left-0 top-0 z-10 w-70 overflow-hidden bg-white text-center text-neutral-900 shadow-xl shadow-black/10 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
               isOpen ? "rounded-3xl" : "rounded-2xl"
            }`}
         >
            <button
               type="button"
               aria-expanded={isOpen}
               onClick={toggleDropdown}
               className="cursor-pointer p-4 text-right focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-neutral-500"
            >
               <div className="block text-base font-semibold text-center">همه ی دوره ها</div>
               <div
                  className={`block overflow-hidden text-sm text-neutral-500 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                     isOpen ? "mt-0 max-h-0 opacity-0" : "mt-0.5 max-h-6 opacity-100"
                  }`}
               >
                  برای مشاهده‌ی دوره‌ها انتخاب کنید
               </div>
            </button>

            <div
               className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
               }`}
            >
               <div className="overflow-hidden">
                  <nav aria-label="همه ی دوره ها" className="px-2 pb-4">
                     <ul className="space-y-1">
                        {courses.map((course, index) => (
                           <li
                              key={course.id}
                              className={`rounded-xl transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-neutral-100 ${
                                 isOpen
                                    ? "translate-y-0 opacity-100"
                                    : hasEntered
                                       ? "translate-y-0 opacity-0"
                                       : "translate-y-4 opacity-0 transition-none"
                              }`}
                              style={{ transitionDelay: isOpen ? `${index * 75}ms` : "0ms" }}
                           >
                              <button
                                 type="button"
                                 aria-current={selectedId === course.id ? "true" : undefined}
                                 onClick={() => {
                                    onSelect(course.id);
                                    setIsOpen(false);
                                 }}
                                 className="block w-full cursor-pointer px-3 py-2.5 text-sm font-medium text-neutral-900"
                              >
                                 {course.title}
                              </button>
                           </li>
                        ))}
                     </ul>
                  </nav>
               </div>
            </div>
         </div>
      </div>
   );
}
