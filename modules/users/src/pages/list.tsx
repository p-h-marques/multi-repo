export interface UserListProps {
  title?: string
}

export default function UsersListPage({ title = 'Users List' }: UserListProps) {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">{title}</h1>
      <div className="rounded-lg shadow p-6">
        <p>
          This is the users list page exported from @serrapoc/users module.
        </p>
        <div className="mt-4">
          <p>
            You can fetch and display users here using the @serrapoc/api-client package.
          </p>
        </div>
      </div>
    </div>
  )
}
