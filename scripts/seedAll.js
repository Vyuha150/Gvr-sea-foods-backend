const { execSync } = require("child_process");
const path = require("path");

console.log("🌱 Starting database seeding process...\n");

const scripts = [
  { name: "Products", file: "seedProducts.js" },
  { name: "Gallery", file: "seedGallery.js" },
  { name: "Certifications", file: "seedCertifications.js" },
];

const runScript = (scriptFile) => {
  try {
    console.log(`📦 Seeding ${scriptFile}...`);
    execSync(`node ${path.join(__dirname, scriptFile)}`, {
      stdio: "inherit",
    });
    console.log(`✅ ${scriptFile} completed\n`);
  } catch (error) {
    console.error(`❌ Error running ${scriptFile}:`, error.message);
    process.exit(1);
  }
};

(async () => {
  try {
    for (const script of scripts) {
      console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
      console.log(`  Seeding ${script.name}`);
      console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
      runScript(script.file);
    }

    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("  🎉 All data seeded successfully!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  } catch (error) {
    console.error("\n❌ Seeding process failed:", error.message);
    process.exit(1);
  }
})();
