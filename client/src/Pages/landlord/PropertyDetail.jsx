import { useEffect, useState } from "react";
import {
  GlassCard,
  Badge,
  BackButton,
  PrimaryButton,
  GhostButton,
  EmptyState,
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
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

function UnitRow({ unit, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between px-5 py-4 hover:bg-slate-50/70 transition-colors cursor-pointer group"
    >
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0 text-slate-800 font-bold text-xs group-hover:border-indigo-400 transition-colors">
          {unit.unitNumber}
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
            Unit {unit.unitNumber}
          </p>

          <p className="text-xs text-slate-500 mt-0.5">
            {unit.bedrooms} bed · {unit.bathrooms} bath
            {unit.floor ? ` · Floor ${unit.floor}` : ""}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <p className="text-xs font-semibold text-slate-700 hidden sm:block">
          {unit.rentAmount?.toLocaleString()} ETB
          <span className="text-slate-400 font-normal">/mo</span>
        </p>

        <Badge status={unit.status} />

        <span className="text-xs text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all">
          →
        </span>
      </div>
    </div>
  );
}

export default function PropertyDetail({ navigate, params }) {
  const propertyId = params?.propertyId;

  const [property, setProperty] = useState(null);
  const [units, setUnits] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!propertyId) {
      setError("Property ID is missing.");
      setLoading(false);
      return;
    }

    async function fetchPropertyData() {
      try {
        setLoading(true);
        setError("");

        // Fetch property
        const propertyData = await apiFetch(
          `/properties/${propertyId}`
        );

        // Fetch units belonging to this property
        const unitsData = await apiFetch(
          `/units?property=${propertyId}`
        );

        setProperty(propertyData);
        setUnits(unitsData);
      } catch (err) {
        console.error("Failed to load property:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPropertyData();
  }, [propertyId]);

  if (loading) {
    return (
      <div className="text-slate-500 text-sm">
        Loading property...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <BackButton
          onClick={() => navigate("properties")}
          label="Properties"
        />

        <div className="text-rose-600 text-sm">
          Failed to load property: {error}
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="space-y-4">
        <BackButton
          onClick={() => navigate("properties")}
          label="Properties"
        />

        <div className="text-slate-500 text-sm">
          Property not found.
        </div>
      </div>
    );
  }

  // Calculate occupancy
  const occupied = units.filter(
    (unit) => unit.status?.toLowerCase() === "occupied"
  ).length;

  const vacant = units.filter(
    (unit) =>
      unit.status?.toLowerCase() === "available" ||
      unit.status?.toLowerCase() === "vacant"
  ).length;

  const occupancyPct =
    units.length > 0
      ? Math.round((occupied / units.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Back */}
      <BackButton
        onClick={() => navigate("properties")}
        label="Properties"
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {property.name}
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            {property.address}
          </p>

          {property.description && (
            <p className="text-xs text-slate-600 mt-2 max-w-lg leading-relaxed">
              {property.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <GhostButton
            onClick={() =>
              navigate("edit-property", {
                propertyId: property._id,
              })
            }
          >
            Edit
          </GhostButton>

          <PrimaryButton
            onClick={() =>
              navigate("add-unit", {
                propertyId: property._id,
              })
            }
          >
            + Add unit
          </PrimaryButton>
        </div>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-3 gap-3.5">
        <GlassCard className="p-4 text-center">
          <p className="text-2xl font-bold text-slate-900 tracking-tight">
            {units.length}
          </p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
            Total units
          </p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <p className="text-2xl font-bold text-emerald-700 tracking-tight">
            {occupied}
          </p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
            Occupied
          </p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <p className="text-2xl font-bold text-sky-700 tracking-tight">
            {vacant}
          </p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
            Vacant
          </p>
        </GlassCard>
      </div>

      {/* Occupancy */}
      {units.length > 0 && (
        <GlassCard className="p-5">
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Occupancy
            </span>

            <span className="text-xs font-bold text-slate-900">
              {occupancyPct}%
            </span>
          </div>

          <div className="h-2 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full bg-slate-900 rounded-full transition-all duration-500"
              style={{
                width: `${occupancyPct}%`,
              }}
            />
          </div>
        </GlassCard>
      )}

      {/* Units */}
      <div>
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 px-1">
          Units
        </p>

        {units.length === 0 ? (
          <EmptyState
            icon="🚪"
            title="No units yet"
            description="Add the first unit to this property."
            action={
              <PrimaryButton
                onClick={() =>
                  navigate("add-unit", {
                    propertyId: property._id,
                  })
                }
              >
                + Add unit
              </PrimaryButton>
            }
          />
        ) : (
          <GlassCard className="divide-y divide-slate-100 overflow-hidden">
            {units.map((unit) => (
              <UnitRow
                key={unit._id}
                unit={unit}
                onClick={() =>
                  navigate("unit-detail", {
                    propertyId: property._id,
                    unitId: unit._id,
                  })
                }
              />
            ))}
          </GlassCard>
        )}
      </div>
    </div>
  );
}
