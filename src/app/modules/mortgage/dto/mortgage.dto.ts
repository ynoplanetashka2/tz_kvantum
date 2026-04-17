export type CreateMortgageRequest = {
  propertyPrice: number
  propertyType: string // PropertyType 
  downPaymentAmount: number
  matCapitalAmount: number | null
  matCapitalIncluded: boolean
  mortgageTermYears: number
  interestRate: number
}

export type GetMortgageRequest = {
  monthlyPayment: string
  totalPayment: string
  totalOverpaymentAmount: string
  possibleTaxDeduction: string
  savingsDueMotherCapital: string
  recommendedIncome: string
  mortgagePaymentSchedule: string
}