import handleResponse from "@/lib/handleResponse"

const url = '/api/feedback'

export const feedbackApi = {
    getAllFeedbacks: async (page?: number) => {
        if (!page) page = 1
        const res = await fetch(`${url}?page=${page}`, {
            method: 'GET',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    getFeedbackById: async (id: number) => {
        
        const res = await fetch(`${url}/${id}`, {
            method: 'GET',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    delete: async (id: number) => {
        const res = await fetch(`${url}/${id}`, {
            method: 'DELETE',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    sendFeedback: async (data:{opinion:string}) =>{
        const res = await fetch(`${url}`,{
            method:'POST',
            body:JSON.stringify(data)
        })
        return await handleResponse(res)
    }
}