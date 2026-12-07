import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../db/connect';
import type { Currency, JobCategory, JobType } from '../constants';
import { Bookmark } from '../modules/bookmarks/bookmark.model';
import { Job } from '../modules/jobs/job.model';
import { User } from '../modules/users/user.model';

const DEMO_RECRUITER = { name: 'Demo Recruiter', email: 'recruiter@demo.dev', password: 'demo12345' };

type SeedJob = {
  title: string;
  company: string;
  location: string;
  type: JobType;
  category: JobCategory;
  salary: [number, number, Currency?];
};

const JOBS: SeedJob[] = [
  { title: 'Senior React Native Developer', company: 'Zentrix Labs', location: 'Bengaluru', type: 'full-time', category: 'engineering', salary: [2400000, 3600000] },
  { title: 'Backend Engineer (Node.js)', company: 'PayNest', location: 'Pune', type: 'full-time', category: 'engineering', salary: [1800000, 2800000] },
  { title: 'Frontend Developer', company: 'Kitebird', location: 'Remote', type: 'remote', category: 'engineering', salary: [1200000, 2000000] },
  { title: 'DevOps Engineer', company: 'CloudArc', location: 'Hyderabad', type: 'full-time', category: 'engineering', salary: [2000000, 3200000] },
  { title: 'Flutter Developer Intern', company: 'AppNation', location: 'Ahmedabad', type: 'internship', category: 'engineering', salary: [180000, 300000] },
  { title: 'Data Engineer', company: 'Quantly', location: 'Gurugram', type: 'full-time', category: 'engineering', salary: [2200000, 3400000] },
  { title: 'QA Automation Engineer', company: 'Testora', location: 'Chennai', type: 'contract', category: 'engineering', salary: [900000, 1500000] },
  { title: 'Full Stack Developer (MERN)', company: 'BrightHire', location: 'Indore', type: 'full-time', category: 'engineering', salary: [800000, 1400000] },
  { title: 'Staff Software Engineer', company: 'Northwind Global', location: 'Remote', type: 'remote', category: 'engineering', salary: [140000, 190000, 'USD'] },
  { title: 'Android Developer (Kotlin)', company: 'RideSwift', location: 'Bengaluru', type: 'full-time', category: 'engineering', salary: [1600000, 2600000] },
  { title: 'Product Designer', company: 'Pixelmint', location: 'Mumbai', type: 'full-time', category: 'design', salary: [1400000, 2200000] },
  { title: 'UI/UX Designer', company: 'Nimbus Studio', location: 'Remote', type: 'remote', category: 'design', salary: [1000000, 1600000] },
  { title: 'Graphic Designer (Part-time)', company: 'Inkwell Media', location: 'Jaipur', type: 'part-time', category: 'design', salary: [300000, 500000] },
  { title: 'Design Intern', company: 'Craftly', location: 'Bengaluru', type: 'internship', category: 'design', salary: [150000, 240000] },
  { title: 'Motion Designer', company: 'Reelcraft', location: 'Mumbai', type: 'contract', category: 'design', salary: [800000, 1300000] },
  { title: 'Digital Marketing Manager', company: 'GrowthLoop', location: 'Delhi', type: 'full-time', category: 'marketing', salary: [1200000, 1800000] },
  { title: 'SEO Specialist', company: 'RankRise', location: 'Remote', type: 'remote', category: 'marketing', salary: [600000, 1000000] },
  { title: 'Content Writer', company: 'StoryForge', location: 'Kolkata', type: 'part-time', category: 'marketing', salary: [300000, 600000] },
  { title: 'Social Media Intern', company: 'Buzzhive', location: 'Pune', type: 'internship', category: 'marketing', salary: [120000, 200000] },
  { title: 'Performance Marketing Lead', company: 'ShopKart', location: 'Bengaluru', type: 'full-time', category: 'marketing', salary: [2000000, 3000000] },
  { title: 'Business Development Executive', company: 'LeadSpark', location: 'Noida', type: 'full-time', category: 'sales', salary: [500000, 800000] },
  { title: 'Inside Sales Representative', company: 'SaaSly', location: 'Remote', type: 'remote', category: 'sales', salary: [600000, 900000] },
  { title: 'Account Manager', company: 'Clientwise', location: 'Mumbai', type: 'full-time', category: 'sales', salary: [1000000, 1600000] },
  { title: 'Sales Intern', company: 'Dealflow', location: 'Hyderabad', type: 'internship', category: 'sales', salary: [100000, 180000] },
  { title: 'Enterprise Sales Manager', company: 'DataCore', location: 'Gurugram', type: 'full-time', category: 'sales', salary: [2500000, 4000000] },
  { title: 'Product Manager', company: 'Fintra', location: 'Bengaluru', type: 'full-time', category: 'product', salary: [2800000, 4200000] },
  { title: 'Associate Product Manager', company: 'Learnly', location: 'Remote', type: 'remote', category: 'product', salary: [1500000, 2200000] },
  { title: 'Product Analyst', company: 'Metricly', location: 'Pune', type: 'full-time', category: 'product', salary: [1000000, 1600000] },
  { title: 'Product Owner (Contract)', company: 'Agilio', location: 'Chennai', type: 'contract', category: 'product', salary: [1800000, 2400000] },
  { title: 'Product Management Intern', company: 'Launchpad', location: 'Bengaluru', type: 'internship', category: 'product', salary: [240000, 360000] },
  { title: 'Operations Manager', company: 'FleetGo', location: 'Delhi', type: 'full-time', category: 'operations', salary: [1200000, 1800000] },
  { title: 'Customer Support Associate', company: 'HelpNest', location: 'Remote', type: 'remote', category: 'operations', salary: [350000, 500000] },
  { title: 'HR Generalist', company: 'Peoplefirst', location: 'Ahmedabad', type: 'full-time', category: 'operations', salary: [600000, 900000] },
  { title: 'Supply Chain Analyst', company: 'Logiq', location: 'Hyderabad', type: 'full-time', category: 'operations', salary: [800000, 1200000] },
  { title: 'Office Administrator (Part-time)', company: 'Workhub', location: 'Indore', type: 'part-time', category: 'operations', salary: [240000, 360000] },
  { title: 'Technical Writer', company: 'DocuWorks', location: 'Remote', type: 'remote', category: 'other', salary: [800000, 1200000] },
  { title: 'Legal Associate', company: 'Lexora', location: 'Mumbai', type: 'full-time', category: 'other', salary: [900000, 1400000] },
  { title: 'Finance Executive', company: 'Ledgerly', location: 'Kolkata', type: 'full-time', category: 'other', salary: [600000, 900000] },
  { title: 'Research Intern', company: 'InsightLab', location: 'Bengaluru', type: 'internship', category: 'other', salary: [150000, 250000] },
  { title: 'Community Manager', company: 'Guildly', location: 'Remote', type: 'contract', category: 'other', salary: [700000, 1000000] },
];

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function applyTo(job: SeedJob, index: number): string {
  const company = slugify(job.company);
  return index % 2 === 0
    ? `https://example.com/careers/${company}/${slugify(job.title)}`
    : `hiring@${company}.example.com`;
}

