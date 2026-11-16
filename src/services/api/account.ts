import { demoUser, notifications, orders, savedArticleSlugs, savedStorySlugs, upcomingEventIds } from "@/mocks/account";
import { withMock } from "./client";

// GET /me  (auth via httpOnly session cookie from NestJS)
export const getMe = () => withMock("/me", () => demoUser);
// GET /me/notifications
export const getNotifications = () => withMock("/me/notifications", () => notifications);
// GET /me/orders
export const getOrders = () => withMock("/me/orders", () => orders);
// GET /me/saved
export const getSaved = () =>
  withMock("/me/saved", () => ({ articles: savedArticleSlugs, stories: savedStorySlugs, events: upcomingEventIds }));

// POST /auth/signup, POST /auth/login, POST /auth/forgot-password, POST /auth/logout
// Not implemented in the prototype. Screens show a "coming soon" notice instead.
