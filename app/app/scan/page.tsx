"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Scan as ScanIcon, Package } from "lucide-react"

export default function ScanPage() {
  const router = useRouter()
  const [barcode, setBarcode] = useState("")
  const [item, setItem] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [action, setAction] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [locationId, setLocationId] = useState("")
  const [locations, setLocations] = useState<any[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus()
    
    // Load locations
    fetch("/api/locations")
      .then((res) => res.json())
      .then((data) => setLocations(data))
  }, [])

  const handleBarcodeChange = async (value: string) => {
    setBarcode(value)
    
    if (value.length >= 3) {
      // Look up item
      const response = await fetch(`/api/items/search?barcode=${encodeURIComponent(value)}`)
      if (response.ok) {
        const data = await response.json()
        if (data) {
          setItem(data)
        }
      }
    } else {
      setItem(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!item || !action) return

    setLoading(true)
    try {
      const response = await fetch("/api/movements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: action,
          itemId: item.id,
          quantity: parseInt(quantity.toString()),
          toLocationId: locationId || null,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create movement")
      }

      // Reset form
      setBarcode("")
      setItem(null)
      setAction("")
      setQuantity(1)
      setLocationId("")
      inputRef.current?.focus()
      
      router.refresh()
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground">Scan</h1>
        <p className="mt-2 text-muted-foreground">
          Scan barcodes to log movements and create proof of what happened
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border border-border bg-white p-6">
          <div className="flex items-center gap-3 mb-6">
            <ScanIcon className="h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Scan Barcode</h2>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault()
            if (barcode) handleBarcodeChange(barcode)
          }}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="barcode">Barcode</Label>
                <Input
                  ref={inputRef}
                  id="barcode"
                  value={barcode}
                  onChange={(e) => handleBarcodeChange(e.target.value)}
                  placeholder="Scan or type barcode..."
                  className="text-lg font-mono"
                  autoFocus
                />
              </div>

              {item && (
                <div className="rounded border border-border bg-muted p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="h-5 w-5 text-primary" />
                    <div className="font-semibold text-foreground">{item.name}</div>
                  </div>
                  {item.category && (
                    <div className="text-sm text-muted-foreground">
                      Category: {item.category}
                    </div>
                  )}
                  {item.location && (
                    <div className="text-sm text-muted-foreground">
                      Location: {item.location.name}
                    </div>
                  )}
                </div>
              )}

              {item && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="action">Action *</Label>
                    <Select value={action} onValueChange={setAction}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select action" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INBOUND">Receive (Inbound)</SelectItem>
                        <SelectItem value="OUTBOUND">Ship (Outbound)</SelectItem>
                        <SelectItem value="ADJUSTMENT">Count (Adjustment)</SelectItem>
                        <SelectItem value="MOVE">Move Location</SelectItem>
                        <SelectItem value="RETURN">Return</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity *</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      required
                    />
                  </div>

                  {(action === "INBOUND" || action === "MOVE") && (
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Select value={locationId} onValueChange={setLocationId}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          {locations.map((loc) => (
                            <SelectItem key={loc.id} value={loc.id}>
                              {loc.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground"
                    disabled={loading || !action}
                  >
                    {loading ? "Processing..." : "Execute Action"}
                  </Button>
                </>
              )}
            </div>
          </form>
        </Card>

        <Card className="border border-border bg-white p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Scan a barcode to find the item</p>
            <p>• Select an action (Receive, Ship, Count, Move, Return)</p>
            <p>• Enter quantity and location if needed</p>
            <p>• All actions are logged in the activity log</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