function describe(job: SeedJob): string {
  return [
    `${job.company} is looking for a ${job.title} to join our team in ${job.location}.`,
    '',
    'What you will do:',
    '- Own meaningful work from idea to launch',
    '- Collaborate closely with a small, friendly team',
    '- Help us improve how we build and ship',
    '',
    'What we are looking for:',
    '- Relevant experience or strong projects to show',
    '- Clear communication and ownership',
    '- Curiosity and willingness to learn',
  ].join('\n');
}

async function seed() {
  await connectDB();

  let recruiter = await User.findOne({ email: DEMO_RECRUITER.email });
  if (!recruiter) {
    recruiter = await User.create({
      name: DEMO_RECRUITER.name,
      email: DEMO_RECRUITER.email,
      role: 'recruiter',
      passwordHash: await bcrypt.hash(DEMO_RECRUITER.password, 10),
    });
  }

  const oldJobIds = await Job.find({ postedBy: recruiter._id }).distinct('_id');
  const [{ deletedCount }] = await Promise.all([
    Job.deleteMany({ _id: { $in: oldJobIds } }),
    Bookmark.deleteMany({ job: { $in: oldJobIds } }),
  ]);

  const now = Date.now();
  const docs = JOBS.map((job, i) => {
    const createdAt = new Date(now - i * 7 * 60 * 60 * 1000);
    const doc = new Job({
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      category: job.category,
      description: describe(job),
      salary: { min: job.salary[0], max: job.salary[1], currency: job.salary[2] ?? 'INR' },
      applyTo: applyTo(job, i),
      postedBy: recruiter._id,
    });
    return { ...doc.toObject(), createdAt, updatedAt: createdAt };
  });

  await Promise.all(JOBS.map((_, i) => new Job(docs[i]).validate()));
  await Job.collection.insertMany(docs);
  await Job.syncIndexes();

  console.log(`Removed ${deletedCount} old demo jobs, inserted ${docs.length}.`);
  console.log(`Demo recruiter: ${DEMO_RECRUITER.email} / ${DEMO_RECRUITER.password}`);
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB();
    if (mongoose.connection.readyState !== 0) process.exit();
  });
