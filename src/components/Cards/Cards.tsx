import { useRef } from 'react'
import Gauge from '@/components/Gauge/Gauge'
import Metric from '@/components/Metric/Metric'
import { useReveal } from '@/hooks/useReveal'
import { cssVars } from '@/utils/cssVars'
import css from './Cards.module.css'

export default function Cards() {
  const ref = useRef<HTMLDivElement>(null)

  useReveal(ref)

  return (
    <div className={css.cards} ref={ref}>
      <article
        className={`${css.card} ${css.cardStrategy} reveal`}
        style={cssVars({ '--d': '0ms' })}
      >
        <img
          className={css.cardImg}
          src="/images/capsules-with-greens-on-moss.webp"
          alt="Capsules with greens on moss"
          loading="lazy"
        />
        <div className={css.cardText}>
          <h3>Personal strategy</h3>
          <p>
            Transform your wellness journey with a science-backed approach to
            your personalized health care
          </p>
        </div>
        <div className={`glass glassWarm ${css.glassGauge}`}>
          <span className={css.glassLabel}>DIGESTIVE COMFORT</span>
          <Gauge fill={92} value={96} caption="comfort" />
        </div>
      </article>

      <article
        className={`${css.card} ${css.cardMeal} reveal`}
        style={cssVars({ '--d': '100ms' })}
      >
        <img
          className={css.cardImg}
          src="/images/avocado-and-spinach-flatlay.webp"
          loading="lazy"
          alt="avocado and spinach flatlay"
        />
        <div className={css.cardText}>
          <h3>Custom meal plan</h3>
          <p>
            Receive your meal plan crafted for your personal taste and
            preferences
          </p>
        </div>
        <div className={`glass glassWarm ${css.glassGauge}`}>
          <span className={css.glassLabel}>DAILY ENERGY</span>
          <Gauge fill={88} value={92} caption="energy" />
        </div>
      </article>

      <article
        className={`${css.card} ${css.cardWorkout} reveal`}
        style={cssVars({ '--d': '200ms' })}
      >
        <picture>
          <source
            media="(max-width: 560px)"
            srcSet="/images/woman-workout-with-dumbbell-by-sea-mobile.webp"
          />
          <img
            className={css.cardImg}
            src="/images/woman-workout-with-dumbbell-by-sea.webp"
            loading="lazy"
            alt="Woman doing workout with dumbbell by the sea"
          />
        </picture>
        <div className={css.cardText}>
          <h3>Daily workout guide</h3>
          <p>
            Step-by-step guidance to build functional strength, improve
            flexibility, and naturally accelerate your metabolic recovery
          </p>
        </div>
        <div className={`glass glassLight ${css.glassMetrics}`}>
          <span className={css.glassLabel}>BODY METRICS</span>
          <div className={css.metrics}>
            <Metric value={12} name="exhaustion" />
            <Metric
              value={35}
              name={
                <>
                  body
                  <br />
                  aches
                </>
              }
            />
            <Metric
              value={62}
              name={
                <>
                  metabolic
                  <br />
                  speed
                </>
              }
            />
          </div>
        </div>
      </article>
    </div>
  )
}
