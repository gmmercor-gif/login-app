import { render, screen, fireEvent } from '@testing-library/react'
import LoginForm from './components/LoginForm'
import {describe, expect, it} from 'vitest'

describe('LoginForm', () => {
  it('logs the user in with valid details', async () => {
    let loggedInAs = null
    render(<LoginForm onLogin={(email) => (loggedInAs = email)} />)

    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'Password123!' },
    })
    fireEvent.click(screen.getByText('Login'))

    // give the mocked login time to finish
    await new Promise((resolve) => setTimeout(resolve, 800))

    expect(loggedInAs).toBe('test@example.com')
  })
})
