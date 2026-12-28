import { MinusIcon, PlusIcon, StarIcon } from "@/components/icons";
import { data } from "@/data/data";

export default function Home() {
  const { title, questions } = data;

  return (
    <main className="z-1 grid flex-1 place-items-center px-6 py-12 text-dark-purple">
      <section
        className="w-full max-w-150 space-y-6 rounded-lg border border-light-gray bg-white p-6 shadow-card sm:space-y-8 sm:rounded-2xl sm:p-10"
        aria-labelledby="faq-heading"
      >
        <div className="flex items-center gap-6">
          <StarIcon className="size-6 sm:size-10" aria-hidden="true" />
          <h1 className="v-display" id="faq-heading">
            {title}
          </h1>
        </div>
        <ul className="space-y-5 divide-y divide-light-gray sm:space-y-6">
          {questions.map((question, index) => (
            <li key={question.id} className="pb-5 last:pb-0 sm:pb-6">
              <details
                className="group/question marker:content-none details-content:h-0 details-content:overflow-hidden open:details-content:h-auto"
                open={index === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-6 v-focus-visible-ring">
                  <h2 className="v-title transition-colors duration-300 group-open/question:text-pink group-hover/question:text-pink">
                    {question.question}
                  </h2>
                  <MinusIcon
                    className="hidden size-7.5 shrink-0 group-open/question:block"
                    aria-hidden="true"
                  />
                  <PlusIcon
                    className="size-7.5 shrink-0 group-open/question:hidden"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-6 v-body text-grayish-purple">
                  {question.answer}
                </p>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
