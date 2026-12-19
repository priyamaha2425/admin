exports.up = function(knex){
    return knex.schema.alterTable('products', function(table){
        table.integer('featured_type_id')
            .unsigned()
            .nullable()
            .references('id')
            .inTable('featured_types')
            .onDelete('SET NULL');
    })
}

exports.down = function(knex){
    return knex.schema.alterTable('products', function(table){
        table.dropForeign('featured_type_id');
        table.dropColumn('featured_type_id');
    })
}