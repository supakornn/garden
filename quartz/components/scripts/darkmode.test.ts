import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { runInNewContext } from "node:vm"
import { transformSync } from "esbuild"

const script = readFileSync(new URL("./darkmode.inline.ts", import.meta.url), "utf8")
const { code } = transformSync(script, { loader: "ts" })

test("the shared head loads theme sync even without a theme toggle", () => {
  const head = readFileSync(new URL("../Head.tsx", import.meta.url), "utf8")
  assert.match(head, /import darkmodeScript from "\.\/scripts\/darkmode\.inline"/)
  assert.match(head, /Head\.beforeDOMLoaded = darkmodeScript/)
})

for (const dark of [false, true]) {
  test(`initializes to the system's ${dark ? "dark" : "light"} theme and follows changes`, () => {
    const attributes = new Map<string, string>()
    const storage = new Map<string, string>()
    const listeners = new Map<string, (event?: unknown) => void>()
    const cleanups: (() => void)[] = []
    const events: { detail: { theme: string } }[] = []
    const media = {
      matches: dark,
      addEventListener: (name: string, fn: () => void) => listeners.set(name, fn),
      removeEventListener: (name: string) => listeners.delete(name),
    }
    runInNewContext(code, {
      window: {
        matchMedia: (query: string) =>
          query === "(prefers-color-scheme: light)" ? { matches: !dark } : media,
        addCleanup: (fn: () => void) => cleanups.push(fn),
      },
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => storage.set(key, value),
      },
      document: {
        documentElement: {
          setAttribute: (key: string, value: string) => attributes.set(key, value),
        },
        body: { classList: { add() {} } },
        addEventListener: (name: string, fn: () => void) => listeners.set(name, fn),
        getElementsByClassName: () => [],
        dispatchEvent: (event: { detail: { theme: string } }) => events.push(event),
      },
      CustomEvent: class {
        detail: unknown
        constructor(_name: string, options: { detail: unknown }) {
          this.detail = options.detail
        }
      },
    })

    assert.equal(attributes.get("saved-theme"), dark ? "dark" : "light")
    listeners.get("nav")!()
    listeners.get("change")!({ matches: !dark })
    assert.equal(attributes.get("saved-theme"), dark ? "light" : "dark")
    assert.equal(events.at(-1)?.detail.theme, dark ? "light" : "dark")
    cleanups.forEach((cleanup) => cleanup())
    assert.equal(listeners.has("change"), false)
  })
}
