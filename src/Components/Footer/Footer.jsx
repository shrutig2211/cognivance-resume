import { Box, chakra, Container, Stack, Text, Image, useColorModeValue, VisuallyHidden, } from '@chakra-ui/react';
// Updated imports to include Medium instead of Snapchat
import { FaInstagram, FaGithub, FaMediumM } from 'react-icons/fa';
import logo from './../../Assets/logo.png';

const SocialButton = ({ children, label, href }) => {
    return (
        <chakra.button
            bg={useColorModeValue('blackAlpha.100', 'whiteAlpha.100')}
            rounded={'full'}
            w={8}
            h={8}
            cursor={'pointer'}
            as={'a'}
            href={href}
            display={'inline-flex'}
            alignItems={'center'}
            justifyContent={'center'}
            transition={'background 0.3s ease'}
            _hover={{
                bg: useColorModeValue('blackAlpha.200', 'whiteAlpha.200'),
            }}>
            <VisuallyHidden>{label}</VisuallyHidden>
            {children}
        </chakra.button>
    );
};

export default function Footer() {
    const currDate = new Date();
    const FullYear = currDate.getFullYear(); // ✅ FIXED: Added parentheses to call the function

    return (
        <Box
            bg={useColorModeValue('gray.50', 'gray.900')}
            color={useColorModeValue('gray.700', 'gray.200')}>
            <Container
                textAlign={'center'}
                as={Stack}
                maxW={'6xl'}
                py={4}
                direction={{ base: 'column', md: 'row' }}
                spacing={4}
                justify={{ base: 'center', md: 'space-between' }}
                align={{ base: 'center', md: 'center' }}>
                <Image style={{ height: '44px' }} src={logo} alt="logo" />
                <Text>© {FullYear} Resume Builder, All rights reserved</Text>
                <Stack direction={'row'} spacing={6}>
                    {/* Add your project repo link here */}
                    <SocialButton label={'Github'} href={'https://github.com/your-username'}>
                        <FaGithub />
                    </SocialButton>
                    {/* ✅ FIXED: Swapped for Medium */}
                    <SocialButton label={'Medium'} href={'https://medium.com/@your-profile'}>
                        <FaMediumM />
                    </SocialButton>
                    {/* ✅ FIXED: Updated to your Instagram handle */}
                    <SocialButton label={'Instagram'} href={'https://instagram.com/aman.verma_29'}>
                        <FaInstagram />
                    </SocialButton>
                </Stack>
            </Container>
        </Box>
    );
}