exports.up = async function (knex) {

    const exists = await knex.schema.hasColumn('products', 'slug');

    if (!exists) {
        await knex.schema.alterTable('products', function (table) {
            table.string('slug', 255).nullable();
        });
    }

    // Generate unique slugs for existing products
    await knex('products')
        .where(function () {
            this.whereNull('slug').orWhere('slug', '');
        })
        .update({
            slug: knex.raw("CONCAT('product-', id)")
        });

    // Add unique constraint
    const indexes = await knex.raw("SHOW INDEX FROM products WHERE Key_name = 'products_slug_unique'");

    if (indexes[0].length === 0) {
        await knex.schema.alterTable('products', function (table) {
            table.unique(['slug'], 'products_slug_unique');
        });
    }
};

exports.down = async function (knex) {
    await knex.schema.alterTable('products', function (table) {
        table.dropUnique(['slug'], 'products_slug_unique');
        table.dropColumn('slug');
    });
};