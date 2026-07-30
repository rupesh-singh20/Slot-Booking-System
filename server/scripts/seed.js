require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("../models/Service");
const connectDB = require("../config/db");

const services = [
  {
    name: "Senior Mobility Assessment",
    description:
      "A comprehensive evaluation of your current mobility, flexibility, and movement patterns. Our specialist will assess joint range of motion, gait, and posture to create a personalized improvement plan tailored for seniors.",
    duration: 60,
    price: 1200,
    category: "Assessment",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600",
    isActive: true,
  },
  {
    name: "Physiotherapy Session",
    description:
      "One-on-one physiotherapy session designed for senior needs. Focuses on pain relief, improving strength, restoring function after injury, and managing chronic conditions like arthritis and back pain.",
    duration: 45,
    price: 1500,
    category: "Therapy",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
    isActive: true,
  },
  {
    name: "Balance & Fall Prevention",
    description:
      "A targeted program to improve balance, coordination, and core stability. This session helps reduce the risk of falls — one of the leading causes of injury among seniors — through safe, guided exercises.",
    duration: 45,
    price: 1000,
    category: "Prevention",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600",
    isActive: true,
  },
  {
    name: "Strength & Flexibility Training",
    description:
      "A low-impact strength and flexibility workout program specifically designed for older adults. Improve muscle tone, joint health, and overall endurance in a safe and supportive environment.",
    duration: 60,
    price: 900,
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=600",
    isActive: true,
  },
  {
    name: "Wellness Consultation",
    description:
      "A holistic wellness consultation covering nutrition, sleep, mental well-being, and activity levels. Our wellness advisor will help you build sustainable healthy habits suited to your age and lifestyle.",
    duration: 30,
    price: 800,
    category: "Consultation",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",
    isActive: true,
  },
  {
    name: "Assisted Exercise Session",
    description:
      "A fully supervised and assisted exercise session for seniors who need additional support. Our trained staff guide you through gentle movements to improve circulation, strength, and mood safely.",
    duration: 60,
    price: 1100,
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600",
    isActive: true,
  },
];

const seedDB = async () => {
  await connectDB();

  // Clear existing services
  await Service.deleteMany({});
  console.log("Cleared existing services.");

  // Insert fresh seed data
  await Service.insertMany(services);
  console.log(`${services.length} services inserted successfully.`);

  mongoose.connection.close();
};

seedDB().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
