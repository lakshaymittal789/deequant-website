import Link from "next/link";
import { buttonStyles } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-content py-24 sm:py-32">
      <p className="text-base font-semibold text-brand-label">404</p>
      <h1 className="mt-3 text-section">This page doesn’t exist.</h1>
      <p className="mt-6 max-w-[46ch] text-lead-sm text-muted">
        The link may be old or mistyped. Head back to the home page to find what you need.
      </p>
      <Link href="/" className={`${buttonStyles.primary} mt-10 px-8 py-4 text-lg`}>
        Go to home page
      </Link>
    </section>
  );
}
