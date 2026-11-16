import { queryOptions } from "@tanstack/react-query";

import type { ProductCategorySlug } from "@/types";
import * as account from "./api/account";
import * as shop from "./api/shop";
import * as zen from "./api/zen";

/**
 * TanStack Query options for every read. Routes call `ensureQueryData` in their loader
 * and components call `useSuspenseQuery` with the same options.
 */
export const q = {
  categories: () => queryOptions({ queryKey: ["shop", "categories"], queryFn: shop.getCategories }),
  products: (category?: ProductCategorySlug) =>
    queryOptions({ queryKey: ["shop", "products", category ?? "all"], queryFn: () => shop.getProducts(category) }),
  product: (slug: string) => queryOptions({ queryKey: ["shop", "product", slug], queryFn: () => shop.getProduct(slug) }),

  articles: () => queryOptions({ queryKey: ["zen", "articles"], queryFn: zen.getArticles }),
  article: (slug: string) => queryOptions({ queryKey: ["zen", "article", slug], queryFn: () => zen.getArticle(slug) }),
  stories: () => queryOptions({ queryKey: ["zen", "stories"], queryFn: zen.getStories }),
  story: (slug: string) => queryOptions({ queryKey: ["zen", "story", slug], queryFn: () => zen.getStory(slug) }),
  confessions: () => queryOptions({ queryKey: ["zen", "confessions"], queryFn: zen.getConfessions }),
  threads: () => queryOptions({ queryKey: ["zen", "threads"], queryFn: zen.getThreads }),
  spaces: () => queryOptions({ queryKey: ["zen", "spaces"], queryFn: zen.getSpaces }),
  professionals: () => queryOptions({ queryKey: ["zen", "professionals"], queryFn: zen.getProfessionals }),
  professional: (id: string) => queryOptions({ queryKey: ["zen", "professional", id], queryFn: () => zen.getProfessional(id) }),
  events: () => queryOptions({ queryKey: ["zen", "events"], queryFn: zen.getEvents }),
  event: (id: string) => queryOptions({ queryKey: ["zen", "event", id], queryFn: () => zen.getEvent(id) }),
  prompts: () => queryOptions({ queryKey: ["zen", "prompts"], queryFn: zen.getReflectionPrompts }),
  myReflections: () => queryOptions({ queryKey: ["me", "reflections"], queryFn: zen.getMyReflections }),
  growTracks: () => queryOptions({ queryKey: ["zen", "grow"], queryFn: zen.getGrowTracks }),

  me: () => queryOptions({ queryKey: ["me"], queryFn: account.getMe }),
  notifications: () => queryOptions({ queryKey: ["me", "notifications"], queryFn: account.getNotifications }),
  orders: () => queryOptions({ queryKey: ["me", "orders"], queryFn: account.getOrders }),
  saved: () => queryOptions({ queryKey: ["me", "saved"], queryFn: account.getSaved }),
};
