import { Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const location = useLocation()

  return (
    <div className="mx-auto min-h-dvh w-full max-w-[430px] bg-toss-bg-page">
      <main key={location.pathname} className="page-enter min-h-dvh pb-toss-6">
        <Outlet />
      </main>
    </div>
  )
}
