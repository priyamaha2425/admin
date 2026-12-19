exports.up = function(knex){
    return knex.schema.alterTable('categories', function(table){
        table.string('image', 255).nullable();
    }) ;
}


exports.down = function(knex){
    return knex.schema.alterTable('categories', function(table){
        table.dropColumn('image');
    })

}