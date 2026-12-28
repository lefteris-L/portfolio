import { useEffect, useState } from "react";
import Link from "next/link";
import socialLogos from "public/socialLogos";

const Header = () => {
  const [visible, setVisible] = useState("about");

  // Select the section under an imaginary line that moves from the top of the
  // screen to the bottom as the page scrolls from start to end. Every section
  // gets its turn, whatever its height or the height of the screen.
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );
    let clicked = false;

    const update = () => {
      if (clicked) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const line =
        maxScroll > 0 ? (window.scrollY / maxScroll) * window.innerHeight : 0;
      const passed = sections.filter(
        (el) => el.getBoundingClientRect().top <= line,
      );
      const current = passed[passed.length - 1] ?? sections[0];
      if (current) setVisible(current.id);
    };

    // A clicked link stays selected until the user scrolls again.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('.nav a[href^="#"]');
      if (!link) return;
      clicked = true;
      setVisible(link.getAttribute("href")!.slice(1));
    };
    const release = () => {
      clicked = false;
    };
    const releaseOn = ["wheel", "touchmove", "keydown", "pointerdown"];

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("click", onClick);
    releaseOn.forEach((type) =>
      window.addEventListener(type, release, { passive: true }),
    );

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("click", onClick);
      releaseOn.forEach((type) => window.removeEventListener(type, release));
    };
  }, []);

  useEffect(() => {
    const e = document.querySelector(`[href="#${visible}"]`);
    const addClass = (el = e) => el?.classList.add("visible");
    const removeClass = (el = e) => el?.classList.remove("visible");

    document
      .querySelectorAll("a")
      .forEach((el) => visible !== el.id && removeClass(el));
    addClass();
  }, [visible]);

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-200 sm:text-5xl">
          <Link href="/">Lefteris Loizides</Link>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
          Software Developer at Aylo
          <br />
          (ISC)2 Member
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
          I build digital experiences for the web and aspire to be an ethical
          hacker.
        </p>
        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            <li>
              <a className="group flex items-center py-3" href="#about">
                <span className="navLine" />
                <span className="navText">About</span>
              </a>
            </li>
            <li>
              <a className="group flex items-center py-3" href="#experience">
                <span className="navLine" />
                <span className="navText">Experience</span>
              </a>
            </li>
            <li>
              <a className="group flex items-center py-3" href="#projects">
                <span className="navLine" />
                <span className="navText">Projects</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
        <li className="mr-5 text-xs">
          <a
            className="block hover:text-slate-200"
            href="https://github.com/lefteris-l"
            target="_blank"
            rel="noreferrer"
          >
            <span className="sr-only">GitHub</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-6 w-6"
            >
              {socialLogos.gh}
            </svg>
          </a>
        </li>
        <li className="mr-5 text-xs">
          <a
            className="block hover:text-slate-200"
            href="https://instagram.com/lefteris.lz"
            target="_blank"
            rel="noreferrer"
          >
            <span className="sr-only">Instagram</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              aria-hidden="true"
              viewBox="0 0 1000 1000"
              className="h-6 w-6"
            >
              {socialLogos.ig}
            </svg>
          </a>
        </li>
        <li className="mr-5 text-xs">
          <a
            className="block hover:text-slate-200"
            href="https://www.linkedin.com/in/lefterisl/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="sr-only">LinkedIn</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              aria-hidden="true"
              className="h-6 w-6"
              viewBox="0 0 24 24"
            >
              {socialLogos.in}
            </svg>
          </a>
        </li>
      </ul>
    </header>
  );
};
export default Header;
