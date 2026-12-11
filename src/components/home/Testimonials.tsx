// Témoignages fictifs — à remplacer par de vrais avis clients
const testimonials = [
  {
    quote:
      'La table est arrivée exactement comme dessinée, avec une finition que je n’ai jamais vue en magasin.',
    author: 'Salma B.',
    detail: 'Table à manger, Casablanca',
  },
  {
    quote:
      'Ils ont adapté la bibliothèque à notre mur en pente. Un travail précis et un vrai dialogue pendant la fabrication.',
    author: 'Karim A.',
    detail: 'Bibliothèque sur mesure, Rabat',
  },
  {
    quote:
      'Deux ans après, mon bureau n’a pas bougé d’un millimètre. Il vieillit bien, comme promis.',
    author: 'Nadia E.',
    detail: 'Bureau Atelier, Marrakech',
  },
]

export default function Testimonials() {
  return (
    <section className="max-w-content mx-auto px-gutter py-20" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="text-xl sm:text-2xl font-bold mb-10">
        Ce que disent nos clients
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {testimonials.map(({ quote, author, detail }) => (
          <li key={author}>
            <figure>
              <blockquote className="font-display italic text-lg text-walnut leading-snug">
                « {quote} »
              </blockquote>
              <figcaption className="mt-4 font-sans text-sm">
                <span className="font-medium text-walnut">{author}</span>
                <span className="block text-iron/70">{detail}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
