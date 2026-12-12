// Témoignages fictifs — à remplacer par de vrais avis clients
const testimonials = [
  {
    quote:
      'La table est arrivée exactement comme dessinée, avec une finition que je n’ai jamais vue en magasin.',
    author: 'Afi A.',
    detail: 'Table à manger, Cotonou',
  },
  {
    quote:
      'Ils ont adapté la bibliothèque à notre mur en pente. Un travail précis et un vrai dialogue pendant la fabrication.',
    author: 'Koffi D.',
    detail: 'Bibliothèque sur mesure, Porto-Novo',
  },
  {
    quote:
      'Deux ans après, mon bureau n’a pas bougé d’un millimètre. Il vieillit bien, comme promis.',
    author: 'Nadia E.',
    detail: 'Bureau Atelier, Abomey-Calavi',
  },
]

export default function Testimonials() {
  return (
    <section className="max-w-content mx-auto px-gutter py-20" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="text-xl sm:text-2xl font-bold">
        Ce que disent nos clients
      </h2>
      <span aria-hidden="true" className="mt-3 mb-10 block h-1 w-14 rounded-full bg-blue" />
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {testimonials.map(({ quote, author, detail }) => (
          <li key={author}>
            <figure>
              <blockquote className="font-display italic text-lg text-navy leading-snug">
                « {quote} »
              </blockquote>
              <figcaption className="mt-4 font-sans text-sm">
                <span className="font-medium text-navy">{author}</span>
                <span className="block text-slate/80">{detail}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
