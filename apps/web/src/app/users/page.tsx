'use client'

import { UsersListPage } from '@serrapoc/users'
import Link from 'next/link'

export default function Page() {
  return <div>
    <UsersListPage title="Olá mundo!" />
    <p className="border border-green-500 p-8 text-3xl">
      <Link href="/">Ir para página inicial</Link>
    </p>
  </div>
}
