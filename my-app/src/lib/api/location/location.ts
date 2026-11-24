import handleResponse from "@/lib/handleResponse"

let url = '/api/location'

export const locationApi = {
    getActiveLocation: async () => {
        const res = await fetch(`${url}/active`, {
            method: 'GET'
        })
        return await handleResponse(res)
    },

    getAllLocations: async () => {
        const res = await fetch(url, {
            method: 'GET',
            credentials:'include'
        })
        return await handleResponse(res)
    },

    createLocation: async (data:{name:string}) => {
        const res = await fetch(url, {
            method:'POST',
            body:JSON.stringify(data),
            credentials:'include'
        })
        return await handleResponse(res)
    },   

    toggeLocation: async (id:number) => {
        const res = await fetch(`${url}/${id}/toggle`, {
            method:'PATCH',
            credentials:'include'
        })
        return await handleResponse(res)
    },
    
    updateLocation: async (data:{name:string}, id:number|null) => {
        const res = await fetch(`${url}/${id}`, {
            method:'PATCH',
            body:JSON.stringify(data),
            credentials:'include'
        })
        return await handleResponse(res)
    }
}