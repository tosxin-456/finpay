const bcrypt = require("bcrypt");
const Admin = require("./models/Admin"); 

const seedAdmin = async () => {
    try {
        // Admin details
        const firstName = "Tosin";
        const lastName = "Poppins";
        const email = "tosinpoppins@gmail.com";
        const role = "admin";
        // const profile_image = "default.png"; // You can set a default profile image
        const password = "admin123"; // Replace this with a strong password in a real app

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ where: { email } });
        if (existingAdmin) {
            console.log("Admin already exists.");
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new admin
        await Admin.create({
            firstName,
            lastName,
            email,
            role,
            password: hashedPassword,
        });

        console.log("Admin seeded successfully.");
    } catch (error) {
        console.error("An error occurred while seeding the admin:", error.message);
    } finally {
        process.exit();
    }
};

seedAdmin();
