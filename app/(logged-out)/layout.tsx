import LightDarkToggle from "@/components/ui/light-dark-toggle";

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
      <LightDarkToggle className="fixed right-3 md:top-1/2 top-6" />
    </>
  );
}
