import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { siteConfig } from "@/config/site";
import { categories, products } from "@/mocks/shop";
import { getCategories, getProduct, getProducts } from "@/services/api/shop";
import { getArticle, getArticles, getStories } from "@/services/api/zen";
import { ApiError } from "@/services/api/client";
import { stories } from "@/mocks/stories";

describe("partial API integration", () => {
  const originalApiBaseUrl = siteConfig.apiBaseUrl;
  const fetchMock = vi.fn();

  beforeEach(() => {
    siteConfig.apiBaseUrl = "http://localhost:3000/v1";
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
  });

  afterEach(() => {
    siteConfig.apiBaseUrl = originalApiBaseUrl;
    vi.unstubAllGlobals();
  });

  it("uses the API only for Shop and article read services", async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => [] })
      .mockResolvedValueOnce({ ok: true, json: async () => [] })
      .mockResolvedValueOnce({ ok: true, json: async () => [] })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ slug: "grove-hoodie" }) })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ slug: "five-minute-mindfulness" }),
      });

    await expect(getCategories()).resolves.toEqual([]);
    await expect(getProducts("hoodies")).resolves.toEqual([]);
    await expect(getArticles()).resolves.toEqual([]);
    await expect(getProduct("grove-hoodie")).resolves.toEqual({ slug: "grove-hoodie" });
    await expect(getArticle("five-minute-mindfulness")).resolves.toEqual({
      slug: "five-minute-mindfulness",
    });
    await expect(getStories()).resolves.toEqual(stories);

    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      "http://localhost:3000/v1/shop/categories",
      "http://localhost:3000/v1/shop/products?category=hoodies",
      "http://localhost:3000/v1/zen/articles",
      "http://localhost:3000/v1/shop/products/grove-hoodie",
      "http://localhost:3000/v1/zen/articles/five-minute-mindfulness",
    ]);
    expect(fetchMock.mock.calls[0]?.[1]).toEqual(
      expect.objectContaining({ credentials: "include" }),
    );
  });

  it("uses mock data when API mode is not configured", async () => {
    siteConfig.apiBaseUrl = "";

    await expect(getCategories()).resolves.toEqual(categories);
    await expect(getProducts()).resolves.toEqual(products);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("maps API 404 responses for existing detail lookups to null without using mock data", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 404,
    });

    await expect(getProduct("grove-hoodie")).resolves.toBeNull();
    await expect(getArticle("five-minute-mindfulness")).resolves.toBeNull();

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("surfaces API failures instead of returning live-looking mock data", async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
    });

    const request = getArticles();
    await expect(request).rejects.toBeInstanceOf(ApiError);
    await expect(request).rejects.toMatchObject({ status: 503 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
