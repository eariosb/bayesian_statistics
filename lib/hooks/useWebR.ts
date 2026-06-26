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

  return {
    isReady,
    isLoading,
    error,
    init,
    evalR,
    evalRStrings,
  }
}
