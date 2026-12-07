import React from 'react';
import Button from './Button';
import { HOMEPAGE_ASSETS } from '../data/homepageAssets';

/**
 * Closing CTA banner. Text and buttons are real HTML (crisp at any pixel
 * density, with the shared Button hover states); only the figure on the
 * right is an image, blended into a gradient matched to the original art.
 */
const DEFAULT_COPY = {
  title: 'Ready to Build the Next',
  titleAccent: 'Intelligent Enterprise?',
  body: "Let's discuss how we can transform your operations. Tell us a bit about your project and we'll route you to the right team within one business day.",
};

export default function CTABanner({
  onDiscussChallenge,
  onExploreSolutions,
  title = DEFAULT_COPY.title,
  titleAccent = DEFAULT_COPY.titleAccent,
  body = DEFAULT_COPY.body,
  primaryLabel = 'Discuss Your Challenge',
  className = '',
}) {
  return (
    <section
      className={`cta-banner-section${className ? ` ${className}` : ''}`}
      data-reveal
      data-reveal-y="32"
      data-reveal-duration="0.7"
      data-reveal-scale="1.02"
    >
      <div className="container">
        <div className="banner-frame">
          <img src={HOMEPAGE_ASSETS.ctaFigure} alt="" className="banner-figure" aria-hidden="true" />

          <div className="banner-copy">
            <h2 className="banner-title">
              {title}
              <span className="banner-title-accent">{titleAccent}</span>
            </h2>
            <p className="banner-body">{body}</p>
            <div className="banner-actions">
              <Button variant="type1" size="hero" onClick={onDiscussChallenge} className="banner-btn-primary">
                {primaryLabel}
              </Button>
              <Button variant="type2" size="hero" onClick={onExploreSolutions} className="banner-btn-secondary">
                Explore Solutions
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cta-banner-section {
          padding: 40px 0 80px;
          background: #FFFFFF;
        }

        /* Enterprise Engineering reference: more air above, footer directly below. */
        .cta-banner-section--enterprise {
          padding: 136px 0 16px;
        }

        .banner-frame {
          position: relative;
          width: 100%;
          max-width: 1200px;
          min-height: 400px;
          margin: 0 auto;
          border-radius: 32px;
          overflow: hidden;
          display: flex;
          align-items: center;
          /* Sampled from the original banner artwork */
          background: linear-gradient(90deg, #CBE1FB 0%, #C6DDFB 45%, #C2DAF7 70%, #A9C8F1 100%);
        }

        .banner-figure {
          position: absolute;
          top: 0;
          right: 0;
          height: 100%;
          width: auto;
          max-width: none;
          pointer-events: none;
          user-select: none;
          /* Fade the photo's left edge into the gradient */
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 18%);
          mask-image: linear-gradient(90deg, transparent 0%, #000 18%);
        }

        .banner-copy {
          position: relative;
          z-index: 1;
          padding: 56px 0 56px 60px;
          max-width: 700px;
        }

        /* Longer headlines (case study CTAs) get a wider copy column. */
        @media (min-width: 901px) {
          .cta-banner-section--wide .banner-copy { max-width: 860px; }
          .cta-banner-section--wide .banner-title { font-size: 40px; line-height: 50px; }
          .cta-banner-section--wide .banner-body { max-width: 620px; }
        }

        .banner-title {
          margin: 0 0 18px;
          font-family: 'Poppins', sans-serif;
          font-size: 44px;
          line-height: 56px;
          font-weight: 700;
          letter-spacing: -0.01em;
          color: #0F172A;
        }

        .banner-title-accent {
          display: block;
          color: #3488FF;
        }

        .banner-body {
          margin: 0 0 32px;
          max-width: 620px;
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 24px;
          color: #1E293B;
        }

        .banner-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .banner-actions .banner-btn-primary {
          min-width: 300px;
        }

        .banner-actions .banner-btn-secondary {
          min-width: 220px;
        }

        @media (max-width: 1100px) {
          .banner-figure {
            opacity: 0.55;
          }
        }

        @media (max-width: 900px) {
          .banner-frame {
            border-radius: 24px;
            min-height: 0;
          }
          .banner-copy {
            padding: 40px 28px;
          }
          .banner-title {
            font-size: 32px;
            line-height: 40px;
          }
        }

        @media (max-width: 640px) {
          .banner-figure {
            opacity: 0.3;
          }
          .banner-actions .banner-btn-primary,
          .banner-actions .banner-btn-secondary {
            min-width: 0;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
