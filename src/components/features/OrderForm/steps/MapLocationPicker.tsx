"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icon in Next.js
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41],
});

interface MapLocationPickerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLocationSelect: (address: string, lat: number, lng: number) => void;
}

function LocationMarker({
  onLocationSelect,
}: {
  onLocationSelect: (address: string, lat: number, lng: number) => void;
}) {
  const [position, setPosition] = useState<L.LatLng | null>(null);

  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onLocationSelect("", e.latlng.lat, e.latlng.lng);
    },
    move() {
      if (position) {
        const center = map.getCenter();
        setPosition(center);
        onLocationSelect("", center.lat, center.lng);
      }
    },
    moveend() {
      if (position) {
        const center = map.getCenter();
        setPosition(center);
        onLocationSelect("", center.lat, center.lng);
      }
    },
    zoomend() {
      if (position) {
        const center = map.getCenter();
        setPosition(center);
        onLocationSelect("", center.lat, center.lng);
      }
    },
  });

  // Set initial position to map center
  useEffect(() => {
    const center = map.getCenter();
    setPosition(center);
    onLocationSelect("", center.lat, center.lng);
  }, [map]);

  return position ? <Marker position={position} icon={icon} /> : null;
}

export default function MapLocationPicker({
  open,
  onOpenChange,
  onLocationSelect,
}: MapLocationPickerProps) {
  const [mapReady, setMapReady] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<L.LatLng | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setMapReady(true);
  }, []);

  const getAddressFromCoordinates = async (lat: number, lng: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=fa`,
      );
      const data = await response.json();
      return data.display_name || "";
    } catch (error) {
      console.error("Error fetching address:", error);
      return "";
    }
  };

  if (!mapReady) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background border-surface-border text-foreground max-w-2xl p-4">
        <DialogHeader className="p-0 mb-4">
          <DialogTitle className="text-white">انتخاب موقعیت روی نقشه</DialogTitle>
        </DialogHeader>
        <div className="w-[80vw] h-[80vw] max-w-[350px] max-h-[350px] rounded-lg overflow-hidden mx-auto">
          <MapContainer
            center={[35.6892, 51.389]} // Tehran coordinates
            zoom={12}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker
              onLocationSelect={(_, lat, lng) => {
                setSelectedPosition(L.latLng(lat, lng));
              }}
            />
          </MapContainer>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button
            type="button"
            variant="default"
            onClick={async () => {
              if (selectedPosition) {
                setIsLoading(true);
                const address = await getAddressFromCoordinates(
                  selectedPosition.lat,
                  selectedPosition.lng,
                );
                onLocationSelect(address, selectedPosition.lat, selectedPosition.lng);
                onOpenChange(false);
                setIsLoading(false);
              }
            }}
            isLoading={isLoading}
            disabled={isLoading}
            className="bg-primary text-foreground"
          >
            تایید
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="bg-background border-surface-border text-foreground"
          >
            انصراف
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
