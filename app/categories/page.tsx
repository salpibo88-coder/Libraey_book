import Categories from '@/app/components/Categories&genres/Categories'
import BottomNav from '@/app/components/ui/BottomNav'

export default function Page() {
  return (
    <div className="pb-28 xl:pb-0 xl:pt-16">
      <BottomNav />
      <Categories />
    </div>
  )
}
