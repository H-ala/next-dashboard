"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Input } from "./input";
import { EyeIcon, EyeOffIcon } from "lucide-react";

function PasswordInput({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  const [showPassword, setShowPassword] = React.useState(false);
  return (
    <div className="relative">
      <Input
        type={showPassword ? "text" : "password"}
        {...props}
        className={cn("pr-11", className)}
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer select-none">
        {showPassword && (
          <EyeIcon
            size={18}
            onClick={() => {
              setShowPassword(false);
            }}
          />
        )}
        {!showPassword && (
          <EyeOffIcon
            size={18}
            onClick={() => {
              setShowPassword(true);
            }}
          />
        )}
      </span>
    </div>
  );
}

export { PasswordInput };
