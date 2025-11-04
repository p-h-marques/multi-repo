import { TypographyH1, TypographyH4 } from "@serrabits/design-system"

export interface UserListProps {
  title?: string
}

export default function UsersListPage({ title = 'Users List' }: UserListProps) {
  return (
    <div className="border border-pink-500 p-8">
      <TypographyH1 className="text-left">{title}</TypographyH1>

      <TypographyH4 className="text-red-500">Lista de usuários</TypographyH4>
    </div>
  )
}
