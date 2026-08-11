import About from '@/app/components/About/About'
import BottomNav from '@/app/components/ui/BottomNav'

export default function Page() {
  return (
    <div className="pb-28 xl:pb-0 xl:pt-16">
      <BottomNav />
      <About />
    </div>
  )
}
