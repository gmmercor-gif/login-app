// Stand-in for the real login API until the backend exists.
// Takes between 500 and 900 ms, like a slow network call.
export function mockLogin(email, password) {
  const delay = 500 + Math.random() * 400
  return new Promise((resolve) => setTimeout(() => resolve({ email, ok: true }), delay))
}
