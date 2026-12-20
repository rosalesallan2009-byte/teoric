"use client";
import { useEffect } from "react";
export default function SlugRedirect({ params }: any) {
  useEffect(() => {
    const slug = params?.slug?.join("/") || "";
    if (slug) {
      // Cambia solo el # sin recargar la página
      window.location.hash = "/" + slug;
    }
  }, [params]);
  return null;
}
