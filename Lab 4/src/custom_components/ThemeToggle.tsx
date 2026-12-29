"use client";

import Button from "./Button";

export default function ThemeToggle() {
  function changeTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }

  return (
    <Button variant="secondary" onClick={changeTheme}>Change theme</Button>
  );
}
