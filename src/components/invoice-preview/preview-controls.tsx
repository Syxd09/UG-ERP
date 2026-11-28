"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Printer,
  Download,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileText,
  Loader2,
} from "lucide-react";
import { exportDocumentToPdf } from "@/lib/pdf-export";
import { printInvoiceDocument } from "@/lib/print-utils";

interface PreviewControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onPrint: () => void;
  title?: string;
  documentNumber?: string;
  targetElementId?: string;
}

export function PreviewControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onPrint,
  title,
  documentNumber = "invoice",
  targetElementId = "printable-invoice-sheet",
}: PreviewControlsProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      const safeFilename = `${documentNumber.replace(/[\/\\]/g, "_")}.pdf`;
      await exportDocumentToPdf(targetElementId, safeFilename);
    } catch (err) {
      console.error("PDF download failed, falling back to window.print()", err);
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="bg-white border-b border-slate-200 px-2.5 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 shadow-sm sticky top-0 z-20 preview-toolbar">
      <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-slate-800 min-w-0">
        <FileText className="w-4 h-4 text-cyan-600 shrink-0" />
        <span className="truncate max-w-[120px] sm:max-w-xs">{title || "A4 Preview"}</span>
        <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono">
          A4 Portrait
        </span>
      </div>

      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        {/* Zoom Controls */}
        <div className="flex items-center bg-slate-100 rounded-md p-0.5 border border-slate-200 text-xs">
          <button
            type="button"
            onClick={onZoomOut}
            className="p-1 hover:bg-white rounded text-slate-600 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="px-1.5 sm:px-2 font-mono font-medium text-[10px] sm:text-[11px] text-slate-700 min-w-[36px] sm:min-w-[42px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={onZoomIn}
            className="p-1 hover:bg-white rounded text-slate-600 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onResetZoom}
            className="hidden sm:inline-block p-1 hover:bg-white rounded text-slate-600 transition-colors ml-0.5"
            title="Reset Zoom"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>

        {/* Browser Print Button */}
        <Button
          size="sm"
          variant="outline"
          className="gap-1 sm:gap-1.5 text-xs h-8 px-2 sm:px-3"
          onClick={() => {
            if (onPrint) {
              onPrint();
            } else {
              printInvoiceDocument(targetElementId);
            }
          }}
        >
          <Printer className="w-3.5 h-3.5 text-slate-600" />
          <span className="hidden sm:inline">Print</span>
        </Button>

        {/* Direct Vector PDF File Download Button */}
        <Button
          size="sm"
          variant="brand"
          className="gap-1 sm:gap-1.5 text-xs h-8 px-2.5 sm:px-3 shadow-sm"
          disabled={downloading}
          onClick={handleDownloadPdf}
        >
          {downloading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Download className="w-3.5 h-3.5" />
          )}
          <span className="hidden sm:inline">{downloading ? "Generating PDF..." : "Download PDF"}</span>
          <span className="sm:hidden">{downloading ? "..." : "PDF"}</span>
        </Button>
      </div>
    </div>
  );
}
