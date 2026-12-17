exports.up = function (knex) {
    return knex.schema.createTable('products', function (table) {
        table.increments('id').primary();

        table.string('name', 255).notNullable();
        table.text('description').nullable();
        table.string('image', 255).nullable();

        table.decimal('price', 10, 2).notNullable();
        table.integer('stock').unsigned().defaultTo(0);
        table.enu('status', ['active', 'inactive'])
            .notNullable()
            .defaultTo('active');

        table.timestamps(true, true);
    });
};

exports.down = function (knex) {
    return knex.schema.dropTableIfExists('products');
};