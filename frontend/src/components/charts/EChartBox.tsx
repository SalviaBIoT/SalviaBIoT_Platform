import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import type { EChartsCoreOption } from "echarts";
import { useApp } from "../../context/AppContext";

export interface TemaECharts {
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  borderSubtle: string;
  surface: string;
  accent: string;
  optimal: string;
  warning: string;
  critical: string;
  info: string;
}

export function obtenerPaletaECharts(tema: "light" | "dark"): TemaECharts {
  if (tema === "dark") {
    return {
      textPrimary: "#F8FAFC",
      textSecondary: "#94A3B8",
      textMuted: "#64748B",
      borderSubtle: "rgba(255,255,255,0.08)",
      surface: "#111922",
      accent: "#10B981",
      optimal: "#10B981",
      warning: "#FACC15",
      critical: "#F87171",
      info: "#38BDF8",
    };
  }
  return {
    textPrimary: "#0F172A",
    textSecondary: "#334155",
    textMuted: "#475569",
    borderSubtle: "rgba(15,23,42,0.16)",
    surface: "#FFFFFF",
    accent: "#059669",
    optimal: "#059669",
    warning: "#B45309",
    critical: "#DC2626",
    info: "#0369A1",
  };
}

export function EChartBox({
  option,
  height = 280,
  ariaLabel,
  className = "",
}: {
  option: EChartsCoreOption;
  height?: number;
  ariaLabel: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const { temaEfectivo } = useApp();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chart = echarts.init(el, undefined, { renderer: "canvas" });
    chartRef.current = chart;

    const observer = new ResizeObserver(() => {
      chart.resize();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.setOption(option, { notMerge: true, lazyUpdate: true });
  }, [option, temaEfectivo]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      style={{ height: `${height}px`, width: "100%" }}
      className={className}
    />
  );
}
