"use client";

import { useState } from "react";
import rawData from "../../data/experiences.json";
import ExperienceModal from "../components/ExperienceModal";

// ✅ Normalizer: makes both simple + complex JSONs compatible
function normalizeExperience(exp) {
  // Case 1: Complex JSON (already has expected fields)
  if (exp.property && exp.projects) {
    return exp;
  }

  // Case 2: Simple JSON (needs conversion)
  return {
    id: exp.id,
    property: exp.propertyName,
    propertyType: exp.propertyType?.toLowerCase() || "other",
    isFlagship: false,
    role: exp.projects?.[0]?.role || "N/A",
    location: exp.location,
    duration: exp.year?.toString() || "",
    projects:
      exp.projects?.map((p) => ({
        id: p.id,
        title: p.title,
        overview: p.description,
        launchDate: p.year ? `${p.year}-01-01` : null,
        tools: [],
        metrics: null,
        initiatives: [],
        guestFeedback: [],
        modules: {},
        team: [],
      })) || [],
  };
}

export default function Home() {
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState({
    propertyType: "All",
    year: "All",
    role: "All",
    flagship: false,
  });

  // ✅ Normalize data before using
  const experiences = Array.isArray(rawData.experiences)
    ? rawData.experiences.map(normalizeExperience)
    : rawData.map(normalizeExperience);

  // ✅ Collect filter options safely
  const propertyTypes = [
    "All",
    ...Array.from(new Set(experiences.map((e) => e.propertyType))).filter(Boolean),
  ];

  const years = [
    "All",
    ...Array.from(
      new Set(
        experiences.flatMap((e) =>
          e.projects?.map((p) =>
            p.launchDate ? new Date(p.launchDate).getFullYear() : e.duration
          )
        )
      )
    ).filter(Boolean),
  ];

  const roles = [
    "All",
    ...Array.from(new Set(experiences.map((e) => e.role))).filter(Boolean),
  ];

  // Filtering logic
  const filtered = experiences.filter((e) => {
    if (filters.propertyType !== "All" && e.propertyType !== filters.propertyType)
      return false;
    if (filters.role !== "All" && e.role !== filters.role) return false;
    if (filters.flagship && !e.isFlagship) return false;
    if (filters.year !== "All") {
      const yearsOfProjects = e.projects?.map(
        (p) => (p.launchDate ? new Date(p.launchDate).getFullYear() : null) || e.duration
      );
      if (!yearsOfProjects?.includes(Number(filters.year))) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <h1 className="text-3xl font-bold mb-6">Hospitality Experience Explorer</h1>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-4">
        {/* Property type */}
        <div>
          <label className="text-sm font-medium">Property Type</label>
          <select
            value={filters.propertyType}
            onChange={(e) =>
              setFilters((f) => ({ ...f, propertyType: e.target.value }))
            }
            className="ml-2 p-1 border rounded"
          >
            {propertyTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Role */}
        <div>
          <label className="text-sm font-medium">Role</label>
          <select
            value={filters.role}
            onChange={(e) => setFilters((f) => ({ ...f, role: e.target.value }))}
            className="ml-2 p-1 border rounded"
          >
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Year */}
        <div>
          <label className="text-sm font-medium">Year</label>
          <select
            value={filters.year}
            onChange={(e) => setFilters((f) => ({ ...f, year: e.target.value }))}
            className="ml-2 p-1 border rounded"
          >
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Flagship */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={filters.flagship}
            onChange={(e) =>
              setFilters((f) => ({ ...f, flagship: e.target.checked }))
            }
          />
          Flagship only
        </label>
      </div>

      {/* Results */}
      {filtered.length === 0 && (
        <p className="text-slate-600">No matching experiences found.</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((e) => (
          <div
            key={e.id}
            onClick={() => setSelected(e)}
            className="cursor-pointer bg-white p-4 rounded-lg shadow hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold flex items-center gap-2">
              {e.property}
              {e.isFlagship && (
                <span className="px-2 py-0.5 text-xs bg-yellow-100 text-yellow-700 rounded">
                  ⭐
                </span>
              )}
            </h2>
            <p className="text-sm text-slate-600">
              {e.propertyType} · {e.location}
            </p>
            <p className="mt-2 text-slate-700 line-clamp-2">
              {e.projects?.[0]?.overview || e.summary || "No project overview"}
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <ExperienceModal item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
