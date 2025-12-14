<?php
/*
Plugin Name: Presentations
Plugin URI: https://scottsaunders.design
Description: Add Presentation ACF Gutenberg Blocks and Custom Post Type.
Version: 1.0
Author: Scott Saunders
Author URI: https://scottsaunders.design
License: GPLv2 or later
Text Domain: presentations
*/

// Register Custom Post Type
add_action('init', 'register_presentations_post_type');
function register_presentations_post_type() {
    $labels = array(
        'name'                  => _x('Presentations', 'Post Type General Name', 'presentations'),
        'singular_name'         => _x('Presentation', 'Post Type Singular Name', 'presentations'),
        'menu_name'             => __('Presentations', 'presentations'),
        'name_admin_bar'        => __('Presentation', 'presentations'),
        'archives'              => __('Presentation Archives', 'presentations'),
        'attributes'            => __('Presentation Attributes', 'presentations'),
        'parent_item_colon'     => __('Parent Presentation:', 'presentations'),
        'all_items'             => __('All Presentations', 'presentations'),
        'add_new_item'          => __('Add New Presentation', 'presentations'),
        'add_new'               => __('Add New', 'presentations'),
        'new_item'              => __('New Presentation', 'presentations'),
        'edit_item'             => __('Edit Presentation', 'presentations'),
        'update_item'           => __('Update Presentation', 'presentations'),
        'view_item'             => __('View Presentation', 'presentations'),
        'view_items'            => __('View Presentations', 'presentations'),
        'search_items'          => __('Search Presentation', 'presentations'),
        'not_found'             => __('Not found', 'presentations'),
        'not_found_in_trash'    => __('Not found in Trash', 'presentations'),
        'featured_image'        => __('Featured Image', 'presentations'),
        'set_featured_image'    => __('Set featured image', 'presentations'),
        'remove_featured_image' => __('Remove featured image', 'presentations'),
        'use_featured_image'    => __('Use as featured image', 'presentations'),
        'insert_into_item'      => __('Insert into presentation', 'presentations'),
        'uploaded_to_this_item' => __('Uploaded to this presentation', 'presentations'),
        'items_list'            => __('Presentations list', 'presentations'),
        'items_list_navigation' => __('Presentations list navigation', 'presentations'),
        'filter_items_list'     => __('Filter presentations list', 'presentations'),
    );
    $args = array(
        'label'                 => __('Presentation', 'presentations'),
        'labels'                => $labels,
        'supports'              => array('title', 'editor', 'thumbnail', 'custom-fields'),
        'hierarchical'          => false,
        'public'                => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_position'         => 5,
        'menu_icon'             => 'dashicons-slides',
        'show_in_admin_bar'     => true,
        'show_in_nav_menus'     => true,
        'can_export'            => true,
        'has_archive'           => false,
        'exclude_from_search'   => false,
        'publicly_queryable'    => true,
        'capability_type'       => 'post',
        'show_in_rest'          => true,
    );
    register_post_type('presentations', $args);
}

// Register ACF Blocks
add_action('acf/init', 'presentations_acf_init');
function presentations_acf_init() {
    if (function_exists('acf_register_block')) {
        // Register ACF blocks from directories containing 'module.php' within 'active' directory
        $active_directory = __DIR__ . '/active/';
        if (is_dir($active_directory)) {
            $block_directories = glob($active_directory . '*/module.php');
            foreach ($block_directories as $module_file) {
                include_once $module_file;
            }
        }
    }
}

// Register Block Category
function presentations_block_categories($categories, $post) {
    $presentations_category = array(
        'slug'  => 'presentations',
        'title' => __('Presentations', 'presentations'),
        'icon'  => 'slides',
    );
    array_unshift($categories, $presentations_category);
    return $categories;
}
add_filter('block_categories_all', 'presentations_block_categories', 10, 2);
