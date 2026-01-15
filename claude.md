# PHP to Next.js Migration Project

## Project Goal

Convert a PHP application that is in /Users/pictus/PW-Local-Projects/fyziology-main 2
to Next.js which is in /Users/pictus/Desktop/next_fyziology while maintaining 100% visual fidelity, routes, and SEO.

## Requirements

- Copy all images, SVGs, CSS files to Next.js project
- Design must look EXACTLY the same as PHP version
- Routes must match the PHP routing structure
- SEO meta tags, titles, descriptions must be preserved
- Use tailwind css but you may also use the copied css file
- No database connection needed
- No email service integration

## Step-by-Step Instructions

1. **Analysis Phase**

   - Read all PHP files to understand the application structure
   - Map out all routes from PHP files
   - Identify all assets (images, SVGs, CSS)
   - Document all SEO tags and meta information

2. **Next.js Setup**

   - Check the already created new Next.js project
   - Check the directory structure
   - Chcek the next.config.js for proper routing

3. **Asset Migration**

   - Copy all images from PHP project to /public in Next.js
   - Copy all SVG files
   - Convert/migrate CSS files (preserve all styles)
   - Ensure all asset paths are updated correctly

4. **Page Conversion**

   - Convert each PHP page to Next.js page/component
   - Maintain exact HTML structure
   - Preserve all CSS classes and IDs
   - Keep all inline styles

5. **Routing**

   - Map PHP routes to Next.js routes
   - Implement dynamic routes where needed
   - Set up redirects if necessary

6. **SEO Preservation**

   - Transfer all meta tags
   - Preserve title tags
   - Maintain OpenGraph tags
   - Keep structured data/schema markup

7. **Testing & Verification**
   - Compare rendered pages visually
   - Verify all routes work
   - Check all assets load correctly
   - Validate SEO tags are present

## Rules

- NEVER skip copying assets - every image, SVG, CSS file must be migrated
- Design fidelity is critical - if something looks different, fix it
- Test each converted page before moving to the next
- Commit work in logical chunks (e.g., "Migrate homepage", "Copy all assets", etc.)
- If stuck, document the issue and continue with other tasks
