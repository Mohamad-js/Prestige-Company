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
import { BorderBeam } from "@/components/ui/border-beam";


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

   const footerData = [
      {
         heading: "زبان ها",
         links: [
            ["انگلیسی", "/languages/english"],
            ["فرانسوی", "/languages/french"],
            ["اسپانیایی", "/languages/spanish"],
            ["هلندی", "/languages/duth"],
            ["دانمارکی", "/languages/danish"],
            ["ترکی استانبولی", "/languages/turkish"],
            ["آلمانی", "/languages/german"],
            ["پرتغالی", "/languages/portuguese"],
            ["چینی", "/languages/chinese"],
            ["کره ای", "/languages/korean"],
            ["ژاپنی", "/languages/japanese"],
            ["نروژی", "/languages/arabic"]
         ]
      },
      {
         heading: "جنرال",
         links: [
            ["مبتدی", "/general/elementary"],
            ["پیش متوسط", "/general/pre_intermediate"],
            ["متوسط", "/general/intermediate"],
            ["پیش پیشرفته", "/general/upper_intermediate"],
            ["پیشرفته", "/general/advanced"],
            ["آمادگی سفر", "/general/journey"],
            ["آمادگی مهاجرت", "/general/journey"]
         ]
      },
      {
         heading: "ریز مهارت",
         links: [
            ["سوئیچ", "/sub_skills/switch"],
            ["اکسنت", "/sub_skills/accent"],
            ["نت فلیکس", "/sub_skills/netflix"],
            ["استریت", "/sub_skills/netflix"],
            ["رنگاهنگ", "/kids/rangahang"],
            ["رایتینگ", "/sub_skills/writing"],
            ["لیسنینگ", "/sub_skills/listening"],
            ["اسپیکینگ", "/sub_skills/speaking"],
            ["ریدینگ", "/sub_skills/reading"],
            ["درک ادبیات", "/sub_skills/literature"],
            ["مقاله نویسی", "/sub_skills/essay"],
            ["شدوئینگ", "/sub_skills/essay"]
         ]
      },
      {
         heading: "تربیت مدرس",
         links: [
            ["روانشناسی آموزش", "/ttc/"],
            ["آموزش اسپیکینگ", "/ttc/"],
            ["آموزش رایتینگ", "/ttc/"],
            ["آموزش ریدینگ", "/ttc/"],
            ["آموزش لیسنینگ", "/ttc/"],
            ["متد CLIL", "/ttc/"],
            ["متد TBLT", "/ttc/"],
            ["متد CLT", "/ttc/"],
            ["ارزیابی عملکرد", "/ttc/"],
            ["مدیریت کلاس", "/ttc/"],
            ["دوره ی CELTA", "/ttc/"],
            ["دوره ی DELTA", "/ttc/"]
         ]
      },
      {
         heading: "مکالمه",
         links: [
            ["۲ نفره پیش متوسط", "/conversations/"],
            ["۲ نفره متوسط", "/conversations/"],
            ["۲ نفره پیشرفته", "/conversations/"],
            ["گروهی پیش متوسط", "/conversations/"],
            ["گروهی متوسط", "/conversations/"],
            ["گروهی پیشرفته", "/conversations/"]
         ]
      },
      {
         heading: "مشاغل",
         links: [
            ["زبان پزشکی", "/jobs/"],
            ["زبان پرستاری", "/jobs/"],
            ["زبان مهندسی", "/jobs/"],
            ["زبان کامپیوتر", "/jobs/"],
            ["زبان گردشگری", "/jobs/"],
            ["زبان هتلداری", "/jobs/"],
            ["زبان مهمانداری", "/jobs/"],
            ["زبان حقوق", "/jobs/"],
            ["زبان مدیریت", "/jobs/"],
            ["زبان برنامه نویسی", "/jobs/"],
            ["زبان معماری", "/jobs/"],
            ["زبان تجارت", "/jobs/"]
         ]
      },
      {
         heading: "آمادگی آزمون",
         links: [
            ["IELTS", "/enExams/"],
            ["TOEFL", "/enExams/"],
            ["TOEIC", "/enExams/"],
            ["SAT", "/enExams/"],
            ["DUOLINGO", "/enExams/"],
            ["PEARSON", "/enExams/"],
            ["IGSCE", "/enExams/"],
            ["ACT", "/enExams/"],
            ["CELPIP", "/enExams/"],
            ["OET", "/enExams/"],
            ["FCE", "/enExams/"],
            ["CAE", "/enExams/"]
         ]
      },
      {
         heading: "دیگر آزمون ها",
         links: [
            ["TEF", "/exams/"],
            ["TCF", "/exams/"],
            ["DELF / DALF", "/exams/"],
            ["DELE", "/exams/"],
            ["CCSE", "/exams/"],
            ["Prøve i Dansk", "/exams/"],
            ["TÖMER", "/exams/"],
            ["Goethe", "/exams/"],
            ["TestDaF", "/exams/"],
            ["HSK", "/exams/"],
            ["JLPT", "/exams/"]
         ]
      },
   ]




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

   const lanCards1 = [
      { title: "پرتغالی", image: "/pics/languages/Portugal.webp", alt: "پرچم پرتغال" },
      { title: "انگلیسی", image: "/pics/languages/England.webp", alt: "پرچم بریتانیا" },
      { title: "آلمانی", image: "/pics/languages/Germany.webp", alt: "پرچم آلمان" },
      { title: "فرانسوی", image: "/pics/languages/French.webp", alt: "پرچم فرانسه" },
      { title: "دانمارکی", image: "/pics/languages/Denmark.webp", alt: "پرچم دانمارک" },
      { title: "هلندی", image: "/pics/languages/Holand.webp", alt: "پرچم هلند" },
   ]

      const lanCards2 = [
      { title: "اسپانیایی", image: "/pics/languages/Spain.webp", alt: "پرچم اسپانیا" },
      { title: "ترکی", image: "/pics/languages/Turkey.webp", alt: "پرچم ترکیه" },
      { title: "چینی", image: "/pics/languages/China.webp", alt: "پرچم چین" },
      { title: "کره ای", image: "/pics/languages/Korea.webp", alt: "پرچم کره جنوبی" },
      { title: "ژاپنی", image: "/pics/languages/Japan.webp", alt: "پرچم ژاپن" },
      { title: "نروژی", image: "/pics/languages/Norway.webp", alt: "پرچم نروژ" },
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

            <section className="relative -mt-40 px-5 max-xs:p-0 md:px-10 z-21 w-full" dir="rtl" aria-labelledby="languages-heading">
               <div className="relative isolate w-full flex flex-col gap-3 md:flex-row bg-white rounded-4xl shadow-lg p-5">
                  <BorderBeam size={260} duration={9} colorFrom="#ed168c" colorTo="#8c00ff" borderWidth={2} />
                  <div className='w-full flex'>
                     {
                        lanCards1.map((language) => (
                           <div key={language.title} className="w-full group relative flex flex-nowrap justify-between flex-col items-center">
                              <div className="relative
                                 w-10 sm:w-10 md:w-12 lg:w-17 xl:w-20
                                 rounded-lg md:rounded-xl
                                 aspect-square cursor-pointer overflow-hidden lg:rounded-4xl shadow-lg transition-transform duration-300 ease-out group-hover:scale-110 group-hover:z-30">

                                 <Image
                                    className="object-cover"
                                    src={language.image}
                                    alt={language.alt}
                                    fill
                                    sizes="(max-width: 640px) 44px, (max-width: 1024px) 10vw, 144px"
                                 />
                                 <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center rounded-4xl bg-black/70 px-1 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
                                    <p className="text-sm leading-tight font-(family-name:--vazirb)">{language.title}</p>
                                 </div>
                              </div>
                           </div>
                        ))
                     }
                  </div>
                  <div className='w-full flex'>
                     {
                        lanCards2.map((language) => (
                           <div key={language.title} className="w-full group relative flex flex-nowrap justify-between flex-col items-center">
                              <div className="relative
                                 w-10 sm:w-10 md:w-12 lg:w-17 xl:w-20
                                 rounded-lg md:rounded-xl
                                 aspect-square cursor-pointer overflow-hidden lg:rounded-4xl shadow-lg transition-transform duration-300 ease-out group-hover:scale-110 group-hover:z-30">

                                 <Image
                                    className="object-cover"
                                    src={language.image}
                                    alt={language.alt}
                                    fill
                                    sizes="(max-width: 640px) 44px, (max-width: 1024px) 10vw, 144px"
                                 />
                                 <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center rounded-4xl bg-black/70 px-1 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
                                    <p className="text-sm leading-tight font-(family-name:--vazirb)">{language.title}</p>
                                 </div>
                              </div>
                           </div>
                        ))
                     }
                  </div>
               </div>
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

         <footer
            ref={footerRef}
            dir="rtl"
            className="relative z-0 h-[min(760px,88vh)] w-full [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] font-(family-name:--vazirt)"
         >
            <motion.div
               className="fixed bottom-0 h-[min(760px,88vh)]b w-full flex flex-col justify-between overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-t border-white/10 bg-[#11111a] text-white"
               initial={{ opacity: 0, filter: "blur(14px)" }}
               animate={footerInView ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(14px)" }}
               transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
               <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(210,0,255,.18),transparent_42%),radial-gradient(ellipse_at_10%_100%,rgba(255,0,100,.12),transparent_38%)]" />

               <div className="relative w-full flex justify-evenly px-6 py-12">
                  <div className="space-y-4 md:col-span-3 lg:col-span-2">
                     <div className='flex gap-3'>
                        <Link href="/" aria-label="صفحه اصلی غزل" className="inline-flex items-center gap-3">
                           <Image
                              src="/OurLogo.png"
                              alt="نشان موسسه زبان غزل"
                              width={52}
                              height={52}
                              className="size-13 object-contain"
                           />
                        </Link>
                        <div className='flex flex-col'>
                           <span className="font-(family-name:--vazirb) text-xl">مرکز زبان غزل</span>
                           <p className="max-w-sm text-sm leading-7 text-white/70">آخرین کلاس زبانی که میری :)</p>
                        </div>
                     </div>

                     <Link href="/level" className="inline-flex rounded-full bg-gradient-to-l from-[#8c00ff] to-[#ed168c] px-5 py-2 text-sm transition hover:brightness-110">تعیین سطح</Link>
                  </div>

                  {
                     footerData.map((group, index) => (
                     <nav key={index} aria-label={group.heading}>
                        <h2 className="mb-4 font-(family-name:--vazirb) text-sm">{group.heading}</h2>
                        <ul className="space-y-2.5 text-xs leading-5 text-white/65">
                           {
                              group.links.map(([label, href]) => (
                                 <li key={`${label}-${href}`}>
                                    <Link className="transition hover:text-white" href={href}>{label}</Link>
                                 </li>
                              ))
                           }
                        </ul>
                     </nav>
                  ))}
               </div>

               <div className="relative border-t border-white/10 py-3 text-center text-[10px] leading-4 text-white/45">© تمامی حقوق برای موسسه زبان های خارجی غزل محفوظ است.</div>
            </motion.div>
         </footer>

      </div>
   );
}


