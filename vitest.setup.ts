import { expect } from 'vitest'
import * as matchers from '@testing-library/jest-dom/matchers'
import { toHaveNoViolations } from 'jest-axe'
import "@testing-library/jest-dom";

expect.extend(matchers)
expect.extend(toHaveNoViolations)