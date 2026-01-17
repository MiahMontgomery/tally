"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card } from "@/components/ui/card"

interface Location {
  id: string
  name: string
}

interface ItemFormProps {
  item?: {
    id: string
    name: string
    category: string | null
    barcodeValue: string | null
    unitCost: number | null
    locationId: string | null
    reorderPoint: number | null
  }
  locations: Location[]
  defaultBarcodeMode: string
}

export function ItemForm({ item, locations, defaultBarcodeMode }: ItemFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [barcodeMode, setBarcodeMode] = useState(
    item?.barcodeValue ? "CUSTOMER_PROVIDED" : defaultBarcodeMode
  )
  const [formData, setFormData] = useState({
    name: item?.name || "",
    category: item?.category || "",
    barcodeValue: item?.barcodeValue || "",
    unitCost: item?.unitCost?.toString() || "",
    locationId: item?.locationId || "",
    reorderPoint: item?.reorderPoint?.toString() || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const url = item ? `/api/items/${item.id}` : "/api/items"
      const method = item ? "PUT" : "POST"

      const payload: any = {
        name: formData.name,
        category: formData.category || null,
        unitCost: formData.unitCost ? parseFloat(formData.unitCost) : null,
        locationId: formData.locationId || null,
        reorderPoint: formData.reorderPoint ? parseInt(formData.reorderPoint) : null,
      }

      // Handle barcode
      if (barcodeMode === "GENERATED") {
        // Server will generate
        payload.generateBarcode = true
      } else if (barcodeMode === "CUSTOMER_PROVIDED" && formData.barcodeValue) {
        payload.barcodeValue = formData.barcodeValue
      }

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error("Failed to save item")
      }

      const data = await response.json()
      router.push(`/app/items/${data.id}`)
      router.refresh()
    } catch (error) {
      console.error("Error saving item:", error)
      setLoading(false)
    }
  }

  return (
    <Card className="border border-border bg-white p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Item Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={loading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            disabled={loading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="barcodeMode">Barcode</Label>
          <Select value={barcodeMode} onValueChange={setBarcodeMode} disabled={loading}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="GENERATED">Generate barcode (TLY-000000123)</SelectItem>
              <SelectItem value="CUSTOMER_PROVIDED">Enter custom barcode</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {barcodeMode === "CUSTOMER_PROVIDED" && (
          <div className="space-y-2">
            <Label htmlFor="barcodeValue">Barcode Value</Label>
            <Input
              id="barcodeValue"
              value={formData.barcodeValue}
              onChange={(e) => setFormData({ ...formData, barcodeValue: e.target.value })}
              disabled={loading}
              placeholder="Enter barcode"
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="unitCost">Unit Cost</Label>
          <Input
            id="unitCost"
            type="number"
            step="0.01"
            min="0"
            value={formData.unitCost}
            onChange={(e) => setFormData({ ...formData, unitCost: e.target.value })}
            disabled={loading}
            placeholder="0.00"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="locationId">Default Location</Label>
          <Select
            value={formData.locationId}
            onValueChange={(value) => setFormData({ ...formData, locationId: value })}
            disabled={loading}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">None</SelectItem>
              {locations.map((location) => (
                <SelectItem key={location.id} value={location.id}>
                  {location.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reorderPoint">Reorder Point</Label>
          <Input
            id="reorderPoint"
            type="number"
            min="0"
            value={formData.reorderPoint}
            onChange={(e) => setFormData({ ...formData, reorderPoint: e.target.value })}
            disabled={loading}
            placeholder="0"
          />
          <p className="text-xs text-muted-foreground">
            Alert when quantity falls below this number
          </p>
        </div>

        <div className="flex gap-4">
          <Button
            type="submit"
            className="bg-primary text-primary-foreground"
            disabled={loading}
          >
            {loading ? "Saving..." : item ? "Update Item" : "Create Item"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}
