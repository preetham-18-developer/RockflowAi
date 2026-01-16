const fs = require('fs');
const path = require('path');
// Polyfill needed for pdf-parse usually
const { DOMMatrix } = require('dommatrix');
global.DOMMatrix = DOMMatrix;

const pdf = require('pdf-parse');

async function run() {
    console.log("Running pdf-parse reproduction...");
    try {
        // Try with a random buffer first to see if it triggers the phantom file load
        // This is not a valid PDF, so it should throw a FormatError, NOT ENOENT.
        const invalidBuffer = Buffer.from("Hello World");
        await pdf(invalidBuffer).catch(e => console.log("Invalid Buffer Result:", e.message));

        // Test 4: Call with empty buffer
        try {
            console.log("Testing with empty buffer...");
            await pdf(Buffer.from([]));
        } catch (e) {
            console.log("Empty Buffer Result:", e.message);
        }
    } catch (err) {
        console.error("CRITICAL ERROR:", err);
    }
}

run();
