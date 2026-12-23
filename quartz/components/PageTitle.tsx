import { joinSegments, pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"
import Darkmode from "./Darkmode"
import { concatenateResources } from "../util/resources"

const ThemeToggle = Darkmode()

const PageTitle: QuartzComponent = (props: QuartzComponentProps) => {
  const { fileData, cfg, displayClass } = props
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const hasDomainSuffix = title.endsWith(".me")
  const slug = fileData.slug!
  const baseDir =
    slug === "404" ? new URL(`https://${cfg.baseUrl ?? "example.com"}`).pathname : pathToRoot(slug)
  const sections = [
    { label: "Posts", folder: "posts" },
    { label: "Notes", folder: "notes" },
    { label: "Bookshelf", folder: "books" },
  ]
  return (
    <div class={classNames(displayClass, "site-header")}>
      <div class="site-brand">
        <a class="page-title" href={baseDir} aria-current={slug === "index" ? "page" : undefined}>
          {hasDomainSuffix ? title.slice(0, -3) : title}
          {hasDomainSuffix && <span class="site-domain-suffix">.me</span>}
        </a>
        <a
          href="https://webring.wonderful.software#supakorn.me"
          title="วงแหวนเว็บ"
          class="webring-link"
        >
          <img
            alt="วงแหวนเว็บ"
            width="22"
            height="22"
            src="https://webring.wonderful.software/webring.black.svg"
            class="webring-light"
          />
          <img
            alt="วงแหวนเว็บ"
            width="22"
            height="22"
            src="https://webring.wonderful.software/webring.white.svg"
            class="webring-dark"
          />
        </a>
      </div>
      <div class="site-header-actions">
        <nav aria-label="Site navigation">
          {sections.map(({ folder, label }) => (
            <a
              key={folder}
              href={`${joinSegments(baseDir, folder)}/`}
              aria-current={slug === `${folder}/index` ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle {...props} />
      </div>
    </div>
  )
}

PageTitle.beforeDOMLoaded = ThemeToggle.beforeDOMLoaded

PageTitle.css = concatenateResources(
  ThemeToggle.css,
  `
:root[saved-theme="dark"] .webring-light { display: none; }
:root:not([saved-theme="dark"]) .webring-dark { display: none; }
`,
)

export default (() => PageTitle) satisfies QuartzComponentConstructor
