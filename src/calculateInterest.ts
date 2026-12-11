function isValidInput(
  principalAmount: number,
  interestRate: number,
  tenureMonths: number,
): boolean {
  return (
    Number.isFinite(principalAmount) &&
    Number.isFinite(interestRate) &&
    Number.isInteger(tenureMonths) &&
    principalAmount > 0 &&
    interestRate >= 0 &&
    tenureMonths > 0
  );
}

/* Monthly EMI calculation using formula: (P * R * factor) / (factor - 1) and factor: (1 + R)^N */
export function calculateEMI(
  principalAmount: number,
  interestRate: number,
  tenureMonths: number,
): number {
  if (!isValidInput(principalAmount, interestRate, tenureMonths)) {
    return 0;
  }

  if (interestRate === 0) {
    return principalAmount / tenureMonths;
  }

  const P = principalAmount;
  const R = interestRate / (12 * 100);
  const N = tenureMonths;
  const factor = Math.pow(1 + R, N);

  const EMI = (P * R * factor) / (factor - 1);
  return EMI;
}

/* Total interest calculation using total interest = EMI * tenure - principal */
export function calculateTotalInterest(
  principalAmount: number,
  interestRate: number,
  tenureMonths: number,
): number {
  if (!isValidInput(principalAmount, interestRate, tenureMonths) || interestRate === 0) {
    return 0;
  }

  const monthlyEMI = calculateEMI(principalAmount, interestRate, tenureMonths);
  const totalInterest = Math.max(0, monthlyEMI * tenureMonths - principalAmount);
  return totalInterest;
}
