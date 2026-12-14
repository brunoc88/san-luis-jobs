'use client'

import NavBar from "@/components/common/NavBar"
import { SessionProvider } from "next-auth/react"
import { SessionSync } from "./SessionSync"

type ProvidersProps = {
    children: React.ReactNode
}

const Providers = ({ children }: ProvidersProps) => {
    return (
        <SessionProvider>
            <SessionSync />
            <NavBar>
                {children}
            </NavBar>
        </SessionProvider>
    )
}

export default Providers