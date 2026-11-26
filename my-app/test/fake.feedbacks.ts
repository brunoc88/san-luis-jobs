import { prisma } from "@/lib/prisma"
import { getUsers } from "./fake.user"

export const loadFeedbacks = async () => {
    const users = await getUsers()

    await prisma.feedback.createMany({
        data: [
            // Usuario 0
            {
                userId: users[0].id,
                opinion: "La plataforma es sencilla de utilizar."
            },
            {
                userId: users[0].id,
                opinion: "Me gustaria un tema de color oscuro para la app en su proxima actualizacion."
            },
            {
                userId: users[0].id,
                opinion: "Estaria bueno poder guardar ofertas para revisarlas mas tarde."
            },

            // Usuario 1
            {
                userId: users[1].id,
                opinion: "Genial, una plataforma para buscar empleo en San Luis."
            },
            {
                userId: users[1].id,
                opinion: "Me gusta que las postulaciones se puedan realizar directamente desde la plataforma."
            },

            // Usuario 2
            {
                userId: users[2].id,
                opinion: "Estaria bueno que tuviera una seccion de comentarios."
            },
            {
                userId: users[2].id,
                opinion: "Podrian agregar filtros por tipo de jornada laboral."
            },

            // Usuario 3
            {
                userId: users[3].id,
                opinion: "Es facil de usar, nada de links externos para postularse."
            },
            {
                userId: users[3].id,
                opinion: "Me gustaria recibir notificaciones cuando aparezcan nuevas ofertas."
            },

            // Usuario 4
            {
                userId: users[4].id,
                opinion: "Muy buena iniciativa, hacia falta algo asi para San Luis."
            },
            {
                userId: users[4].id,
                opinion: "La informacion de las ofertas esta bien organizada."
            },

            // Usuario 5
            {
                userId: users[5].id,
                opinion: "Estaria bueno poder filtrar las ofertas por localidad."
            },
            {
                userId: users[5].id,
                opinion: "La plataforma tiene mucho potencial para quienes buscan su primer empleo."
            },

            // Usuario 6
            {
                userId: users[6].id,
                opinion: "Me parece una buena alternativa a buscar trabajo en grupos de Facebook."
            },
            {
                userId: users[6].id,
                opinion: "Podrian agregar una opcion para compartir las ofertas."
            },

            // Usuario 7
            {
                userId: users[7].id,
                opinion: "El proceso para postularse es bastante directo."
            },
            {
                userId: users[7].id,
                opinion: "Me gustaria que se mostrara la fecha de publicacion de cada oferta."
            },

            // Usuario 8
            {
                userId: users[8].id,
                opinion: "Es importante que existan plataformas enfocadas en el empleo local."
            },
            {
                userId: users[8].id,
                opinion: "Estaria bueno poder actualizar el CV desde el perfil."
            },

            // Usuario 9
            {
                userId: users[9].id,
                opinion: "La interfaz es clara y no tiene opciones innecesarias."
            },
            {
                userId: users[9].id,
                opinion: "Me gustaria tener mas categorias para encontrar ofertas de distintos rubros."
            },

            // Usuario 10
            {
                userId: users[10].id,
                opinion: "Buena propuesta, especialmente para conectar empresas y trabajadores de la provincia."
            },
            {
                userId: users[10].id,
                opinion: "Seria util poder consultar el estado de mis postulaciones."
            },

            // Usuario 11
            {
                userId: users[11].id,
                opinion: "Me gusta que no sea necesario salir de la pagina para enviar el CV."
            },
            {
                userId: users[11].id,
                opinion: "Podrian incorporar mas localidades a medida que crezca la plataforma."
            },

            // Feedbacks adicionales
            {
                userId: users[2].id,
                opinion: "La busqueda funciona bien, aunque me gustaria tener mas opciones para ordenar los resultados."
            },
            {
                userId: users[5].id,
                opinion: "Espero que se sumen mas empresas de Villa Mercedes."
            },
            {
                userId: users[8].id,
                opinion: "Me parece interesante que el proyecto este enfocado inicialmente en San Luis."
            },
            {
                userId: users[10].id,
                opinion: "Una buena herramienta para centralizar las oportunidades laborales de la provincia."
            }
        ]
    })
}