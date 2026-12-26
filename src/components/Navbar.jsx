import { navIcons, navLinks, locations } from "@constants";
import { useNow } from "@hooks/useNow";
import { useWindowStore } from "@store/window";

export const Navbar = () => {
  const openWindow = useWindowStore((state) => state.openWindow);
  const now = useNow();

  const handleNavClick = ({ type }) =>
    openWindow(type, type === "finder" ? { location: locations.projects } : null);

  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="" />
        <p className="font-bold">Harshit's Portfolio</p>

        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button type="button" onClick={() => handleNavClick(link)}>
                {link.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul aria-hidden="true">
          {navIcons.map((icon) => (
            <li key={icon.id}>
              <img src={icon.img} alt="" />
            </li>
          ))}
        </ul>
        <time>{now.format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  );
};
