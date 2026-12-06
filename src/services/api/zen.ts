import { articles } from "@/mocks/articles";
import { communitySpaces, professionals, threads } from "@/mocks/community";
import { events } from "@/mocks/events";
import { growTracks, reflectionPrompts, sampleReflections } from "@/mocks/reflect";
import { confessions, stories } from "@/mocks/stories";
import { withMock } from "./client";

// GET /zen/articles, GET /zen/articles/:slug
export const getArticles = () =>
  withMock("/zen/articles", () => articles, { useApi: true });
export const getArticle = (slug: string) =>
  withMock(
    `/zen/articles/${encodeURIComponent(slug)}`,
    () => articles.find((a) => a.slug === slug) ?? null,
    { useApi: true, notFoundAsNull: true },
  );

// GET /zen/stories, GET /zen/stories/:slug
export const getStories = () => withMock("/zen/stories", () => stories);
export const getStory = (slug: string) => withMock(`/zen/stories/${slug}`, () => stories.find((s) => s.slug === slug) ?? null);

// GET /zen/confessions   (POST /zen/confessions later — requires moderation before launch)
export const getConfessions = () => withMock("/zen/confessions", () => confessions);

// GET /zen/community/threads, GET /zen/community/spaces
export const getThreads = () => withMock("/zen/community/threads", () => threads);
export const getSpaces = () => withMock("/zen/community/spaces", () => communitySpaces);

// GET /zen/professionals, GET /zen/professionals/:id
export const getProfessionals = () => withMock("/zen/professionals", () => professionals);
export const getProfessional = (id: string) => withMock(`/zen/professionals/${id}`, () => professionals.find((p) => p.id === id) ?? null);

// GET /zen/events, GET /zen/events/:id   (POST /zen/events/:id/register later)
export const getEvents = () =>
  withMock("/zen/events", () => [...events].sort((a, b) => a.date.localeCompare(b.date)));
export const getEvent = (id: string) => withMock(`/zen/events/${id}`, () => events.find((e) => e.id === id) ?? null);

// GET /zen/reflect/prompts, GET /me/reflections (private, auth required)
export const getReflectionPrompts = () => withMock("/zen/reflect/prompts", () => reflectionPrompts);
export const getMyReflections = () => withMock("/me/reflections", () => sampleReflections);

// GET /zen/grow/tracks
export const getGrowTracks = () => withMock("/zen/grow/tracks", () => growTracks);
