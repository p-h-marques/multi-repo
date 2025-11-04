export interface IUser {
  id: number;
  name: string;
  email: string;
}

export async function getUsers(): Promise<IUser[]> {
  const request = await fetch('https://jsonplaceholder.typicode.com/users')
  const response = await request.json()

  return response
}

export async function getPosts(){
  const request = await fetch('https://jsonplaceholder.typicode.com/posts')
  const response = await request.json()

  return response
}
