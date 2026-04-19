"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";

import { markets } from "@/lib/sassalbini-data";

// ─────────────────────────────────────────────────────────────────
// Custom bordeaux pin (DivIcon, no external SVG asset needed)
// ─────────────────────────────────────────────────────────────────
const makePin = (active: boolean, isToday: boolean) =>
  L.divIcon({
    className: "",
    html: `
      <div style="
        position: relative;
        width: ${active ? 44 : 32}px;
        height: ${active ? 44 : 32}px;
        transform: translate(-50%, -100%);
        transition: all 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
      ">
        <svg viewBox="0 0 32 44" xmlns="http://www.w3.org/2000/svg" style="
          width: 100%;
          height: 100%;
          filter: drop-shadow(0 8px 16px rgba(92,14,27,0.45));
        ">
          <path
            d="M16 0 C7.16 0 0 7.16 0 16 C0 28 16 44 16 44 C16 44 32 28 32 16 C32 7.16 24.84 0 16 0 Z"
            fill="${isToday ? "#C8A55A" : "#5C0E1B"}"
            stroke="${isToday ? "#3D0810" : "#F5EFE0"}"
            stroke-width="${active ? 2.5 : 1.8}"
          />
          <circle cx="16" cy="16" r="${active ? 6 : 5}" fill="#F5EFE0"/>
        </svg>
        ${
          isToday
            ? `<div style="
                position: absolute;
                top: -6px;
                right: -6px;
                width: 14px;
                height: 14px;
                border-radius: 999px;
                background: #C8A55A;
                border: 2px solid #3D0810;
                animation: ping 1.6s ease-out infinite;
              "></div>`
            : ""
        }
      </div>
      <style>
        @keyframes ping {
          0% { transform: scale(1); opacity: 1; }
          80%, 100% { transform: scale(2); opacity: 0; }
        }
      </style>
    `,
    iconSize: [active ? 44 : 32, active ? 44 : 44],
    iconAnchor: [active ? 22 : 16, active ? 44 : 32],
    popupAnchor: [0, active ? -44 : -32],
  });

// Map controller to fly to selected market
function MapController({
  selectedIdx,
}: {
  selectedIdx: number | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (selectedIdx === null) return;
    const m = markets[selectedIdx];
    if (!m?.coords) return;
    map.flyTo(m.coords, 14, {
      duration: 1.4,
      easeLinearity: 0.4,
    });
  }, [selectedIdx, map]);
  return null;
}

export default function MappaMap({
  selectedIdx,
  todayIdx,
  onSelect,
}: {
  selectedIdx: number | null;
  todayIdx: number;
  onSelect: (idx: number) => void;
}) {
  // Default center: roughly between all 6 markets (Lunigiana / costa)
  const center: [number, number] = [44.085, 9.99];

  return (
    <MapContainer
      center={center}
      zoom={11}
      scrollWheelZoom={false}
      className="size-full min-h-[480px] rounded-3xl"
      style={{ background: "#F5EFE0" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · &copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      {markets
        .filter((m) => m.coords)
        .map((m, i) => {
          // index in original markets array (so closed Sunday isn't included)
          const idx = markets.findIndex((mm) => mm.day === m.day);
          const active = selectedIdx === idx;
          const isToday = todayIdx === idx;
          return (
            <Marker
              key={m.day}
              position={m.coords as [number, number]}
              icon={makePin(active, isToday)}
              eventHandlers={{
                click: () => onSelect(idx),
              }}
            >
              <Popup
                closeButton={false}
                className="sassalbini-popup"
                offset={[0, -8]}
              >
                <div style={{ minWidth: 180 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-fraunces), Georgia, serif",
                      fontSize: 11,
                      fontStyle: "italic",
                      color: "#C8A55A",
                      marginBottom: 4,
                      textTransform: "uppercase",
                      letterSpacing: "0.16em",
                    }}
                  >
                    {m.day}
                    {isToday && " · OGGI"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-fraunces), Georgia, serif",
                      fontSize: 22,
                      lineHeight: 1.1,
                      color: "#5C0E1B",
                      marginBottom: 6,
                    }}
                  >
                    {m.city}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#6B5D4F",
                      marginBottom: 2,
                    }}
                  >
                    {m.place}
                  </div>
                  <div style={{ fontSize: 12, color: "#6B5D4F" }}>
                    {m.hours}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

      <MapController selectedIdx={selectedIdx} />
    </MapContainer>
  );
}
