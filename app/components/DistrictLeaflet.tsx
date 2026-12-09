"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useRouter } from "next/navigation";
import { Circle, CircleMarker, MapContainer, Marker, Polygon, Polyline, TileLayer, Tooltip } from "react-leaflet";
import type { DistrictMapData, MapPoint } from "../lib/district-maps";

const RINGS = [10, 25, 50];
// Whole-world ring with the district cut out — dims everything outside the district.
const WORLD: [number, number][] = [[-89, -179], [-89, 179], [89, 179], [89, -179]];

const hqIcon = L.divIcon({
  className: "",
  iconSize: [10, 10],
  iconAnchor: [5, 5],
  html: '<span class="dm-hq"><span></span></span>',
});

export default function DistrictLeaflet({
  map,
  shown,
  active,
  onActive,
  hrefFor,
}: {
  map: DistrictMapData;
  shown: MapPoint[];
  active: MapPoint | null;
  onActive: (p: MapPoint | null) => void;
  hrefFor: Record<string, string>;
}) {
  const router = useRouter();
  const { hq } = map;

  return (
    <>
      <style>{`.dm-hq{position:relative;display:block;width:10px;height:10px}.dm-hq span{position:absolute;inset:1px;border-radius:9999px;background:#ff5a36;border:1.5px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)}.dm-hq:before{content:"";position:absolute;inset:0;border-radius:9999px;background:#ff5a36;animation:dmPulse 2.4s infinite}@keyframes dmPulse{0%{transform:scale(.6);opacity:.8}100%{transform:scale(2.2);opacity:0}}.leaflet-container{font:inherit}.leaflet-tooltip{font-size:10px;padding:2px 6px;line-height:1.3}.leaflet-control-zoom a{width:22px!important;height:22px!important;line-height:22px!important;font-size:14px!important}`}</style>
      <MapContainer bounds={map.bounds} boundsOptions={{ padding: [16, 16] }} scrollWheelZoom={false} attributionControl={false} className="h-[420px] w-full rounded-2xl sm:h-[480px]" style={{ background: "#e6e2d9" }}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <Polygon positions={[WORLD, ...map.boundary]} interactive={false} pathOptions={{ stroke: false, fillColor: "#0b0b0c", fillOpacity: 0.35 }} />
        <Polygon positions={map.boundary} interactive={false} pathOptions={{ color: "#ff5a36", weight: 1.5, fill: false }} />

        {RINGS.map((km) => (
          <Circle key={km} center={[hq.lat, hq.lng]} radius={km * 1000} interactive={false}
            pathOptions={{ color: "#0b0b0c", weight: 0.75, opacity: 0.35, dashArray: "3 5", fill: false }} />
        ))}

        {active && (
          <Polyline positions={[[hq.lat, hq.lng], [active.lat, active.lng]]} interactive={false}
            pathOptions={{ color: "#ff5a36", weight: 2, dashArray: "4 4" }} />
        )}

        {shown.map((p) => {
          const on = active?.slug === p.slug;
          return (
            <CircleMarker
              key={p.slug}
              center={[p.lat, p.lng]}
              radius={on ? 5.5 : p.tier === "outer" ? 4 : 3}
              pathOptions={{ color: on ? "#ffffff" : "#0b0b0c", weight: 1, fillOpacity: 1, fillColor: on ? "#ff5a36" : p.tier === "outer" ? "#0b0b0c" : "#ffffff" }}
              eventHandlers={{ mouseover: () => onActive(p), click: () => router.push(hrefFor[p.slug]) }}
            >
              <Tooltip direction="top" offset={[0, -3]}>
                <span className="font-medium">{p.label}</span>
                {p.km >= 2 && <> · ~{p.km} km · {p.min} min</>}
              </Tooltip>
            </CircleMarker>
          );
        })}

        <Marker position={[hq.lat, hq.lng]} icon={hqIcon} zIndexOffset={1000}>
          <Tooltip direction="top" offset={[0, -5]} permanent>
            <span className="font-medium">{hq.label}</span> (HQ)
          </Tooltip>
        </Marker>
      </MapContainer>
    </>
  );
}
