"use client"

import { useEffect, useRef } from "react"
import { use } from "react"
import JsBarcode from "jsbarcode"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useReactToPrint } from "react-to-print"

export default function LabelPrintPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const router = useRouter()
  const resolvedParams = use(params)
  const barcodeRef = useRef<SVGSVGElement>(null)
  const printRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Fetch item data
    fetch(`/api/items/${resolvedParams.id}`)
      .then((res) => res.json())
      .then((item) => {
        if (item.barcodeValue && barcodeRef.current) {
          JsBarcode(barcodeRef.current, item.barcodeValue, {
            format: "CODE128",
            width: 2,
            height: 80,
            displayValue: true,
            fontSize: 14,
          })
        }
      })
  }, [resolvedParams.id])

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: "Item Label",
  })

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-foreground">Print Label</h1>
        <div className="flex gap-4">
          <Button onClick={handlePrint} className="bg-primary text-primary-foreground">
            Print
          </Button>
          <Button variant="outline" onClick={() => router.back()}>
            Back
          </Button>
        </div>
      </div>

      <div ref={printRef} className="mx-auto max-w-md border border-border bg-white p-8">
        <div id="item-label" className="text-center">
          <div id="item-name" className="mb-4 text-xl font-semibold text-foreground">
            {/* Will be populated by fetch */}
          </div>
          <div className="mb-4 flex justify-center">
            <svg ref={barcodeRef}></svg>
          </div>
          <div id="barcode-text" className="font-mono text-sm text-muted-foreground">
            {/* Will be populated by fetch */}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #item-label,
          #item-label * {
            visibility: visible;
          }
          #item-label {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}
