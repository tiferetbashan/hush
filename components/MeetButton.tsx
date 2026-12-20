"use client";
import { useId, useState } from "react";
import { site } from "@/lib/content";

/**
 * "לקבוע פגישה": mailto לבד לא עושה כלום למי שעובד עם ג'ימייל בדפדפן.
 * לכן הלחיצה מעתיקה את הכתובת, ומתחת נפתחת שורה עם הכתובת וקישור "לפתוח במייל".
 * (באתר אמיתי: קישור ליומן הזמנות, Cal.com או Calendly.)
 */
export default function MeetButton({ label = "לקבוע פגישה של 20 דקות", className = "btn ghost" }: { label?: string; className?: string }) {
  const [copied, setCopied] = useState<null | boolean>(null);
  const sid = `${useId().replace(/:/g, "")}-meet`;

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      setCopied(false); // אין הרשאה ללוח: מראים את הכתובת בכל מקרה
    }
  };

  const mail = `mailto:${site.email}?subject=${encodeURIComponent("פגישה של 20 דקות")}`;

  return (
    <span className="meet">
      <button type="button" className={className} onClick={onClick} aria-describedby={sid}>
        {label}
      </button>
      <span className="meet-status" role="status" id={sid}>
        {copied !== null && (
          <>
            {copied ? "הכתובת הועתקה: " : "כתבו לנו: "}
            <b dir="ltr">{site.email}</b> · <a href={mail}>לפתוח במייל</a>
          </>
        )}
      </span>
    </span>
  );
}
