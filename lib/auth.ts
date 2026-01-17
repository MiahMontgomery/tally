import { createClient } from './supabase/server'
import { prisma } from './prisma'

export async function getSession() {
  const supabase = await createClient()
  
  if (!supabase) {
    return null
  }

  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return null
  }

  // Get user from our database
  const dbUser = await prisma.user.findUnique({
    where: { email: user.email! },
    include: { organization: true },
  })

  if (!dbUser) {
    return null
  }

  return {
    user: {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      role: dbUser.role,
      organizationId: dbUser.organizationId,
      organization: dbUser.organization,
    },
  }
}

export async function requireAuth() {
  const session = await getSession()
  if (!session) {
    throw new Error('Unauthorized')
  }
  return session
}
