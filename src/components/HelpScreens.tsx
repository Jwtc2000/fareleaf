import type { ReactNode } from 'react'
import { feedbackHref } from '../feedback'
import { ARTICLE_GROUPS, NEWS, QUESTIONS, articleById } from '../help'
import { useScreen } from '../hooks/useScreen'
import { t, type Key } from '../i18n'
import { pdfThemeOf } from '../pdfThemes'
import { getProfile } from '../profile'
import { formatDate } from '../types'
import Cover from './Cover'
import DrawerSection from './DrawerSection'
import Icon from './icons'
import Rich from './Rich'

/** Help text, with the names of buttons and fields standing out. */
const Text = ({ text }: { text: Key }) => <Rich text={text} tags={{ b: (words) => <b>{words}</b> }} />

function Page({ title, intro, onBack, children }: { title: Key; intro?: Key; onBack: () => void; children: ReactNode }) {
  const heading = useScreen(t(title))
  return (
    <>
      <Cover
        tall
        theme={pdfThemeOf(getProfile())}
        back={
          <button className="icon-btn" onClick={onBack} aria-label={t('Back')}>
            <Icon name="chevron-left" size={22} />
          </button>
        }
      >
        <h1 ref={heading} tabIndex={-1}>
          {t(title)}
        </h1>
        {intro && <p>{t(intro)}</p>}
      </Cover>
      <main className="content help">{children}</main>
    </>
  )
}

const Feedback = () => (
  <section className="help-feedback">
    <h2>{t("Didn't find your answer?")}</h2>
    <a className="drawer-link" href={feedbackHref()}>
      {t('Send feedback')}
    </a>
  </section>
)

/** Every article and question, on one page. */
export function HelpScreen({ onBack, onOpenArticle, onNews }: { onBack: () => void; onOpenArticle: (id: string) => void; onNews: () => void }) {
  return (
    <Page title="Help and FAQ" intro="How to do each thing, step by step, and answers to common questions." onBack={onBack}>
      <button type="button" className="drawer-go help-news" onClick={onNews}>
        {t("What's new")}
        <Icon name="chevron-right" size={18} />
      </button>
      {ARTICLE_GROUPS.map((group) => (
        <section key={group.title}>
          <h2>{t(group.title)}</h2>
          <ul>
            {group.articles.map((article) => (
              <li key={article.id}>
                <button type="button" className="drawer-go" onClick={() => onOpenArticle(article.id)}>
                  {t(article.title)}
                  <Icon name="chevron-right" size={18} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section>
        <h2>{t('Common questions')}</h2>
        {QUESTIONS.map(({ question, answer }) => (
          <DrawerSection key={question} title={t(question)}>
            <p>
              <Text text={answer} />
            </p>
          </DrawerSection>
        ))}
      </section>
      <Feedback />
    </Page>
  )
}

/** How to do one thing. */
export function ArticleScreen({ id, onBack }: { id: string; onBack: () => void }) {
  const article = articleById(id)
  if (!article) return null
  return (
    <Page title={article.title} onBack={onBack}>
      <ol className="help-steps">
        {article.steps.map((step) => (
          <li key={step}>
            <span>
              <Text text={step} />
            </span>
          </li>
        ))}
      </ol>
      {article.notes && (
        <div className="help-notes">
          {article.notes.map((note) => (
            <p key={note}>
              <Text text={note} />
            </p>
          ))}
        </div>
      )}
      <Feedback />
    </Page>
  )
}

/** What the latest versions brought, by the day they came out. */
export function NewsScreen({ onBack, onOpenArticle }: { onBack: () => void; onOpenArticle: (id: string) => void }) {
  const days = [...new Set(NEWS.map((item) => item.date))]
  return (
    <Page title="What's new" onBack={onBack}>
      {days.map((day) => (
        <section key={day}>
          <h2>{formatDate(day)}</h2>
          {NEWS.filter((item) => item.date === day).map((item) => (
            <div className="help-item" key={item.title}>
              <h3>{t(item.title)}</h3>
              <p>
                <Text text={item.text} />
              </p>
              {item.article && (
                <button type="button" className="drawer-link help-show" aria-label={`${t('Show me how')}: ${t(item.title)}`} onClick={() => onOpenArticle(item.article!)}>
                  {t('Show me how')}
                </button>
              )}
            </div>
          ))}
        </section>
      ))}
    </Page>
  )
}
