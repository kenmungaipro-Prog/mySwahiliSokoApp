import {
  type RouteConfig, route, index, } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("menu", "routes/menu.tsx"),
    route("login", "routes/login.tsx"),
    route("signup", "routes/signup.tsx"),
    route("cart", "routes/cart.tsx"),
    route("checkout", "routes/checkout.tsx"),
    route("profile", "routes/profile.tsx"),
] satisfies RouteConfig;
