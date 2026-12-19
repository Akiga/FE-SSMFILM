import { Outlet } from "react-router-dom";
import AccountSidebar from "../components/account/AccountSidebar";

export default function AccountLayout() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-16 pt-24 lg:pt-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="lg:w-72 lg:shrink-0">
          <AccountSidebar />
        </aside>

        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
