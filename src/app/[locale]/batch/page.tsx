import { redirect } from 'next/navigation'
import { getLocalePath } from '@/lib/seo'

interface Props {
  params: { locale: string }
}

export default function BatchPageRedirect({ params }: Props) {
  redirect(getLocalePath('/batch-black-and-white-converter/', params.locale))
}
