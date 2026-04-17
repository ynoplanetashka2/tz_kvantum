
import { mortgageProfiles } from 'src/app/modules/mortgage/schemas/mortgageProfiles';
import { users } from '../app/modules/user/schemas/users';
import { MySql2Database } from 'drizzle-orm/mysql2';
import { mortgageCalculations } from 'src/app/modules/mortgage/schemas/mortgageCalculations';

export const databaseSchema = {
    users,
    mortgageProfiles,
    mortgageCalculations,
} as const; 

export type Database = MySql2Database<typeof databaseSchema>; 