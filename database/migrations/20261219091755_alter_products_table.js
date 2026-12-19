exports.up = function(knex){
    return knex.schema.alterTable('products',function(table){
        table.string('SKU', 255).nullable();
        table.string('short_description', 255).nullable();
        table.decimal('sale_price', 10, 2).notNullable();
    })
}

exports.down = function(knex){
    return knex.schema.alterTable('products',function (table){
        table.dropColumn(['SKU', 'sale_price', 'short_description']);
    })
}