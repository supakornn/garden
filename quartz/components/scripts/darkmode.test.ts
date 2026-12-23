import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { runInNewContext } from "node:vm"
import { transformSync } from "esbuild"

const script = readFileSync(new URL("./darkmode.inline.ts", import.meta.url), "utf8")
const { code } = transformSync(script, { loader: "ts" })

test("the shared head loads the theme script even without a theme toggle", () => {
  const head = readFileSync(new URL("../Head.tsx", import.meta.url), "utf8")
  assert.match(head, /import darkmodeScript from "\.\/scripts\/darkmode\.inline"/)
  assert.match(head, /Head\.beforeDOMLoaded = darkmodeScript/)
})

function loadTheme(savedTheme?: "light" | "dark") {
  const attributes = new Map<string, string>()
  const storage = new Map<string, string>(savedTheme ? [["theme", savedTheme]] : [])
  const documentListeners = new Map<string, () => void>()
  const buttonListeners = new Map<string, () => void>()
  const events: { detail: { theme: string } }[] = []
  const button = {
    addEventListener: (name: string, fn: () => void) => buttonListeners.set(name, fn),
    removeEventListener: (name: string) => buttonListeners.delete(name),
  }
  runInNewContext(code, {
    window: {
      matchMedia: (query: string) => ({
        matches: query === "(prefers-color-scheme: light)",
        addEventListener() {},
      }),
      addCleanup() {},
    },
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    },
    document: {
      documentElement: {
        setAttribute: (key: string, value: string) => attributes.set(key, value),
        getAttribute: (key: string) => attributes.get(key) ?? null,
      },
      body: { classList: { add() {} } },
      addEventListener: (name: string, fn: () => void) => documentListeners.set(name, fn),
      getElementsByClassName: () => [button],
      dispatchEvent: (event: { detail: { theme: string } }) => events.push(event),
    },
    CustomEvent: class {
      detail: unknown
      constructor(_name: string, options: { detail: unknown }) {
        this.detail = options.detail
      }
    },
  })
  documentListeners.get("nav")!()
  return {
    theme: () => attributes.get("saved-theme"),
    savedTheme: () => storage.get("theme"),
    clickToggle: () => buttonListeners.get("click")!(),
    events,
  }
}

test("defaults to dark even when the system prefers light", () => {
  const site = loadTheme()
  assert.equal(site.theme(), "dark")
})

test("restores a visitor's explicitly selected light theme", () => {
  const site = loadTheme("light")
  assert.equal(site.theme(), "light")
})

test("the theme toggle applies and saves the choice and notifies components", () => {
  const site = loadTheme("dark")
  site.clickToggle()
  assert.equal(site.theme(), "light")
  assert.equal(site.savedTheme(), "light")
  assert.equal(site.events.at(-1)?.detail.theme, "light")
})
