"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
   {
      src: "/pics/hero/IMG_20261130_114328_619.jpg",
      alt: "دوره ی TTC تخصصی",
      title: "دوره ی TTC تخصصی",
      comment: "کلاس های تخصصی فن تدریس، روانشناسی آموزش و مدیریت کلاس",
      href: "/slider/teacher-training"
   },
   {
      src: "/pics/hero/IMG_20261130_114328_518.jpg",
      alt: "دوره های آمادگی برای سفر",
      title: "دوره های آمادگی برای سفر",
      comment: "کلاس های آموزش زبان ویژه ی سفرهای تفریحی و کاری شما",
      href: "/slider/travel-preparation"
   },
   {
      src: "/pics/hero/IMG_20261130_114328_425.jpg",
      alt: "دوره های آمادگی برای مهاجرت",
      title: "دوره های آمادگی برای مهاجرت",
      comment: "کلاس هایی برای یادگیری همه ی آنچه که از زیان برای مهاجرت نیاز دارید",
      href: "/slider/immigration-preparation"
   },
   {
      src: "/pics/hero/IMG_20261130_114327_860.jpg",
      alt: "دوره های آمادگی برای هر آزمونی",
      title: "دوره های آمادگی برای هر آزمونی",
      comment: "کلاس های ویژه ی آمادگی برای تمامی آزمون های بین المللی و دانشگاهی",
      href: "/slider/exam-preparation"
   },
   {
      src: "/pics/hero/IMG_20261130_114327_697.jpg",
      alt: "دوره های ترمیک و خصوصی",
      title: "دوره های ترمیک و خصوصی",
      comment: "کلاس‌هایی برای رشد واقعی و قابل لمس مهارت‌های زبانی از همان ماه اول",
      href: "/slider/language-variety"
   },
];

