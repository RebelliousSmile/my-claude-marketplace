<?php
/**
 * Title: Chiffres du site
 * Slug: demo-fse/stats-promised
 * Description: Chiffres du site, à tenir à jour par la rédaction.
 * Categories: demo-fse
 * Inserter: yes
 */
$demo_fse_stats = array( 818, 3801 );
?>
<!-- wp:heading -->
<h2 class="wp-block-heading"><?php echo esc_html__( 'Tests publiés et parties chronométrées', 'demo-fse' ); ?></h2>
<!-- /wp:heading -->
<?php foreach ( $demo_fse_stats as $demo_fse_stat ) : ?>
<!-- wp:paragraph -->
<p><?php echo esc_html( number_format_i18n( $demo_fse_stat ) ); ?></p>
<!-- /wp:paragraph -->
<?php endforeach; ?>
