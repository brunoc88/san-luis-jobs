import handleResponse from "@/lib/handleResponse"

let url = '/api/users'

type JobQueryParams = {
    page: number
    search?: string
    sort?: 'recent' | 'alphabetical'
}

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

    getAccounts: async (page?: number, search?: string) => {
        const params = new URLSearchParams()

        params.set('page', String(page ?? 1))

        if (search?.trim()) {
            params.set('search', search.trim())
        }

        const res = await fetch(`${url}?${params.toString()}`, {
            method: 'GET',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    toggleRole: async (id: number) => {
        const res = await fetch(`${url}/${id}/give-role`, {
            method: 'PATCH',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    activateAccount: async (id: number) => {
        const res = await fetch(`${url}/${id}/activate`, {
            method: 'PATCH',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    getSuspendedAccounts: async (page?: number, search?: string) => {
        const params = new URLSearchParams()

        params.set('page', String(page ?? 1))

        if (search?.trim()) {
            params.set('search', search.trim())
        }

        const res = await fetch(`${url}/suspended?${params.toString()}`, {
            method: 'GET',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    activateSuspendedAccount: async (id: number) => {
        const res = await fetch(`${url}/${id}/suspended`, {
            method: 'PATCH',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    getAudit: async (id: number) => {
        const res = await fetch(`${url}/${id}/suspension-audit`, {
            method: 'GET',
            credentials: 'include'
        })

        return await handleResponse(res)
    },

    getUserInfo: async (username: string) => {
        const res = await fetch(`${url}/username/${username}`, {
            method: 'GET',
            credentials: 'include'
        })

        return handleResponse(res)
    },

    getUserJobs: async (username: string, params: JobQueryParams) => {
        const query = new URLSearchParams({
            page: String(params.page),
            search: params.search ?? '',
            sort: params.sort ?? 'recent'
        })

        const res = await fetch(
            `${url}/username/${username}/jobs?${query}`,
            {
                method: 'GET',
                credentials: 'include'
            }
        )

        return handleResponse(res)
    },

    getUserSavedJobs: async (username: string, params: JobQueryParams) => {
        const query = new URLSearchParams({
            page: String(params.page),
            search: params.search ?? '',
            sort: params.sort ?? 'recent'
        })

        const res = await fetch(
            `${url}/username/${username}/saved-jobs?${query}`,
            {
                method: 'GET',
                credentials: 'include'
            }
        )

        return handleResponse(res)
    },

    changeUsername: async (data: { username: string }) => {
        const res = await fetch(`${url}/me/username`, {
            method: 'PATCH',
            body: JSON.stringify(data),
            credentials: 'include'
        })
        return handleResponse(res)
    },

    changePassword: async (data: { currentPassword: string, password: string, password2: string }) => {
        const res = await fetch(`${url}/me/password`, {
            method: 'PATCH',
            body: JSON.stringify(data),
            credentials: 'include'
        })
        return handleResponse(res)
    },

    changePrivacy: async () => {
        const res = await fetch(`${url}/me/privacy`, {
            method: 'PATCH',
            credentials: 'include'
        })

        return handleResponse(res)
    },

    changeEmail: async (data: { email: string }) => {
        const res = await fetch(`${url}/me/email`, {
            method: 'PATCH',
            body: JSON.stringify(data),
            credentials: 'include'
        })

        return handleResponse(res)
    },

    confirmNewEmail: async (token: string | null) => {
        const res = await fetch(`${url}/me/email/verify?token=${token}`, {
            method: 'GET'
        })

        return handleResponse(res)
    },

    uploadCv: async (formdata: FormData) => {
        const res = await fetch(`${url}/me/upload/cv`, {
            method:'PATCH',
            body: formdata,
            credentials:'include'
        })
        return handleResponse(res)
    },

    uploadProfilePic: async (formdata: FormData) => {
        const res = await fetch(`${url}/me/upload/picProfile`, {
            method:'PATCH',
            body: formdata,
            credentials:'include'
        })
        return handleResponse(res)
    },

    deactivateMyAccount: async (data: { password: string }) => {
        const res = await fetch(`${url}/me/deactivate`, {
            method: 'PATCH',
            body: JSON.stringify(data),
            credentials: 'include'
        })

        return handleResponse(res)
    },

    checkSession: async () => {
        const res = await fetch(`${url}/me/session`,{
            method:'GET'
        })
        return handleResponse(res)
    },

    updateDescription: async (data:{description:string}) => {
        const res = await fetch(`${url}/me/bio`, {
            method: 'PATCH',
            body: JSON.stringify(data)
        })

        return handleResponse(res)
    },

    deactivateMyAccount2: async () => {
        const res = await fetch(`${url}/me/deactivate2`, {
            method: 'PATCH'
        })

        return handleResponse(res)
    },
}