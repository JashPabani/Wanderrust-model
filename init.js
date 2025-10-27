// ==========================================
// INIT.JS - Database Seed File
// ==========================================
// Run this file to populate your database with sample data
// Usage: node init.js

const mongoose = require("mongoose");
const Listing = require("./models/listing");

// MongoDB Connection
const MONGO_URL = "mongodb://127.0.0.1:27017/wander-model";

main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

// Sample Data
const sampleListings = [
    {
        title: "Cozy Beachfront Cottage",
        description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
            filename: "listing1"
        },
        price: 2500,
        location: "Goa, Candolim",
        country: "India"
    },
    {
        title: "Modern Apartment in Mumbai",
        description: "Stay in the heart of Mumbai with stunning city views. Perfect for business travelers and tourists alike.",
        image: {
            url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            filename: "listing2"
        },
        price: 3500,
        location: "Mumbai, Bandra",
        country: "India"
    },
    {
        title: "Mountain Retreat in Manali",
        description: "A cozy mountain cabin with breathtaking views of the Himalayas. Perfect for nature lovers and adventure seekers.",
        image: {
            url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800",
            filename: "listing3"
        },
        price: 2000,
        location: "Manali, Himachal Pradesh",
        country: "India"
    },
    {
        title: "Luxury Villa in Udaipur",
        description: "Experience royal living in this luxurious villa with private pool and garden. Close to City Palace and Lake Pichola.",
        image: {
            url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
            filename: "listing4"
        },
        price: 5500,
        location: "Udaipur, Rajasthan",
        country: "India"
    },
    {
        title: "Traditional Houseboat in Kerala",
        description: "Unique stay on a traditional Kerala houseboat. Cruise through the beautiful backwaters and enjoy authentic cuisine.",
        image: {
            url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
            filename: "listing5"
        },
        price: 4000,
        location: "Alleppey, Kerala",
        country: "India"
    },
    {
        title: "Heritage Haveli in Jaipur",
        description: "Stay in a restored 200-year-old haveli with traditional Rajasthani architecture and modern amenities.",
        image: {
            url: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800",
            filename: "listing6"
        },
        price: 3200,
        location: "Jaipur, Rajasthan",
        country: "India"
    },
    {
        title: "Beachside Shack in Gokarna",
        description: "Simple beachside accommodation perfect for backpackers. Wake up to the sound of waves and stunning sunrises.",
        image: {
            url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
            filename: "listing7"
        },
        price: 1200,
        location: "Gokarna, Karnataka",
        country: "India"
    },
    {
        title: "Colonial Bungalow in Shimla",
        description: "Historic colonial-era bungalow with period furniture and modern comforts. Surrounded by pine forests.",
        image: {
            url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
            filename: "listing8"
        },
        price: 2800,
        location: "Shimla, Himachal Pradesh",
        country: "India"
    },
    {
        title: "Treehouse Stay in Wayanad",
        description: "Experience nature up close in this unique treehouse accommodation. Perfect for couples and nature enthusiasts.",
        image: {
            url: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800",
            filename: "listing9"
        },
        price: 3000,
        location: "Wayanad, Kerala",
        country: "India"
    },
    {
        title: "Urban Loft in Bangalore",
        description: "Modern loft apartment in the tech hub of India. Close to IT parks, cafes, and nightlife.",
        image: {
            url: "https://images.unsplash.com/photo-1502672260066-6bc35f0a1b0e?w=800",
            filename: "listing10"
        },
        price: 2200,
        location: "Bangalore, Koramangala",
        country: "India"
    },
    {
        title: "Desert Camp in Jaisalmer",
        description: "Authentic desert camping experience with camel rides, folk music, and traditional Rajasthani meals.",
        image: {
            url: "https://images.unsplash.com/photo-1570213489059-0aac6626cade?w=800",
            filename: "listing11"
        },
        price: 2500,
        location: "Jaisalmer, Rajasthan",
        country: "India"
    },
    {
        title: "Riverside Cottage in Rishikesh",
        description: "Peaceful cottage by the Ganges river. Perfect for yoga retreats and spiritual seekers.",
        image: {
            url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800",
            filename: "listing12"
        },
        price: 1800,
        location: "Rishikesh, Uttarakhand",
        country: "India"
    },
    {
        title: "Penthouse in Delhi",
        description: "Luxurious penthouse with panoramic city views. Modern amenities and stylish interiors.",
        image: {
            url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
            filename: "listing13"
        },
        price: 4500,
        location: "New Delhi, Saket",
        country: "India"
    },
    {
        title: "Tea Estate Bungalow in Darjeeling",
        description: "Colonial-style bungalow in a working tea estate. Enjoy tea tasting and mountain views.",
        image: {
            url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
            filename: "listing14"
        },
        price: 3300,
        location: "Darjeeling, West Bengal",
        country: "India"
    },
    {
        title: "Beach Resort Villa in Puri",
        description: "Spacious villa with private beach access. Perfect for families and beach lovers.",
        image: {
            url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800",
            filename: "listing15"
        },
        price: 3800,
        location: "Puri, Odisha",
        country: "India"
    },
    {
        title: "Farm Stay in Coorg",
        description: "Experience rural life in a coffee plantation. Participate in farm activities and enjoy organic meals.",
        image: {
            url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            filename: "listing16"
        },
        price: 1900,
        location: "Coorg, Karnataka",
        country: "India"
    },
    {
        title: "Lake View Hotel in Nainital",
        description: "Charming hotel overlooking Naini Lake. Perfect for romantic getaways and family vacations.",
        image: {
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
            filename: "listing17"
        },
        price: 2600,
        location: "Nainital, Uttarakhand",
        country: "India"
    },
    {
        title: "Historic Fort Stay in Jodhpur",
        description: "Stay in a converted fort with stunning blue city views. Royal experience with modern comforts.",
        image: {
            url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            filename: "listing18"
        },
        price: 5000,
        location: "Jodhpur, Rajasthan",
        country: "India"
    },
    {
        title: "Island Resort in Andaman",
        description: "Tropical paradise with crystal clear waters and white sandy beaches. Perfect for diving and snorkeling.",
        image: {
            url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
            filename: "listing19"
        },
        price: 6000,
        location: "Port Blair, Andaman",
        country: "India"
    },
    {
        title: "Studio Apartment in Pune",
        description: "Affordable studio apartment perfect for students and young professionals. Close to colleges and IT parks.",
        image: {
            url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            filename: "listing20"
        },
        price: 1500,
        location: "Pune, Kothrud",
        country: "India"
    }
];

const initDB = async () => {
    try {
        await Listing.deleteMany({});
        console.log("Database cleared");
        
        await Listing.insertMany(sampleListings);
        console.log("Sample data inserted successfully");
        
        console.log(`Total ${sampleListings.length} listings created`);
    } catch (err) {
        console.error("Error seeding database:", err);
    } finally {
        mongoose.connection.close();
        console.log("Database connection closed");
    }
};

initDB();