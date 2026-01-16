// Seed script for predefined modules
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const MODULE_5_CONTENT = {
    EXAM_SUMMARY: `Module-5 focuses on two major areas in Java:

A. Java String Handling

String class methods:

• Extracting characters (charAt, getChars, substring)

• Comparing strings (compareTo, equals, startsWith, etc.)

• Modifying strings (concat, replace, trim)

• Searching strings (indexOf, lastIndexOf)

• Difference between String, StringBuffer, and StringBuilder

• String.format() for formatted output

B. Multithreading in Java

• Thread lifecycle and states

• Creating threads (Thread class & Runnable interface)

• Thread synchronization

• Race conditions and deadlocks

• Inter-thread communication (wait, notify, notifyAll)

• Thread priority

• Exception handling in multithreaded programs`,

    ELI5: `Strings in Java

A String is just text like "Hello".

Java gives ready-made tools (methods) to:

• Pick a letter from text

• Compare two texts

• Change text

• Find words inside text

String vs StringBuilder vs StringBuffer

• String → Cannot be changed once created

• StringBuilder → Can be changed, very fast, not safe for multiple threads

• StringBuffer → Can be changed, slower, safe for multiple threads

Threads

A thread is like doing multiple tasks at the same time.

Example: Listening to music while downloading a file.

Synchronization

Prevents two threads from changing the same data at the same time.

Like allowing only one person into an exam hall at a time.`,

    NOTES: `A. String Class Methods

1. Extracting Characters

• charAt(int index) → returns character

• getChars() → copies characters to array

• length() → number of characters

• toCharArray() → converts string to char array

2. String Comparison

• compareTo() → lexicographical comparison

• equals() → content comparison

• equalsIgnoreCase()

• startsWith(), endsWith()

• regionMatches()

3. Modifying Strings

• substring()

• concat()

• replace()

• trim()

4. Searching Strings

• indexOf()

• lastIndexOf()

B. String vs StringBuilder vs StringBuffer

| Feature      | String    | StringBuilder | StringBuffer |
|--------------|-----------|---------------|--------------|
| Mutability   | Immutable | Mutable       | Mutable      |
| Thread Safe  | Yes       | No            | Yes          |
| Performance  | Slow      | Fast          | Medium       |
| Use Case     | Fixed text| Single-thread | Multi-thread |

C. String.format()

• Works like printf

• Used to format numbers, strings, floats

• Example placeholders:
  - %d → integer
  - %f → float
  - %s → string
  - %x → hex

D. Thread Lifecycle

States:

• New

• Runnable

• Running

• Waiting / Sleeping / Blocked

• Dead

E. Thread Synchronization

• Prevents race conditions

• Uses synchronized keyword

• Can synchronize:
  - Method
  - Block
  - Static method

F. Inter-Thread Communication

• wait() → thread pauses & releases lock

• notify() → wakes one waiting thread

• notifyAll() → wakes all waiting threads

G. Deadlock

• Circular waiting of threads

• Avoid using:
  - Proper lock order
  - wait() and notifyAll()

H. Creating Threads

1. Extending Thread

• Override run()

• Call start()

2. Implementing Runnable

• Implement run()

• Pass object to Thread constructor`,

    FLASHCARDS: `Q: What is String immutability?
A: String value cannot be changed once created.

Q: Which is fastest for string modification?
A: StringBuilder

Q: Which method compares content of strings?
A: equals()

Q: What causes race condition?
A: Multiple threads accessing shared data without synchronization.

Q: Which method releases lock?
A: wait()

Q: Default thread priority?
A: 5 (NORM_PRIORITY)

Q: How many thread states?
A: Five (New, Runnable, Running, Non-Runnable, Dead)`,

    QUIZ: `MCQs

1. Which class is immutable?

A) StringBuilder

B) StringBuffer

C) String

✅ Answer: C

2. Which method finds last occurrence?

A) indexOf

B) lastIndexOf

✅ Answer: B

3. Which keyword ensures synchronization?

A) final

B) synchronized

✅ Answer: B

4. Deadlock occurs due to:

A) High priority

B) Circular dependency

✅ Answer: B`
};

