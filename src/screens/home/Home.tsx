import { GlyphBackground } from "../../components/animate-ui/backgrounds/glyph"


export const Home = () => {
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-fundo">
      <GlyphBackground
        className="absolute inset-0 text-acento-texto"
        shapeColor="#a8321f"
        fontSize={12}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-5xl text-texto">Pietro Wilhelm</h1>
        <p className="mt-4 text-texto-suave">Full-Stack Developer</p>
      </div>
    </section>
  )
}