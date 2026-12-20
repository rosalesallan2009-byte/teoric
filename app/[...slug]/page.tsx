"use client";
import { useEffect } from "react";
export default function SlugRedirect({ params }: any) {
  useEffect(() => {
    const slug = params?.slug?.join("/") || "";
    if (slug) {
      window.location.hash = "/" + slug;
    }
  }, [params]);
  return null;
}
