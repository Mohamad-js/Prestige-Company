'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

// These IDs are public widget identifiers, so keep fallbacks for deployments
// where the local .env.local file is not available at build time.
const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || '6b36335c949b8743697a46f4';
const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || '1kb5rh96q';

export default function TawkChat() {
   const [ready, setReady] = useState(false);

   useEffect(() => {
      if (!propertyId || !widgetId) return;

      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_API.onLoad = () => {
         window.Tawk_API.hideWidget();
         setReady(true);
      };

      const scriptId = 'tawkto-widget-script';
      if (!document.getElementById(scriptId)) {
         const script = document.createElement('script');
         script.id = scriptId;
         script.async = true;
         script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
         script.charset = 'UTF-8';
         script.setAttribute('crossorigin', '*');
         document.body.appendChild(script);
      }
   }, []);

   const openChat = () => {
      if (window.Tawk_API?.toggle) {
         window.Tawk_API.toggle();
         return;
      }
      if (!propertyId || !widgetId) {
         console.info('Add the tawk.to property and widget IDs to .env.local to enable live chat.');
      }
   };

   return (
      <button
         type="button"
         onClick={openChat}
         aria-label="باز کردن پشتیبانی آنلاین"
         title="پشتیبانی آنلاین"
         className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full font-(family-name:--vazirt) bg-[#551c4b] text-white shadow-xl transition hover:scale-105 hover:bg-[#6b245e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#551c4b]"
      >
         <MessageCircle aria-hidden="true" size={25} strokeWidth={2} />
         <span className="absolute -left-24 top-1/2 -translate-y-1/2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#551c4b] shadow-md" dir="rtl">
        پشتیبانی آنلاین
      </span>
         <span className="sr-only">{ready ? 'چت آنلاین آماده است' : 'چت آنلاین'}</span>
      </button>
   );
}

