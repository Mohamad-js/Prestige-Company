"use client";

import { useMemo, useState } from "react";
import { SidebarLight } from "@/components/ui/sidebar-light";
import { DynamicIslandTOC } from "@/components/ui/dynamic-island-toc";
import { CoursesDropdown } from "@/components/ui/courses-dropdown";
import {
   courseMenu,
   courseOptions,
   courseRegistrationDetails,
   defaultGoals,
   getCourseContent,
   sliderCourseIds,
} from "@/lib/slider-pages.jsx";
import ImageGallery from "@/components/ui/image-gallery";



export function SliderCourseView({ initialPage }) {
   const initialId = sliderCourseIds[initialPage.slug] || "general";
   const [selectedId, setSelectedId] = useState(initialId);
   const page = useMemo(() => getCourseContent(selectedId) || initialPage, [selectedId, initialPage]);
   const paragraphs = page.paragraphs;
   const goals = Array.isArray(paragraphs[3]) ? paragraphs[3] : defaultGoals;
   const images = Array.isArray(paragraphs[4]) ? paragraphs[4] : [];

   function selectCourse(id) {
      setSelectedId(id);
      document.querySelector("[data-course-content]")?.scrollTo({ top: 0, behavior: "smooth" });
   }

   return (
      <article className="fixed z-10 mx-auto flex h-screen w-full">
         <aside className="relative hidden sm:block z-30 sm:w-2/6 lg:1/5 bg-gray-100 pr-10 pt-26">
            <SidebarLight key={selectedId} items={courseMenu} className="[--foreground:black] [--muted:rgba(0,0,0,0.12)] [--muted-foreground:rgba(0,0,0,0.72)] [--border:rgba(255,255,255,0.2)]" />
         </aside>

         <div data-course-content data-lenis-prevent className="w-full h-full min-h-0 sm:w-4/6 lg:4/5 overflow-y-auto bg-white px-4 pb-24 pt-15 sm:px-10">
            <div className=''>
               <div className="sticky top-1 sm:top-16 z-50 mb-8 flex justify-end">
                  <CoursesDropdown courses={courseOptions} selectedId={selectedId} onSelect={selectCourse} />
               </div>

               <header className="border-b border-white/25 pb-8">
                  <h1 className="font-(family-name:--vazirb) text-3xl leading-tight text-black sm:text-6xl">{page.title}</h1>
                  <p className="mt-5 max-w-3xl text-lg leading-9 text-black/85 sm:text-xl">{page.claim}</p>
               </header>

               <div className="space-y-8 leading-10 sm:text-xl sm:leading-[2.6]">
                  <section id="course-info" className="scroll-mt-28 space-y-5 text-black/90">
                     <h2 className="font-(family-name:--vazirb) text-2xl">اطلاعات آموزشی این دوره</h2>
                     <div id="audience" className="scroll-mt-28">
                        <h3 className="font-bold text-gray-400">{courseMenu[0].items[0].title}</h3>
                        <p className="text-base">{paragraphs[0]}</p>
                     </div>
                     <div id="features" className="scroll-mt-28">
                        <h3 className="font-bold text-gray-400">{courseMenu[0].items[1].title}</h3>
                        <p className="text-base">{paragraphs[1]}</p>
                     </div>
                     <div id="prerequisites" className="scroll-mt-28">
                        <h3 className="font-bold text-gray-400">{courseMenu[0].items[2].title}</h3>
                        <p className="text-base">{paragraphs[2]}</p>
                     </div>
                     <div id="goals" className="scroll-mt-28">
                        <h3 className="font-bold text-gray-400">{courseMenu[0].items[3].title}</h3>
                        <ul className="text-black flex flex-col gap-2">
                           {
                              goals.map((goal, index) => <li key={index} className="w-fit text-sm p-3 bg-gray-100 rounded-full">{goal}</li>)
                           }
                        </ul>
                     </div>
                     {
                        images.length > 0 && <div id="books" className="scroll-mt-28">
                           <h3 className="font-bold text-gray-400">{courseMenu[0].items[4].title}</h3>
                           <ImageGallery images={images} basePath="/pics/TTC" />
                        </div>
                     }
                     <p id="roadmap" className="text-base">{paragraphs[5]}</p>
                  </section>
                  <section id="registration" className="scroll-mt-28 space-y-5 border-t border-white/20 pt-8 text-black/90">
                     <h2 className="font-(family-name:--vazirb) text-2xl">اطلاعات ثبت‌نام در این دوره</h2>

                     <div id="class-format" className="scroll-mt-28">
                        <h3 className="font-bold text-gray-400">نحوه‌ی برگزاری کلاس</h3>
                        <p className="text-base">
                           تمام کلاس های مرکز زبان غزل به صورت آنلاین هستن و می تونین از روش های زیر، مشاوره ی تخصصی دریافت کنین و در دوره ی مناسب خودتون شرکت کنین:
                        </p>
                        <div className='w-full bg-gray-50 mt-3 rounded-xl flex flex-col py-3 px-5'>
                           <div className='w-full flex justify-between items-center'>
                              <p className='text-sm'>مشاوره آنلاین در تلگرام:</p>
                              <p className='' dir='ltr'>@Ghazal_Center</p>
                           </div>
                           <div className='w-full flex justify-between items-center'>
                              <p className='text-sm'>مشاوره ی پیامکی:</p>
                              <p className=''>۳۰۰۰۲۱۲۸۰۹۷۰۳۳</p>
                           </div>
                           <div className='w-full flex justify-between items-center'>
                              <p className='text-sm'>ایمیل:</p>
                              <p className=''>ghazal.institution@gmail.com</p>
                           </div>
                        </div>
                     </div>

                     <div id="class-format" className="scroll-mt-28">
                        <h3 className="font-bold text-gray-400">روز و ساعت جلسات</h3>
                        <p className="text-base">

                        </p>
                     </div>

                     {/*{courseRegistrationDetails.map((detail) => (*/}
                     {/*   <p key={detail.id} id={detail.id} className="scroll-mt-28">{detail.text}</p>*/}
                     {/*))}*/}
                  </section>
               </div>
            </div>
         </div>

         <DynamicIslandTOC items={courseMenu} />
      </article>
   );
}
