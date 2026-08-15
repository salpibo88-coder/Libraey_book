import Home from '@/app/components/Home/Home'
import Headerpage from '@/app/components/Home/Headerpage'
import Tell from '@/app/components/Home/Tell'
import Top from '@/app/components/Home/Top'

export default function Page() {
  return (
    <div>
      <Top />
      <Headerpage />
      <Tell />
      <Home />
    </div>
  )
}
