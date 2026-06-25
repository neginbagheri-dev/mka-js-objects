/**
 * -------------------------------------------------------------------
 * 🎓 MARZE KHIAL ACADEMY (MKA) - OFFICIAL JS CURRICULUM
 * -------------------------------------------------------------------
 * Course: JavaScript Mastery
 * Topic: Mastering Objects, Methods & Business Logic
 * Instructor: Negin Bagheri
 * -------------------------------------------------------------------
 */

"use strict";

/* ==========================================
   PART 1: THE LEARNING LAB (Educational Content)
   ========================================== */

// 1.1 Object Declaration
const studentProfile = {
    academy: "Marze Khial",
    course: "JS Foundations",
    level: "Intermediate"
};

// 1.2 Accessing Data: Dot vs Bracket Notation
// Dot Notation: Standard and readable
const academyName = studentProfile.academy; 

// Bracket Notation: Powerful for dynamic keys or variables
const keyName = "level";
const skillLevel = studentProfile[keyName]; 

console.log(`Step 1: Learning Accessors -> ${academyName} (${skillLevel})`);


/* ==========================================
   PART 2: LOGIC & ARCHITECTURE (The Blueprint)
   ========================================== */

class Product {
    constructor(brand, model, price, discount) {
        this.brand = brand;
        this.model = model;
        this.price = price;
        this.discount = discount; // e.g., 0.15 for 15%
    }

    // Method: The "this" keyword connects logic to the object's data
    calculateFinalPrice() {
        const reduction = this.price * this.discount;
        this.finalPrice = this.price - reduction;
        return this.finalPrice;
    }

    // Method: Formatting the output for the UI/Console
    getFormattedInfo() {
        return `${this.brand} ${this.model} | Original: $${this.price} | After Discount: $${this.finalPrice}`;
    }
}


/* ==========================================
   PART 3: FINAL PROJECT (The Laptop Battle)
   ========================================== */
/**
 * Project Description: 
 * A system to compare products based on discounted prices 
 * and recommend the best value to the user.
 */

function runFinalProject() {
    // Creating Instance 01
    const laptopA = new Product("Apple", "MacBook Air M2", 1200, 0.15);
    // Creating Instance 02
    const laptopB = new Product("Asus", "ROG Strix G15", 1500, 0.10);

    // Run Calculations
    laptopA.calculateFinalPrice();
    laptopB.calculateFinalPrice();

    console.log("\n--- 🚀 MKA FINAL PROJECT: PRICE COMPARATOR ---");
    console.log(laptopA.getFormattedInfo());
    console.log(laptopB.getFormattedInfo());
    console.log("----------------------------------------------");

    // Project Logic: Decision Making
    let recommendation;
    if (laptopA.finalPrice < laptopB.finalPrice) {
        recommendation = `🏆 MKA Recommendation: ${laptopA.brand} offers the best value!`;
    } else if (laptopB.finalPrice < laptopA.finalPrice) {
        recommendation = `🏆 MKA Recommendation: ${laptopB.brand} offers the best value!`;
    } else {
        recommendation = "⚖️ Both products have the same value.";
    }

    console.log(recommendation);
    console.log(`\nVerified by: Negin Bagheri`);
    console.log("--- PROJECT END ---\n");
}

// Execution
runFinalProject();
