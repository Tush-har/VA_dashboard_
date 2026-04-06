import { useQuery, useMutation } from "@tanstack/react-query";
import { dashboardApi, cameraApi, authApi, reportApi } from "@/lib/api";
import type { LoginRequest, AddCameraRequest, ReportRequest } from "@/lib/api";

/* ─── Auth ─── */
export const useLogin = () =>
  useMutation({ mutationFn: (data: LoginRequest) => authApi.login(data) });

/* ─── Dashboard ─── */
export const useDashboardSummary = () =>
  useQuery({ queryKey: ["dashboard-summary"], queryFn: dashboardApi.getSummary, refetchInterval: 30000 });

export const useViewsTrend = () =>
  useQuery({ queryKey: ["views-trend"], queryFn: dashboardApi.getViewsTrend, refetchInterval: 60000 });

export const useEngagement = () =>
  useQuery({ queryKey: ["engagement"], queryFn: dashboardApi.getEngagement, refetchInterval: 60000 });

export const useZoneAnalytics = () =>
  useQuery({ queryKey: ["zone-analytics"], queryFn: dashboardApi.getZoneAnalytics, refetchInterval: 60000 });

export const useDeepAnalytics = () =>
  useQuery({ queryKey: ["deep-analytics"], queryFn: dashboardApi.getDeepAnalytics, refetchInterval: 60000 });

/* ─── Cameras ─── */
export const useCameras = () =>
  useQuery({ queryKey: ["cameras"], queryFn: cameraApi.getAll, refetchInterval: 15000 });

export const useAllCameraAnalytics = () =>
  useQuery({ queryKey: ["all-camera-analytics"], queryFn: cameraApi.getAllAnalytics, refetchInterval: 30000 });

export const useAddCamera = () =>
  useMutation({ mutationFn: (data: AddCameraRequest) => cameraApi.addCamera(data) });

/* ─── Reports ─── */
export const useGenerateReport = () =>
  useMutation({ mutationFn: (data: ReportRequest) => reportApi.generate(data) });
