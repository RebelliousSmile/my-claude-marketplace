<?php
/**
 * Title: Bandeaux
 * Slug: demo-fse/attr-json-php
 * Categories: demo-fse
 * Inserter: yes
 */
$demo_fse_class = 'accueil';
?>
<!-- wp:group {"className":"<?php echo $demo_fse_class; ?>"} -->
<div class="wp-block-group <?php echo esc_attr( $demo_fse_class ); ?>"></div>
<!-- /wp:group -->
<!-- wp:group {"className":"<?php echo esc_attr( $demo_fse_class ); ?>"} -->
<div class="wp-block-group <?php echo esc_attr( $demo_fse_class ); ?>"></div>
<!-- /wp:group -->
<!-- wp:group {"className":"<?php echo wp_json_encode( $demo_fse_class ); ?>"} -->
<div class="wp-block-group <?php echo esc_attr( $demo_fse_class ); ?>"></div>
<!-- /wp:group -->
