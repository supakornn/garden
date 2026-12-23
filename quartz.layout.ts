import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

const homeSearch = Component.ConditionalRender({
  component: Component.Search(),
  condition: ({ fileData }) => fileData.slug === "index",
})

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [Component.PageTitle()],
  afterBody: [homeSearch, Component.HomeSections(), Component.Backlinks()],
  footer: Component.Footer({
    links: {
      github: "https://github.com/supakornn",
      linkedin: "https://www.linkedin.com/in/supakornieamgomol/",
      instagram: "https://www.instagram.com/supakornigm/",
      facebook: "https://www.facebook.com/supakornigm/",
      resume: "https://resume.supakorn.me",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [Component.ArticleTitle(), Component.ContentMeta(), Component.TagList()],
  left: [],
  right: [],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.ArticleTitle(),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: ({ fileData }) => fileData.slug !== "books/index",
    }),
  ],
  left: [],
  right: [],
}
