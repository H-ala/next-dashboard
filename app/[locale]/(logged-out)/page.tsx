import { Button } from "@/components/ui/button";
import { PersonStandingIcon } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <>
      <h1 className="flex items-center gap-2">
        <PersonStandingIcon size={50} className="text-violet-500" />
        SupportMe
      </h1>
      <p className="text-center">The best dashboard to manage customer support</p>
      <div className="flex gap-2 items-center">
        <Button asChild>
            <Link href="/login">Log in</Link>
        </Button>
        <small>or</small>
        <Button variant="outline" asChild>
            <Link href="/sign-up">Sign up</Link>
        </Button>
      </div>
      <Button asChild variant="ghost">
        <Link href="/dashboard">Dashboard</Link>
      </Button>
    </>
  );
}
