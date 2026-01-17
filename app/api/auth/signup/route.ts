import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, email, name, organizationName } = body

    if (!userId || !email || !organizationName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Create organization
    const organization = await prisma.organization.create({
      data: {
        name: organizationName,
      },
    })

    // Create user
    const user = await prisma.user.create({
      data: {
        id: userId,
        email,
        name: name || null,
        role: "admin",
        organizationId: organization.id,
      },
    })

    // Create default settings
    await prisma.organizationSettings.create({
      data: {
        organizationId: organization.id,
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        organizationId: organization.id,
        userId: user.id,
        entityType: "SETTINGS",
        action: "ORGANIZATION_CREATED",
        metadata: {
          organizationName,
        },
      },
    })

    return NextResponse.json({ success: true, organizationId: organization.id })
  } catch (error: any) {
    console.error("Error in signup:", error)
    return NextResponse.json(
      { error: error.message || "Failed to create account" },
      { status: 500 }
    )
  }
}
