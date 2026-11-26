import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { About, ArticleDetail, Connect, Events, Home, Ministries, NotFound, Watch } from "./pages/Pages.jsx";

// the admin panel is only downloaded when someone opens /admin
const AdminApp = lazy(() => import("./admin/AdminApp.jsx"));

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={<div style={{ padding: 40 }}>Loading…</div>}><AdminApp /></Suspense>} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/ministries" element={<Ministries />} />
        <Route path="/events" element={<Events />} />
        <Route path="/watch" element={<Watch />} />
        <Route path="/articles/:slug" element={<ArticleDetail />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
