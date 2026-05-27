const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('./models/Employee');

dotenv.config();

const employees = [
  {
    name: 'Indian Shyam',
    email: 'shyam@example.com',
    role: 'Backend Engineer',
    department: 'Engineering',
    salary: 850000,
    rating: 5,
    payDate: '1st of Every Month'
  },
  {
    name: 'Asmit Sachan',
    email: 'asmit@example.com',
    role: 'Full Stack Developer',
    department: 'Engineering',
    salary: 1200000,
    rating: 5,
    payDate: '5th of Every Month'
  },
  {
    name: 'Divyank',
    email: 'divyank@example.com',
    role: 'UI/UX Designer',
    department: 'Design',
    salary: 750000,
    rating: 4,
    payDate: '1st of Every Month'
  },
  {
    name: 'Radhika',
    email: 'radhika@example.com',
    role: 'Product Manager',
    department: 'Marketing',
    salary: 1500000,
    rating: 5,
    payDate: '10th of Every Month'
  },
  {
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    role: 'Sales Representative',
    department: 'Sales',
    salary: 500000,
    rating: 3,
    payDate: '7th of Every Month'
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/employees')
  .then(async () => {
    console.log("MongoDB Connected for Seeding");
    await Employee.deleteMany({}); // Clear existing employees
    await Employee.insertMany(employees);
    console.log("Employees seeded successfully!");
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
