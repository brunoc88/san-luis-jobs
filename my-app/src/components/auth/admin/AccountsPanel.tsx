import { Account } from "@/types/user/user.info.type"
import { useSession } from "next-auth/react"

type AccountPanelProps = {
    accounts: Account[] | undefined
    hasNextPage: boolean
}
const UserRoles = {
    'common': 'Comun',
    'admin': 'Administrador',
    'superAdmin': 'Super Administrador'
}
const AccountsPanel = ({ accounts, hasNextPage }: AccountPanelProps) => {
    const { data } = useSession()

    return (
        <div>
            <div>
                <input
                    type="text"
                    placeholder="Ingrese nombre de usuario o email"
                />
            </div>
            <div>
                <table>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Email</th>
                            <th>Usuario</th>
                            <th>Estado</th>
                            <th>Rol</th>
                            <th>Accion</th>
                        </tr>
                    </thead>
                    <tbody>
                        {accounts?.map(a => (
                            <tr key={a.id}>
                                <td>{a.id}</td>
                                <td>{a.email}</td>
                                <td>{a.username}</td>
                                <td>{a.isActive ? 'Activa' : 'Inactiva'}</td>
                                <td>{UserRoles[a.role]}</td>
                                <div>
                                    <td>
                                        {data?.user.role === 'superAdmin' && a.role !== 'superAdmin' && (
                                            a.role === 'admin' ? (
                                                <button>Quitar rol</button>
                                            ) : (
                                                <button>Dar rol</button>
                                            )
                                        )}
                                        {!a.isActive && a.role !== 'superAdmin' && (
                                            <button>Activar cuenta</button>
                                        )}
                                    </td>
                                </div>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AccountsPanel