import { useEffect, useState } from "react";
import {
  GlassCard,
  EmptyState,
  PageHeader,
  PrimaryButton,
} from "../../components/ui";

const BASE_URL = import.meta.env.VITE_API_URL || "/api";

async function apiFetch(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

function getPropertyId(unit) {
  return unit.property?._id || unit.property;
}

function PropertyCard({ property, totalUnits, occupiedUnits, onClick }) {
  const vacantUnits = totalUnits - occupiedUnits;
  const occupancyPct = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;

  return (
    <GlassCard
      className="p-5 hover:bg-slate-50/70 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3.5">
        <div>
          <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {property.name}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {property.address || "No address provided"}
          </p>
        </div>

        <span className="text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full">
          {property.type || "Property"}
        </span>
      </div>

      {/* Occupancy bar */}
      <div className="mb-3.5">
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="h-full bg-slate-900 rounded-full transition-all duration-500"
            style={{ width: `${occupancyPct}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5 font-medium">
          <span className="text-slate-600">
            {totalUnits} units
          </span>
          <span className="text-slate-300">·</span>
          <span className="text-emerald-700 font-semibold">
            {occupiedUnits} occupied
          </span>
          <span className="text-slate-300">·</span>
          <span className="text-sky-700 font-semibold">
            {vacantUnits} vacant
          </span>
        </div>

        <span className="text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
          View →
        </span>
      </div>
    </GlassCard>
  );
}

export default function Properties({ navigate }) {
  const [properties, setProperties] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const [propsData, unitsData] = await Promise.all([
          apiFetch("/properties"),
          apiFetch("/units/all"),
        ]);

        setProperties(propsData);
        setUnits(unitsData);
      } catch (err) {
        console.error("Failed to fetch properties:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Properties"
        subtitle={`${properties.length} properties`}
        action={
          <PrimaryButton onClick={() => navigate("add-property")}>
            + Add property
          </PrimaryButton>
        }
      />

      {/* Loading */}
      {loading && (
        <GlassCard className="p-8 text-center">
          <p className="text-sm text-slate-500">
            Loading your properties...
          </p>
        </GlassCard>
      )}

      {/* Error */}
      {!loading && error && (
        <GlassCard className="p-8 text-center border-rose-200">
          <p className="text-sm text-rose-600">
            Failed to load properties: {error}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            Try again
          </button>
        </GlassCard>
      )}

      {/* Empty state */}
      {!loading && !error && properties.length === 0 && (
        <EmptyState
          icon="🏢"
          title="No properties yet"
          description="Add your first property to get started."
          action={
            <PrimaryButton
              onClick={() => navigate("add-property")}
            >
              + Add property
            </PrimaryButton>
          }
        />
      )}

      {/* Properties */}
      {!loading && !error && properties.length > 0 && (
        <div className="space-y-3.5">
          {properties.map((property) => {
            const propertyUnits = units.filter(
              (u) => getPropertyId(u) === property._id
            );
            const totalUnits = propertyUnits.length;
            const occupiedUnits = propertyUnits.filter(
              (u) => u.status === "occupied"
            ).length;

            return (
              <PropertyCard
                key={property._id}
                property={property}
                totalUnits={totalUnits}
                occupiedUnits={occupiedUnits}
                onClick={() =>
                  navigate("property-detail", {
                    propertyId: property._id,
                  })
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
