'use client';
import React, { useEffect, useState } from 'react';
import { useData } from '../context/DataContext';
import { MaintenanceScreen } from './MaintenanceScreen';

/** Si el modo mantenimiento está activo se muestra la pantalla de mantenimiento, salvo para quien ya tiene acceso. */
export const MaintenanceGate = ({ children }: { children: React.ReactNode }) => {
  const { maintenanceMode } = useData();
  const [bypassed, setBypassed] = useState(false);
  useEffect(() => { setBypassed(localStorage.getItem('didusa_bypass_maintenance') === 'true'); }, []);
  if (maintenanceMode && !bypassed) {
    return <MaintenanceScreen onBypass={() => { localStorage.setItem('didusa_bypass_maintenance', 'true'); setBypassed(true); }} />;
  }
  return <>{children}</>;
};
