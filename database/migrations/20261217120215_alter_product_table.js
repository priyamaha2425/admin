exports.up = async function (knex) {
    await knex.schema.alterTable('products', function(table){
        table.integer('category_id')
            .unsigned()
            .nullable()
            .references('id')
            .inTable('categories')
            .onDelete('SET NULL');
    });
};


exports.down = async function(knex){
    await knex.schema.alterTable('products', function(table){
        table.dropForeign('category_id');
        table.dropColumn('category_id');
    });
};