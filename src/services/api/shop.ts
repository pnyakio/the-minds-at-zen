import { categories, products } from "@/mocks/shop";
import type { Product, ProductCategory, ProductCategorySlug } from "@/types";
import { withMock } from "./client";

/** Future NestJS endpoints are noted beside each function. */

// GET /shop/categories
export const getCategories = () => withMock<ProductCategory[]>("/shop/categories", () => categories);

// GET /shop/products?category=:slug
export const getProducts = (category?: ProductCategorySlug) =>
  withMock<Product[]>(`/shop/products${category ? `?category=${category}` : ""}`, () =>
    category ? products.filter((p) => p.category === category) : products,
  );

// GET /shop/products/:slug
export const getProduct = (slug: string) =>
  withMock<Product | null>(`/shop/products/${slug}`, () => products.find((p) => p.slug === slug) ?? null);

// POST /shop/checkout  (not implemented — prototype only, no payments)
