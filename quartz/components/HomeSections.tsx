import { QuartzComponent, QuartzComponentConstructor } from "./types"
import { SimpleSlug, resolveRelative } from "../util/path"
import { byDateAndAlphabetical } from "./PageList"
import { Date, getDate } from "./Date"

const previewLimit = 5
const sections = [
  { folder: "notes", title: "Notes", linkLabel: "All notes" },
  { folder: "posts", title: "Posts", linkLabel: "All posts" },
] as const

const HomeSections: QuartzComponent = ({ allFiles, cfg, fileData }) => {
  const slug = fileData.slug
  if (slug !== "index") return null

  const sort = byDateAndAlphabetical(cfg)

  return (
    <div class="home-sections">
      {sections.map(({ folder, title, linkLabel }) => {
        const entries = allFiles
          .filter((file) => file.slug?.startsWith(`${folder}/`) && !file.slug.endsWith("/index"))
          .filter((file) => folder !== "notes" || file.frontmatter?.title !== "Bookshelf")
          .sort(sort)
          .slice(0, previewLimit)
        const headingId = `home-${folder}`

        return (
          <section key={folder} aria-labelledby={headingId}>
            <div class="home-section-header">
              <h2 id={headingId}>{title}</h2>
              <a href={resolveRelative(slug, `${folder}/` as SimpleSlug)}>{linkLabel}</a>
            </div>
            {entries.length ? (
              <ul class="notebook-list" role="list">
                {entries.map((file) => (
                  <li key={file.slug}>
                    <a href={resolveRelative(slug, file.slug!)}>
                      <span class="notebook-title">{file.frontmatter?.title}</span>
                      {file.dates && <Date date={getDate(cfg, file)!} locale={cfg.locale} />}
                      <span class="notebook-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Nothing here yet.</p>
            )}
          </section>
        )
      })}
    </div>
  )
}

export default (() => HomeSections) satisfies QuartzComponentConstructor
