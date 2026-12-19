"use client";
import { useEffect } from "react";
export default function SlugRedirect({ params }: any) {
  useEffect(() => {
    const slug = params?.slug?.join("/") || "";
    window.location.replace("/#/" + slug);
  }, [params]);
  return null;
}
