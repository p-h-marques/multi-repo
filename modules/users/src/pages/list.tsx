import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TypographyH1,
  TypographyH4,
  TypographyP,
  Button,
} from "@serrabits/design-system";
import { getUsers } from "@serrapoc/api-client";
import translations from "@serrapoc/translations";

export interface UserListProps {
  title?: string;
}

function UsersListPage({ title = "Users List" }: UserListProps) {
  const { isPending, data, refetch, isRefetching } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  return (
    <div className="border border-pink-500 p-8">
      <TypographyH1 className="text-left">{title}</TypographyH1>

      <TypographyH4 className="text-red-500">{translations.usersList}</TypographyH4>

      <TypographyP>{translations.from}</TypographyP>

      <div className="mb-4">
        <Button
          onClick={() => refetch()}
          disabled={isPending || isRefetching}
        >
          {isRefetching ? "Recarregando..." : "Recarregar"}
        </Button>
      </div>

      <div>
        {isPending || isRefetching || !data ? (
          <p>loading</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Email</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data.map(user => (
                <TableRow key={user.id}>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}

const queryClient = new QueryClient();

export default function Wrapper(props: UserListProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <UsersListPage title={props.title} />
    </QueryClientProvider>
  );
}
