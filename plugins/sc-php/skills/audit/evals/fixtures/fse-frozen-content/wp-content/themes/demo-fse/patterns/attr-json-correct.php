<?php
/**
 * Title: Encarts
 * Slug: demo-fse/attr-json-correct
 * Categories: demo-fse
 * Inserter: yes
 */
$demo_fse_class = 'accueil';
$demo_fse_attrs = array( 'className' => $demo_fse_class );
?>
<!-- wp:group <?php echo serialize_block_attributes( $demo_fse_attrs ); ?> -->
<div class="wp-block-group <?php echo esc_attr( $demo_fse_class ); ?>"></div>
<!-- /wp:group -->
<!-- wp:group {"className":<?php echo wp_json_encode( $demo_fse_class ); ?>} -->
<div class="wp-block-group <?php echo esc_attr( $demo_fse_class ); ?>"></div>
<!-- /wp:group -->
