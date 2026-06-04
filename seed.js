require('dotenv').config();

const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Article = require('./models/Article');

const seed = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Article.deleteMany();

    const users = [
      {
        firstName: 'Admin',
        lastName: 'User',
        age: '23',
        gender: 'male',
        contactNumber: '09171234567',
        email: 'admin@example.com',
        role: 'admin',
        username: 'adminuser',
        password: await bcrypt.hash('admin1234', 10),
        address: 'Valenzuela City',
        isActive: true,
      },
      {
        firstName: 'Editor',
        lastName: 'User',
        age: '22',
        gender: 'female',
        contactNumber: '09281234567',
        email: 'editor@example.com',
        role: 'editor',
        username: 'editoruser',
        password: await bcrypt.hash('editor1234', 10),
        address: 'Quezon City',
        isActive: true,
      },
      {
        firstName: 'Viewer',
        lastName: 'User',
        age: '21',
        gender: 'male',
        contactNumber: '09391234567',
        email: 'viewer@example.com',
        role: 'viewer',
        username: 'vieweruser',
        password: await bcrypt.hash('viewer1234', 10),
        address: 'Manila City',
        isActive: true,
      },
    ];

    await User.insertMany(users);

    await Article.insertMany([
      {
        title: 'Strength Training Basics',
        slug: 'strength-training-basics',
        preview:
          'Learn the fundamentals of strength training for beginners and consistent gym members.',
        paragraphs: [
          'Strength training helps improve muscle performance, posture, and overall physical capacity.',
          'A beginner program should focus on proper form, progressive overload, and recovery.',
        ],
        author: 'MJ Lifting Club',
        status: 'active',
      },
      {
        title: 'Building Consistency in Fitness',
        slug: 'building-consistency-in-fitness',
        preview:
          'Consistency is one of the most important factors in achieving fitness progress.',
        paragraphs: [
          'Fitness progress is built through repeated habits and sustainable routines.',
          'Tracking workouts and setting realistic goals can help members stay committed.',
        ],
        author: 'MJ Lifting Club',
        status: 'active',
      },
    ]);

    console.log('Seed data created successfully.');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();