"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Activity {
  id: string
  entityType: string
  action: string
  entityId: string | null
  metadata: any
  createdAt: Date
  user: {
    email: string
    name: string | null
  }
}

interface ActivityTableProps {
  activities: Activity[]
}

export function ActivityTable({ activities }: ActivityTableProps) {
  return (
    <div className="border border-border bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Timestamp</TableHead>
            <TableHead>Entity Type</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Details</TableHead>
            <TableHead>User</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {activities.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground">
                No activity recorded
              </TableCell>
            </TableRow>
          ) : (
            activities.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {new Date(activity.createdAt).toLocaleString()}
                </TableCell>
                <TableCell className="font-medium">{activity.entityType}</TableCell>
                <TableCell>{activity.action}</TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {activity.metadata ? JSON.stringify(activity.metadata).substring(0, 50) + "..." : "-"}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {activity.user.name || activity.user.email}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
