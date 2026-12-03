import { ejercicioExtractable } from "../../listo-para-clase";
import { notFound } from "next/navigation";
import { Section } from "../../../growth/components";
import { EleExerciseBlock, eleMetadata } from "../../components";
import { ejercicioBySlug, ejercicioPages } from "../../actividades";
import { BancoFrame } from "../../banco-components";
import { EleNewsletterInline } from "../../PopularLinks";
import print from "../../print.module.css";
import { pageRewrites } from "../../seo-rewrites";
import { RewriteSections } from "../../rewrite-components";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return ejercicioPages.map((page) => ({ slug: page.slug })); }
export async function generateMetadata({ params }: Props) {
  const page = ejercicioBySlug.get((await params).slug);
  const rewrite = page ? pageRewrites.get(page.path) : undefined;
  return page ? eleMetadata(page.path, rewrite?.title ?? page.title, rewrite?.description ?? page.description) : {};
}

export default async function EjercicioPage({ params }: Props) {
  const page = ejercicioBySlug.get((await params).slug);
  if (!page) notFound();
  const rewrite = pageRewrites.get(page.path);
  return (
    <BancoFrame extract={ejercicioExtractable(page)} resource={{ type: "exercise", interactivity: "active", teaches: [page.exercise.title] }} path={page.path} title={rewrite?.title ?? page.title} description={rewrite?.description ?? page.description} h1={rewrite?.h1 ?? page.h1} level={page.level} kicker="Ejercicio ELE con soluciones" parent={page.parent} faq={[...(rewrite?.faq ?? []), ...page.faq]} about={[page.exercise.title, page.parent.label, "ejercicio ELE", page.level]}>
      <Section id="ejercicio" title={page.exercise.title} intro="Pulsa cada frase para ver la solución. El botón de PDF las abre todas antes de imprimir.">
        <EleExerciseBlock exercise={page.exercise} />
      </Section>
      <div className={print.noPrint}><RewriteSections rewrite={rewrite} /></div>
      <div className={print.noPrint}><EleNewsletterInline source={page.path} /></div>
    </BancoFrame>
  );
}
