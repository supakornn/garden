// @ts-ignore
import clipboardScript from "./scripts/clipboard.inline"
// @ts-ignore
import lazyLoadScript from "./scripts/lazy.inline"
// @ts-ignore
import pageMotionScript from "./scripts/pageMotion.inline"
import { concatenateResources } from "../util/resources"
import clipboardStyle from "./styles/clipboard.scss"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"

const Body: QuartzComponent = ({ children }: QuartzComponentProps) => {
  return <div id="quartz-body">{children}</div>
}

Body.afterDOMLoaded = concatenateResources(clipboardScript, lazyLoadScript, pageMotionScript)
Body.css = clipboardStyle

export default (() => Body) satisfies QuartzComponentConstructor
