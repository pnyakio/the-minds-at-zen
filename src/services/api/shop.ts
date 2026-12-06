import { categories, products } from "@/mocks/shop";
import type { Product, ProductCategory, ProductCategorySlug } from "@/types";
import { withMock } from "./client";

// GET /shop/categories
export const getCategories = () =>
  withMock<ProductCategory[]>("/shop/categories", () => categories, {
    useApi: true,
  });

// GET /shop/products?category=:slug
export const getProducts = (category?: ProductCategorySlug) =>
  withMock<Product[]>(`/shop/products${category ? `?category=${category}` : ""}`, () =>
    category ? products.filter((p) => p.category === category) : products,
    { useApi: true },
  );

// GET /shop/products/:slug
export const getProduct = (slug: string) =>
  withMock(
    `/shop/products/${encodeURIComponent(slug)}`,
    () => products.find((p) => p.slug === slug) ?? null,
    { useApi: true, notFoundAsNull: true },
  );

// POST /shop/checkout  (not implemented — prototype only, no payments)
