'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

// Tipos para os marcadores
interface MapMarker {
  id: string;
  position: [number, number];
  status: 'critical' | 'severe' | 'adequate';
  name: string;
  temperature: number;
}

interface MapComponentProps {
  markers?: MapMarker[];
  center?: [number, number];
  zoom?: number;
}

// Componente interno do mapa (será carregado dinamicamente)
function MapContent({ markers = [], center = [-25.4300, -49.2700], zoom = 13 }: MapComponentProps) {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-full bg-gray-100 rounded-[20px] flex items-center justify-center">
        <p className="text-gray-500">Carregando mapa...</p>
      </div>
    );
  }

  // Importação dinâmica dos componentes do Leaflet
  const L = require("leaflet");
  const { MapContainer, TileLayer, Marker, Popup, useMap } = require("react-leaflet");

  // Corrigir os ícones do Leaflet
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  });

  // Criar ícones coloridos para cada status
  const createColoredIcon = (status: "critical" | "severe" | "adequate") => {
    const colors = {
      critical: "#d11919",
      severe: "#ff9800",
      adequate: "#56d250",
    };

    return L.divIcon({
      className: "custom-marker",
      html: `
        <div style="
          width: 24px;
          height: 24px;
          background-color: ${colors[status]};
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        "></div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -12],
    });
  };

  // Use only markers passed as props
  const displayMarkers: MapMarker[] = markers;

  function FitToMarkers({ points }: { points: MapMarker[] }) {
    const map = useMap();

    useEffect(() => {
      if (!map) return;
      if (!points || points.length === 0) return;

      try {
        const latLngs = points.map((p) => L.latLng(p.position[0], p.position[1]));
        const bounds = L.latLngBounds(latLngs);

        if (points.length === 1) {
          map.setView(latLngs[0], Math.max(map.getZoom(), 15), { animate: false });
          return;
        }

        map.fitBounds(bounds, {
          padding: [40, 40],
          maxZoom: 15,
          animate: false,
        });
      } catch {
        // Se algo der errado (ex.: coordenadas inválidas), apenas não ajusta o mapa.
      }
    }, [map, points]);

    return null;
  }

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: "100%", width: "100%", borderRadius: "20px", zIndex: 1, position: "relative" }}
      zoomControl={true}
    >
      <FitToMarkers points={displayMarkers} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {displayMarkers.map((marker) => {
        const statusLabels = {
          critical: "Crítico",
          severe: "Precário",
          adequate: "Adequado",
        };
        const statusColors = {
          critical: "#d11919",
          severe: "#ff9800",
          adequate: "#56d250",
        };
        
        return (
          <Marker
            key={marker.id}
            position={marker.position}
            icon={createColoredIcon(marker.status)}
            eventHandlers={{
              click: () => {
                router.push(`/transformador/${marker.id}`);
              },
            }}
          >
            <Popup className="custom-popup">
              <div 
                className="cursor-pointer p-1"
                onClick={() => router.push(`/transformador/${marker.id}`)}
                style={{ minWidth: '120px' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div 
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: statusColors[marker.status] }}
                  />
                  <span className="font-semibold text-[13px] text-[#21272a] truncate">
                    {marker.name}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span 
                    className="text-[18px] font-bold"
                    style={{ color: statusColors[marker.status] }}
                  >
                    {marker.temperature}°C
                  </span>
                  <span 
                    className="text-[11px] font-medium px-1.5 py-0.5 rounded-full"
                    style={{ 
                      backgroundColor: `${statusColors[marker.status]}15`,
                      color: statusColors[marker.status]
                    }}
                  >
                    {statusLabels[marker.status]}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

// Exportar componente com carregamento dinâmico (sem SSR)
const Map = dynamic(() => Promise.resolve(MapContent), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-100 rounded-[20px] flex items-center justify-center">
      <p className="text-gray-500 text-[18px]">Carregando mapa...</p>
    </div>
  ),
});

export default Map;
export type { MapMarker, MapComponentProps };
