import { Shirt } from "lucide-react";
import { Link } from "react-router-dom";

interface LogoProps {
  to?: string;
}

const Logo = ({ to = "/" }: LogoProps) => {
  return (
    <Link to={to} className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage text-charcoal">
        <Shirt size={22} strokeWidth={1.8} />
      </div>

      <span className="font-display text-xl font-semibold whitespace-nowrap">
        StyleMate <span className="text-stone-500">AI</span>
      </span>
    </Link>
  );
};

export default Logo;