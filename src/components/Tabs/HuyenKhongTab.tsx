import React, { Component, ReactNode } from "react";
import { Compass, RotateCcw, AlertTriangle, Sparkles, Star } from "lucide-react";
import { Compass24 } from "../Compass24";

interface Props {
  onRequireApiKey?: () => void;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class LocalErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error("LocalErrorBoundary in HuyenKhongTab:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center p-6 bg-amber-50/50 border border-amber-800/20 rounded-2xl gap-3 text-center max-w-md my-8 mx-auto">
          <AlertTriangle className="w-8 h-8 text-amber-600" />
          <p className="text-sm font-semibold text-amber-900">
            Có lỗi xảy ra khi hiển thị La Bàn Huyền Không Phi Tinh.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="flex items-center gap-2 px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Tải lại La Bàn
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function HuyenKhongTab({ onRequireApiKey }: Props) {
  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto gap-5 animate-in fade-in duration-700 pb-12">
      {/* Header */}
      <div className="bg-[#faf6ee] rounded-3xl p-4 sm:p-6 shadow-lg border-2 border-amber-800/15 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-800/5 border-2 border-amber-800/15 flex items-center justify-center shrink-0 shadow-inner">
            <Star className="w-7 h-7 text-amber-800" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-serif uppercase tracking-tight">
              Huyền Không Phi Tinh
            </h2>
            <p className="text-amber-800/70 text-xs sm:text-sm font-semibold mt-0.5">
              Cửu Cung Lạc Thư, Sơn Tinh & Hướng Tinh — Vận 9 Hạ Nguyên (2024 - 2043)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-950 border border-amber-300 shadow-2xs">
            Tam Nguyên Cửu Vận
          </span>
        </div>
      </div>

      {/* Compass24 embedded with defaultActiveCompassIndex={1} for Huyền Không */}
      <div className="w-full flex justify-center items-center mb-2">
        <div className="w-full max-w-4xl bg-transparent sm:bg-amber-50/10 border-0 sm:border border-amber-800/5 p-0 sm:p-4 rounded-none sm:rounded-3xl flex flex-col items-center">
          <LocalErrorBoundary>
            <Compass24
              defaultActiveCompassIndex={1}
              hideOuterRing={false}
              hideOuterRingBorder={false}
              redOuterRingBorder={true}
              compactCenterSquare={false}
            />
          </LocalErrorBoundary>
        </div>
      </div>
    </div>
  );
}

export { HuyenKhongTab };
