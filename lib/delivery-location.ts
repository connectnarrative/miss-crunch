export type DeliveryLocation = {
  lat: number;
  lng: number;
  km: number;
  accuracy: number;
  method: "gps" | "address";
  label?: string;
};

export const MISS_CRUNCH_ORIGIN = {
  lat: 10.42619,
  lng: -75.53576,
  address: "Urbanización La Española, Cartagena de Indias, Colombia",
};

function toRadians(value: number) {
  return value * Math.PI / 180;
}

export function straightLineKm(lat: number, lng: number) {
  const radiusKm = 6371;
  const dLat = toRadians(lat - MISS_CRUNCH_ORIGIN.lat);
  const dLng = toRadians(lng - MISS_CRUNCH_ORIGIN.lng);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(toRadians(MISS_CRUNCH_ORIGIN.lat)) * Math.cos(toRadians(lat)) * Math.sin(dLng / 2) ** 2;
  return radiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function customerMapsLink(location: DeliveryLocation) {
  return `https://www.google.com/maps?q=${location.lat},${location.lng}`;
}

function currentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("geolocation-unavailable"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 120000,
    });
  });
}

export async function locateCustomer(): Promise<DeliveryLocation> {
  const position = await currentPosition();
  const { latitude: lat, longitude: lng, accuracy } = position.coords;
  const distance = straightLineKm(lat, lng);
  return { lat, lng, accuracy, km: Math.max(1, Math.round(distance * 10) / 10), method: "gps" };
}

type NominatimPlace = {
  lat: string;
  lon: string;
  display_name?: string;
  importance?: number;
};

export async function locateAddress(address: string): Promise<DeliveryLocation> {
  const query = address.toLowerCase().includes("cartagena")
    ? `${address}, Colombia`
    : `${address}, Cartagena de Indias, Bolívar, Colombia`;
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "5");
  url.searchParams.set("addressdetails", "1");
  url.searchParams.set("countrycodes", "co");
  url.searchParams.set("bounded", "1");
  url.searchParams.set("viewbox", "-75.62,10.50,-75.45,10.33");
  url.searchParams.set("q", query);

  const response = await fetch(url.toString(), { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error("address-lookup-failed");
  const places = await response.json() as NominatimPlace[];
  const place = places[0];
  if (!place) throw new Error("address-not-found");

  const lat = Number(place.lat);
  const lng = Number(place.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) throw new Error("address-invalid");

  const distance = straightLineKm(lat, lng);
  return {
    lat,
    lng,
    accuracy: 250,
    km: Math.max(1, Math.round(distance * 10) / 10),
    method: "address",
    label: place.display_name || address,
  };
}
