"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { locations, DentalLocation } from "@/data/locations";

interface LocationContextType {
  selectedLocation: DentalLocation;
  setSelectedLocation: (location: DentalLocation) => void;
}

const LocationContext = createContext<LocationContextType>({
  selectedLocation: locations[0],
  setSelectedLocation: () => {},
});

export function LocationProvider({ children }: { children: ReactNode }) {
  const [selectedLocation, setSelectedLocation] = useState<DentalLocation>(
    locations[0]
  );

  return (
    <LocationContext.Provider value={{ selectedLocation, setSelectedLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}
