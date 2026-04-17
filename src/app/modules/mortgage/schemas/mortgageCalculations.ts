import { mysqlTable, varchar, int } from 'drizzle-orm/mysql-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { users } from '../../user/schemas/users';
import { mortgageProfiles } from './mortgageProfiles';

export const mortgageCalculations = mysqlTable('MortgageCalcuations', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).references(() => users.tgId).notNull(),
  mortgageProfileId: int('mortgageProfileId').references(() => mortgageProfiles.id).notNull(),
  monthlyPayment: int('monthlyPayment').notNull(),
  totalPayment: int('totalPayment').notNull(),
  totalOverpaymentAmount: int('totalOverpaymentAmount').notNull(),
  possibleTaxDeduction: int('possibleTaxDeduction').notNull(),
  savingDueMotherCapital: int('savingDueMotherCapital').notNull(),
  recommendedIncome: int('recommendedIncome').notNull(),
  paymentSchedule: varchar('paymentSchedule', { length: 1028 }).notNull(),
}); 

export type MortgageCalculation = InferSelectModel<typeof mortgageCalculations>;
export type NewMortgageCalculation = InferInsertModel<typeof mortgageCalculations>;
