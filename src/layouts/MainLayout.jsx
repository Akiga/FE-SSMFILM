import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col text-neutral-100">
      <Header />

      <main className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
