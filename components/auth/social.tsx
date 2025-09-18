"use client";

import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";

export const Social = () => {
  return (
    <div className="w-full flex items-center justify-center gap-x-2">
      <Button
        type="button"
        variant="outline"
        className="flex-1"
        size="lg"
        onClick={() => {}}
      >
        <FcGoogle className="w-5 h-5" />
      </Button>

      <Button
        type="button"
        variant="outline"
        className="flex-1"
        size="lg"
        onClick={() => {}}
      >
        <FaGithub className="w-5 h-5" />
      </Button>
    </div>
  );
};
