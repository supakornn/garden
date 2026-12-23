import assert from "node:assert/strict"
import test from "node:test"
import { h } from "preact"
import { renderToString } from "preact-render-to-string"
import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug } from "../util/path"
import HomeSections from "./HomeSections"
import { QuartzComponentProps } from "./types"

function entry(slug: string, title: string, day: number): QuartzPluginData {
  const date = new Date(Date.UTC(2025, 0, day))
  return {
    slug: slug as FullSlug,
    frontmatter: { title, tags: [] },
    dates: { created: date, modified: date, published: date },
  }
}

function renderFeed(slug = "index") {
  return renderToString(
    h(HomeSections(), {
      fileData: { slug: slug as FullSlug },
      allFiles: [
        ...Array.from({ length: 6 }, (_, i) =>
          entry(`notes/Note-${i + 1}`, `Note ${i + 1}`, i + 1),
        ),
        ...Array.from({ length: 6 }, (_, i) =>
          entry(`posts/Post-${i + 1}`, `Post ${i + 1}`, i + 2),
        ),
        entry("notes/index", "Notes folder", 10),
        entry("posts/index", "Posts folder", 10),
        entry("books/Example", "Book record", 10),
      ],
      cfg: { defaultDateType: "created", locale: "en-US" },
    } as QuartzComponentProps),
  )
}

test("home shows the five newest notes and posts in separate date-ordered lists", () => {
  const html = renderFeed()
  const sections = Array.from(
    html.matchAll(/<section\b[^>]*>(.*?)<\/section>/g),
    (match) => match[1],
  )
  assert.equal(sections.length, 2)
  for (const [section, folder, title] of [
    [sections[0], "notes", "Notes"],
    [sections[1], "posts", "Posts"],
  ]) {
    assert.match(section, new RegExp(`<h2[^>]*>${title}</h2>`))
    assert.match(section, new RegExp(`href="\\./${folder}/"`))
    const entries = Array.from(section.matchAll(/<li><a href="([^"]+)"/g), (match) => match[1])
    assert.deepEqual(
      entries,
      [6, 5, 4, 3, 2].map((number) => `./${folder}/${title.slice(0, -1)}-${number}`),
    )
  }
})

test("home lists are not added to other pages", () => {
  assert.equal(renderFeed("notes/Note-1"), "")
})
