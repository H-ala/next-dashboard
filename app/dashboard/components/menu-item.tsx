"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

type menuItemProps = {
  children: React.ReactNode;
  href: string;
};

export default function MenuItem({ children, href }: menuItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <li>
      <Link
        href={href}
        className={cn(
          "block p-2 rounded-md text-muted-foreground",
          "dark:hover:bg-zinc-700",
          "hover:bg-white hover:text-foreground",
          isActive &&
            "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground dark:hover:bg-primary ",
        )}
      >
        {children}
      </Link>
    </li>
  );
}
