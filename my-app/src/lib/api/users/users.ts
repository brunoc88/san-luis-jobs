import handleResponse from "@/lib/handleResponse"

let url = '/api/users'


export const usersApi = {
    registerUser: async (formData: FormData) => {
        const res = await fetch(url, {
            method: 'POST',
            body: formData,
        })

        return await handleResponse(res)
    },

    ConfirmAccount: async (token: string | null) => {
        const res = await fetch(`${url}/confirm?token=${token}`, {
            method: 'GET'
        })

        return await handleResponse(res)
    },

    getAccounts: async () => {
        const res = await fetch(url, {
            method: 'GET',
            credentials:'include'
        })

        return await handleResponse(res)
    }

}