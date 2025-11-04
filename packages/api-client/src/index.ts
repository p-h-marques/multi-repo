export interface IUser {
  id: number;
  name: string;
  email: string;
}

export async function getUsers(): Promise<IUser[]> {
  const req = await fetch('https://jsonplaceholder.typicode.com/users')
  const response: IUser[] = await req.json()

  return response
}

export async function getPosts(){
  const req = await fetch('https://jsonplaceholder.typicode.com/posts')
  const response = await req.json()

  return response
}
