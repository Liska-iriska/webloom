import { useRef, useState } from 'react'
import { useModal } from '@/context/ModalContext'
import { faqItems } from '@/data/faq'
import { useReveal } from '@/hooks/useReveal'
import css from './Faq.module.css'

export default function Faq() {
  const { openModal } = useModal()
  const sectionRef = useRef<HTMLElement>(null)

  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useReveal(sectionRef)

  return (
    <section className={css.faq} id="faq" ref={sectionRef}>
      <div className={css.faqHeader}>
        <p className="label reveal" role="img" aria-label="WEBLOOM"></p>
        <svg
          className={`infinity ${css.faqInfinity}`}
          viewBox="0 0 32 16"
          aria-hidden="true"
        >
          <use href="/sprite.svg#icon-infinity" />
        </svg>
      </div>
      <div className={css.faqLeft}>
        <div>
          <h2 className={`${css.faqTitle} reveal`}>
            Everything you need to know about us
          </h2>
        </div>
        <div className={`${css.faqCta} reveal`}>
          <p>
            Not sure where to start?
            <br />
            Book a free intro call
          </p>
          <button
            className={`btn btnOutline ${css.faqBtn}`}
            type="button"
            onClick={() => openModal('The Contact Us button works.')}
          >
            Contact Us
          </button>
        </div>
      </div>

      <div className={css.faqRight}>
        <div className={css.acc}>
          {faqItems.map(({ question, answer }, i) => {
            const open = openIndex === i
            return (
              <div
                key={question}
                className={`${css.accItem} ${open ? css.isOpen : ''}`}
              >
                <button
                  className={css.accQ}
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  <span>{question}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="/sprite.svg#icon-chevron" />
                  </svg>
                </button>
                <div className={css.accA}>
                  <div className={css.accInner}>
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
