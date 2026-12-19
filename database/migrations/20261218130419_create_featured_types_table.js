exports.up = function (knex) {
    return knex.schema.createTable('featured_types', function (table) {
        table.increments('id').primary();

        table.string('name', 255).notNullable();
        table.string('slug', 255).notNullable().unique();

        table.text('description').nullable();

        table.enu('status', ['active', 'inactive'])
            .notNullable()
            .defaultTo('active');

        table.timestamps(true, true);
    });
};

exports.down = function (knex) {
    return knex.schema.dropTableIfExists('featured_types');
};