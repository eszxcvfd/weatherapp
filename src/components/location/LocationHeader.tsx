import type { WeatherLocation } from "@/types/weather"

type LocationHeaderProps = {
  location: WeatherLocation
  permissionDenied: boolean
}

export default function LocationHeader({
  location,
  permissionDenied,
}: LocationHeaderProps) {
  return (
    <header>
      <h1>
        {location.name}
        {location.adminArea ? `, ${location.adminArea}` : ""}
      </h1>
      <p>{location.country}</p>
      {permissionDenied && (
        <p>Location access denied. Showing default or saved city.</p>
      )}
    </header>
  )
}
