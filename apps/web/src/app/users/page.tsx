'use client'

import { UsersListPage } from '@serrapoc/users'
import Link from 'next/link'
import translations from '@serrapoc/translations'

export default function Page() {
  return <div>
    <UsersListPage title="Olá mundo!" />
    <p className="border border-green-500 p-8 text-3xl">
      <Link href="/">{translations.goToMain}</Link>
    </p>
  </div>
}
