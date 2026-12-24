import type { ApprovedSupportTopic } from './approved-support-content';

export default function ApprovedSupportSections({ topic }: { topic: ApprovedSupportTopic }) {
  return (
    <div className="space-y-8 py-6 text-[#202D3A]">
      <section>
        <h2 className="mb-3 text-xl font-bold">????????</h2>
        <ol className="list-decimal space-y-2 pl-6 leading-7 text-[#526170]">
          {topic.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">??????</h2>
        <div className="space-y-4">
          {topic.faqs.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-semibold">{question}</h3>
              <p className="leading-7 text-[#526170]">{answer}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">???????</h2>
        <p className="text-sm text-[#526170]">
          ?????<time dateTime="2026-12-24">2026?12?24?</time>????????????????????????????????
        </p>
        <ul className="mt-2 space-y-1">
          {topic.sources.map(({ url, label }) => (
            <li key={url}><a href={url} className="text-[#164B78] underline underline-offset-4">{label}</a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
