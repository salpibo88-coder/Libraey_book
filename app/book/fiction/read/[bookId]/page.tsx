import FictionRead from '@/app/components/Categories&genres/Book/PageBook/Fictionread'
import BottomNav from '@/app/components/ui/BottomNav'

interface Props {
  params: Promise<{ bookId: string }>
}

export default async function Page({ params }: Props) {
  const { bookId } = await params
  return (
    <div className="pb-28 xl:pb-0 xl:pt-16">
      <BottomNav />
      <FictionRead bookId={bookId} />
    </div>
  )
}
