import { Separator } from "@/components/ui/separator";
import MenuTitle from "./menu-title";
import MenuItem from "./menu-item";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import LightDarkToggle from "@/components/ui/light-dark-toggle";
import { cn } from "@/lib/utils";

export default function MainMenu({ className }: { className?: string }) {
  return (
    <nav className={cn("flex flex-col md:bg-muted overflow-auto p-4", className)}>
      <header className="hidden md:block">
        <MenuTitle />
      </header>
      <Separator className="hidden md:block my-4" />
      <ul className="grow">
        <MenuItem href="/dashboard">My dashboard</MenuItem>
        <MenuItem href="/dashboard/teams">Teams</MenuItem>
        <MenuItem href="/dashboard/employees">Employees</MenuItem>
        <MenuItem href="/dashboard/account">Account</MenuItem>
        <MenuItem href="/dashboard/settings">Settings</MenuItem>
      </ul>
      <Separator className="md:hidden mt-4 mb-3" />
      <footer className="flex gap-2 items-center">
        <Avatar>
          <AvatarFallback className="bg-violet-300 dark:bg-violet-800">
            HA
          </AvatarFallback>
        </Avatar>
        <Link href="/" className="hover:underline">
          Logout
        </Link>
        <LightDarkToggle className="ml-auto" />
      </footer>
    </nav>
  );
}
