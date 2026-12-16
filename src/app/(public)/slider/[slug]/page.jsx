import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSliderPage, sliderPages } from "@/lib/slider-pages";
import { SidebarLight } from "@/components/ui/sidebar-light";

const courseMenu = [
   {
      title: "اطلاعات آموزشی این دوره",
      href: "#course-info",
      items: [
         { title: "مناسب چه کساییه؟", href: "#audience" },
         { title: "چه ویژگی‌های خاصی داره؟", href: "#features" },
         { title: "چه پیش‌نیازهایی لازم داره؟", href: "#prerequisites" },
         { title: "به چه اهدافی قراره برسی؟", href: "#goals" },
         { title: "نقشه راه این دوره چطوریه؟", href: "#roadmap" },
         { title: "چه کتاب‌هایی تدریس میشه؟", href: "#books" },
      ],
   },
   {
      title: "اطلاعات ثبت‌نام نام در این دوره",
      href: "#registration",
      items: [
         { title: "نحوه‌ی برگزاری کلاس", href: "#class-format" },
         { title: "روز و ساعت جلسات", href: "#schedule" },
         { title: "شهریه و امور مالی", href: "#tuition" },
         { title: "نحوه ثبت‌نام", href: "#enrollment" },
      ],
   },
];

export function generateStaticParams() {
   return sliderPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
   const { slug } = await params;
   const page = getSliderPage(slug);

   return page ? { title: page.title, description: page.claim } : {};
}

export default async function SliderDetailPage({ params }) {
   const { slug } = await params;
   const page = getSliderPage(slug);
   if (!page) notFound();

   return (
      <main dir="rtl" className="relative min-h-screen font-(family-name:--vazirt) text-white">
         <article className="fixed z-10 flex mx-auto h-screen w-full">
            <aside className="relative w-1/5 pr-10 pt-26 z-30 bg-gray-100">
               <SidebarLight items={courseMenu} className="[--foreground:black] [--muted:rgba(0,0,0,0.12)] [--muted-foreground:rgba(0,0,0,0.72)] [--border:rgba(255,255,255,0.2)]" />
            </aside>

            <div data-course-content data-lenis-prevent className="w-4/5 h-full min-h-0 py-10 bg-white flex-col px-10 pb-24 pt-28 overflow-y-auto">

               <div>

                  <header className="border-b border-white/25 pb-8">
                     <button className="w-fit rounded-full border border-white/30 bg-black/5 px-5 py-2 text-sm text-black transition hover:bg-black hover:text-white cursor-pointer">معرفی جامع دوره ی</button>
                     <h1 className="font-(family-name:--vazirb) text-4xl text-black leading-tight sm:text-6xl">{page.title}</h1>
                     <p className="mt-5 max-w-3xl text-lg leading-9 text-black/85 sm:text-xl">{page.claim}</p>
                  </header>

                  <div className="space-y-8 text-lg leading-10  sm:text-xl sm:leading-[2.6]">
                     <section id="course-info" className="scroll-mt-28 space-y-5 text-black/90">
                        <h2 className="font-(family-name:--vazirb) text-2xl">اطلاعات آموزشی این دوره</h2>
                        <div id="audience" className='scroll-mt-28'>
                           <h3 className='text-gray-400 font-bold'>{courseMenu[0].items[0].title}</h3>
                           <p className="">{page.paragraphs[0]}</p>
                        </div>

                        <div id="features" className='scroll-mt-28'>
                           <h3 className='text-gray-400 font-bold'>{courseMenu[0].items[1].title}</h3>
                           <p className="">{page.paragraphs[1]}</p>
                        </div>

                        <div id="prerequisites" className='scroll-mt-28'>
                           <h3 className='text-gray-400 font-bold'>{courseMenu[0].items[2].title}</h3>
                           <p className="">{page.paragraphs[2]}</p>
                        </div>

                        <div id="goals" className='scroll-mt-28'>
                           <h3 className='text-gray-400 font-bold'>{courseMenu[0].items[3].title}</h3>
                           <ul className="text-black">
                              {
                                 page.paragraphs[3].map((item, index) => (
                                    <li key={index}>- {item}</li>
                                 ))
                              }
                           </ul>
                        </div>

                        <p id="roadmap" className="scroll-mt-28">{page.paragraphs[0]}</p>
                        <p id="books" className="scroll-mt-28">جزئیات کتاب‌ها و منابع آموزشی این دوره در زمان ثبت‌نام اعلام می‌شود.</p>
                     </section>
                     <section id="registration" className="scroll-mt-28 space-y-5 border-t border-white/20 pt-8 text-black/90">
                        <h2 className="font-(family-name:--vazirb) text-2xl">اطلاعات ثبت‌نام در این دوره</h2>
                        <p id="class-format" className="scroll-mt-28">اطلاعات شیوه‌ی برگزاری کلاس هنگام ثبت‌نام اعلام می‌شود.</p>
                        <p id="schedule" className="scroll-mt-28">برای اطلاع از روز و ساعت جلسات با مرکز تماس بگیرید.</p>
                        <p id="tuition" className="scroll-mt-28">شهریه و شرایط مالی هنگام ثبت‌نام اعلام می‌شود.</p>
                        <p id="enrollment" className="scroll-mt-28">برای ثبت‌نام و دریافت اطلاعات تکمیلی با مرکز زبان غزل در ارتباط باشید.</p>
                     </section>
                  </div>
               </div>
            </div>
         </article>
      </main>
   );
}
