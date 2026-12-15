import type { Metadata } from "next";
import InlineProOffer from "../marketing/InlineProOffer";
import Link from "next/link";
import { Breadcrumbs, CtaBand, GrowthFooter, GrowthTopbar, JsonLd, Section } from "../growth/components";
import { CONVERSATION_HUB_PATH, CONVERSATION_QUESTIONS_PATH, conversationLevels } from "../growth/conversation-levels";
import { conversationQuestions, questionCountByLevel, questionTopics, questionsForLevel } from "../growth/conversation-questions";
import { webPageSchema } from "../growth/schema";
import { canonicalUrl } from "../seo";
import { socialPreviewImage, socialPreviewUrl } from "../social-preview";
import QuestionBank from "./QuestionBank";
import { ConversationExtra } from "../growth/ConversationExtra";
import { conversationQuestionsExtra } from "../growth/conversation-page-extras";
import styles from "../growth/growth.module.css";

const total = conversationQuestions.length;
const title = `${total} Spanish Conversation Questions With Answers (A1–C2)`;
const description =
  `Practice with ${total} Spanish conversation questions from A1 to C2. Each has an English translation and a sample answer in Spanish. Filter by level or topic.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl(CONVERSATION_QUESTIONS_PATH) },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonicalUrl(CONVERSATION_QUESTIONS_PATH), type: "website", images: [socialPreviewImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialPreviewUrl] },
};

export default function ConversationQuestionsPage() {
  const schema = webPageSchema({
    pathname: CONVERSATION_QUESTIONS_PATH,
    name: title,
    description,
    about: ["Spanish conversation questions", "Spanish speaking prompts", "CEFR levels"],
  });
  return (
    <>
      <main className={styles.page}>
        <JsonLd data={schema} />
        <div className={styles.shell}>
          <GrowthTopbar current={CONVERSATION_QUESTIONS_PATH} />
          <Breadcrumbs
            items={[
              { name: "SPANISHCUE", href: "/" },
              { name: "Teacher resources", href: "/spanish-teacher-resources" },
              { name: "Conversation activities", href: CONVERSATION_HUB_PATH },
              { name: "Conversation questions", href: CONVERSATION_QUESTIONS_PATH },
            ]}
          />
          <section className={styles.hero}>
            <p className={styles.eyebrow}>Question bank · A1–C2</p>
            <h1 className={styles.title}>{total} Spanish Conversation Questions With Sample Answers, A1 to C2</h1>
            <p className={styles.lead}>
              Pick a level or topic, ask the question in Spanish, then open a sample answer for comparison.
              Each prompt includes an English translation. For a longer exchange, try the{" "}
              <a className={styles.textLink} href="#model-answers">follow-up questions for each level</a>.
            </p>
            <ul className={styles.levelStrip} aria-label="Jump to a level">
              {conversationLevels.map((level) => (
                <li key={level.slug}><a href={`#${level.slug}`}>{level.code} <small>{questionCountByLevel[level.code]}</small></a></li>
              ))}
            </ul>
          </section>
          <InlineProOffer locale="en" path="/spanish-conversation-questions" />

          <section className={styles.panel} id="short-answer" aria-labelledby="short-answer-title">
            <h2 id="short-answer-title">Short answer: three questions per level to start</h2>
            <p>
              This page has {total} Spanish conversation questions sorted by CEFR level and topic, each with an English gloss and a sample
              answer. If you need one right now, start with these and ask «¿Por qué?» after every answer:
            </p>
            <ul>
              {conversationLevels.map((level) => (
                <li key={level.slug}><b>{level.code}:</b> {questionsForLevel(level.code).slice(0, 3).map((q) => `«${q.es}»`).join(" · ")}</li>
              ))}
            </ul>
            <nav aria-label="On this page">
              <p><b>On this page:</b>{" "}
                <a className={styles.textLink} href="#question-topic">question bank and filters</a> ·{" "}
                <a className={styles.textLink} href="#model-answers">follow-up questions</a> ·{" "}
                <a className={styles.textLink} href="#how-to-use">how to use them in class</a> ·{" "}
                <a className={styles.textLink} href="#by-level">full lessons by level</a>
              </p>
            </nav>
            <p>
              Teaching these questions to students? SpanishCue is a tool for teaching Spanish: ready-to-teach interactive lessons that turn one
              question into a 45-minute class. <Link className={styles.textLink} href="/pricing#anual">See the yearly plan</Link> or{" "}
              <Link className={styles.textLink} href="/mexico">open a free lesson</Link>.
            </p>
          </section>

          <QuestionBank
            questions={conversationQuestions}
            levels={conversationLevels.map((level) => ({ code: level.code, slug: level.slug, name: level.name }))}
            topics={questionTopics}
          />

          <ConversationExtra extra={conversationQuestionsExtra} />

          <Section id="how-to-use" title="How to use conversation questions in class" intro="Questions are the cheapest speaking material there is, and the easiest to waste. Four habits make them work.">
            <div className={styles.prose}>
              <ul>
                <li><b>Pick three, not thirty.</b> One question for the warm-up, one for the main exchange, one for the closing production. Depth beats coverage.</li>
                <li><b>Follow up before moving on.</b> «¿Por qué?», «¿Y qué pasó después?», «¿Siempre o solo a veces?». The second question produces more language than the first.</li>
                <li><b>Match the operation to the level.</b> An A2 learner can answer a B2 question badly and feel discouraged. The level tag tells you what grammar the question quietly demands.</li>
                <li><b>Turn the best answer into a task.</b> If a question produces a strong opinion, let the learner rank, compare or defend it with one of the <Link className={styles.textLink} href={CONVERSATION_HUB_PATH}>conversation activities by level</Link>.</li>
              </ul>
            </div>
          </Section>

          <Section id="by-level" title="Build the whole conversation lesson around the questions" intro="Every level page pairs its questions with four structured activities, sentence frames and interactive SpanishCue lessons.">
            <ul className={styles.linkList}>
              {conversationLevels.map((level) => (
                <li key={level.slug}>
                  <Link href={level.path}>{level.code} Spanish conversation activities</Link> <span>· {level.summary}</span>
                </li>
              ))}
            </ul>
          </Section>

          <CtaBand
            title="Questions start the conversation. A visual world keeps it going."
            copy="Give your learners a reason to keep talking. Open the free Mexico lesson and use the places on the map to ask where they would go and why."
            primary={{ href: "/mexico", label: "Open a free conversation lesson" }}
            secondary={{ href: CONVERSATION_HUB_PATH, label: "Browse activities by level" }}
          />
        </div>
      </main>
      <GrowthFooter />
    </>
  );
}
