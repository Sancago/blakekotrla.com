# Blake's portrait treatment

Tool: built-in ImageGen, edit mode.

Source: Blake's supplied portrait. The original optimized photo remains at `public/images/blake-kotrla.webp`.

## Current hero cutout

The built-in ImageGen edit produced the transparent foreground in `public/images/blake-kotrla-cutout.webp`. The monitor displays the cutout in its original colors. CSS supplies the amber test bars and glass texture.

The Waveform view uses `public/images/blake-kotrla-waveform.webp`. Its horizontal axis spans the occupied columns of the cutout. The vertical axis shows portrait luma from 0 to 100%. Pixels contribute to a 720 by 320 density plot in proportion to their opacity, using Rec. 709 luma weights on the original color pixels. Brighter traces indicate more pixels at that level.

The Vectorscope view uses `public/images/blake-kotrla-vectorscope.webp`. The trace plots the cutout’s Cb and Cr values, weighted by opacity, against six 75% color-bar targets. The center represents neutral colors. [ITU-R BT.709, Table 3](https://www.itu.int/rec/R-REC-BT.709/en)

### Edit prompt

Use case: background-extraction. Image 1 is the edit target. Extract only Blake from his supplied photograph on a genuinely transparent background. Preserve his exact identity, expression, face, beard, transparent glasses, cap silhouette, shoulders, shirt, lighting, skin texture and photographic color. Preserve the original camera angle, crop and bottom edge of the torso. Remove the entire room, including background visible around the glasses. Clean natural edges, no halo, no stroke, no cast shadow, no added text, no dithering, no retouching. This is a foreground cutout for compositing over the website's apricot panel.

## Earlier duotone asset

The edited portrait is saved as `public/images/blake-kotrla-duotone.png`, with an optimized WebP copy at `public/images/blake-kotrla-duotone.webp`.

## Earlier duotone prompt

Use case: style-transfer. Asset type: edited personal portrait for a graphic production portfolio homepage. Input image: Image 1 is the edit target, the supplied real photograph of Blake wearing a cap and glasses. Primary request: apply a dithered duotone print treatment using warm vivid orange #ff9021 and near-black charcoal #101110. This must be a faithful photographic conversion of this exact image, not a newly imagined portrait. Preserve the person's exact identity, facial features, glasses, facial hair, cap, expression, pose, body, clothing, framing, original 3:2 landscape composition, and all background geometry without adding or removing anything. Render all shading using fine, clearly visible ordered pixel dithering or error-diffusion stippling of the two ink colors, with crisp small dots/pixel clusters, stronger orange highlights on skin and shirt, dense charcoal shadows, and enough midtone dot density to retain the face clearly. A restrained retro digital print / risograph aesthetic, actual two-ink orange-on-charcoal image, not a sepia photo and not a smooth orange tint. Avoid smooth gradients, extra colors, cream ink, white highlights, large comic halftone circles, new text, borders, logos, beautification, changes to face, or changes to composition. Apply only the color and dither treatment to the supplied photograph.
