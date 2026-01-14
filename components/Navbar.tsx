"use client";

import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

const Navbar = () => {
  const handleLogoClick = () => {
    posthog.capture('logo_clicked', {
      navigation_from: 'navbar',
      destination: 'home',
    });
  };

  const handleNavClick = (linkName: string, destination: string) => {
    posthog.capture('nav_link_clicked', {
      link_name: linkName,
      destination: destination,
    });
  };

  return (
    <header>
      <nav>
        <Link href="/" className="logo" onClick={handleLogoClick}>
          <Image src="/icons/logo.png" alt="Logo" width={24} height={24} />
           <p>DevEvents</p>
        </Link>

        <ul>
          <Link href="/about" onClick={() => handleNavClick('Home', '/about')}>Home</Link>
          <Link href="/events" onClick={() => handleNavClick('Events', '/events')}>Events</Link>
          <Link href="/contact" onClick={() => handleNavClick('Create Events', '/contact')}>Create Events</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
