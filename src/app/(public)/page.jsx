'use client'
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {AccordionOS} from "@/components/accordionos";
import { DestinationCard } from "@/components/ui/destination-card";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import { NumberTicker } from "@/components/velora/number-ticker";


export default function Home() {
   const courseTrackRef = useRef(null);
   const courseNudgeTimerRef = useRef(null);

   const courseData = [
      {
         name: 'اکسنت',
         href: '/sub_skills/accent',
         title: 'آموزش لهجه های انگلیسی در سطح نیتیو',
         image: '/pics/courses/Accent.webp',
         alt: 'English Accent Course Image',
         themeColor: '267 72% 34%',
         content: [
            'آموزش لهجه های American و British',
            'تمرین های ساده اما تخصصی برای تسلط بر روی آوای هر لهجه',
            'تقویت مهارت های Listening و Speaking با درک عمیق از صداها',
            'بدون هیچگونه محدودیت سنی و مناسب همه سنین'
         ]
      },
      {
         name: 'نتفلیکس',
         href: '/sub_skills/netflix',
         title: 'تقویت مهارت شنیداری با فیلم و سریال',
         image: '/pics/courses/Netflix.webp',
         alt: 'English Netflix Course Image',
         themeColor: '195 82% 30%',
         content: [
            'آموزش اختصاصی تکنیک های شنیداری مهم',
            'آموزش و تمرین تکنیک Shadowing برای تلفظ و لهجه بهتر',
            'آموزش گویش ها و تکنیک های درک هر گویش',
            'درک عمیق از Linking و لهجه در زبان انگلیسی'
         ]
      },
      {
         name: 'استریت',
         href: '/sub_skills/netflix',
         title: 'تقویت مکالمه و محاوره ی طبیعی انگلیسی',
         image: '/pics/courses/Street.webp',
         alt: 'English Street Course Image',
         themeColor: '43 84% 33%',
         content: [
            'طبیعی سازی مکالمه با آموزش و تمرین فرمول های Collocations',
            'آموزش اصطلاحات روزمره و کاربردی در محاوره ی انگلیسی',
            'جلسات Free Discussion برای تمرین و استفاده از مطالب آموزش داده شده',
            'تقویت مکالمه عمومی برای مهاجرت و مکالمه تخصصی برای آزمون های بین المللی'
         ]
      },
      {
         name: 'رنگاهنگ',
         href: '/kids/rangahang',
         title: 'آموزش زبان انگلیسی به کودکان با رنگ و آهنگ',
         image: '/pics/courses/Rangahang.webp',
         alt: 'English Rangahang Course Image',
         themeColor: '158 72% 27%',
         content: [
            'آموزش زبان با استفاده از آهنگ، نقاشی و بازی های مختلف',
            'تنوع در مدت زمان جلسات براساس علاقه کودک شنا: ۳۰، ۴۵ و ۶۰ دقیقه',
            'استفاده از اساتید متخصص در حوزه ی آموزش زبان به کودکان',
            'مناسب همه ی کودکان زیر ۷ سال'
         ]
      },
      {
         name: 'بحث آزاد',
         href: '/sub_skills/free-discussion',
         title: 'کلاس های ویژه ی مکالمه و بحث آزاد',
         image: '/pics/courses/FreeDiscussion.webp',
         alt: 'English Free Discussion Course Image',
         themeColor: '7 72% 38%',
         content: [
            'آموزش و تمرین ریز مهارت های مکالمه به زبان انگلیسی',
            'استفاده از تسک های بسیار متنوع برای مکالمه',
            'آموزش تکنیک های ضروری برای مکالمات بلند و چالش برانگیز',
            'در دسترس برای هر دو سطح متوسط و پیشرفته',
         ]
      },
   ]

   const examCourses = [
      {
         name: 'دوره ی آیلتس',
         image: '/pics/exams/ielts-wordmark-uniform.webp',
         imageAlt: 'نشان IELTS',
         accent: '#d62f43',
         description: 'آمادگی مهارت‌محور برای بخش‌های اصلی آزمون آیلتس.',
         tags: ['گروهی و خصوصی', 'آکادمیک', 'جنرال', 'Speaking', 'Writing']
      },
      {
         name: 'دوره ی تافل',
         image: '/pics/exams/toefl-wordmark-uniform.webp',
         imageAlt: 'نشان TOEFL',
         accent: '#1676ca',
         description: 'تمرین مهارت‌های زبان انگلیسی برای آمادگی آزمون تافل.',
         tags: ['خصوصی و نیمه خصوصی', 'iBT', 'Reading', 'Listening', 'Speaking']
      },
      {
         name: 'دوره ی پیرسون PTE',
         image: '/pics/exams/pte-charcoal-uniform.webp',
         imageAlt: 'نشان PTE',
         accent: '#111827',
         description: 'آمادگی برای آزمون کامپیوتری پیرسون با تمرین هدفمند.',
         tags: ['خصوصی و نیمه خصوصی', 'کامپیوتری', 'Speaking', 'Writing', 'آزمون آزمایشی']
      },
      {
         name: 'دوره ی توئیک',
         image: '/pics/exams/toeic-wordmark-uniform.webp',
         imageAlt: 'نشان TOEIC',
         accent: '#1676ca',
         description: 'تمرین زبان انگلیسی کاربردی برای آمادگی آزمون توئیک.',
         tags: ['خصوصی و نیمه خصوصی', 'Listening', 'Reading', 'Speaking', 'Writing']
      },
      {
         name: 'دوره ی SAT',
         image: '/pics/exams/sat-wordmark-uniform.webp',
         imageAlt: 'نشان SAT',
         accent: '#1676ca',
         description: 'آمادگی برای بخش‌های ریاضی و خواندن و نوشتن آزمون SAT.',
         tags: ['خصوصی و نیمه خصوصی', 'Digital SAT', 'ریاضی', 'خواندن و نوشتن', 'آزمون آزمایشی']
      },
      {
         name: 'دوره ی IGCSE',
         image: '/pics/exams/igcse-teal-uniform.webp',
         imageAlt: 'نشان IGCSE',
         accent: '#13838d',
         description: 'آمادگی موضوع‌محور برای درس‌ها و آزمون‌های IGCSE.',
         tags: ['خصوصی و نیمه خصوصی', 'ریاضی', 'زبان انگلیسی', 'علوم', 'آزمون آزمایشی']
      },
      {
         name: 'دوره ی دولینگو',
         image: '/pics/exams/duolingo-green-uniform.webp',
         imageAlt: 'نشان Duolingo',
         accent: '#398500',
         description: 'تمرین مهارت‌های زبان برای آمادگی آزمون آنلاین دولینگو.',
         tags: ['خصوصی و نیمه خصوصی', 'آنلاین', 'Speaking', 'Writing', 'تمرین زمان‌دار']
      },
      {
         name: 'دوره ی ACT',
         image: '/pics/exams/act-slate-uniform.webp',
         imageAlt: 'نشان ACT',
         accent: '#2e3746',
         description: 'آمادگی برای بخش‌های اصلی آزمون ACT با تمرین هدفمند.',
         tags: ['خصوصی و نیمه خصوصی', 'English', 'Math', 'Reading', 'Science']
      },
   ];

   const stats = [
      { value: 248, title: "زبان آموز" },
      { value: 7, title: "کشور" },
      { value: 12, title: "سال تجربه" },
      { value: 84, title: "دوره آموزشی" },
   ];

   const renderStatCard = (stat) => (
      <div
         key={stat.title}
         className="relative z-30 flex w-full p-5 flex-col items-center justify-between gap-5 rounded-2xl border  bg-gray-100 text-center shadow-xl"
      >
         <NumberTicker value={stat.value} locale="fa-IR" className="font-(family-name:--vazirt) z-30 text-5xl font-light leading-none text-slate-900" />
         <div className="font-(family-name:--vazirt) text-md leading-relaxed text-slate-900">{stat.title}</div>
      </div>
   );

   const nudgeCourses = (direction) => {
      const track = courseTrackRef.current;
      const animation = track?.getAnimations().find((item) => item.animationName === "special-course-move-right");
      const firstCard = track?.querySelector(".destination-card");
      const firstGroup = track?.querySelector(".special-course-group");

      if (!track || !firstCard || !firstGroup) return;

      const gap = Number.parseFloat(window.getComputedStyle(firstGroup).columnGap) || 0;
      const stepDistance = firstCard.getBoundingClientRect().width + gap;
      if (!animation) {
         track.parentElement?.scrollBy({ left: direction * stepDistance, behavior: "smooth" });
         return;
      }

      const duration = animation.effect?.getTiming().duration;
      if (typeof duration !== "number") return;

      const groupWidth = firstGroup.getBoundingClientRect().width;
      if (!groupWidth) return;

      const step = stepDistance / groupWidth * duration;
      const rawCurrentTime = Number(animation.currentTime) || 0;
      let startTime = ((rawCurrentTime % duration) + duration) % duration;
      let targetTime = startTime + (direction > 0 ? -step : step);

      if (targetTime < 0) {
         startTime += duration;
         targetTime += duration;
      } else if (targetTime >= duration) {
         startTime -= duration;
         targetTime -= duration;
      }

      animation.pause();
      animation.currentTime = startTime;
      animation.playbackRate = (targetTime - startTime) / 450;
      animation.play();

      window.clearTimeout(courseNudgeTimerRef.current);
      courseNudgeTimerRef.current = window.setTimeout(() => {
         animation.playbackRate = 1;
         animation.play();
      }, 450);
   };

   return (
      <div className="min-w-full min-h-dvh flex flex-col items-center justify-center overflow-hidden">
         <div className="relative w-full min-h-dvh flex flex-col justify-center items-center z-2">

            <div className="relative w-full h-svh min-h-svh overflow-hidden flex flex-col justify-start items-center">

               <div className='relative z-20 w-full h-full min-h-0 flex flex-col justify-start items-center'>
                  <AccordionOS
                     className="accordion-os-fullscreen"
                     containerWidth="100%"
                     containerHeight="83.333svh"
                     autoPlayInterval={5000}
                  />
               </div>

            </div>

            <section aria-label="آمار آموزشگاه" dir="rtl" className="absolute left-0 z-50 grid w-full grid-cols-4 gap-x-30 px-10" style={{ top: 'calc(100svh - 180px)' }}>
               {stats.map(renderStatCard)}
            </section>


            <div id="special-courses" className="z-2 mt-30 w-full min-h-dvh flex flex-col justify-start items-end py-4 px-4">
               <div className="w-full text-black text-2xl text-center font-(family-name:--vazirt)">
                  دوره های خاص ما
               </div>

               <div className="special-course-marquee" role="region" aria-label="دوره های ویژه">
                  <span className="special-course-edge-shadow special-course-edge-shadow-left" aria-hidden="true" />
                  <span className="special-course-edge-shadow special-course-edge-shadow-right" aria-hidden="true" />
                  <div className="special-course-track" ref={courseTrackRef}>
                     {[false, true].map((decorative) => (
                        <div className="special-course-group" key={String(decorative)} aria-hidden={decorative || undefined}>
                           {courseData.map((course) => (
                              <DestinationCard
                                 key={course.name}
                                 imageUrl={course.image}
                                 title={course.name}
                                 description={course.title}
                                 href={course.href}
                                 themeColor={course.themeColor}
                                 decorative={decorative}
                              />
                           ))}
                        </div>
                     ))}
                  </div>
                  <div className="special-course-controls" dir="ltr" aria-label="کنترل دوره های ویژه">
                     <button type="button" className="special-course-arrow" onClick={() => nudgeCourses(-1)} aria-label="دوره ی قبلی">
                        <ChevronLeft aria-hidden="true" />
                     </button>
                     <button type="button" className="special-course-arrow" onClick={() => nudgeCourses(1)} aria-label="دوره ی بعدی">
                        <ChevronRight aria-hidden="true" />
                     </button>
                  </div>
               </div>
            </div>
         </div>

         <section id="exam-courses" className="exam-courses-section" dir="rtl">
            <h2 className="exam-courses-heading">دوره های آمادگی برای آزمون های بین المللی</h2>
            <div className="exam-courses-grid">
               {
                  examCourses.map((exam) => (
                     <NotchedProjectCard
                        key={exam.name}
                        title={exam.name}
                        description={exam.description}
                        image={exam.image}
                        imageAlt={exam.imageAlt}
                        badge="آمادگی آزمون"
                        tags={exam.tags}
                        accent={exam.accent}
                        surface="#fff"
                     />
                  )
               )}
            </div>
         </section>

         <div className="z-2 pl-10 w-2/3 min-h-dvh flex justify-start items-center content-center flex-wrap gap-5 font-(family-name:--vazirb)">
            <div className="w-full text-white tracking-widest text-2xl text-center font-(family-name:--vazirt)">زبان های ما</div>

            <div className="w-100 h-fit p-5 border backdrop-blur-lg rounded-3xl bg-white/30 flex justify-start items-start overflow-hidden hover:bg-white transition duration-300 cursor-pointer hover:scale-105 group active:scale-103">
               <div className="w-full h-20 flex flex-row-reverse justify-start items-center gap-3">
                  <div className="w-20 h-20 relative overflow-hidden rounded-[50%]">
                     <Image className="object-cover"
                        src='/pics/languages/Portugal.jpg'
                        alt='image'
                        fill
                     />
                  </div>
                  <div className="w-0.5 h-full bg-white group-hover:bg-gray-300"></div>
                  <div className="w-fit h-full flex flex-col justify-center items-end gap-3">
                     <p className="text-2xl text-white font-bold group-hover:text-gray-500">پرتغالی</p>
                     <p className="text-sm tracking-widest text-white font-(family-name:--vazirt) group-hover:text-gray-500">اروپایی و برزیلی</p>
                  </div>
               </div>
            </div>

            <div className="w-100 h-fit p-5 border backdrop-blur-lg rounded-3xl bg-white/30 flex justify-start items-start overflow-hidden hover:bg-white transition duration-300 cursor-pointer hover:scale-105 group active:scale-103">
               <div className="w-full h-20 flex flex-row-reverse justify-start items-center gap-3">
                  <div className="w-20 h-20 relative overflow-hidden rounded-[50%]">
                     <Image className="object-cover"
                        src='/pics/languages/England.jpg'
                        alt='image'
                        fill
                     />
                  </div>
                  <div className="w-0.5 h-full bg-white group-hover:bg-gray-300"></div>
                  <div className="w-fit h-full flex flex-col justify-center items-end gap-3">
                     <p className="text-2xl text-white font-bold group-hover:text-gray-500">انگلیسی</p>
                     <p className="text-sm tracking-widest text-white font-(family-name:--vazirt) group-hover:text-gray-500">امریکن و بریتیش</p>
                  </div>
               </div>
            </div>

            <div className="w-100 h-fit p-5 border backdrop-blur-lg rounded-3xl bg-white/30 flex justify-start items-start overflow-hidden hover:bg-white transition duration-300 cursor-pointer hover:scale-105 group active:scale-103">
               <div className="w-full h-20 flex flex-row-reverse justify-start items-center gap-3">
                  <div className="w-20 h-20 relative overflow-hidden rounded-[50%]">
                     <Image className="object-cover"
                        src='/pics/languages/Germany.jpg'
                        alt='image'
                        fill
                     />
                  </div>
                  <div className="w-0.5 h-full bg-white group-hover:bg-gray-300"></div>
                  <div className="w-fit h-full flex flex-col justify-center items-end gap-3">
                     <p className="text-2xl text-white font-bold group-hover:text-gray-500">آلمانی</p>
                     <p className="text-sm tracking-widest text-white font-(family-name:--vazirt) group-hover:text-gray-500">هوکدویچ و پلات‌دویچ</p>
                  </div>
               </div>
            </div>

            <div className="w-100 h-fit p-5 border backdrop-blur-lg rounded-3xl bg-white/30 flex justify-start items-start overflow-hidden hover:bg-white transition duration-300 cursor-pointer hover:scale-105 group active:scale-103">
               <div className="w-full h-20 flex flex-row-reverse justify-start items-center gap-3">
                  <div className="w-20 h-20 relative overflow-hidden rounded-[50%]">
                     <Image className="object-cover"
                        src='/pics/languages/French.jpg'
                        alt='image'
                        fill
                     />
                  </div>
                  <div className="w-0.5 h-full bg-white group-hover:bg-gray-300"></div>
                  <div className="w-fit h-full flex flex-col justify-center items-end gap-3">
                     <p className="text-2xl text-white font-bold group-hover:text-gray-500">فرانسوی</p>
                     <p className="text-sm tracking-widest text-white font-(family-name:--vazirt) group-hover:text-gray-500">متروپولیتن و کبک</p>
                  </div>
               </div>
            </div>

            <div className="w-100 h-fit p-5 border backdrop-blur-lg rounded-3xl bg-white/30 flex justify-start items-start overflow-hidden hover:bg-white transition duration-300 cursor-pointer hover:scale-105 group active:scale-103">
               <div className="w-full h-20 flex flex-row-reverse justify-start items-center gap-3">
                  <div className="w-20 h-20 relative overflow-hidden rounded-[50%]">
                     <Image className="object-cover"
                        src='/pics/languages/Denmark.jpg'
                        alt='image'
                        fill
                     />
                  </div>
                  <div className="w-0.5 h-full bg-white group-hover:bg-gray-300"></div>
                  <div className="w-fit h-full flex flex-col justify-center items-end gap-3">
                     <p className="text-2xl text-white font-bold group-hover:text-gray-500">دانمارکی</p>
                     <p className="text-sm tracking-widest text-white font-(family-name:--vazirt) group-hover:text-gray-500">استاندارد و جوتلاندیک</p>
                  </div>
               </div>
            </div>

            <div className="w-100 h-fit p-5 border backdrop-blur-lg rounded-3xl bg-white/30 flex justify-start items-start overflow-hidden hover:bg-white transition duration-300 cursor-pointer hover:scale-105 group active:scale-103">
               <div className="w-full h-20 flex flex-row-reverse justify-start items-center gap-3">
                  <div className="w-20 h-20 relative overflow-hidden rounded-[50%]">
                     <Image className="object-cover"
                        src='/pics/languages/Holand.jpg'
                        alt='image'
                        fill
                     />
                  </div>
                  <div className="w-0.5 h-full bg-white group-hover:bg-gray-300"></div>
                  <div className="w-fit h-full flex flex-col justify-center items-end gap-4">
                     <p className="text-2xl text-white font-bold group-hover:text-gray-500">هلندی</p>
                     <p className="text-sm tracking-widest text-white font-(family-name:--vazirt) group-hover:text-gray-500">استاندارد, هلندیک, فلاندری</p>
                  </div>
               </div>
            </div>

         </div>


         <div className="w-full min-h-dvh flex flex-col justify-end items-end z-2 p-5">
            <div className="relative w-full min-h-[60dvh] border bg-black rounded-xl  flex flex-row-reverse items-center justify-start pr-20 gap-20 text-white font-(family-name:--vazirt)">

               <div className="w-fit h-full flex flex-col justify-evenly items-end gap-2">
                  <div className="text-white font-(family-name:--vazirb) mb-3">آزمون ها</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">IELTS</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">TOEFL</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">SAT</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">PTE</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">CAE</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">TOLIMO</div>
               </div>

               <div className="w-fit h-full flex flex-col justify-evenly items-end gap-2">
                  <div className="font-(family-name:--vazirb) mb-3">زبان ها</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">انگلیسی</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">فرانسوی</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">پرتغالی</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">آلمانی</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">هلندی</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">دانمارکی</div>
               </div>

               <div className="w-fit h-full flex flex-col justify-evenly items-end gap-2">
                  <div className="font-(family-name:--vazirb) mb-3">دوره ها</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">گروهی</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">خصوصی</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">کودکان</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">نوجوانان</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">بزرگسال</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">مهاجرت</div>
               </div>

               <div className="w-fit h-full flex flex-col justify-evenly items-end gap-2">
                  <div className="font-(family-name:--vazirb) mb-3">دیگر</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">استخدام در هامینگ</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">تربیت مدرس</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">کتاب ها</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">تعیین سطح</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">اطلاعات تماس</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer">درباره ی ما</div>
                  <div className="font-light tracking-widest text-white/80 hover:text-white cursor-pointer"></div>
               </div>

               <div className="absolute left-0 w-1/4 h-fit flex flex-col justify-center items-center gap-3">
                  <div className="relative w-70 h-40 overflow-hidden flex justify-center items-center">
                     <Image className='object-contain drop-shadow-sm'
                        src='/OurLogo.png'
                        alt='logo'
                        fill
                        size={100}
                     />
                  </div>
                  <div className="relative bottom-0 mb-5 tracking-widest z-1 text-xl font-light text-white font-(family-name:--motevasel)" dir='rtl'>موسسه زبان های خارجی غزل</div>
               </div>
               <div className="w-full absolute left-0 bottom-0 text-center text-xs mb-2 text-white/50 font-(family-name:--vazirt)">تمامی حقوق برای آموزشگاه زبان های خارجی غزل محفوظ است</div>

            </div>

         </div>

      </div>
   );
}


