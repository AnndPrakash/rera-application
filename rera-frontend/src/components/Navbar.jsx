import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react"; // ✅ NEW ADD

function Navbar({ language, setLanguage, t }) {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false); // ✅ NEW ADD

  const isActive = (path) => {
    return location.pathname === path ? "activeLink" : "";
  };

  // ✅ SCROLL DETECTION (NEW)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // ✅ CLASS ADD (no removal)
    <nav className={`navbarPro ${scrolled ? "scrolled" : ""}`}>
      <div className="navLeft">
        <Link to="/" className="brandLink">
          <img
            src="/images/logo1.png"
            alt="Jubisoft Logo"
            className="brandLogo"
          />
        </Link>
      </div>

      <div className="navCenter">
        <Link className={isActive("/")} to="/">
          {t.home}
        </Link>

        <Link className={isActive("/course")} to="/course">
          {t.course}
        </Link>

        <Link className={isActive("/dashboard")} to="/dashboard">
          {t.dashboard}
        </Link>

        <Link className={isActive("/login")} to="/login">
          {t.login}
        </Link>

        <Link className={isActive("/admin")} to="/admin">
          {t.admin}
        </Link>
      </div>

      <div className="navRight">
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="pa">ਪੰਜਾਬੀ</option>
        </select>
      </div>
    </nav>
  );
}

export default Navbar;
