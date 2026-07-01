"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  title: string;
  url: string;
}

export function SharePropertyButton({ title, url }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const absoluteUrl =
      url.startsWith("http") || typeof window === "undefined"
        ? url
        : `${window.location.origin}${url}`;

    if (navigator.share) {
      await navigator.share({ title, url: absoluteUrl });
      return;
    }

    await navigator.clipboard.writeText(absoluteUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Button type="button" variant="outline" onClick={handleShare}>
      {copied ? <Check size={15} /> : <Share2 size={15} />}
      {copied ? "Link copiado" : "Compartilhar"}
    </Button>
  );
}
