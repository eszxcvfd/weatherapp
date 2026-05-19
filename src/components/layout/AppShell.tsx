"use client"

import { useEffect, useState } from "react"
import { resolveCity } from "@/lib/location/resolve-city"
import type { CityResolutionResult } from "@/lib/location/resolve-city"
import LocationHeader from "@/components/location/LocationHeader"

export default function AppShell() {
  const [result, setResult] = useState<CityResolutionResult | null>(null)

  useEffect(() => {
    resolveCity().then(setResult)
  }, [])

  if (!result) {
    return <div aria-live="polite">Loading location...</div>
  }

  return (
    <div>
      <LocationHeader
        location={result.location}
        permissionDenied={result.permissionDenied}
      />
    </div>
  )
}
