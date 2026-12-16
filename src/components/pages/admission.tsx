import { getContent } from '../../lib/content'
import { formatDate } from '../../lib/format'
import { getMessages } from '../../lib/i18n'
import { Block, DownloadLink, PageFrame, Table } from './shared'

/** Information and a blank form to download. There is no online application and no form element. */
export function AdmissionPage({ locale }: { locale: string }) {
  const { admission } = getContent(locale)
  const t = getMessages(locale).pages

  return (
    <PageFrame locale={locale} title={t.admission} intro={t.admissionIntro}>
      <DownloadLink locale={locale} id="admission-form" label={t.downloadForm} />
      <Block title={t.steps}>
        <ol className="list-decimal space-y-2 ps-6 text-lg">
          {admission.steps.map((s) => (
            <li key={s.text}>{s.text}</li>
          ))}
        </ol>
      </Block>
      <Block title={t.eligibility}>
        <Table caption={t.eligibility} head={[t.level, t.age]} rows={admission.eligibility.map((e) => [e.level, e.age])} />
      </Block>
      <Block title={t.dates}>
        <Table caption={t.dates} head={[t.date, t.event]} rows={admission.dates.map((d) => [<time key={d.date} dateTime={d.date}>{formatDate(locale, d.date)}</time>, d.title])} />
      </Block>
      {admission.fees.visible && (
        <Block title={t.fees}>
          <Table caption={t.fees} head={[t.feeItem, t.amount]} rows={admission.fees.rows.map((f) => [f.item, f.amount])} />
        </Block>
      )}
      <Block title={t.faq}>
        <div className="space-y-3">
          {admission.faq.map((f) => (
            <details key={f.question} className="rounded-md border border-line bg-surface shadow-soft open:border-brand-300">
              <summary className="cursor-pointer px-5 py-4 font-semibold">{f.question}</summary>
              <p className="px-5 pb-5 whitespace-pre-line text-ink-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </Block>
    </PageFrame>
  )
}
