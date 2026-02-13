import LangSwitcher from "@/components/ui/lang-switcher";
import LightDarkToggle from "@/components/ui/light-dark-toggle";
import { cn } from "@/lib/utils";

export default function LoggedOutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex flex-col gap-4 justify-center items-center min-h-screen lg:p-24 p-5">
        {children}
      </div>
      <div
        dir="ltr"
        className={cn(
          "fixed right-3 top-3 flex gap-3",
          "md:top-1/2 md:-translate-y-1/2",
        )}
      >
        <LightDarkToggle />
        <LangSwitcher />
      </div>
    </>
  );
}
