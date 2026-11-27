'use client'

import { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import z from "zod"

import { locationApi } from "@/lib/api/location/location"
import locationInputSchema from "@/lib/schemas/location/location.schema"
import { Locations } from "@/types/location/location.types"

import styles from "./LocationsPanel.module.css"

type LocationsPanelProps = {
    locations: Locations
    setLocations: React.Dispatch<React.SetStateAction<Locations>>
    setServerError: React.Dispatch<
        React.SetStateAction<{ status: number; message: string } | undefined>
    >
    serverError: { status: number; message: string } | undefined
}

type LocationInput = z.input<typeof locationInputSchema>

type Notice = {
    type: "success" | "duplicate" | "toggle"
    message: string
}

const ITEMS_PER_PAGE = 5
const NOTICE_DURATION = 3000

const EMPTY_FORM: LocationInput = { name: "" }

const CONNECTION_ERROR = {
    status: 0,
    message: "No se pudo conectar con el servidor. Intentá nuevamente."
}

const LocationsPanel = ({
    locations,
    setLocations,
    setServerError
}: LocationsPanelProps) => {

    const [notice, setNotice] = useState<Notice>()
    const [search, setSearch] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [editingLocationId, setEditingLocationId] = useState<number | null>(null)

    const {
        control,
        handleSubmit,
        reset,
        clearErrors,
        formState: { errors }
    } = useForm<LocationInput>({
        resolver: zodResolver(locationInputSchema),
        defaultValues: EMPTY_FORM
    })

    // OCULTAR EL MENSAJE DESPUÉS DE UN TIEMPO
    useEffect(() => {
        if (!notice) return

        const timer = setTimeout(
            () => setNotice(undefined),
            NOTICE_DURATION
        )

        return () => clearTimeout(timer)
    }, [notice])

    // LISTA FILTRADA
    const filtered = locations.filter(location =>
        location.name
            .trim()
            .toLowerCase()
            .includes(search.trim().toLowerCase())
    )

    // PAGINACIÓN
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE

    const paginatedLocations = filtered.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    )

    // MANTENER LA PÁGINA DENTRO DEL RANGO DISPONIBLE
    useEffect(() => {
        if (totalPages === 0) {
            setCurrentPage(1)
            return
        }

        if (currentPage > totalPages) {
            setCurrentPage(totalPages)
        }
    }, [currentPage, totalPages])

    // BUSCAR LOCACIÓN
    const handleSearch = (value: string) => {
        setSearch(value)
        setCurrentPage(1)
    }

    // CREAR LOCACIÓN
    const handleCreateLocation = async (data: LocationInput) => {
        setNotice(undefined)

        try {
            const res = await locationApi.createLocation(data)

            if (!res.ok) {
                if (res.status === 409) {
                    setNotice({
                        type: "duplicate",
                        message: "Nombre duplicado."
                    })
                    return
                }

                setServerError({
                    status: res.status,
                    message: res.error
                })
                return
            }

            setLocations(prev => [...prev, res.data.location])

            setNotice({
                type: "success",
                message: "Locación creada correctamente."
            })

            reset(EMPTY_FORM)

        } catch {
            setServerError(CONNECTION_ERROR)
        }
    }

    // SELECCIONAR LOCACIÓN PARA EDITAR
    const handleEditLocation = (name: string, id: number) => {
        setNotice(undefined)
        setEditingLocationId(id)

        clearErrors()
        reset({ name })
    }

    // CANCELAR EDICIÓN
    const handleCancelEdit = () => {
        setNotice(undefined)
        setEditingLocationId(null)

        clearErrors()
        reset(EMPTY_FORM)
    }

    // ACTUALIZAR LOCACIÓN
    const handleUpdateLocation = async (
        id: number,
        data: LocationInput
    ) => {
        setNotice(undefined)

        try {
            const res = await locationApi.updateLocation(data, id)

            if (!res.ok) {
                if (res.status === 409) {
                    setNotice({
                        type: "duplicate",
                        message: "Nombre duplicado."
                    })
                    return
                }

                setServerError({
                    status: res.status,
                    message: res.error
                })
                return
            }

            setLocations(prev =>
                prev.map(location =>
                    location.id === id
                        ? { ...location, name: res.data.location.name }
                        : location
                )
            )

            setEditingLocationId(null)
            reset(EMPTY_FORM)

            setNotice({
                type: "success",
                message: "Locación actualizada correctamente."
            })

        } catch {
            setServerError(CONNECTION_ERROR)
        }
    }

    // DECIDIR ENTRE CREAR Y ACTUALIZAR
    const handleSubmitLocation = async (data: LocationInput) => {
        if (editingLocationId !== null) {
            await handleUpdateLocation(editingLocationId, data)
            return
        }

        await handleCreateLocation(data)
    }

    // ACTIVAR / DESACTIVAR LOCACIÓN
    const handleToggleLocation = async (id: number, state: boolean) => {
        setNotice(undefined)

        try {
            if (state) {
                const confirmed = window.confirm(
                    "¿Desea realmente desactivar esta locación?"
                )

                if (!confirmed) return
            }

            const res = await locationApi.toggeLocation(id)

            if (!res.ok) {
                if (res.status === 429) {
                    setNotice({
                        type: "toggle",
                        message: res.error
                    })
                    return
                }

                setServerError({
                    status: res.status,
                    message: res.error
                })
                return
            }

            setLocations(prev =>
                prev.map(location =>
                    location.id === id
                        ? { ...location, isActive: !location.isActive }
                        : location
                )
            )

        } catch {
            setServerError(CONNECTION_ERROR)
        }
    }

    return (
        <div className={styles.panel}>

            {/* MENSAJES */}
            {notice && (
                <div
                    className={styles.notice}
                    data-type={notice.type}
                    role="status"
                >
                    {notice.message}
                </div>
            )}

            {errors.name && (
                <div className={styles.error}>
                    {errors.name.message}
                </div>
            )}

            {/* FORMULARIO */}
            <div className={styles.formContainer}>
                <form onSubmit={handleSubmit(handleSubmitLocation)}>
                    <Controller
                        name="name"
                        control={control}
                        render={({ field }) => (
                            <input
                                type="text"
                                placeholder="Ingrese un nombre de locación"
                                {...field}
                                className={styles.input}
                            />
                        )}
                    />

                    <div className={styles.formActions}>
                        <button
                            type="submit"
                            className={styles.submitButton}
                        >
                            {editingLocationId === null
                                ? "Crear"
                                : "Guardar cambios"}
                        </button>

                        {editingLocationId !== null && (
                            <button
                                type="button"
                                className={styles.cancelButton}
                                onClick={handleCancelEdit}
                            >
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* BÚSQUEDA */}
            <div className={styles.searchContainer}>
                <input
                    type="text"
                    placeholder="Buscar locación..."
                    value={search}
                    onChange={e => handleSearch(e.target.value)}
                    className={styles.input}
                />
            </div>

            {/* TABLA */}
            <div className={styles.container}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {paginatedLocations.length > 0 ? (
                            paginatedLocations.map(location => (
                                <tr key={location.id}>
                                    <td>{location.id}</td>

                                    <td>{location.name}</td>

                                    <td>
                                        {location.isActive
                                            ? "Activa"
                                            : "Inactiva"}
                                    </td>

                                    <td>
                                        <div className={styles.actions}>
                                            <button
                                                type="button"
                                                className={styles.viewButton}
                                                onClick={() =>
                                                    editingLocationId === location.id
                                                        ? handleCancelEdit()
                                                        : handleEditLocation(
                                                            location.name,
                                                            location.id
                                                        )
                                                }
                                            >
                                                {editingLocationId === location.id
                                                    ? "Cancelar"
                                                    : "Editar"}
                                            </button>

                                            <button
                                                type="button"
                                                className={
                                                    location.isActive
                                                        ? styles.deleteButton
                                                        : styles.viewButton
                                                }
                                                onClick={() =>
                                                    handleToggleLocation(
                                                        location.id,
                                                        location.isActive
                                                    )
                                                }
                                            >
                                                {location.isActive
                                                    ? "Desactivar"
                                                    : "Activar"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4}>
                                    Sin resultados
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* PAGINACIÓN */}
                {totalPages > 1 && (
                    <div className={styles.pagination}>
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage(prev => prev - 1)
                            }
                        >
                            Anterior
                        </button>

                        <span>
                            Página {currentPage} de {totalPages}
                        </span>

                        <button
                            type="button"
                            disabled={currentPage === totalPages}
                            onClick={() =>
                                setCurrentPage(prev => prev + 1)
                            }
                        >
                            Siguiente
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default LocationsPanel