const bcrypt = require("bcrypt");
const Admin = require("./models/Admin"); 

function generateApiKey(length = 50) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}:<>?';
    let apiKey = '';
    for (let i = 0; i < length; i++) {
        apiKey += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return apiKey;
}

// const key = generateApiKey()
// console.log(key)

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
        const apiKey = generateApiKey();
        // Create new admin
        await Admin.create({
            firstName,
            lastName,
            email,
            role,
            password: hashedPassword,
            apiKey
        });

        console.log("Admin seeded successfully.");
    } catch (error) {
        console.error("An error occurred while seeding the admin:", error.message);
    } finally {
        process.exit();
    }
};

seedAdmin();
