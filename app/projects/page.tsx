"use client";

import { useLayoutEffect, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import ProjectsHeader from "@/components/projects/ProjectsHeader";
import FilterBar from "@/components/projects/FilterBar";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import Footer from "@/components/layout/Footer";

const STORAGE_KEY = "projectsReturnState";

const filters = [
  "ALL",
  "HOSPITALITY",
  "RESIDENCIES",
  "INSTITUTIONS",
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  // Restore the previous filter and scroll position
  useLayoutEffect(() => {
    const savedState = sessionStorage.getItem(STORAGE_KEY);

    const params = new URLSearchParams(window.location.search);
    const urlFilter = params.get("filter");

    let savedScrollY = 0;

    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);

        if (filters.includes(parsed.filter)) {
          if (!urlFilter) {
            setActiveFilter(parsed.filter);
          }
        }

        savedScrollY = parsed.scrollY || 0;
      } catch {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    }

    if (urlFilter && filters.includes(urlFilter)) {
      setActiveFilter(urlFilter);
    }

    if (savedState) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.scrollTo(0, savedScrollY);

          sessionStorage.removeItem(STORAGE_KEY);
        });
      });
    }
  }, []);

  // Update the URL whenever the filter changes
  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);

    const url = new URL(window.location.href);

    if (filter === "ALL") {
      url.searchParams.delete("filter");
    } else {
      url.searchParams.set("filter", filter);
    }

    window.history.replaceState(
      window.history.state,
      "",
      url.toString()
    );
  };

  return (
    <>
      <Navbar />

      <ProjectsHeader />

      <FilterBar
        activeFilter={activeFilter}
        setActiveFilter={handleFilterChange}
      />

      <ProjectsGrid activeFilter={activeFilter} />

      <Footer />
    </>
  );
}