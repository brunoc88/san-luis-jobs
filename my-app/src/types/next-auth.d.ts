import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      role?: string | null
      visibility: boolean
      pic: string
    }
  }

  interface User {
    id: string
    name?: string | null
    email?: string | null
    role: string | null
    visibility: boolean
    pic: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    email?: string | null
    role?: string | null
    visibility: boolean
    pic: string
  }
}
