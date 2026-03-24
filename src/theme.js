import { extendTheme } from '@chakra-ui/react';

const Theme = extendTheme({
    // 1. Set up global fonts
    fonts: {
        heading: `'Poppins', sans-serif`,
        body: `'Inter', sans-serif`, // Inter pairs beautifully with Poppins for readable text
    },

    // 2. Define a custom brand color palette
    colors: {
        brand: {
            50: '#e6fffa',
            100: '#b2f5ea',
            200: '#81e6d9',
            300: '#4fd1c5',
            400: '#38b2ac',
            500: '#319795', // Primary brand color (Teal base)
            600: '#2c7a7b', // Hover state
            700: '#285e61',
            800: '#234e52',
            900: '#1d4044',
        }
    },

    // 3. Customize default component styles
    components: {
        Button: {
            baseStyle: {
                fontWeight: '600',
                borderRadius: '8px', // Modern, slightly rounded corners
            },
            variants: {
                solid: (props) => ({
                    bg: props.colorMode === 'dark' ? 'brand.200' : 'brand.500',
                    color: props.colorMode === 'dark' ? 'gray.900' : 'white',
                    _hover: {
                        bg: props.colorMode === 'dark' ? 'brand.300' : 'brand.600',
                        transform: 'translateY(-2px)', // Adds a nice UI interaction effect
                        boxShadow: 'md',
                    },
                    transition: 'all 0.2s ease-in-out',
                }),
            },
        },
        Heading: {
            baseStyle: {
                color: 'brand.900',
                _dark: {
                    color: 'white',
                }
            }
        }
    },

    // 4. Set initial color mode behavior
    config: {
        initialColorMode: 'light',
        useSystemColorMode: true, // Automatically adjusts to the user's system preference
    }
});

export default Theme;