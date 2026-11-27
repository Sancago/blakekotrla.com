# Blake's portrait treatment

Tool: built-in ImageGen, edit mode.

Source: Blake's supplied portrait. The original optimized photo remains at `public/images/blake-kotrla.webp`.

## Current hero cutout

The built-in ImageGen edit produced the transparent foreground in `public/images/blake-kotrla-cutout.webp`. An inline SVG filter maps luminance smoothly from charcoal shadows through warm orange midtones to apricot highlights. CSS draws the orange disc and halftone field behind it using the hero palette.

### Edit prompt

Use case: background-extraction. Image 1 is the edit target. Extract only Blake from his supplied photograph on a genuinely transparent background. Preserve his exact identity, expression, face, beard, transparent glasses, cap silhouette, shoulders, shirt, lighting, skin texture and photographic color. Preserve the original camera angle, crop and bottom edge of the torso. Remove the entire room, including background visible around the glasses. Clean natural edges, no halo, no stroke, no cast shadow, no added text, no dithering, no retouching. This is a foreground cutout for compositing over the website's apricot panel.

## Earlier duotone asset

The edited portrait is saved as `public/images/blake-kotrla-duotone.png`, with an optimized WebP copy at `public/images/blake-kotrla-duotone.webp`.

## Earlier duotone prompt

Use case: style-transfer. Asset type: edited personal portrait for a graphic production portfolio homepage. Input image: Image 1 is the edit target, the supplied real photograph of Blake wearing a cap and glasses. Primary request: apply a dithered duotone print treatment using warm vivid orange #ff9021 and near-black charcoal #101110. This must be a faithful photographic conversion of this exact image, not a newly imagined portrait. Preserve the person's exact identity, facial features, glasses, facial hair, cap, expression, pose, body, clothing, framing, original 3:2 landscape composition, and all background geometry without adding or removing anything. Render all shading using fine, clearly visible ordered pixel dithering or error-diffusion stippling of the two ink colors, with crisp small dots/pixel clusters, stronger orange highlights on skin and shirt, dense charcoal shadows, and enough midtone dot density to retain the face clearly. A restrained retro digital print / risograph aesthetic, actual two-ink orange-on-charcoal image, not a sepia photo and not a smooth orange tint. Avoid smooth gradients, extra colors, cream ink, white highlights, large comic halftone circles, new text, borders, logos, beautification, changes to face, or changes to composition. Apply only the color and dither treatment to the supplied photograph.
