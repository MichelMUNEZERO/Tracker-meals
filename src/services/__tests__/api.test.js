import { describe, expect, it } from 'vitest'
import { ApiError, apiRequest } from '../api'

function respond(status, body) {
  return async () => new Response(body === undefined ? '' : JSON.stringify(body), { status })
}

describe('apiRequest', () => {
  it('returns parsed JSON', async () => {
    await expect(apiRequest('/members', { fetchImpl: respond(200, [{ id: 'MT-1' }]) })).resolves.toEqual([{ id: 'MT-1' }])
  })

  it('sends a JSON body', async () => {
    let sent
    const fetchImpl = async (url, options) => {
      sent = options
      return new Response('{}', { status: 201 })
    }
    await apiRequest('/scans', { method: 'POST', body: { memberId: 'MT-1' }, fetchImpl })
    expect(sent.method).toBe('POST')
    expect(sent.headers['Content-Type']).toBe('application/json')
    expect(JSON.parse(sent.body)).toEqual({ memberId: 'MT-1' })
  })

  it('uses the server message on errors', async () => {
    const error = await apiRequest('/x', { fetchImpl: respond(400, { message: 'Member ID is required.' }) }).catch((e) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect(error.status).toBe(400)
    expect(error.message).toBe('Member ID is required.')
  })

  it('gives a friendly message for server errors and expired sessions', async () => {
    await expect(apiRequest('/x', { fetchImpl: respond(500) })).rejects.toThrow('The server had a problem')
    await expect(apiRequest('/x', { fetchImpl: respond(401) })).rejects.toThrow('sign in again')
  })

  it('explains network failures', async () => {
    const fetchImpl = async () => { throw new TypeError('Failed to fetch') }
    await expect(apiRequest('/x', { fetchImpl })).rejects.toThrow('Could not reach the server')
  })

  it('times out slow requests', async () => {
    const fetchImpl = (url, { signal }) => new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
    })
    await expect(apiRequest('/x', { fetchImpl, timeoutMs: 10 })).rejects.toThrow('took too long')
  })
})
