
import LoginSchema from "@/lib/schemas/auth/login.schema"
import NextAuth, { type AuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import { authorizeUser } from "@/app/api/auth/credentials-authorize"
import { prisma } from "@/lib/prisma"
import { getClientIp } from "@/lib/rate-limit/getClientIp"
import { rateLimiter } from "@/lib/rate-limit/rateLimiter"
import { rateLimitConfig } from "@/lib/rate-limit/rateLimitConfig"

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        user: { label: "Email o usuario", type: "text" },
        password: { label: "Password", type: "password" }
      },

      async authorize(credentials, req) {
        const clientIp = getClientIp(req?.headers)

        if (!clientIp) {
          return null
        }

        const allowed = rateLimiter(
          clientIp,
          rateLimitConfig.login.ip.limit,
          rateLimitConfig.login.ip.windowMs
        )

        if (!allowed) {
          throw new Error("RATE_LIMIT")
        }

        if (!credentials) return null

        const parsed = await LoginSchema.safeParseAsync(credentials)

        if (!parsed.success) return null

        const user = await authorizeUser(parsed.data)

        if (!user) return null

        return {
          id: String(user.id),
          email: user.email,
          name: user.username,
          role: user.role,
          visibility: user.visibility,
          pic: user.pic
        }
      }
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    })
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const dbUser = await prisma.user.findUnique({
          where: { email: user.email! },
          select: { isActive: true }
        })

        if (dbUser && !dbUser.isActive) {
          return false
        }
      }

      return true
    },

    async jwt({ token, user, account, trigger, session }) {
      if (user) {
        if (account?.provider === "credentials") {
          token.id = user.id
          token.email = user.email
          token.name = user.name
          token.role = user.role
          token.visibility = user.visibility
          token.pic = user.pic
        }

        if (account?.provider === "google") {
          let dbUser = await prisma.user.findUnique({
            where: { email: user.email! }
          })

          if (!dbUser) {
            const baseUsername = (user.name || user.email!.split("@")[0])
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/\s+/g, "")
              .toLowerCase()

            let username = baseUsername
            let counter = 1

            while (await prisma.user.findUnique({
              where: { username }
            })) {
              username = `${baseUsername}${counter}`
              counter++
            }

            dbUser = await prisma.user.create({
              data: {
                email: user.email!,
                username,
                password: "",
                role: "common",
                isActive: true,
                pic: "/default-avatar.png"
              }
            })
          }

          token.id = String(dbUser.id)
          token.email = dbUser.email
          token.name = dbUser.username
          token.role = dbUser.role
          token.visibility = dbUser.visibility
          token.pic = dbUser.pic
        }

        // Método de autenticación
        if (
          account?.provider === "credentials" ||
          account?.provider === "google"
        ) {
          token.authMethod = account.provider
        }
      }

      if (trigger === "update") {
        const userId = Number(token.id)

        if (!Number.isInteger(userId)) return token

        const dbUser = await prisma.user.findUnique({
          where: { id: userId },
          select: {
            username: true,
            email: true,
            visibility: true,
            pic: true,
            role: true,
            isActive: true,
            isSuspended: true
          }
        })

        if (!dbUser) return token

        token.name = dbUser.username
        token.email = dbUser.email
        token.visibility = dbUser.visibility
        token.pic = dbUser.pic
        token.role = dbUser.role
      }

      return token
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id
        session.user.email = token.email
        session.user.name = token.name
        session.user.role = token.role
        session.user.visibility = token.visibility
        session.user.pic = token.pic
        session.user.authMethod = token.authMethod
      }

      return session
    }
  }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
