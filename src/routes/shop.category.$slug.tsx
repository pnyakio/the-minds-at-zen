import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHeader } from "@/components/common/PageHeader";
import { ProductCard } from "@/components/shop/ProductCard";
import { cn } from "@/lib/utils";
import { q } from "@/services/queries";
import type { ProductCategorySlug } from "@/types";

export const Route = createFileRoute("/shop/category/$slug")({
  loader: async ({ context: { queryClient }, params }) => {
    const categories = await queryClient.ensureQueryData(q.categories());
    const category = categories.find((c) => c.slug === params.slug);
    if (!category && params.slug !== "all") throw notFound();
    await queryClient.ensureQueryData(q.products(category?.slug));
    return { name: category?.name ?? "All products", tagline: category?.tagline ?? "Every MAZ piece in one place." };
  },
  head: ({ loaderData }) => {
    const title = `${loaderData?.name ?? "Shop"} — MAZ Shop`;
    const description = loaderData?.tagline ?? "Browse MAZ Shop.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const { data: categories } = useSuspenseQuery(q.categories());
  const category = categories.find((c) => c.slug === slug);
  const { data: products } = useSuspenseQuery(q.products(category?.slug as ProductCategorySlug | undefined));

  return (
    <div className="container-maz space-y-10 py-8 md:py-12">
      <PageHeader
        eyebrow="MAZ Shop"
        title={category?.name ?? "All products"}
        description={category?.tagline ?? "Every MAZ piece in one place."}
        tone={category?.tone ?? "honey"}
        image={category?.image}
      />

      <nav aria-label="Categories" className="-mx-1 flex gap-2 overflow-x-auto pb-1">
        {[{ slug: "all", name: "All" }, ...categories].map((c) => (
          <Link
            key={c.slug}
            to="/shop/category/$slug"
            params={{ slug: c.slug }}
            className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:bg-foreground/5")}
            activeProps={{ className: "!bg-primary !text-primary-foreground border-primary" }}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      {category?.comingSoon && (
        <DemoNotice>
          Affirmation cards haven't been released yet. You can look, but they can't be added to your bag — we'll announce them in Zen Space first.
        </DemoNotice>
      )}

      <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