export default function GhazalHero() {
   const [current, setCurrent] = useState(0);
   const [outgoing, setOutgoing] = useState(null);
   const [slideDirection, setSlideDirection] = useState(1);
   const moveTo = (index, direction) => {
      setOutgoing(current);
      setSlideDirection(direction);
      setCurrent(index);
   };
   const move = (direction) => setCurrent((index) => {
      setOutgoing(index);
      setSlideDirection(direction);
      return (index + direction + slides.length) % slides.length;
   });

   useEffect(() => {
      const timer = window.setInterval(() => move(1), 5000);
      return () => window.clearInterval(timer);
   }, []);

   useEffect(() => {
      if (outgoing === null) return;
      const timer = window.setTimeout(() => setOutgoing(null), 800);
      return () => window.clearTimeout(timer);
   }, [outgoing, current]);

   const select = (index) => {
      if (index === current) return;
      const forward = (index - current + slides.length) % slides.length;
      moveTo(index, forward <= slides.length / 2 ? 1 : -1);
   };

   return (
      <section dir="rtl" aria-labelledby="ghazal-hero-title" className="flex min-h-[calc(100dvh-5rem)] w-full items-center bg-white px-4 pb-8 pt-24 font-(family-name:--vazirt) sm:px-6 sm:pb-10 lg:h-[calc(100dvh-5rem)] lg:min-h-0 lg:px-8 lg:pb-4 lg:pt-20">
         <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-0 sm:px-2 md:gap-10 lg:grid-cols-5 lg:gap-x-8 lg:gap-y-8">
            <div className="flex flex-col items-center gap-5 text-center lg:col-span-3 lg:items-start lg:text-right">

               <span className="rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-800">مرکز زبان غزل</span>
               <div className="relative w-full">
                  {outgoing !== null && <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 copy-slide-out ${slideDirection > 0 ? "copy-slide-out-next" : "copy-slide-out-prev"}`}>
                     <h1 className="font-(family-name:--vazirb) text-xl leading-[1.4] text-purple-500 sm:text-4xl lg:text-5xl">{slides[outgoing].title}</h1>
                     <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{slides[outgoing].comment}</p>
                  </div>}

                  <div key={current} className={`copy-slide-in ${slideDirection > 0 ? "copy-slide-in-next" : "copy-slide-in-prev"}`}>
                     <h1 id="ghazal-hero-title" className="font-(family-name:--vazirb) text-xl leading-[1.4] text-purple-500 sm:text-4xl lg:text-5xl">{slides[current].title}</h1>
                     <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{slides[current].comment}</p>
                  </div>
               </div>

               <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <Link href={slides[current].href} className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-fuchsia-700 px-6 text-sm text-white transition-colors duration-200 hover:bg-fuchsia-800 sm:text-base"><span className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.45)_50%,transparent_75%)] bg-[length:250%_250%] bg-[position:200%_0] bg-no-repeat transition-[background-position] duration-1000 group-hover:bg-[-100%_0]"/>اطلاعات بیشتر<ArrowLeft className="relative size-4 transition-transform duration-200 group-hover:-translate-x-0.5"/></Link>
               </div>
            </div>
            <div className="relative mx-auto w-full max-w-xl lg:col-span-2 lg:max-w-none">
               <div className="relative mx-auto w-full max-w-[18rem] overflow-hidden bg-white sm:max-w-[20rem] lg:max-w-[22rem]">
                  <div className="relative h-72 w-full overflow-hidden  sm:h-80 lg:h-95.5" aria-live="polite">
                     {
                        slides.map((slide, index) => {
                           let offset = (index - current + slides.length) % slides.length;
                           if (offset > slides.length / 2) offset -= slides.length;
                           const visible = Math.abs(offset) <= 1;
                           return <div key={slide.src} aria-hidden={!visible || offset !== 0} className={`absolute inset-0 flex items-center justify-center bg-white ${visible ? "transition-transform duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)]" : "invisible transition-none"}`} style={{ transform: `translateX(${offset * 100}%)` }}>
                              <img src={slide.src} alt={offset === 0 ? slide.alt : ""} className="size-full object-contain" />
                           </div>;
                        })
                     }
                  </div>
                  <button type="button" onClick={() => move(1)} aria-label="تصویر بعدی" className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 shadow transition hover:scale-105"><ChevronRight className="size-5"/></button>
                  <button type="button" onClick={() => move(-1)} aria-label="تصویر قبلی" className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-900 shadow transition hover:scale-105"><ChevronLeft className="size-5"/></button>
               </div>
            </div>
            <div className="grid w-full grid-cols-1 items-center gap-6 md:gap-y-8 lg:col-span-5 lg:grid-cols-5 lg:gap-8">
               <div className="relative w-full min-w-0 overflow-hidden lg:col-span-3 hidden lg:block" aria-label="پیش‌نمایش تصاویر">
                  <div className="relative border rounded-3xl h-30 w-full overflow-hidden" aria-label="پیش‌نمایش تصاویر">
                     {
                        slides.map((slide, index) => {
                           let offset = (index - current + slides.length) % slides.length;
                           if (offset > slides.length / 2) offset -= slides.length;
                           const inTransitionRange = slideDirection > 0
                              ? offset >= -2 && offset <= 1
                              : offset >= -1 && offset <= 2;
                           const interactive = Math.abs(offset) <= 1;
                           return <button key={slide.src} type="button" onClick={() => select(index)} aria-label={`نمایش تصویر ${index + 1}`} aria-current={current === index} aria-hidden={!interactive} tabIndex={interactive ? 0 : -1} className={`group absolute top-0 flex h-28 w-1/3 items-center justify-center px-1 ${inTransitionRange ? "transition-[left,transform] duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)]" : "pointer-events-none invisible transition-none"} ${interactive ? "" : "pointer-events-none"}`} style={{ left: `calc(50% + ${offset * 33.333333}%)`, transform: "translateX(-50%)" }}>
                              <svg className={`absolute bottom-0 h-[92px] w-full overflow-visible transition-colors duration-300 ${current === index ? "text-fuchsia-700" : "text-slate-300"}`} viewBox="0 0 161 92" fill="none" aria-hidden="true">
                                 <path d="M0.682517 80.6118L0.501193 39.6946C0.480127 34.9409 3.80852 30.8294 8.46241 29.8603L148.426 0.713985C154.636 -0.579105 160.465 4.16121 160.465 10.504V80.7397C160.465 86.2674 155.98 90.7465 150.453 90.7397L10.6701 90.5674C5.16936 90.5607 0.706893 86.1125 0.682517 80.6118Z" stroke="currentColor" />
                              </svg>
                              <img src={slide.src} alt="" className="relative z-10 size-20 object-contain transition-transform duration-300 group-hover:scale-105 sm:size-25" />
                           </button>;
                        })
                     }
                     <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(to_right,white_0%,rgba(255,255,255,0)_24%,rgba(255,255,255,0)_76%,white_100%)]" />
                  </div>
               </div>

               <div className="w-full h-30 flex flex-col items-center justify-center gap-2 p-3 lg:p-6 text-center text-slate-700 lg:col-span-2 bg-gray-100 rounded-xl" aria-live="polite">
                  <div className='w-full flex justify-between'>
                     <p className='text-sm'>پشتیبانی در لحظه پیامکی:</p>
                     <p className=''>۳۰۰۰۲۱۲۸۰۹۷۰۳۳</p>
                  </div>
                  <div className='w-full flex justify-between'>
                     <p className='text-sm'>پشتیبانی آنلاین در تلگرام:</p>
                     <p className='' dir='ltr'>@Ghazal_Center</p>
                  </div>
                  <div className='w-full flex justify-between'>
                     <p className='text-sm'>ایمیل:</p>
                     <p className=''>ghazal.institution@gmail.com</p>
                  </div>
               </div>
            </div>
         </div>


         <style jsx>{`
            .copy-slide-in-next { animation: copy-in-next 800ms cubic-bezier(0.4, 0, 0.2, 1) both; }
            .copy-slide-in-prev { animation: copy-in-prev 800ms cubic-bezier(0.4, 0, 0.2, 1) both; }
            .copy-slide-out-next { animation: copy-out-next 800ms cubic-bezier(0.4, 0, 0.2, 1) both; }
            .copy-slide-out-prev { animation: copy-out-prev 800ms cubic-bezier(0.4, 0, 0.2, 1) both; }
            @keyframes copy-in-next { from { opacity: 0; transform: translateX(2rem); } to { opacity: 1; transform: translateX(0); } }
            @keyframes copy-in-prev { from { opacity: 0; transform: translateX(-2rem); } to { opacity: 1; transform: translateX(0); } }
            @keyframes copy-out-next { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(-2rem); } }
            @keyframes copy-out-prev { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(2rem); } }
            @media (prefers-reduced-motion: reduce) { .copy-slide-in-next, .copy-slide-in-prev, .copy-slide-out-next, .copy-slide-out-prev { animation-duration: 1ms; } }
         `}</style>
      </section>
   );
}
