export interface EmiFormErrors {
  principal?: string
  annualRate?: string
  tenureMonths?: string
}

export function validateEmiForm(
  principal: number,
  annualRate: number,
  tenureMonths: number,
): EmiFormErrors {
  const errors: EmiFormErrors = {}

  if (!Number.isFinite(principal) || principal <= 0) {
    errors.principal = 'Loan amount must be greater than zero'
  }

  if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
    errors.annualRate = 'Interest rate must be between 0 and 100'
  }

  if (!Number.isInteger(tenureMonths) || tenureMonths <= 0) {
    errors.tenureMonths = 'Loan tenure must be a positive whole number'
  }

  return errors
}
