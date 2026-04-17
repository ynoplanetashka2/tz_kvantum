import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { mortgageProfiles } from './schemas/mortgageProfiles';
import { mortgageCalculations } from './schemas/mortgageCalculations';
import { Database } from '../../../database/schema';
import { type CreateMortgageRequest, type GetMortgageRequest } from './dto/mortgage.dto';


@Injectable()
export class MortgageService {
  constructor(
    @Inject('DATABASE') private readonly db: Database,
  ) { }

  async createMortgage(req: CreateMortgageRequest) {
    const totalDebt = req.propertyPrice - req.downPaymentAmount - (req.matCapitalIncluded ? req.matCapitalAmount : 0)!;
    const mortgageTermMonths = req.mortgageTermYears * 12;
    const monthlyRate = req.interestRate / 12 / 100;
    const monthlyPayment = totalDebt * monthlyRate * (1 + monthlyRate) ** mortgageTermMonths / ((1 + monthlyRate) ** mortgageTermMonths - 1)
    const totalPayment = monthlyPayment * mortgageTermMonths;
    const totalOverpaymentAmount = totalPayment - totalDebt;

    const newMortgageProfileId = await this.db.transaction(async (tx) => {
      const newMortgage = await tx.insert(mortgageProfiles).values({
        userId: '', // работает не корректно, но ничего про расчет этого свойства нге было в тз
        downPaymentAmount: req.downPaymentAmount,
        interestRate: req.interestRate,
        matCapitalIncluded: req.matCapitalIncluded,
        matCapitalAmount: req.matCapitalAmount,
        mortgageTermYears: req.mortgageTermYears,
        propertyPrice: req.propertyPrice,
        propertyType: req.propertyType,
      })
      const newMortgageProfileId = newMortgage[0].insertId;
      tx.insert(mortgageCalculations).values({
        userId: '', // работает не корректно, но ничего про расчет этого свойства нге было в тз
        totalPayment,
        monthlyPayment,
        mortgageProfileId: newMortgageProfileId,
        paymentSchedule: '',
        possibleTaxDeduction: 0,
        recommendedIncome: 2 * monthlyPayment, // работает не корректно, но ничего про расчет этого свойства нге было в тз
        savingDueMotherCapital: req.matCapitalAmount ?? 0, // работает не корректно, но ничего про расчет этого свойства нге было в тз
        totalOverpaymentAmount,
      })
      return newMortgageProfileId;
    })

    return newMortgageProfileId;
  }

  async getMortgage(mortgageId: number): Promise<GetMortgageRequest> {
    const queryResult = await this.db.select().from(mortgageProfiles).where(eq(mortgageProfiles.id, mortgageId));
    if (queryResult.length === 0) {
      throw new NotFoundException()
    }
    const mortgage = queryResult.at(0)!;
    const mortgageCalculation = (await this.db.select().from(mortgageCalculations).where(eq(mortgageCalculations.id, mortgageId))).at(0)!;
    return {
      monthlyPayment: String(mortgageCalculation.monthlyPayment),
      possibleTaxDeduction: String(mortgageCalculation.possibleTaxDeduction),
      recommendedIncome: String(mortgageCalculation.recommendedIncome),
      totalOverpaymentAmount: String(mortgageCalculation.totalOverpaymentAmount),
      totalPayment: String(mortgageCalculation.totalPayment),
      mortgagePaymentSchedule: '',
      savingsDueMotherCapital: String(mortgage.matCapitalAmount ?? 0),
    }
  }
}