const PROFESSIONAL_CONTENT = {
    EXEC_SUMMARY: `EXECUTIVE SUMMARY - 2024 Business Performance

Overview
Analysis of 12-month business performance data reveals strong growth trajectory with consistent profitability improvements.

Key Highlights

Revenue Growth
• Total Annual Revenue: $729,000
• Year-over-Year Growth: 78% (from $45K to $80K monthly)
• Average Monthly Revenue: $60,750
• Strong upward trend maintained throughout the year

Profitability Metrics
• Total Annual Profit: $279,000
• Profit Margin: 38.3% average
• Best Month: December ($37K profit, 46% margin)
• Consistent month-over-month improvement

Customer Metrics
• Total Customers: 188 (by year-end)
• Customer Growth: 57% increase
• Retention Rate: 96% average (peaked at 99%)
• Excellent customer satisfaction

Strategic Implications
The data demonstrates successful execution of growth strategy. The combination of revenue expansion and margin improvement indicates operational efficiency gains. High retention rates suggest strong product-market fit.`,

    VISUAL_ANALYSIS: `BUSINESS DASHBOARD - 2024 Performance

Chart 1: Revenue Trend (Line Chart)
Monthly Revenue Growth
Jan: $45K → Dec: $80K
Clear upward trajectory with 78% annual growth
Consistent month-over-month increases

Chart 2: Profit by Month (Bar Chart)
Profit Analysis
Q1 Average: $15.3K
Q2 Average: $18.0K  
Q3 Average: $26.0K
Q4 Average: $33.7K
Progressive quarterly improvement

Chart 3: Customer Retention Rate (Line Chart)
Retention Excellence
Range: 91% - 99%
Average: 96%
Peak in Dec: 99%
Industry-leading performance

Chart 4: Revenue vs Expenses (Dual-Axis Chart)
Efficiency Gains
Revenue growth: 78%
Expense growth: 34%
Margin expansion: Strong
Cost control effective

Key Performance Indicators

| Metric | Value | Status |
|--------|-------|--------|
| Annual Revenue | $729K | ✅ Excellent |
| Profit Margin | 38.3% | ✅ Strong |
| Customer Count | 188 | ✅ Growing |
| Retention Rate | 96% | ✅ Best-in-class |`,

    ACTIONS: `ACTION ITEMS - Strategic Priorities

Priority 1: Scale Infrastructure
• Objective: Support 300+ customers by Q2 2025
• Timeline: Immediate (Q1 2025)
• Owner: Operations Team
• Rationale: Current growth trajectory will exceed capacity

Priority 2: Expand Sales Team
• Objective: Hire 3 additional sales representatives
• Timeline: Q1 2025
• Owner: Sales Leadership
• Rationale: Revenue growth potential exceeds current capacity

Priority 3: Customer Success Investment
• Objective: Maintain 95%+ retention as we scale
• Timeline: Ongoing
• Owner: Customer Success Team
• Rationale: Protect our competitive advantage

Priority 4: Product Innovation
• Objective: Launch 2 new features based on customer feedback
• Timeline: Q2 2025
• Owner: Product Team
• Rationale: Sustain growth momentum

Priority 5: Financial Planning
• Objective: Secure $500K growth capital
• Timeline: Q1 2025
• Owner: Finance/CEO
• Rationale: Fund scaling initiatives`,

    RISKS: `RISK ASSESSMENT - 2024 Analysis

Risk 1: Scaling Challenges
• Probability: High
• Impact: Critical
• Description: Rapid growth may strain operational capacity
• Mitigation: Priority infrastructure investment
• Timeline: Immediate action required

Risk 2: Customer Concentration
• Probability: Medium
• Impact: High
• Description: Revenue may be concentrated in few large clients
• Mitigation: Diversify customer base
• Timeline: Q1-Q2 2025

Risk 3: Market Competition
• Probability: High
• Impact: Medium
• Description: Strong performance may attract competitors
• Mitigation: Accelerate product innovation
• Timeline: Ongoing monitoring

Risk 4: Talent Retention
• Probability: Medium
• Impact: High
• Description: Growth requires retaining key team members
• Mitigation: Competitive compensation, equity plans
• Timeline: Q1 2025 review

Risk Priority Matrix

| Risk | Probability | Impact | Priority |
|------|-------------|--------|----------|
| Scaling | High | Critical | P1 |
| Concentration | Medium | High | P2 |
| Competition | High | Medium | P2 |
| Talent | Medium | High | P3 |`,

    EMAIL: `Subject: Outstanding 2024 Performance - Strategic Review for 2025

Team,

I've completed the analysis of our 2024 business data, and I'm excited to share exceptional results:

2024 Highlights:
• Revenue grew 78% from $45K to $80K monthly ($729K annual)
• Maintained 38% profit margins while scaling
• Customer base expanded 57% to 188 customers
• Achieved 96% average retention (99% in December!)

What This Means:
We've proven product-market fit and scalable unit economics. The combination of revenue growth and margin expansion is rare and valuable.

2025 Strategic Focus:

Infrastructure & Capacity
• Scale operations to support 300+ customers
• Invest in automation and tooling

Team Expansion
• Add 3 sales reps to capture demand
• Strengthen customer success organization

Product & Innovation
• Launch 2 major features in Q2
• Continue customer-driven development

Financial Planning
• Secure $500K growth capital
• Maintain disciplined spending

Key Risks to Manage:
1. Operational scaling challenges
2. Customer concentration
3. Competitive response
4. Talent retention

I'd like to schedule a leadership offsite next week to finalize our 2025 plan. Please review the attached detailed analysis and come prepared with your priorities.

Congratulations on an outstanding year. Let's make 2025 even better.

Best,
[Your Name]`,

    QA: `Q&A - 2024 Business Performance

Q: What was our total revenue for 2024?
A: $729,000 in total annual revenue, with monthly revenue growing from $45K in January to $80K in December, representing 78% growth.

Q: How profitable were we?
A: We maintained an average profit margin of 38.3% throughout the year, with total annual profit of $279,000. Margins improved from 29% in Q1 to 46% by December.

Q: What's our customer retention rate?
A: Exceptional - 96% average retention rate for the year, peaking at 99% in December. This is significantly above industry standards.

Q: How many new customers did we acquire?
A: We grew from 120 customers in January to 188 by December, a 57% increase representing 68 net new customers.

Q: What's driving the revenue growth?
A: Three factors: (1) New customer acquisition, (2) High retention rates, (3) Efficient cost management allowing reinvestment in growth.

Q: What are our biggest risks?
A: Primary risks are operational scaling challenges, potential customer concentration, competitive response to our success, and talent retention as we grow.

Q: What should we prioritize in 2025?
A: Focus on infrastructure scaling, sales team expansion, maintaining our retention excellence, and securing growth capital.

Q: How do our margins compare to industry?
A: 38% profit margins in software/SaaS are excellent, especially while growing rapidly. This indicates strong unit economics and pricing power.`
};

