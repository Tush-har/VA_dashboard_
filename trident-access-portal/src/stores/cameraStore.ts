import { useState, useCallback } from "react";

export interface CameraData {
  id: number;
  name: string;
  status: "active" | "offline";
  rtspUrl?: string;
  zone?: string;
  model?: string;
}

const defaultCameras: CameraData[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Camera ${String(i + 1).padStart(2, "0")}`,
  status: (i === 4 || i === 9 ? "offline" : "active") as "active" | "offline",
}));

// Simple module-level shared state with listeners
let cameras: CameraData[] = [...defaultCameras];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

export function getCameras() {
  return cameras;
}

export function addCamera(cam: Omit<CameraData, "id">) {
  const newCam: CameraData = { ...cam, id: Date.now() };
  cameras = [...cameras, newCam];
  notify();
  return newCam;
}

export function useCameras() {
  const [, setTick] = useState(0);

  const subscribe = useCallback(() => {
    const rerender = () => setTick((t) => t + 1);
    listeners.add(rerender);
    return () => { listeners.delete(rerender); };
  }, []);

  // Subscribe on mount
  useState(() => {
    const unsub = subscribe();
    return unsub;
  });

  return { cameras: getCameras(), addCamera };
}
