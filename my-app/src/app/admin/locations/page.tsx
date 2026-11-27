'use client'

import { useEffect, useState } from "react"

import LocationsPanel from "@/components/auth/admin/locations/LocationsPanel"
import AdminOnly from "@/components/auth/AdminOnly"
import ServerErrorPage from "@/components/common/ServerErrorPage"
import { locationApi } from "@/lib/api/location/location"
import { Locations } from "@/types/location/location.types"

import styles from "./LocationsListPage.module.css"

const LocationsListPage = () => {
    const [loading, setLoading] = useState(true)
    const [locations, setLocations] = useState<Locations>([])
    const [empty, setEmpty] = useState(false)
    const [serverError, setServerError] = useState<{
        status: number
        message: string
    }>()

    useEffect(() => {
        const loadLocations = async () => {
            try {
                const res = await locationApi.getAllLocations()

                if (res.ok) {
                    setLocations(res.data.locations)
                    setEmpty(res.data.locations.length === 0)
                    return
                }

                setServerError({
                    status: res.status,
                    message: res.error
                })

            } catch {
                setServerError({
                    status: 0,
                    message: "No se pudo conectar con el servidor. Intentá nuevamente."
                })
            } finally {
                setLoading(false)
            }
        }

        loadLocations()
    }, [])

    if (loading) return <p>Cargando...</p>

    if (serverError) {
        return <ServerErrorPage message={serverError.message} />
    }

    return (
        <AdminOnly>
            <main className={styles.page}>
                <h1 className={styles.title}>
                    Listado de locaciones
                </h1>

                {!empty ? (
                    <LocationsPanel
                        locations={locations}
                        setLocations={setLocations}
                        setServerError={setServerError}
                        serverError={serverError}
                    />
                ) : (
                    <p className={styles.empty}>
                        No hay locaciones.
                    </p>
                )}
            </main>
        </AdminOnly>
    )
}

export default LocationsListPage