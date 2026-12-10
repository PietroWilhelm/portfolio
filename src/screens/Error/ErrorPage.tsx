import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom'

export const ErrorPage = () => {
  const error = useRouteError()

  const detalhe = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Algo deu errado.'

  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-4xl">Ocorreu um erro</h1>
      <p className="mt-4 text-texto-suave">{detalhe}</p>
      <Link to="/" className="mt-8 inline-block text-acento-texto hover:underline">
        Voltar ao início
      </Link>
    </section>
  )
}