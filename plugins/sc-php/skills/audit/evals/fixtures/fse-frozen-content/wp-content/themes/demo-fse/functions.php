<?php
add_action(
	'init',
	function () {
		register_block_pattern_category( 'demo-fse', array( 'label' => __( 'Démo FSE', 'demo-fse' ) ) );
	}
);