async function seedProfessionalContent() {
    console.log('📊 Seeding Professional Business Content...');

    const businessModule = await prisma.predefinedModule.upsert({
        where: { code: 'BUSINESS-2024' },
        update: {},
        create: {
            code: 'BUSINESS-2024',
            title: '2024 Business Performance Analysis',
            description: 'Comprehensive business analytics with revenue, profit, and customer metrics',
        },
    });

    console.log('✅ Created or found Business Module:', businessModule.id);

    const professionalRoles = [
        { type: 'EXEC_SUMMARY', content: PROFESSIONAL_CONTENT.EXEC_SUMMARY },
        { type: 'VISUAL_ANALYSIS', content: PROFESSIONAL_CONTENT.VISUAL_ANALYSIS },
        { type: 'ACTIONS', content: PROFESSIONAL_CONTENT.ACTIONS },
        { type: 'RISKS', content: PROFESSIONAL_CONTENT.RISKS },
        { type: 'EMAIL', content: PROFESSIONAL_CONTENT.EMAIL },
        { type: 'QA', content: PROFESSIONAL_CONTENT.QA },
    ];

    for (const { type, content } of professionalRoles) {
        await prisma.moduleContent.upsert({
            where: {
                moduleId_roleType: {
                    moduleId: businessModule.id,
                    roleType: type,
                },
            },
            update: { content },
            create: {
                moduleId: businessModule.id,
                roleType: type,
                content,
            },
        });
        console.log(`✅ Created/Updated professional content for: ${type}`);
    }
}

async function main() {
    console.log('🌱 Starting seed for predefined modules...');

    // Seed Module-5 (Student content)
    const module5 = await prisma.predefinedModule.upsert({
        where: { code: 'MODULE-5' },
        update: {},
        create: {
            code: 'MODULE-5',
            title: 'Java String Handling & Multithreading',
            description: 'Comprehensive module covering Java String operations and multithreading concepts',
        },
    });

    console.log('✅ Created or found Module-5:', module5.id);

    const roleTypes = [
        { type: 'EXAM_SUMMARY', content: MODULE_5_CONTENT.EXAM_SUMMARY },
        { type: 'ELI5', content: MODULE_5_CONTENT.ELI5 },
        { type: 'NOTES', content: MODULE_5_CONTENT.NOTES },
        { type: 'FLASHCARDS', content: MODULE_5_CONTENT.FLASHCARDS },
        { type: 'QUIZ', content: MODULE_5_CONTENT.QUIZ },
    ];

    for (const { type, content } of roleTypes) {
        await prisma.moduleContent.upsert({
            where: {
                moduleId_roleType: {
                    moduleId: module5.id,
                    roleType: type,
                },
            },
            update: { content },
            create: {
                moduleId: module5.id,
                roleType: type,
                content,
            },
        });
        console.log(`✅ Created/Updated content for role: ${type}`);
    }

    // Seed Professional Content
    await seedProfessionalContent();

    console.log('🎉 Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
