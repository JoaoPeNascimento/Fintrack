import type { LegalBlock, LegalSection } from '@/lib/legal';

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') {
    return <p className="text-sm sm:text-base text-muted leading-relaxed">{block}</p>;
  }
  return (
    <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-muted leading-relaxed marker:text-primary">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Renderiza seções de texto legal com âncoras navegáveis. */
export default function LegalDocument({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="flex flex-col gap-8">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24 flex flex-col gap-3">
          <h3 className="text-base sm:text-lg font-semibold text-fg">{section.title}</h3>
          {section.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </section>
      ))}
    </div>
  );
}
