"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Item {
  id: string
  name: string
  category: string | null
  barcodeValue: string | null
  unitCost: number | null
  location: { name: string } | null
  _count: {
    lots: number
    movements: number
  }
}

interface ItemsTableProps {
  items: Item[]
}

export function ItemsTable({ items: initialItems }: ItemsTableProps) {
  const [items] = useState(initialItems)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.barcodeValue?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="border border-border bg-white">
      <div className="border-b border-border p-4">
        <Input
          placeholder="Search items, categories, or barcodes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Barcode</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Unit Cost</TableHead>
            <TableHead>Lots</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredItems.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground">
                No items found
              </TableCell>
            </TableRow>
          ) : (
            filteredItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category || "-"}</TableCell>
                <TableCell>
                  {item.barcodeValue ? (
                    <Badge variant="outline" className="font-mono">
                      {item.barcodeValue}
                    </Badge>
                  ) : (
                    "-"
                  )}
                </TableCell>
                <TableCell>{item.location?.name || "-"}</TableCell>
                <TableCell>
                  {item.unitCost ? `$${item.unitCost.toFixed(2)}` : "-"}
                </TableCell>
                <TableCell>{item._count.lots}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/app/items/${item.id}`}>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </Link>
                    {item.barcodeValue && (
                      <Link href={`/app/items/${item.id}/label`}>
                        <Button variant="ghost" size="sm">
                          Print Label
                        </Button>
                      </Link>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
