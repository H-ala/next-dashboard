import LightDarkToggle from "@/components/ui/light-dark-toggle";

export default function LoggedOutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex flex-col gap-4 justify-center items-center min-h-screen p-24">
        {children}
      </div>
      <LightDarkToggle className="fixed right-0 top-1/2" />
    </>
  );
}
