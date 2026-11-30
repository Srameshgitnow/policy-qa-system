import { query } from '../connection.js';
import { logger } from '../../utils/logger.js';
const seedPolicies = [
    {
        title: 'Child Benefit: 2026-2027 rates',
        category: 'benefits',
        source: 'gov.uk',
        url: 'https://www.gov.uk/child-benefit/what-youll-get',
        sourceDate: '2026-04-06',
        content: `Child Benefit is a payment to help with the cost of bringing up children.

Current rates from 6 April 2026:
- Eldest or only child: £27.05 per week
- Each additional child: £17.90 per week

Example for 2 children:
- Eldest or only child: £27.05 per week
- Additional child: £17.90 per week
- Total: £44.95 per week (£2,337.40 per year, using 52 weeks)

High Income Child Benefit Charge:
The charge threshold is over £60,000 for tax years starting from 2024-2025. It was over £50,000 for tax years up to and including 2023-2024.

The charge is 1% of Child Benefit for every £200 of adjusted net income over £60,000 for tax years starting from 2024-2025. It is 100% at over £80,000.

Official source: https://www.gov.uk/child-benefit/what-youll-get
Charge guidance: https://www.gov.uk/child-benefit-tax-charge`
    },
    {
        title: 'UK first adult passport: documents',
        category: 'passports',
        source: 'gov.uk',
        url: 'https://www.gov.uk/apply-first-adult-passport/what-documents-you-need-to-apply',
        sourceDate: '2026-11-26',
        content: `When applying for a first adult UK passport, the documents you need depend on your birth and circumstances.

For applicants born or adopted in the UK, HM Passport Office guidance requires original documents. A full birth or adoption certificate is needed. Applicants born on or after 1 January 1983 may also need evidence about a parent's UK nationality or immigration status, as listed by GOV.UK.

For applicants born outside the UK, naturalisation or registration certificates and passport evidence may be required. If circumstances do not match the guidance, applicants are told to use the passport application guidance booklet or follow the document requirements shown during the online application.

You must send original documents; photocopies are not accepted. You need an official copy if the original certificate is unavailable. Documents not in English or Welsh need a certified translation.

Official source: https://www.gov.uk/apply-first-adult-passport/what-documents-you-need-to-apply
Main application service: https://www.gov.uk/apply-first-adult-passport`
    },
    {
        title: 'Universal Credit - How Much You Can Get',
        category: 'benefits',
        source: 'gov.uk',
        url: 'https://gov.uk/universal-credit',
        sourceDate: '2024-01-01',
        content: `Universal Credit is a monthly payment for people who are out of work, on a low income, or unable to work.

Standard allowance rates (2024-2025):
- Single person under 25: £292.60 per month
- Single person 25 and over: £368.74 per month
- Couple (both 25+): £578.82 per month

Additional amounts may be added if you:
- Have children (child element)
- Have disabilities or health conditions (limited capability for work element)
- Are a carer (carer element)
- Have housing costs (housing element)

You must:
- Be at least 18 (or 16-17 in certain circumstances)
- Be a UK resident
- Have less than £16,000 in capital/savings
- Not be studying full-time

Your payment is reduced if you earn money, but you can earn £435 per month (£180 if you have a partner and one of you gets limited capability work element) before your Universal Credit is affected.`
    },
    {
        title: 'Statutory Maternity Allowance',
        category: 'maternity',
        source: 'gov.uk',
        url: 'https://gov.uk/maternity-allowance',
        sourceDate: '2024-01-01',
        content: `Statutory Maternity Allowance helps women who cannot get Statutory Maternity Pay.

Rate: £184.03 per week for up to 39 weeks (2024-2025)

You qualify if you:
- Are pregnant or have just had a baby
- Have been self-employed or worked for someone else for at least 2 years
- Have earned on average at least £30 per week (over a 13-week assessment period)
- Are not entitled to Statutory Maternity Pay
- Stop work for your pregnancy/birth/miscarriage

You cannot get Maternity Allowance if:
- You're employed but entitled to Statutory Maternity Pay
- You're in prison
- You're not a UK resident

Payment usually starts 2 weeks before your due date and continues for up to 39 weeks.`
    }
];
async function seedDatabase() {
    logger.info('Seeding database with sample policies...');
    await query('DELETE FROM policies');
    for (const policy of seedPolicies) {
        try {
            await query(`INSERT INTO policies (title, category, source, url, source_date, content)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT DO NOTHING`, [policy.title, policy.category, policy.source, policy.url, policy.sourceDate, policy.content]);
            logger.info(`✓ Seeded policy: ${policy.title}`);
        }
        catch (error) {
            logger.error(`✗ Failed to seed policy ${policy.title}:`, error);
        }
    }
    logger.info('Database seeding completed');
}
seedDatabase().catch(error => {
    logger.error('Seeding failed:', error);
    process.exit(1);
});
//# sourceMappingURL=policies.js.map