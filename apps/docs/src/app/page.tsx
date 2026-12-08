import { Button, Heading, Link } from "@sireui/ui";
import { Blocks } from "@/app/_landing/Blocks/Blocks";
import landing from "./_landing/landing.module.css";
import shell from "./_shell/shell.module.css";

export default function Home() {
  return (
    <>
      <div className={shell.wrap}>
        <section className={landing.hero} aria-labelledby="hero-title">
          <p className={landing.eyebrow}>
            <span className={landing.eyebrowLabel}>Built on</span>
            <span className={landing.brand}>
              <img
                src="/brands/react_light.svg"
                alt=""
                className={`${landing.brandIcon} ${landing.brandLight}`}
              />
              <img
                src="/brands/react_dark.svg"
                alt=""
                className={`${landing.brandIcon} ${landing.brandDark}`}
              />
              <span className={landing.brandText}>
                <span className={landing.brandTextInner}>React</span>
              </span>
            </span>

            <span className={landing.brand}>
              <img
                src="/brands/base-ui.svg"
                alt=""
                className={`${landing.brandIcon} ${landing.brandLight}`}
              />
              <img
                src="/brands/base-ui-dark.svg"
                alt=""
                className={`${landing.brandIcon} ${landing.brandDark}`}
              />
              <span className={landing.brandText}>
                <span className={landing.brandTextInner}>Base UI</span>
              </span>
            </span>
          </p>
          <Heading as="h1" size={1} id="hero-title" className={landing.heroTitle}>
            Where your design system begins.
          </Heading>
          <p className={landing.heroLead}>
            Clean and accessible components, semantic tokens, and agent-ready
            specs.
            <br />
            Build interfaces that stay consistent as you theme and scale them.
          </p>
          <div className={landing.heroActions}>
            <Button href="/docs/installation" size="lg" pill>
              Get started
            </Button>
            <Button href="/docs/components" variant="secondary" size="lg" pill>
              View components
            </Button>
          </div>
        </section>
      </div>

      <div className={shell.wrap}>
        <section className={landing.showcase} aria-labelledby="showcase-title">
          <Heading as="h2" id="showcase-title" className={shell.srOnly}>
            Examples
          </Heading>
          <Blocks />
          <div className={landing.showcaseFade} aria-hidden="true" />
          <div className={landing.showcaseCta}>
            <Link href="/docs/installation">Install</Link>
            <Link href="/docs/components">View components</Link>
          </div>
        </section>
      </div>
    </>
  );
}
