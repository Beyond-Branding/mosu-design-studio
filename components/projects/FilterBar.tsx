
"use client";

interface FilterBarProps {
  activeFilter: string;
  setActiveFilter: React.Dispatch<React.SetStateAction<string>>;
}

const filters = [
  "ALL",
  "HOSPITALITY",
  "RESIDENCIES",
  "INSTITUTIONS",
];

export default function FilterBar({
  activeFilter,
  setActiveFilter,
}: FilterBarProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#242323",
        borderTop: "1px solid rgba(255,255,255,0.14)",
        borderBottom: "1px solid rgba(255,255,255,0.14)",
        overflowX: "auto",
        overflowY: "hidden",
        scrollbarWidth: "none",
        WebkitOverflowScrolling: "touch",
      }}
      className="filter-bar"
    >
      <div
        className="filter-items"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "clamp(24px, 8vw, 120px)",
          whiteSpace: "nowrap",
          minWidth: "max-content",
          padding: "0 20px",
        }}
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            style={{
              position: "relative",
              flexShrink: 0,
              border: "none",
              outline: "none",
              background: "transparent",
              padding: "24px 0",
              color:
                activeFilter === filter
                  ? "#fff"
                  : "rgba(255,255,255,0.55)",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 400,
              lineHeight: "1",
              letterSpacing: "0.12em",
              whiteSpace: "nowrap",
              cursor: "pointer",
            }}
          >
            {filter}

            {activeFilter === filter && (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: "10px",
                  height: "1px",
                  background: "#fff",
                }}
              />
            )}
          </button>
        ))}
      </div>

      <style jsx>{`
        .filter-bar::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 767px) {
          .filter-bar {
            height: 58px !important;
            justify-content: flex-start !important;
          }

          .filter-items {
            justify-content: flex-start !important;
            gap: 32px !important;
            padding: 0 22px !important;
          }

          .filter-items button {
            font-size: 11px !important;
            letter-spacing: 0.1em !important;
            padding: 22px 0 !important;
          }
        }

        @media (max-width: 360px) {
          .filter-items {
            gap: 26px !important;
          }
        }
      `}</style>
    </div>
  );
}
