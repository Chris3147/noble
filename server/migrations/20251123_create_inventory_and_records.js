exports.up = async function(knex) {
  await knex.schema.createTable('inventory_items', function(table) {
    table.increments('id').primary();
    table.string('sku').unique().nullable();
    table.string('name').notNullable();
    table.text('description').nullable();
    table.integer('quantity').notNullable().defaultTo(0);
    table.decimal('price', 12, 2).notNullable().defaultTo(0);
    table.timestamps(true, true);
  });

  await knex.schema.createTable('inventory_records', function(table) {
    table.increments('id').primary();
    table.integer('item_id').unsigned().references('id').inTable('inventory_items').onDelete('CASCADE');
    table.enu('type', ['in', 'out', 'sale', 'adjustment']).notNullable().defaultTo('adjustment');
    table.integer('quantity').notNullable();
    table.decimal('unit_price', 12, 2).nullable();
    table.text('note').nullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('inventory_records');
  await knex.schema.dropTableIfExists('inventory_items');
};
