import Link from "next/link";
import { notFound } from "next/navigation";
import { stubPages, stubSlugs } from "@/lib/nav";

/* Пустые страницы-заготовки: «Страница в разработке». */

export function generateStaticParams() {
  return stubSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function StubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = stubPages.find((p) => p.href === `/${slug}`);
  if (!page) notFound();

  return (
    <section className="bg-surface py-20 text-center">
      <div className="mx-auto max-w-[640px] px-6">
        <h1 className="text-[40px] font-medium text-ink md:text-[52px]">{page.label}</h1>
        <p className="mt-6 text-lg text-primary">Страница в разработке</p>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-primary px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          На главную
        </Link>
      </div>
    </section>
  );
}
