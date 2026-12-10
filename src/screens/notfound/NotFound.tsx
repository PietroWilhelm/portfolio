import { Link } from 'react-router-dom'

export const NotFound = () => {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="text-acento-texto">404</p>
      <h1 className="mt-2 text-4xl">Arquivo não encontrado</h1>
      <p className="mt-4 text-texto-suave">
        A página que você procura não existe ou foi movida.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded bg-acento px-5 py-2 text-white hover:opacity-90"
      >
        Voltar ao início
      </Link>
    </section>
  )
}