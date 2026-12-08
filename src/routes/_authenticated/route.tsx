// Client-rendered app layout with optional login; payment pages still require it.
// Private server handlers retain their own requireAppAuth checks.
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { appDb as supabase } from "@/integrations/app-db/client";
import { AccessGate, PromoBanner } from '@/components/AccessGate'
import { requiresAccount } from '@/lib/guest-access'

export const Route = createFileRoute('/_authenticated')({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser()
    const user = error ? null : data.user
    if (!user && requiresAccount(location.pathname)) {
      throw redirect({ to: '/', search: { signIn: true } })
    }
    return { user }
  },
  component: AppLayout,
})

function AppLayout() {
  const { user } = Route.useRouteContext()
  if (!user) return <Outlet />
  return (
    <AccessGate>
      <PromoBanner />
      <Outlet />
    </AccessGate>
  )
}
