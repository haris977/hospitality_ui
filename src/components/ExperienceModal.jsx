import React from "react";

export default function ExperienceModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full p-6 shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              {item.property}
              {item.isFlagship && (
                <span className="px-2 py-0.5 text-xs bg-yellow-100 text-yellow-700 rounded">
                  ⭐ Flagship
                </span>
              )}
            </h2>
            <div className="text-sm text-slate-600">
              {item.propertyType} · {item.location} · {item.duration}
            </div>
            <div className="text-sm text-slate-500 mt-1 italic">
              Role: {item.role}
            </div>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1 border rounded text-slate-600 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        {/* Projects */}
        <div className="mt-6 space-y-6">
          <h3 className="text-lg font-medium">Projects</h3>
          {(!item.projects || item.projects.length === 0) && (
            <div className="text-slate-600">No projects available.</div>
          )}

          {item.projects?.map((p) => (
            <div key={p.id} className="border rounded-lg p-4 space-y-4">
              {/* Title + Image */}
              <div className="flex flex-col md:flex-row gap-4">
                {p.imageUrl && (
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="w-full md:w-48 h-32 object-cover rounded"
                  />
                )}
                <div className="flex-1">
                  <h4 className="text-xl font-semibold">{p.title}</h4>
                  {p.launchDate && (
                    <p className="text-sm text-slate-500">
                      Launch: {new Date(p.launchDate).toLocaleDateString()}
                    </p>
                  )}
                  {p.overview && (
                    <p className="mt-2 text-slate-700">{p.overview}</p>
                  )}
                </div>
              </div>

              {/* Tools */}
              {p.tools && p.tools.length > 0 && (
                <div>
                  <h5 className="font-medium">Tools</h5>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {p.tools.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 text-xs bg-slate-100 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Metrics */}
              {p.metrics && (
                <div>
                  <h5 className="font-medium">Metrics</h5>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1 text-sm">
                    {Object.entries(p.metrics).map(([k, v]) => (
                      <li key={k} className="flex justify-between">
                        <span className="font-medium capitalize">{k}</span>
                        <span>{v ?? "—"}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Initiatives */}
              {p.initiatives && p.initiatives.length > 0 && (
                <div>
                  <h5 className="font-medium">Initiatives</h5>
                  <ul className="list-disc pl-5 mt-1 text-sm space-y-1">
                    {p.initiatives.map((i, idx) => (
                      <li key={idx}>
                        <span className="font-semibold">{i.name}:</span>{" "}
                        {i.result}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Guest Feedback */}
              {p.guestFeedback && p.guestFeedback.length > 0 && (
                <div>
                  <h5 className="font-medium">Guest Feedback</h5>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-slate-600">
                      Scores: {p.guestFeedback.join(", ")}
                    </span>
                    <span className="ml-auto text-sm font-medium">
                      Avg:{" "}
                      {(
                        p.guestFeedback.reduce((a, b) => a + b, 0) /
                        p.guestFeedback.length
                      ).toFixed(1)}
                    </span>
                  </div>
                </div>
              )}

              {/* Modules */}
              {p.modules && Object.keys(p.modules).length > 0 && (
                <div>
                  <h5 className="font-medium">Modules</h5>
                  <div className="mt-1 space-y-2">
                    {Object.entries(p.modules).map(([key, mod]) => (
                      <div key={key} className="border rounded p-2">
                        <div className="text-sm font-semibold capitalize">
                          {key}
                        </div>
                        <div className="text-sm text-slate-700">
                          {mod.summary}
                        </div>
                        {mod.tags && mod.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-1">
                            {mod.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Team */}
              {p.team && p.team.length > 0 && (
                <div>
                  <h5 className="font-medium">Team</h5>
                  <ul className="mt-1 space-y-1 text-sm">
                    {p.team.map((m, idx) => (
                      <li key={idx}>
                        {m.lead ? "⭐ " : ""}
                        {m.name} — {m.role}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Documents */}
              {p.documentLinks && p.documentLinks.length > 0 && (
                <div>
                  <h5 className="font-medium">Documents</h5>
                  <ul className="list-disc pl-5 mt-1 text-sm space-y-1">
                    {p.documentLinks.map((link, idx) => (
                      <li key={idx}>
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
