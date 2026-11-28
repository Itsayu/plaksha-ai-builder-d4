import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterForm } from "@/components/RegisterForm";
import { RegisterTitle } from "@/components/RegisterAside";

export const metadata: Metadata = { title: "Register" };

// Title and one sentence of essentials, then the form. On desktop a live preview of the team's
// card sits beside the form (see RegisterForm).
export default function RegisterPage() {
  return (
    <section className="page-wrap pb-28 pt-32 sm:pt-40">
      <RegisterTitle />
      <div className="mt-14 sm:mt-20">
        {/* useSearchParams (for ?theme=) needs a Suspense boundary */}
        <Suspense fallback={<div className="skeleton h-[28rem] max-w-2xl rounded-[2rem]" />}>
          <RegisterForm />
        </Suspense>
      </div>
    </section>
  );
}