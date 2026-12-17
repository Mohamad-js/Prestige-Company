import { notFound } from "next/navigation";
import { getSliderPage, sliderPages } from "@/lib/slider-pages.jsx";
import { SliderCourseView } from "@/components/ui/slider-course-view";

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
         <SliderCourseView initialPage={page} />
      </main>
   );
}
