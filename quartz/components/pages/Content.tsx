import { ComponentChildren } from "preact"
import { htmlToJsx } from "../../util/jsx"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const Content: QuartzComponent = ({ fileData, tree }: QuartzComponentProps) => {
  const content = htmlToJsx(fileData.filePath!, tree) as ComponentChildren
  const classes: string[] = fileData.frontmatter?.cssclasses ?? []
  const classString = ["popover-hint", ...classes].join(" ")
  return (
    <>
      {fileData.slug === "index" && (
        <div class="notebook-intro">
          <p>A notebook in public</p>
          <h1>
            Hi, I’m{" "}
            <span class="notebook-name">
              Supakorn
              <span class="home-wave" aria-hidden="true" />
            </span>
            <span class="notebook-period">.</span>
          </h1>
        </div>
      )}
      <article class={classString}>{content}</article>
    </>
  )
}

export default (() => Content) satisfies QuartzComponentConstructor
