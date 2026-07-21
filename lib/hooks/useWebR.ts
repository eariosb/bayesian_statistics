'use client'

import { useRef, useState, useCallback } from 'react'

type WebRInstance = {
  init: () => Promise<void>
  evalR: (code: string, options?: unknown) => Promise<unknown>
  evalRString: (code: string) => Promise<string>
  close: () => void
  write: (input: string) => void
}

let webrInstance: WebRInstance | null = null
let initPromise: Promise<WebRInstance> | null = null
let rethinkingInstalled = false

async function getWebR(): Promise<WebRInstance> {
  if (webrInstance) return webrInstance
  if (initPromise) return initPromise

  initPromise = (async () => {
    const { WebR } = await import('webr')
    const instance = new WebR() as unknown as WebRInstance
    await instance.init()
    webrInstance = instance
    return instance
  })()

  return initPromise
}

async function installRethinking(webr: WebRInstance): Promise<void> {
  if (rethinkingInstalled) return
  rethinkingInstalled = true
  try {
    await evalRToString(webr, 'webr::install("coda")')
    await evalRToString(webr, 'webr::install("mvtnorm")')
    await evalRToString(webr, 'webr::install("loo")')
    await evalRToString(webr, 'webr::install("dagitty")')
    await evalRToString(webr, 'webr::install("shape")')
    await evalRToString(
      webr,
      'webr::install_github("rmcelreath/rethinking@slim")'
    )
  } catch {
    rethinkingInstalled = false
  }
}

async function evalRToString(
  webr: WebRInstance,
  code: string
): Promise<string> {
  if (typeof webr.evalRString === 'function') {
    try {
      return await webr.evalRString(code)
    } catch {
      // fall through to evalR
    }
  }
  const result = await webr.evalR(code)
  return String(result)
}

export function useWebR() {
  const [isReady, setIsReady] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const outputRef = useRef<string[]>([])

  const init = useCallback(async () => {
    if (isReady) return
    setIsLoading(true)
    setError(null)
    try {
      await getWebR()
      setIsReady(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initialize WebR')
    } finally {
      setIsLoading(false)
    }
  }, [isReady])

  const evalR = useCallback(
    async (code: string): Promise<{ output: string; error: string | null }> => {
      setIsLoading(true)
      setError(null)
      outputRef.current = []

      try {
        const webr = await getWebR()
        const resultStr = await evalRToString(webr, code)
        return { output: resultStr, error: null }
      } catch (err) {
        const errMsg =
          err instanceof Error ? err.message : 'Error executing R code'
        setError(errMsg)
        return { output: '', error: errMsg }
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const evalRStrings = useCallback(
    async (
      code: string
    ): Promise<{ output: string[]; error: string | null }> => {
      setIsLoading(true)
      setError(null)

      try {
        const webr = await getWebR()
        const resultStr = await evalRToString(webr, code)
        const lines = resultStr.split('\n').filter(Boolean)
        return { output: lines, error: null }
      } catch (err) {
        const errMsg =
          err instanceof Error ? err.message : 'Error executing R code'
        setError(errMsg)
        return { output: [], error: errMsg }
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const loadDataset = useCallback(
    async (name: string): Promise<{ error: string | null }> => {
      try {
        const webr = await getWebR()
        const response = await fetch(`/data/${name}.csv`)
        if (!response.ok) {
          return { error: `Dataset ${name}.csv not found` }
        }
        const csvText = await response.text()
        await evalRToString(
          webr,
          `${name} <- read.csv(text="${csvText.replace(/"/g, '\\"').replace(/\n/g, '\\n')}")`
        )
        return { error: null }
      } catch (err) {
        const errMsg =
          err instanceof Error ? err.message : `Failed to load dataset ${name}`
        setError(errMsg)
        return { error: errMsg }
      }
    },
    []
  )

  const loadRethinking = useCallback(async (): Promise<{
    error: string | null
  }> => {
    try {
      const webr = await getWebR()
      await installRethinking(webr)
      return { error: null }
    } catch (err) {
      const errMsg =
        err instanceof Error
          ? err.message
          : 'Failed to install rethinking package'
      setError(errMsg)
      return { error: errMsg }
    }
  }, [])

  return {
    isReady,
    isLoading,
    error,
    init,
    evalR,
    evalRStrings,
    loadDataset,
    loadRethinking,
  }
}
