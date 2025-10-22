
# Three.js Shadows Activity

This project demonstrates different shadow techniques in Three.js, including dynamic shadows, baked shadows, and fake dynamic shadows.

## Features Implemented

### ✅ Shadow System
- **Dynamic Shadows**: Real-time shadow mapping with DirectionalLight, SpotLight, and PointLight
- **Shadow Optimization**: Configurable shadow map size (1024x1024), near/far clipping, camera amplitude
- **Shadow Algorithms**: Support for Basic, PCF, PCFSoft, and VSM shadow maps
- **Shadow Blur**: Adjustable shadow radius for softer edges

### ✅ Light Types
- **DirectionalLight**: Main light source with optimized shadow camera
- **SpotLight**: Cone-shaped light with configurable angle and range
- **PointLight**: Omnidirectional light (performance-intensive, use sparingly)
- **AmbientLight**: Soft ambient lighting

### ✅ Shadow Techniques
1. **Dynamic Shadows**: Real-time shadow mapping (best for small scenes)
2. **Baked Shadows**: Static shadow textures (high performance, perfect for static environments)
3. **Fake Dynamic Shadows**: Lightweight animated shadows that move with objects

### ✅ Interactive Controls
- **GUI Controls**: Adjust light intensity, position, material properties
- **Shadow Technique Switcher**: Toggle between different shadow methods
- **Shadow Optimization**: Adjust blur, shadow map types
- **Camera Helpers**: Visualize shadow camera frustums for debugging

### ✅ Animation
- **Fake Shadow Animation**: Diamond moves in circular pattern with synchronized shadow
- **Dynamic Opacity**: Shadow opacity changes based on diamond height

## Setup
Download [Node.js](https://nodejs.org/en/download/).
Run this followed commands:

``` bash
# Install dependencies (only the first time)
npm install

# Run the local server at localhost:8080
npm run dev

# Build for production in the dist/ directory
npm run build
```

## Usage

1. **Dynamic Shadows**: Default mode - enables real-time shadow mapping
2. **Baked Shadows**: Click "Baked Shadows" to use static shadow texture
3. **Fake Dynamic**: Click "Fake Dynamic" to see animated diamond with fake shadow
4. **Camera Helpers**: Toggle camera helpers to visualize shadow camera frustums
5. **Shadow Optimization**: Adjust shadow blur and shadow map types for different quality/performance

## Performance Notes

- **Dynamic Shadows**: Most realistic but performance-heavy
- **Baked Shadows**: Best performance, perfect for static scenes
- **Fake Dynamic Shadows**: Good compromise between realism and performance
- **PointLight Shadows**: Require 6 renders (one per cube face), use sparingly
