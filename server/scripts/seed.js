import dotenv from 'dotenv';
import { connectDb } from '../src/db.js';
import { Organization } from '../src/models/Organization.js';
import { Team } from '../src/models/Team.js';
import { User } from '../src/models/User.js';

dotenv.config();

async function run() {
  const conn = await connectDb(process.env.MONGODB_URI || 'mongodb://localhost:27017/alerting_platform');

  await Promise.all([Organization.deleteMany({}), Team.deleteMany({}), User.deleteMany({})]);

  const org = await Organization.create({ name: 'Acme Corp' });
  const eng = await Team.create({ name: 'Engineering', organizationId: org._id });
  const mkt = await Team.create({ name: 'Marketing', organizationId: org._id });

  const [admin, jane, mike, sarah] = await User.insertMany([
    { name: 'John Doe', email: 'john@company.com', teamId: eng._id, role: 'admin' },
    { name: 'Jane Smith', email: 'jane@company.com', teamId: eng._id, role: 'user' },
    { name: 'Mike Johnson', email: 'mike@company.com', teamId: mkt._id, role: 'user' },
    { name: 'Sarah Wilson', email: 'sarah@company.com', teamId: mkt._id, role: 'user' }
  ]);

  console.log('Seeded IDs:', {
    org: org._id.toString(),
    teams: { eng: eng._id.toString(), mkt: mkt._id.toString() },
    users: {
      admin: admin._id.toString(),
      jane: jane._id.toString(),
      mike: mike._id.toString(),
      sarah: sarah._id.toString()
    }
  });

  await conn.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
