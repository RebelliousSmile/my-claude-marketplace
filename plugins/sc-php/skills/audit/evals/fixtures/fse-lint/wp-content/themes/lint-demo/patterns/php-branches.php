<?php
/**
 * Title: Titre
 * Slug: lint-demo/php-branches
 * Categories: featured
 * Inserter: yes
 */
?>
<?php if ( is_user_logged_in() ) : ?>
<!-- wp:group {"className":"membre"} -->
<div class="wp-block-group membre">
<?php else : ?>
<!-- wp:group -->
<div class="wp-block-group">
<?php endif; ?>
<!-- wp:paragraph -->
<p>Texte du pattern.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
