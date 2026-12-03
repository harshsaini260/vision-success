import Portal from '@/components/portal/Portal'

/* ─── /portal — parents and students sign in with their app login (components/portal/Portal.js) ─── */
export const metadata = {
  title: 'Parent & Student Portal',
  description: 'Parents and students of Vision Success, Una: see the minute your child walks in and out, the last month of classes, fees and the Vision Pass.',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <Portal />
}
