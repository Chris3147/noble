const bcrypt = require('bcryptjs');

exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();

  const password = process.env.ADMIN_PASSWORD || 'admin123!';
  const password_hash = await bcrypt.hash(password, 10);

  await knex('users').insert([
    {
      id: 1,
      username: process.env.ADMIN_USERNAME || 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@nobleking.com',
      password_hash,
      role: 'manager'
    }
  ]);

  console.log('Seeded admin user (username/email from ENV or defaults).');
};
