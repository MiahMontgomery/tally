"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface PlannedInbound {
  id: string
  counterparty: string
  reference: string | null
  expectedDate: Date | null
  status: string
  note: string | null
}

interface Movement {
  id: string
  quantity: number
  counterparty: string | null
  reference: string | null
  createdAt: Date
  item: { name: string }
  createdByUser: { name: string | null; email: string }
}

interface InboundTableProps {
  planned: PlannedInbound[]
  recent: Movement[]
}

export function InboundTable({ planned, recent }: InboundTableProps) {
  return (
    <Tabs defaultValue="planned" className="border border-border bg-white">
      <TabsList className="border-b border-border">
        <TabsTrigger value="planned">Planned ({planned.length})</TabsTrigger>
        <TabsTrigger value="recent">Recent ({recent.length})</TabsTrigger>
      </TabsList>
      <TabsContent value="planned" className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Counterparty</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead>Expected Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {planned.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground">
                  No planned inbound
                </TableCell>
              </TableRow>
            ) : (
              planned.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell className="font-medium">{plan.counterparty}</TableCell>
                  <TableCell>{plan.reference || "-"}</TableCell>
                  <TableCell>
                    {plan.expectedDate
                      ? new Date(plan.expectedDate).toLocaleDateString()
                      : "-"}
                  </TableCell>
                  <TableCell>{plan.status}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TabsContent>
      <TabsContent value="recent" className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Counterparty</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>User</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recent.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No recent inbound
                </TableCell>
              </TableRow>
            ) : (
              recent.map((movement) => (
                <TableRow key={movement.id}>
                  <TableCell className="font-medium">{movement.item.name}</TableCell>
                  <TableCell>{movement.quantity}</TableCell>
                  <TableCell>{movement.counterparty || "-"}</TableCell>
                  <TableCell>{movement.reference || "-"}</TableCell>
                  <TableCell>
                    {new Date(movement.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {movement.createdByUser.name || movement.createdByUser.email}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TabsContent>
    </Tabs>
  )
}
