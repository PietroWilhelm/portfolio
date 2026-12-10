export const Footer = () => {
  const ano = new Date().getFullYear()

  return (
    <footer className="border-t border-texto-suave/20 bg-superficie">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 p-6 sm:flex-row">
        <p className="text-sm text-texto-suave">
          © {ano} Portifólio. Todos direitos reservados.
        </p>

        <nav aria-label="Redes sociais" className="flex gap-4 text-sm">
          <a
            href="https://github.com/PietroWilhelm"
            target="_blank"
            rel="noopener noreferrer"
            className="text-acento-texto hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/pietrowilhelm/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-acento-texto hover:underline"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  )
}