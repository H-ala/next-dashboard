"use client";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import MainMenu from "./components/menu/main-menu";
import MenuTitle from "./components/menu/menu-title";
import { MenuIcon } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations("dashboard");
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <div className="md:grid md:grid-cols-[250px_1fr] h-screen">
      <MainMenu className="hidden md:flex" />
      {!isDesktop && (
        <div dir="ltr" className="flex justify-between items-center md:hidden sticky h-18 z-50 top-0 left-0 bg-background border-b border-border p-4">
          <MenuTitle />
          <Drawer
            direction="right"
            open={mobileMenuOpen}
            onOpenChange={(open) => setMobileMenuOpen(open)}
            onClose={() => setMobileMenuOpen(false)}
          >
            <DrawerTrigger>
              <MenuIcon />
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader className="hidden">
                <DrawerTitle>Mobile Menu</DrawerTitle>
              </DrawerHeader>
              <MainMenu />
            </DrawerContent>
          </Drawer>
        </div>
      )}
      <div className="md:overflow-auto py-2 px-4 relative">
        <h1 className="pb-4 relative z-10">{t("title")}</h1>
        {children}
      </div>
    </div>
  );
}
