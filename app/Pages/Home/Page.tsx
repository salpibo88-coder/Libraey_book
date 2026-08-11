import Home from '@/app/components/Home/Home'
import Headerpage from '@/app/components/Home/Headerpage'
import Tell from '@/app/components/Home/Tell'
import BottomNav from '@/app/components/ui/BottomNav'

export default function Page() {
  return (
    <div className="pb-28 xl:pb-0 xl:pt-16">
      <BottomNav />
      <Headerpage />
      <Tell />
      <Home />
    </div>
  )
}
