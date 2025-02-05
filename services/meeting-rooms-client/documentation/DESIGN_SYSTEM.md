# Design System

## Colors

In our projects, we utilize a custom set of colors imported from our `code-standards` npm package. These colors have been specifically tailored to align with our brand and design requirements. Below are the detailed instructions for applying these color standards in your projects.

### Default Shades

Each color palette includes a 'default' shade, which is the primary shade for that color. To use the default shade of any color, append the `-default` suffix to the color name in your CSS. For example, to use the default shade of the Midnight color palette, refer to it as `midnight-default`.

### Extension in Tailwind CSS

We have overridden the default Tailwind CSS color configuration with our custom colors to ensure consistency across all our digital properties. Within the Tailwind configuration, colors are set up as follows:

- `primary`: Uses the default shade of the Nebula color set.
- `secondary`: Uses the '800' shade of the Nebula color set.
- Additional colors are mapped directly to their respective color objects from our design package.

### Checking for Non-standard Colors

During development, if you encounter a requirement for a color that does not exist in our predefined schema, please consult with the designer before proceeding. It's crucial to ensure consistency and adherence to our brand guidelines.

### Text Color Classes

For text styling, use the following CSS classes provided by our Tailwind configuration:

- `text-primary`: Applies the primary color text.
- `text-secondary`: Applies the secondary color text.
- `text-tertiary`: Applies the tertiary color text.

These classes are designed to facilitate the consistent application of text colors across all components and layouts.

### Conclusion

If you have any further questions regarding the color configurations, please reach out to the Design or Development teams.

## Typography

### Font

Our project uses League Spartan as the primary font.

### Text Sizes
