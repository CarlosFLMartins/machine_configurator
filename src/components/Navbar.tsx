import { Link, useLocation } from "react-router-dom";
import logoText from "@/assets/logo-text.png";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="flex items-stretch">
      {/* Logo section */}
      <div className="flex items-center px-8 py-5" style={{ width: '635px', backgroundColor: '#BCDAF2', flexShrink: 0 }}>
        <Link to="/" className="flex items-center gap-2">
          <img src={logoText} alt="reckon.ai" className="h-5" style={{ height: '30px', width: 'auto' }} />
        </Link>
      </div>

      {/* Links section */}
      <div className="flex-1 flex items-center justify-end px-8 py-5" style={{ backgroundColor: '#E9F5FB' }}>
        <div className="flex items-center gap-1">
          <Link
            to="/"
            className={`px-4 py-1.5 text-sm font-medium rounded-sm transition-colors ${isActive("/") ? "bg-foreground text-hero-bg" : "hover:bg-foreground/10"
              }`}
          >
            Cabinet Configuration
          </Link>
          <a
            href="#contact"
            className="ml-2 px-4 py-1.5 text-sm font-medium border border-foreground rounded-sm hover:bg-foreground hover:text-hero-bg transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
