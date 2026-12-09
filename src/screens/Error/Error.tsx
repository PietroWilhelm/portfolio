import { Link } from "react-router-dom"

export const Error = () => {
    return (
        <div className="bg-red-600 flex flex-col items-center justify-center h-screen">
            <h1 className="text-2xl font-bold text-white">Erro 404</h1>
            <p className="text-lg text-white">Página não encontrada</p>
            <Link to="/" className="mt-4 text-white font-semibold">
                Voltar para a página inicial
            </Link>
        </div>
    )
}