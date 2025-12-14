<?php
// Register Block
acf_register_block(array(
    'name'            => 'slide-container',
    'title'           => __('Slide Container'),
    'description'     => __('Container for presentation slides with transition effects'),
    'render_template' => plugin_dir_path(__FILE__) . 'template.php',
    'mode'            => 'preview',
    'category'        => 'presentations',
    'icon'            => 'slides',
    'keywords'        => array('slide', 'presentation', 'container'),
    'supports'        => array(
        'mode'            => false,
        'align'           => false,
        'anchor'          => true,
        'customClassName' => true,
        'jsx'             => true,
    )
));

// Enqueue CSS and JS on frontend only
if (!is_admin()) {
    wp_enqueue_style(
        'slides-framework-style',
        plugin_dir_url(__FILE__) . '../../css/slides.css',
        array(),
        '1.0',
        'all'
    );
    wp_enqueue_script(
        'slides-framework-js',
        plugin_dir_url(__FILE__) . '../../js/slides.js',
        array(),
        '1.0',
        true
    );
}

// Load ACF field group
$acf_json_data = plugin_dir_path(__FILE__) . 'acf.json';
$custom_fields = $acf_json_data ? json_decode(file_get_contents($acf_json_data), true) : array();
foreach ($custom_fields as $custom_field) {
    acf_add_local_field_group($custom_field);
}
