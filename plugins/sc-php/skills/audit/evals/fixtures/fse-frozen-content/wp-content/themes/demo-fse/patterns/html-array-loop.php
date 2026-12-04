<?php
/**
 * Title: Étapes du don
 * Slug: demo-fse/html-array-loop
 * Categories: demo-fse
 * Inserter: yes
 */
$demo_fse_steps = array(
	'Choisissez une formule.',
	'Confirmez votre don.',
	'Recevez le récapitulatif.',
);
?>
<!-- wp:html -->
<ol class="steps">
<?php foreach ( $demo_fse_steps as $demo_fse_step ) : ?>
	<li><?php echo esc_html( $demo_fse_step ); ?></li>
<?php endforeach; ?>
</ol>
<!-- /wp:html -->
