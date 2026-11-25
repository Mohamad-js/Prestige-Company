'use client'
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import {AccordionOS} from "@/components/accordionos";
import { DestinationCard } from "@/components/destination-card";
import { NotchedProjectCard } from "@/components/notched-project-card";
import { NumberTicker } from "@/components/velora/number-ticker";
import Timeline from "@/components/ui/timeline";


export default function Home() {
   const footerRef = useRef(null);
   const footerInView = useInView(footerRef, { once: true, amount: 0.05 });
   const courseTrackRef = useRef(null);
   const courseNudgeTimerRef = useRef(null);
   const courseDragRef = useRef(null);
   const suppressCourseClickRef = useRef(false);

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
         badge: '',
         image: '/pics/exams/ielts.webp',
         imageAlt: 'نشان IELTS',
         backgroundImage: '/pics/exams/1.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
         tags: ['گروهی', 'خصوصی', 'آکادمیک', 'جنرال', 'ماک تست', 'منتور شخصی']
      },
      {
         name: 'دوره ی تافل',
         badge: 'نسخه جدید',
         image: '/pics/exams/toefl.webp',
         imageAlt: 'نشان TOEFL',
         backgroundImage: '/pics/exams/2.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
         tags: ['خصوصی', 'منتور شخصی', 'ماک تست', 'iBT', 'PBT']
      },
      {
         name: 'دوره ی پیرسون PTE',
         badge: 'نسخه جدید',
         image: '/pics/exams/pte.webp',
         imageAlt: 'نشان PTE',
         backgroundImage: '/pics/exams/3.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
         tags: ['خصوصی', 'ماک تست', 'منتور شخصی', 'Academic', 'UK VI', 'Core', 'Home']
      },
      {
         name: 'دوره ی توئیک',
         badge: 'نسخه جدید',
         image: '/pics/exams/toeic.webp',
         imageAlt: 'نشان TOEIC',
         backgroundImage: '/pics/exams/4.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
         tags: ['خصوصی', 'منتور شخصی', 'ماک تست', 'توئیک بریج', 'چهار مهارت']
      },
      {
         name: 'دوره ی SAT',
         badge: '',
         image: '/pics/exams/sat.webp',
         imageAlt: 'نشان SAT',
         backgroundImage: '/pics/exams/5.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
         tags: ['خصوصی', 'منتور شخصی', 'ماک تست', 'Digital SAT']
      },
      {
         name: 'دوره ی IGCSE',
         badge: '',
         image: '/pics/exams/igcse.webp',
         imageAlt: 'نشان IGCSE',
         backgroundImage: '/pics/exams/6.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
         tags: ['خصوصی', 'منتور شخصی', 'ماک تست', 'Cambridge', 'Edexcel']
      },
      {
         name: 'دوره ی دولینگو',
         badge: 'نسخه جدید',
         image: '/pics/exams/duolingo.webp',
         imageAlt: 'نشان Duolingo',
         backgroundImage: '/pics/exams/7.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
         tags: ['خصوصی', 'نیمه خصوصی', 'منتور شخصی', 'ماک تست']
      },
      {
         name: 'دوره ی ACT',
         badge: 'نسخه جدید',
         image: '/pics/exams/act.webp',
         imageAlt: 'نشان ACT',
         backgroundImage: '/pics/exams/8.webp',
         accent: '#8c00ff',
         description: 'کلاس های ویژه آمادگی آزمون',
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
      const firstCard = track?.querySelector(".destination-card-item");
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

   const handleCoursePointerDown = (event) => {
      if (!event.isPrimary || event.button !== 0) return;

      const track = courseTrackRef.current;
      const captureTarget = event.target.closest?.(".destination-card-item");
      const animation = track?.getAnimations().find((item) => item.animationName === "special-course-move-right");
      const firstGroup = track?.querySelector(".special-course-group");
      const duration = animation?.effect?.getTiming().duration;
      const groupWidth = firstGroup?.getBoundingClientRect().width;

      if (!track || !captureTarget || !animation || typeof duration !== "number" || !groupWidth) return;

      window.clearTimeout(courseNudgeTimerRef.current);
      animation.pause();
      animation.playbackRate = 1;
      const currentTime = Number(animation.currentTime) || 0;

      courseDragRef.current = {
         pointerId: event.pointerId,
         startX: event.clientX,
         startTime: ((currentTime % duration) + duration) % duration,
         duration,
         groupWidth,
         animation,
         captureTarget,
         moved: false,
      };
      captureTarget.setPointerCapture(event.pointerId);
   };

   const handleCoursePointerMove = (event) => {
      const drag = courseDragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;

      const deltaX = event.clientX - drag.startX;
      if (Math.abs(deltaX) > 4) drag.moved = true;
      if (!drag.moved) return;

      event.preventDefault();
      const timeOffset = (deltaX / drag.groupWidth) * drag.duration;
      const rawTime = drag.startTime + timeOffset;
      drag.animation.currentTime = ((rawTime % drag.duration) + drag.duration) % drag.duration;
   };

   const finishCourseDrag = (event) => {
      const drag = courseDragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) return;

      courseDragRef.current = null;
      drag.animation.playbackRate = 1;
      drag.animation.play();

      if (drag.moved) {
         suppressCourseClickRef.current = true;
         window.setTimeout(() => {
            suppressCourseClickRef.current = false;
         }, 0);
      }

      if (drag.captureTarget.hasPointerCapture(event.pointerId)) {
         drag.captureTarget.releasePointerCapture(event.pointerId);
      }
   };

   const handleCourseClickCapture = (event) => {
      if (!suppressCourseClickRef.current) return;
      event.preventDefault();
      event.stopPropagation();
      suppressCourseClickRef.current = false;
   };

   const languageCards = [
      { title: "پرتغالی", subtitle: "اروپایی و برزیلی", image: "/pics/languages/Portugal.webp", alt: "پرچم پرتغال" },
      { title: "انگلیسی", subtitle: "امریکن و بریتیش", image: "/pics/languages/England.webp", alt: "پرچم بریتانیا" },
      { title: "آلمانی", subtitle: "هوکدویچ و پلات‌دویچ", image: "/pics/languages/Germany.webp", alt: "پرچم آلمان" },
      { title: "فرانسوی", subtitle: "متروپولیتن و کبک", image: "/pics/languages/French.webp", alt: "پرچم فرانسه" },
      { title: "دانمارکی", subtitle: "استاندارد و جوتلاندیک", image: "/pics/languages/Denmark.webp", alt: "پرچم دانمارک" },
      { title: "هلندی", subtitle: "استاندارد، هلندیک، فلاندری", image: "/pics/languages/Holand.webp", alt: "پرچم هلند" },
      { title: "اسپانیایی", subtitle: "اروپایی و آمریکای لاتین", image: "/pics/languages/Spain.webp", alt: "پرچم اسپانیا" },
      { title: "ترکی استانبولی", subtitle: "ترکی استانبولی", image: "/pics/languages/Turkey.webp", alt: "پرچم ترکیه" },
      { title: "چینی", subtitle: "ماندارین", image: "/pics/languages/China.webp", alt: "پرچم چین" },
      { title: "کره ای", subtitle: "کره ای استاندارد", image: "/pics/languages/Korea.webp", alt: "پرچم کره جنوبی" },
      { title: "ژاپنی", subtitle: "ژاپنی استاندارد", image: "/pics/languages/Japan.webp", alt: "پرچم ژاپن" },
      { title: "نروژی", subtitle: "بوکمول و نینورسک", image: "/pics/languages/Norway.webp", alt: "پرچم نروژ" },
   ];

   return (
      <div className="min-w-full min-h-dvh flex flex-col items-center justify-center overflow-x-clip">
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

               <div className="special-course-marquee [&:has(.destination-card-item:hover)_.destination-card-item:not(:hover)]:[filter:brightness(.72)]" role="region" aria-label="دوره های ویژه">
                  <span className="special-course-edge-shadow special-course-edge-shadow-left" aria-hidden="true" />
                  <span className="special-course-edge-shadow special-course-edge-shadow-right" aria-hidden="true" />
                  <div
                     className="special-course-track"
                     ref={courseTrackRef}
                     onPointerDown={handleCoursePointerDown}
                     onPointerMove={handleCoursePointerMove}
                     onPointerUp={finishCourseDrag}
                     onPointerCancel={finishCourseDrag}
                     onClickCapture={handleCourseClickCapture}
                     onDragStart={(event) => event.preventDefault()}
                  >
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
                        backgroundImage={exam.backgroundImage}
                        badge={exam.badge}
                        tags={exam.tags}
                        accent={exam.accent}
                        surface="#fff"
                     />
                  )
               )}
            </div>
         </section>

         <Timeline />

         <section className="z-2 w-full px-6 py-16 font-(family-name:--vazirb)" dir="rtl" aria-labelledby="languages-heading">
            <h2 id="languages-heading" className="mb-12 text-center text-2xl tracking-widest text-black font-(family-name:--vazirt)">زبان های ما</h2>
            <div className="pb-14">
               <div className="mx-auto grid max-w-6xl grid-cols-6 justify-items-center gap-x-1 gap-y-16 px-0 sm:gap-x-8">
                  {languageCards.map((language) => (
                     <div key={language.title} className="group relative flex w-[clamp(2.8rem,10vw,9rem)] flex-col items-center">
                        <div className="relative aspect-square cursor-pointer w-full overflow-hidden rounded-full border-2 border-white/80 shadow-lg transition-transform duration-300 ease-out group-hover:scale-[1.2] group-hover:border-white group-hover:shadow-[0_0_28px_rgba(224,0,210,0.45)]">
                           <Image
                              className="object-cover"
                              src={language.image}
                              alt={language.alt}
                              fill
                              sizes="(max-width: 640px) 44px, (max-width: 1024px) 10vw, 144px"
                           />
                           <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center rounded-full bg-black/50 px-1 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
                              <p className="text-xl leading-tight">{language.title}</p>
                              <p className="mt-1 text-xs leading-tight text-white/85">{language.subtitle}</p>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         <footer
            ref={footerRef}
            dir="rtl"
            className="relative z-0 h-[min(760px,88vh)] w-full [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] font-(family-name:--vazirt)"
         >
            <motion.div
               className="fixed bottom-0 h-[min(760px,88vh)] w-full overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-t border-white/10 bg-[#11111a] text-white"
               initial={{ opacity: 0, filter: "blur(14px)" }}
               animate={footerInView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(14px)" }}
               transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
               <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(210,0,255,.18),transparent_42%),radial-gradient(ellipse_at_10%_100%,rgba(255,0,100,.12),transparent_38%)]" />
               <div className="relative mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-6 py-12 sm:px-10 md:grid-cols-3 lg:grid-cols-6">
                  <div className="space-y-4 md:col-span-3 lg:col-span-2">
                     <Link href="/" aria-label="صفحه اصلی غزل" className="inline-flex items-center gap-3">
                        <Image src="/OurLogo.png" alt="نشان موسسه زبان غزل" width={52} height={52} className="size-13 object-contain" />
                        <span className="font-(family-name:--vazirb) text-xl">مرکز زبان غزل</span>
                     </Link>
                     <p className="max-w-sm text-sm leading-7 text-white/70">یادگیری زبان را با دوره های تخصصی و متناسب با هدف خود آغاز کنید.</p>
                     <Link href="/level" className="inline-flex rounded-full bg-gradient-to-l from-[#8c00ff] to-[#ed168c] px-5 py-2 text-sm transition hover:brightness-110">تعیین سطح</Link>
                  </div>
                  {[
                     { heading: "دسترسی سریع", links: [["صفحه اصلی", "/"], ["دوره ها", "/courses"], ["تعیین سطح", "/level"], ["درباره ی ما", "/about"], ["استخدام", "/join"]] },
                     { heading: "زبان ها", links: [["انگلیسی", "/languages/english"], ["فرانسوی", "/languages/french"], ["اسپانیایی", "/languages/spanish"], ["هلندی", "/languages/duth"], ["دانمارکی", "/languages/danish"], ["ترکی استانبولی", "/languages/turkish"], ["آلمانی", "/languages/german"], ["پرتغالی", "/languages/portuguese"], ["چینی", "/languages/chinese"], ["کره ای", "/languages/korean"], ["ژاپنی", "/languages/japanese"], ["نروژی", "/languages/arabic"]] },
                     { heading: "دوره ها", links: [["دوره های عمومی", "/general/elementary"], ["آمادگی سفر", "/general/journey"], ["آمادگی مهاجرت", "/general/journey"], ["اکسنت", "/sub_skills/accent"], ["نتفلیکس", "/sub_skills/netflix"], ["بحث آزاد", "/sub_skills/free-discussion"], ["رنگاهنگ", "/kids/rangahang"], ["تربیت مدرس", "/ttc"], ["دوره های مشاغل", "/jobs"]] },
                     { heading: "آزمون ها", links: [["آیلتس IELTS", "/enExams/"], ["تافل TOEFL", "/enExams/"], ["تافل TOEIC", "/enExams/"], ["SAT", "/enExams/"], ["دولینگو", "/enExams/"], ["PTE", "/enExams/"], ["IGCSE", "/enExams/"], ["ACT", "/enExams/"], ["CELPIP", "/enExams/"], ["OET", "/enExams/"], ["آزمون های فرانسوی", "/exams/"], ["آزمون های سایر زبان ها", "/exams/"]] },
                  ].map((group) => (
                     <nav key={group.heading} aria-label={group.heading}>
                        <h2 className="mb-4 font-(family-name:--vazirb) text-sm">{group.heading}</h2>
                        <ul className="space-y-2.5 text-xs leading-5 text-white/65">
                           {group.links.map(([label, href]) => <li key={`${label}-${href}`}><Link className="transition hover:text-white" href={href}>{label}</Link></li>)}
                        </ul>
                     </nav>
                  ))}
               </div>
               <div className="relative min-h-6 border-t border-white/10 px-6 py-0.5 text-center text-[10px] leading-4 text-white/45">© تمامی حقوق برای موسسه زبان های خارجی غزل محفوظ است.</div>
            </motion.div>
         </footer>

      </div>
   );
}


