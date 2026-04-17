import { mysqlTable, varchar, boolean, int } from 'drizzle-orm/mysql-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { users } from '../../user/schemas/users';

export const mortgageProfiles = mysqlTable('MortgageProfiles', {
  id: int('id').primaryKey().autoincrement(),
  userId: varchar('userId', { length: 255 }).references(() => users.tgId).notNull(),
  propertyPrice: int('propertyPrice').notNull(),
  propertyType: varchar('propertyType', { length: 255 }).notNull(),
  downPaymentAmount: int('downPaymentAmount').notNull(),
  matCapitalAmount: int('matCapitalAmount'),
  matCapitalIncluded: boolean('matCapitalIncluded').notNull(),
  mortgageTermYears: int('mortgageTermYears').notNull(),
  interestRate: int('interestRate').notNull(),
}); 

export type MortgageProfile = InferSelectModel<typeof mortgageProfiles>;
export type NewMortgageProfile = InferInsertModel<typeof mortgageProfiles>;