const materials = ['Teck', 'Acajou', 'Noyer africain', 'Iroko', 'Frêne', 'Chêne', 'Sipo']

const figures = [
  { value: '12 ans', label: "d'expérience en menuiserie" },
  { value: '200+', label: 'pièces fabriquées' },
  { value: '100 %', label: 'sur mesure' },
]

export default function Craftsmanship() {
  return (
    <section className="bg-frost" aria-labelledby="craft-title">
      <div className="max-w-content mx-auto px-gutter py-20 grid grid-cols-1 lg:grid-cols-2 gap-14">
        <div className="max-w-xl">
          <h2 id="craft-title" className="text-xl sm:text-2xl font-bold">
            Du bois choisi, pas du bois imposé
          </h2>
          <span aria-hidden="true" className="mt-3 block h-1 w-14 rounded-full bg-blue" />
          <div className="mt-6 space-y-4 text-slate leading-body">
            <p>
              Nous sélectionnons chaque planche à l&apos;atelier. Le sens du fil, les nœuds et les
              veines décident de la place de chaque pièce dans le meuble.
            </p>
            <p>
              Les assemblages sont traditionnels : tenons, mortaises et queues d&apos;aronde.
              Aucune de nos pièces ne dépend de la colle seule pour tenir.
            </p>
            <p>
              Les finitions à l&apos;huile et à la cire laissent le bois respirer, et se
              réparent d&apos;un simple coup de chiffon le jour où le meuble a vécu.
            </p>
          </div>

          <h3 className="font-sans text-base font-semibold mt-10">Essences travaillées</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {materials.map((m) => (
              <li key={m} className="px-3 py-1 text-xs bg-line/50 text-slate rounded">
                {m}
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8 content-center">
          {figures.map(({ value, label }) => (
            <div key={label} className="border-l-2 border-blue pl-5">
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-display text-2xl font-bold text-navy">{value}</span>
                <span className="block text-sm text-slate mt-1">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
