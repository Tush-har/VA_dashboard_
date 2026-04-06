const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function fetchJson<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const json = await res.json();
  return json.data ?? json;
}

/* ─── Auth APIs ─── */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  user: {
    name: string;
    email: string;
    role: string;
  };
  token: string;
}

export const authApi = {
  login: (data: LoginRequest) =>
    fetchJson<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/* ─── Dashboard APIs ─── */

export interface DashboardSummary {
  active_cameras: number;
  total_cameras: number;
  total_violations_today: number;
}

export interface ViewsTrendItem {
  date: string;
  views: number;
}

export interface EngagementDistribution {
  high: number;
  medium: number;
  low: number;
  inactive: number;
}

export interface ZoneAnalyticsItem {
  zone: string;
  count: number;
}

export interface DeepAnalyticsData {
  avg_session_time: string;
  returning_users: string;
  active_cameras: number;
}

export const dashboardApi = {
  getSummary: () => fetchJson<DashboardSummary>("/api/dashboard/summary"),
  getViewsTrend: () => fetchJson<ViewsTrendItem[]>("/api/dashboard/views-trend"),
  getEngagement: () => fetchJson<EngagementDistribution>("/api/dashboard/engagement-distribution"),
  getZoneAnalytics: () => fetchJson<ZoneAnalyticsItem[]>("/api/dashboard/zone-analytics"),
  getDeepAnalytics: () => fetchJson<DeepAnalyticsData>("/api/dashboard/deep-analytics"),
};

/* ─── Camera APIs ─── */

export interface CameraFromApi {
  _id: string;
  name: string;
  zone: string;
  status: "active" | "offline";
  rtsp_url?: string;
  model?: string;
}

export interface AddCameraRequest {
  name: string;
  rtsp_url: string;
  zone: string;
  model: string;
}

export interface CameraViolation {
  helmet_ng: number;
  shoes_ng: number;
  gloves_ng: number;
  vest_ng: number;
}

export interface CameraAnalyticsFromApi {
  camera: CameraFromApi;
  violations: CameraViolation;
  total_violations: number;
  hourly_trend: { hour: string; count: number }[];
}

export const cameraApi = {
  getAll: () => fetchJson<CameraFromApi[]>("/api/cameras"),
  addCamera: (data: AddCameraRequest) =>
    fetchJson<CameraFromApi>("/api/cameras", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  getAnalytics: (id: string) => fetchJson<CameraAnalyticsFromApi>(`/api/cameras/${id}/analytics`),
  getAllAnalytics: () => fetchJson<CameraAnalyticsFromApi[]>("/api/cameras/analytics"),
};

/* ─── Report APIs ─── */

export interface ReportRequest {
  start_date: string;
  end_date: string;
}

export interface ReportResponse {
  report_id: string;
  status: string;
  summary: {
    total_violations: number;
    total_events: number;
    cameras_covered: number;
    date_range: string;
  };
}

export const reportApi = {
  generate: (data: ReportRequest) =>
    fetchJson<ReportResponse>("/api/reports/generate", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
