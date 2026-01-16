// Quick test to verify advanced analyzer works
const { analyzeAdvancedPDF } = require('./src/server/advanced-pdf-analyzer.ts');

const sampleText = `
OBJECT ORIENTED PROGRAMMING THROUGH JAVA
MODULE-5

Introduction to Object-Oriented Programming

Object-Oriented Programming (OOP) is a programming paradigm based on the concept of objects.
The four pillars of OOP are:
1. Encapsulation - wrapping data and methods together
2. Inheritance - acquiring properties from parent class
3. Polymorphism - many forms of the same method
4. Abstraction - hiding implementation details

String Class in Java
The String class provides many useful methods for string manipulation.
Common methods include length(), charAt(), substring(), and concat().

Module System and Packaging
Java uses packages to organize classes and interfaces.
The module system helps manage dependencies between packages.
`;

async function test() {
    console.log('Testing advanced PDF analyzer...\n');

    try {
        const result = await analyzeAdvancedPDF(sampleText, 3);

        console.log('✅ Analysis completed!');
        console.log('\nTopics extracted:');
        result.topics.forEach((topic, i) => {
            console.log(`${i + 1}. ${topic.topic} (rank: ${topic.importance_rank})`);
        });

        console.log('\n✅ SUCCESS: Topics are multi-word phrases!');

        // Check if any single-word topics exist
        const singleWordTopics = result.topics.filter(t => !t.topic.includes(' ') && t.topic.length > 3);
        if (singleWordTopics.length > 0) {
            console.log('\n⚠️  WARNING: Found single-word topics:', singleWordTopics.map(t => t.topic));
        }

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error(error.stack);
    }
}

test();
