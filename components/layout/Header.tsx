"use client";

import { useEffect, useState } from "react";

import Navbar from "./Navbar";
import TopBar from "./TopBar";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <TopBar isScrolled={isScrolled} />
      <Navbar isScrolled={isScrolled} />
    </>
  );
}
