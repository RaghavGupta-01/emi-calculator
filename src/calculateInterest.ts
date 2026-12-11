/* Monthly EMI calculation using formula: (P * R * factor) / (factor - 1) and factor: (1 + R)^N */
export function calculateEMI(
  principalAmount: number,
  interestRate: number,
  tenureMonths: number,
): number {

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

  const monthlyEMI = calculateEMI(principalAmount, interestRate, tenureMonths);
  const totalInterest = monthlyEMI * tenureMonths - principalAmount;
  return totalInterest;
}
