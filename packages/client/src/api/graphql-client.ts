const GQL_URL = import.meta.env.VITE_GRAPHQL_URL || '/graphql'
const REFRESH_URL = `${import.meta.env.VITE_API_URL || '/api/v1'}/auth/refresh`

async function sendRequest(query: string, variables?: Record<string, unknown>) {
  const res = await fetch(GQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ query, variables }),
  })
  return res.json()
}

export async function gqlRequest<T = unknown>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  let json = await sendRequest(query, variables)

  if (json.errors?.[0]?.message === 'Unauthorized') {
    try {
      await fetch(REFRESH_URL, { method: 'POST', credentials: 'include' })
      json = await sendRequest(query, variables)
    } catch {
      // refresh failed - throw original error
    }
  }

  if (json.errors?.length) {
    throw new Error(json.errors[0]?.message || 'GraphQL error')
  }

  return json.data as T
}
