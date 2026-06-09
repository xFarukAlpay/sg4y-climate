import Image from "next/image";
import Link from "next/link";
import { categoryLabel } from "@/lib/category-labels";
import { navLabels } from "@/lib/i18n";
import { Locale, PostView } from "@/lib/types";

export function PostEditorialList({ posts, locale }: { posts: PostView[]; locale: Locale }) {
  return (
    <div className="divide-y divide-ink/10">
      {posts.map((post, index) => (
        <Link
          key={post.slug[locale]}
          href={`/${locale}/blog/${post.slug[locale]}`}
          className="group grid gap-5 py-7 transition hover:bg-white/55 sm:grid-cols-[88px_1fr] lg:grid-cols-[112px_1fr_160px]"
        >
          <div className="flex items-start gap-4">
            <span className="mt-1 w-9 shrink-0 text-xs font-extrabold text-ink/35">{String(index + 1).padStart(2, "0")}</span>
            <div className="relative hidden aspect-square w-16 overflow-hidden sm:block lg:w-20">
              <Image src={post.image || "/assets/gallery/DSC09507.JPG"} alt={post.title[locale]} fill className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky">{categoryLabel(post.category, locale)}</p>
            <h3 className="mt-2 text-balance text-2xl font-extrabold leading-tight text-ink transition group-hover:text-basin">{post.title[locale]}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/68">{post.excerpt[locale]}</p>
          </div>
          <span className="hidden self-center justify-self-end border-b-2 border-leaf pb-1 text-sm font-extrabold text-basin transition group-hover:border-amber group-hover:text-ink lg:inline-flex">
            {navLabels[locale].readMore}
          </span>
        </Link>
      ))}
    </div>
  );
}
