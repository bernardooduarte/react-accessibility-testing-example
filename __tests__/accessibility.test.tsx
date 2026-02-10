import { render } from '@testing-library/react'
import { axe } from 'jest-axe'
import { it, expect } from 'vitest'
import ContactForm from './../src/components/ContactForm'

it('o formulário de contato não deve ter violações de acessibilidade', async () => {
  const { container } = render(<ContactForm />)
  const results = await axe(container)
  
  expect(results).toHaveNoViolations()
})