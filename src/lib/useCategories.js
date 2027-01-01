"use client";

import { useEffect, useState } from "react";

export function useCategories() {
  const [state, setState] = useState({ categories: [], loading: true, error: false });

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/category`);
        if (!response.ok) throw new Error(`Failed to fetch categories: ${response.status}`);
        const data = await response.json();
        if (active) {
          setState({ categories: Array.isArray(data) ? data : [], loading: false, error: false });
        }
      } catch (error) {
        console.error("Failed to load categories:", error);
        if (active) setState({ categories: [], loading: false, error: true });
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return state;
}
