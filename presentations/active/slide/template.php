<?php
/**
 * Slide Block Template
 */

// Get field values
$slide_id = get_field('slide_id');
$background_color = get_field('background_color');

// Build attributes
$id_attr = '';
if (!empty($slide_id)) {
    $id_attr = 'id="' . esc_attr($slide_id) . '"';
}

$style_attr = '';
if (!empty($background_color)) {
    $style_attr = 'style="background-color: ' . esc_attr($background_color) . ';"';
}

// Build classes
$classes = array('slide');
if (!empty($block['className'])) {
    $classes[] = $block['className'];
}
?>

<section <?php echo $id_attr; ?> class="<?php echo esc_attr(implode(' ', $classes)); ?>" <?php echo $style_attr; ?>>
    <div class="slide-content">
        <InnerBlocks />
    </div>
</section>
