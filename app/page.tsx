import { Lock } from "lucide-react";
import { Poppins } from "next/font/google";
import { cn } from "@/lib/utils";
import { LoginButton } from "@/components/auth/login-button";
import { Button } from "@/components/ui/button";

const font = Poppins({
  subsets: ["latin"],
  weight: ["600"],
});

export default function Home() {
  return (
    <main className="w-full flex h-full flex-col items-center justify-center">
      <div className="space-y-6 flex flex-col items-center justify-center">
        <div className="flex items-center justify-center gap-1">
          <Lock className="w-8 h-8" />
          <h1
            className={cn(
              "text-2xl font-semibold drop-shadow-xl",
              font.className
            )}
          >
            Auth
          </h1>
        </div>
        <p className="text-foreground">A simple authentication service</p>

        <LoginButton>
          <Button type="button" variant="default" size="lg">
            Sign in
          </Button>
        </LoginButton>
      </div>
    </main>
  );
}
