<?php
/**
 * Slide Container Block Template
 */

// Get field values
$transition = get_field('transition') ?: 'slide';
$direction = get_field('direction') ?: 'horizontal';
$arrow_position = get_field('arrow_position') ?: 'horizontal';
$dot_position = get_field('dot_position') ?: 'right';

// Build container classes
$classes = array('slides-container');
$classes[] = 'transition-' . $transition;

if ($transition === 'slide') {
    $classes[] = 'direction-' . $direction;
}

if ($arrow_position === 'vertical') {
    $classes[] = 'arrows-vertical';
}

// Add custom class if set
if (!empty($block['className'])) {
    $classes[] = $block['className'];
}

// Add anchor if set
$anchor = '';
if (!empty($block['anchor'])) {
    $anchor = 'id="' . esc_attr($block['anchor']) . '"';
}

$allowed_blocks = array('acf/slide');
?>

<div <?php echo $anchor; ?> class="<?php echo esc_attr(implode(' ', $classes)); ?>">

    <div class="slides-viewport">
        <InnerBlocks allowedBlocks="<?php echo esc_attr(wp_json_encode($allowed_blocks)); ?>" />
    </div>

    <nav class="slides-nav position-<?php echo esc_attr($dot_position); ?>"></nav>

    <button class="slides-arrow arrow-prev" aria-label="Previous slide">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
    </button>

    <button class="slides-arrow arrow-next" aria-label="Next slide">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 6 15 12 9 18"></polyline>
        </svg>
    </button>

</div>
