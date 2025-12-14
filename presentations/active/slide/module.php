<?php
// Register Block
acf_register_block(array(
    'name'            => 'slide',
    'title'           => __('Slide'),
    'description'     => __('Individual slide for presentation'),
    'render_template' => plugin_dir_path(__FILE__) . 'template.php',
    'mode'            => 'preview',
    'category'        => 'presentations',
    'icon'            => 'format-image',
    'keywords'        => array('slide', 'presentation', 'section'),
    'parent'          => array('acf/slide-container'),
    'supports'        => array(
        'mode'            => false,
        'align'           => false,
        'anchor'          => false,
        'customClassName' => true,
        'jsx'             => true,
    )
));

// Load ACF field group
$acf_json_data = plugin_dir_path(__FILE__) . 'acf.json';
$custom_fields = $acf_json_data ? json_decode(file_get_contents($acf_json_data), true) : array();
foreach ($custom_fields as $custom_field) {
    acf_add_local_field_group($custom_field);
}
