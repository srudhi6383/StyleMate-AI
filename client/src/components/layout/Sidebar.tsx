import { NavLink } from "react-router-dom";
import { X, Sparkles } from "lucide-react";

import Logo from "../common/Logo";

import {
  mainNavigation,
  accountNavigation,
} from "../../constants/navigation";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const renderNavigation = (
    items: typeof mainNavigation
  ) =>
    items.map((item) => (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={onClose}
        end={item.path === "/dashboard"}
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
            isActive
              ? "bg-sage/25 font-semibold text-charcoal"
              : "text-stone-500 hover:bg-ivory hover:text-charcoal"
          }`
        }
      >
        <item.icon size={19} strokeWidth={1.8} />
        {item.label}
      </NavLink>
    ));

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-stone-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-5">
          <Logo to="/dashboard" />

          <button
            onClick={onClose}
            aria-label="Close navigation"
            className="lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">

          <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.18em] text-stone-400">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            {renderNavigation(mainNavigation)}
          </nav>

          <p className="mb-3 mt-8 px-3 text-[10px] font-semibold tracking-[0.18em] text-stone-400">
            ACCOUNT
          </p>

          <nav className="space-y-1">
            {renderNavigation(accountNavigation)}
          </nav>
        </div>

        <div className="m-4 rounded-2xl bg-ivory p-4">
          <Sparkles size={22} className="mb-3 text-[#65754d]" />

          <p className="font-display text-lg">
            Style is personal.
          </p>

          <p className="mt-2 text-xs leading-relaxed text-stone-500">
            Wear what makes you feel like yourself.
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;