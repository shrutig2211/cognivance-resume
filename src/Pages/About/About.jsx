import React from 'react';
import {
    Box, Heading, Text, VStack, HStack, Button,
    useColorModeValue, Container, Divider
} from '@chakra-ui/react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Footer from '../../Components/Footer/Footer';

const About = () => {
    // Automatically switch colors based on light/dark mode
    const cardBg = useColorModeValue('white', 'gray.800');
    const textColor = useColorModeValue('gray.600', 'gray.300');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    return (
        <>
            <Box w="100%" minH="calc(100vh - 64px)" bg={useColorModeValue('gray.50', 'gray.900')} py={12}>
                <Container maxW="container.md">
                    <Box
                        bg={cardBg}
                        p={10}
                        borderRadius="2xl"
                        boxShadow="xl"
                        border="1px solid"
                        borderColor={borderColor}
                    >
                        {/* Header Section */}
                        <VStack spacing={4} textAlign="center" mb={8}>
                            <Heading as="h1" size="2xl" color="teal.500" letterSpacing="tight">
                                About The Builder
                            </Heading>
                            <Text fontSize="lg" color={textColor} lineHeight="tall">
                                A highly responsive, privacy-first resume generator designed to help professionals build ATS-friendly, pixel-perfect resumes without the hassle of account sign-ups or paywalls.
                            </Text>
                        </VStack>

                        <Divider borderColor={borderColor} mb={8} />

                        {/* Features / Tech Stack Section */}
                        <VStack align="flex-start" spacing={5} mb={10}>
                            <Heading as="h3" size="md" color="teal.600">
                                Built With Modern Technologies
                            </Heading>
                            <Text color={textColor} lineHeight="tall">
                                This application leverages the power of <strong>React.js</strong> for seamless state management and real-time document rendering. The entire user interface, including the dynamic dark mode, is crafted using <strong>Chakra UI</strong>.
                                <br /><br />
                                For the document generation, it utilizes advanced CSS `@media print` architecture to ensure that the exported PDF perfectly mirrors an A4 physical document, bypassing browser limitations.
                            </Text>
                        </VStack>

                        <Divider borderColor={borderColor} mb={8} />

                        {/* Developer Links */}
                        <VStack spacing={4}>
                            <Heading as="h3" size="sm" color="gray.500" textTransform="uppercase" letterSpacing="widest">
                                Connect With The Developer
                            </Heading>
                            <HStack spacing={4} pt={2}>
                                {/* Update these href links with your actual URLs! */}
                                <Button
                                    as="a"
                                    href="https://github.com/yourusername"
                                    target="_blank"
                                    leftIcon={<FaGithub />}
                                    colorScheme="gray"
                                    variant="outline"
                                >
                                    GitHub
                                </Button>
                                <Button
                                    as="a"
                                    href="https://linkedin.com/in/yourusername"
                                    target="_blank"
                                    leftIcon={<FaLinkedin />}
                                    colorScheme="linkedin"
                                >
                                    LinkedIn
                                </Button>
                            </HStack>
                        </VStack>

                    </Box>
                </Container>
            </Box>
            <Footer />
        </>
    );
};

export default About;