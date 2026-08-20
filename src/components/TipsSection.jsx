import AccordionItem from './AccordionItem';

const PILARES = [
  {
    title: 'Simplicidade e eficiência.',
    text: 'Treinos simples, com movimentos básicos e comprovados que trabalham grandes grupos musculares — sem complexidade nem excesso de máquinas.',
  },
  {
    title: 'Foco nos fundamentos.',
    text: 'Ênfase em supino, agachamento, levantamento terra, barra fixa e desenvolvimento de ombros — os compostos mais eficazes para força e massa.',
  },
  {
    title: 'Progressão de carga.',
    text: 'Aumentar gradualmente o peso levantado para continuar desafiando os músculos e promovendo adaptação.',
  },
  {
    title: 'Volume e frequência.',
    text: 'Alto volume de séries e frequência elevada de treino por grupo muscular ao longo da semana.',
  },
  {
    title: 'Disciplina e consistência.',
    text: 'O sucesso vem da repetição e dedicação contínua aos exercícios ao longo do tempo.',
  },
  {
    title: 'Minimização de tecnologia.',
    text: 'Prioridade para pesos livres, barras e halteres, com uso pontual de equipamentos modernos.',
  },
  {
    title: 'Base científica + experiência prática.',
    text: 'Métodos consolidados por princípios estabelecidos e por décadas de experiência real de treino.',
  },
];

const SUPLEMENTOS = [
  { label: 'Pré-treino', value: '1 dose' },
  { label: 'Glutamina', value: '+ 15g' },
  { label: 'Pós-treino imediato', value: '2 doses de creatina' },
  { label: 'BCAA drink', value: '2 doses' },
  { label: '30 min após o treino', value: '2 doses de whey' },
];

export default function TipsSection() {
  return (
    <div>
      <AccordionItem title="A essência oldschool" defaultOpen>
        <p className="mt-0">
          O treino "Old School" se apoia nos métodos tradicionais da musculação: exercícios básicos,
          movimentos compostos (agachamento, terra, supino, desenvolvimento) e pesos livres no lugar de
          máquinas modernas. A essência é intensidade, consistência e disciplina — foco em construir
          força e massa muscular de verdade.
        </p>
        <div className="border-l-[3px] border-gold px-3.5 py-2.5 my-2.5 text-gold italic text-[13.5px] bg-gold/5 rounded-r-lg">
          "O esforço sempre me abriu portas." O sucesso do dia pra noite não existe: ele leva anos para
          acontecer. Não desista — seu esforço só precisa estar à altura do tamanho do seu sonho.
        </div>
      </AccordionItem>

      <AccordionItem title="Os 7 pilares do método">
        <div className="space-y-3.5">
          {PILARES.map((p, i) => (
            <div key={p.title} className="flex gap-3">
              <div className="font-display text-[26px] text-goldDim w-[30px] shrink-0 leading-none">{i + 1}</div>
              <div>
                <b className="text-cream">{p.title}</b> {p.text}
              </div>
            </div>
          ))}
        </div>
      </AccordionItem>

      <AccordionItem title="Suplementação sugerida">
        <p className="mt-0">Protocolo de alto rendimento — antes de começar, garanta o básico:</p>
        <ul className="grid gap-2 mt-2 list-none p-0">
          {SUPLEMENTOS.map((s) => (
            <li
              key={s.label}
              className="flex justify-between gap-2.5 bg-panel2 border border-gold/10 rounded-lg px-3 py-2 text-[13px]"
            >
              <b className="text-gold font-semibold">{s.label}</b>
              <span className="text-muted text-right">{s.value}</span>
            </li>
          ))}
        </ul>
      </AccordionItem>

      <AccordionItem title="Antes de treinar">
        <p className="mt-0">
          É importante lembrar que o fisiculturismo exige comprometimento, dedicação e esforço real —
          não existe genética que substitua trabalho árduo e determinação constante. A ideia deste
          programa é te dar uma estrutura sólida, no espírito oldschool, para evoluir com consistência
          semana após semana.
        </p>
      </AccordionItem>
    </div>
  );
}
