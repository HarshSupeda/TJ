"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/language";

function Personalized({ envelope }: { envelope: boolean }) {
  const params = useSearchParams();
  const { language } = useLanguage();
  // URLSearchParams already decodes percent escapes and plus signs. Render only text.
  let name = "";
  for (const key of ["guest", "to", "name"]) {
    const clean = (params.get(key) ?? "")
      .normalize("NFC")
      .replace(/<[^>]*>/gu, "")
      .replace(/[<>\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/gu, " ")
      .replace(/\s+/gu, " ")
      .trim();
    if (clean) {
      name = Array.from(clean).slice(0, 64).join("").trim();
      break;
    }
  }
  if (!name) return null;
  const gu = language === "gu";
  return envelope ? (
    <div className="guest-nameplate">
      <span className="eyebrow">
        {gu ? "ખાસ આમંત્રણ" : "Specially Invited"}
      </span>
      <em dir="auto">{name}</em>
    </div>
  ) : (
    <p className="guest-welcome">
      {gu ? "પ્રિય " : "Dear "}
      <strong dir="auto">{name}</strong>
      {gu
        ? ", આપશ્રીનું હાર્દિક સ્વાગત છે. અમારા આંગણે આયોજિત આ શુભ પ્રસંગે આપશ્રીને સપરિવાર પધારવા ભાવભર્યું આમંત્રણ છે."
        : ", we warmly welcome you and joyfully request the pleasure of your gracious presence to celebrate the wedding of"}
    </p>
  );
}

export default function GuestGreeting({
  envelope = false,
}: {
  envelope?: boolean;
}) {
  return (
    <Suspense fallback={null}>
      <Personalized envelope={envelope} />
    </Suspense>
  );
}
