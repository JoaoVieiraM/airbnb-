# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a landing page project for "Casa de Campo Mairiporã", a luxury vacation rental property. The project is currently in the design phase with a complete design specification available in `design.MD`.

**Current Status**: Greenfield project - no implementation yet, only design specifications.

## Design Specifications

The complete visual design is documented in `design.MD`. Key design principles:

**Visual Style**: Organic Modern / Premium Minimalism
**Color Palette**:
- Primary Action Color: Matte Bronze/Clay Brown (`#967448` or `#A88B60`)
- Text: Off-black/Charcoal (`#2D2D2D`) on light backgrounds, Pure White on photos
- Backgrounds: Off-white textured (`#F2F0EB`), Sand Beige (`#EBE7E0`)
- Accent: Bronze/Copper for icons and CTAs

## Page Structure

The landing page consists of these sections (in order):

1. **Hero Section**: Full-screen image with glassmorphism booking widget overlay
   - Widget fields: Check-in, Check-out, Guests, Rooms
   - CTA button: "VER DISPONIBILIDADE" (bronze background)

2. **"O Espaço" Gallery**: Asymmetric Bento Grid layout showcasing property details
   - Focus on macro textures (wood, water, vegetation, stone)
   - Off-white textured background

3. **Sports & Activities**: 3-card horizontal layout
   - Activities: Beach Tennis, Pickleball, Tennis
   - White cards with soft shadows on light gray background

4. **Technical Details**: Icon row with property specs
   - 500m², 20 Beds, 5 Rooms, 8 Bathrooms
   - Line art icons in bronze/copper gradient
   - Serif font for numbers (e.g., Playfair Display)

5. **Booking & Socials**: Two large cards side-by-side
   - Left: Airbnb booking link
   - Right: Instagram follow link
   - Sand beige background (`#EBE7E0`)

6. **Footer**: Dark brown/warm gray strip with copyright and links

## Development Guidance

When implementing this project:

- The design emphasizes **natural textures** and **premium minimalism** - avoid flashy or overly technical UI patterns
- Use **glassmorphism** (frosted glass effect with backdrop-blur) for the hero booking widget
- Implement **responsive design** - the hero section uses 100vh, ensure mobile optimization
- All CTAs use the matte bronze color (`#967448` or `#A88B60`) with white text
- Border radius consistently 12-16px for cards and images
- The Bento Grid layout should be asymmetric but balanced
- Icons must be line-art style (outline only) in bronze/copper tones

## Asset Requirements

When developing, ensure high-quality images are sourced/provided for:
- Hero: Property facade with pool and palm trees
- Gallery: Wood texture, pool water, tropical vegetation, stone/deck flooring, architecture details
- Activities: Beach tennis nets, pickleball court, tennis equipment
- Icons: House, bed, door, shower (line art style)
- Logos: Airbnb and Instagram (bronze outline versions)
