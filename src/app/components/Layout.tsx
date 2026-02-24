import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import { ScrollRestoration } from "react-router";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header />
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
