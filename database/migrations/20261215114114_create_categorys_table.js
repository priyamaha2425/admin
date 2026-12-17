exports.up = function (knex) {
    return knex.schema.createTable('categories', function (table) {
        table.increments('id').primary();

        table.string('name', 255).notNullable();
        table.string('slug', 255).notNullable().unique();

        table.text('description').nullable();
        table.string('type', 100).nullable();

        table.integer('parent_id')
            .unsigned()
            .nullable()
            .references('id')
            .inTable('categories')
            .onDelete('SET NULL');

        table.enu('status', ['active', 'inactive'])
            .notNullable()
            .defaultTo('active');

        table.timestamps(true, true);
    });
};

exports.down = function (knex) {
    return knex.schema.dropTableIfExists('categories');
};