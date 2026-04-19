"use client";

import { MapPinIcon, MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Logo from "@/components/shadcn-studio/logo";

type NavigationItem = {
  title: string;
  href: string;
}[];

const Navbar = ({ navigationData }: { navigationData: NavigationItem }) => {
  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Glass background layer */}
      <div className="glass absolute inset-0 -z-10" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5 sm:px-6 lg:px-10">
        {/* Logo (centered visual weight) */}
        <a href="#top" className="flex items-baseline gap-3">
          <Logo />
        </a>

        {/* Center nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {navigationData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="nav-link text-[0.93rem] font-medium text-ink/80 hover:text-bordeaux"
            >
              {item.title}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#mappa"
            className="hidden items-center gap-2 rounded-full bg-bordeaux px-5 py-2.5 text-sm font-medium text-crema-pale shadow-[0_8px_24px_-12px_rgba(92,14,27,0.6)] transition-all hover:bg-bordeaux-deep hover:shadow-[0_12px_28px_-10px_rgba(92,14,27,0.7)] md:inline-flex"
          >
            <MapPinIcon className="size-4" strokeWidth={1.5} />
            Trova il banco
          </a>

          <DropdownMenu>
            <DropdownMenuTrigger
              className="md:hidden"
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="border-bordeaux/20 bg-crema-pale/60"
                />
              }
            >
              <MenuIcon className="text-bordeaux" />
              <span className="sr-only">Menu</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-56 border-bordeaux/15 bg-crema-pale"
              align="end"
            >
              <DropdownMenuGroup>
                {navigationData.map((item, index) => (
                  <DropdownMenuItem key={index} className="text-ink">
                    <a href={item.href} className="font-medium">
                      {item.title}
                    </a>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuItem className="text-bordeaux">
                  <a href="#mappa" className="font-semibold">
                    Trova il banco →
                  </a>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Subtle bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bordeaux/15 to-transparent" />
    </header>
  );
};

export default Navbar;
