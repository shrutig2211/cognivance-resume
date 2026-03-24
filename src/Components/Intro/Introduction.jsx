import { Flex, Container, Heading, Stack, Text, Button, Box, Image, HStack, useColorModeValue, SimpleGrid } from '@chakra-ui/react';
import homeLogo from './../../Assets/home-logo.png';
import { useContext } from 'react';
import ResumeContext from '../../Context/ResumeContext';
import ThemeTemplateData from '../../db/ThemeTemplateData';
import { Helmet } from 'react-helmet';

// 1. Import the Footer Component
import Footer from '../Footer/Footer';

export default function Introduction() {
    const { selectBtn, setSelectBtn, setCurrentTheme, showComponent, setShowComponent } = useContext(ResumeContext);

    const textColor = useColorModeValue('gray.900', 'gray.50');
    const bulletBg = useColorModeValue('gray.100', 'gray.700');

    const handleSelectTemplate = () => {
        setSelectBtn(!selectBtn);
    };

    const showTheme = (id) => {
        setShowComponent(!showComponent);
        setCurrentTheme(id);
    };

    return (
        <>
            <Helmet>
                <title>Resume Builder - Create Your Resume in Minutes</title>
                <meta name="description" content="Build your professional resume in minutes using our easy-to-use online resume builder. Choose from a variety of templates and customize your resume to land your dream job. Get started now!" />
                <meta name="keywords" content="resume builder, online resume builder, professional resume, resume templates, resume designs, resume generator, resume creator, resume maker, build resume, create resume, download resume" />
                <meta name="robots" content="index,follow" />
                <meta name="author" content="Your Name" />
            </Helmet>

            <Container my={{ base: 1.5, md: 16 }} justifyContent={'space-between'} flexDirection={{ base: 'column', md: 'row' }} display={'flex'} alignItems={'center'} maxW={'7xl'}>
                
                {/* LEFT SIDE: Text and Instructions */}
                <Stack
                    width={{ base: '95%', md: '47%' }}
                    textAlign={'center'}
                    align={'center'}
                    spacing={{ base: 8, md: 10 }}
                    py={{ base: 1.5, md: 10, sm: '14' }}
                >
                    {selectBtn ? (
                        <>
                            <Heading
                                fontWeight={600}
                                fontSize={{ base: '3xl', sm: '4xl', md: '6xl' }}
                                lineHeight={'110%'}
                            >
                                Your resume in three{' '}
                                <Text as={'span'} color={'teal.400'}>
                                    easy{' '}
                                </Text>
                                steps
                            </Heading>

                            <Text color={'gray.500'} maxW={'3xl'} fontSize="lg">
                                Resume builder tools that assemble well-formatted resumes. Through a resume builder, you can create a professional-looking resume in a few easy steps. Select the template that best fits your needs and style.
                            </Text>

                            <Flex textAlign={'start'} flexDirection={'column'} w={'full'} gap={4} mt={4}>
                                <HStack spacing={4} bg={bulletBg} p={3} borderRadius="lg" boxShadow="sm">
                                    <Button colorScheme="teal" variant="solid" borderRadius="full" w="45px" h="45px" flexShrink={0}>1</Button>
                                    <Text color={textColor} fontSize={'lg'} fontWeight="500">
                                        Select a template from our collection.
                                    </Text>
                                </HStack>
                                
                                <HStack spacing={4} bg={bulletBg} p={3} borderRadius="lg" boxShadow="sm">
                                    <Button colorScheme="teal" variant="solid" borderRadius="full" w="45px" h="45px" flexShrink={0}>2</Button>
                                    <Text color={textColor} fontSize={'lg'} fontWeight="500">
                                        Build your resume using our easy-to-use builder.
                                    </Text>
                                </HStack>

                                <HStack spacing={4} bg={bulletBg} p={3} borderRadius="lg" boxShadow="sm">
                                    <Button colorScheme="teal" variant="solid" borderRadius="full" w="45px" h="45px" flexShrink={0}>3</Button>
                                    <Text color={textColor} fontSize={'lg'} fontWeight="500">
                                        Download your print-ready PDF.
                                    </Text>
                                </HStack>
                            </Flex>
                        </>
                    ) : (
                        <Heading
                            m={'1.5'}
                            textAlign={{ base: 'center', md: 'start' }}
                            fontWeight={600}
                            fontSize={{ base: '3xl', sm: '4xl', md: '6xl' }}
                            lineHeight={'110%'}
                        >
                            Select a{' '}
                            <Text as={'span'} color={'teal.400'}>
                                Template{' '}
                            </Text>
                            from the list
                        </Heading>
                    )}
                </Stack>

                {/* RIGHT SIDE: Graphics or Template Grid */}
                {selectBtn ? (
                    <Stack align="center" width={{ base: '100%', md: '50%' }}>
                        <Image src={homeLogo} alt='home logo' my={'4'} maxW="80%" />
                        <Button
                            onClick={handleSelectTemplate}
                            rounded={'full'}
                            px={8}
                            py={6}
                            fontSize="lg"
                            colorScheme={'teal'}
                            bg={'teal.400'}
                            _hover={{ bg: 'teal.500', transform: 'translateY(-2px)', boxShadow: 'lg' }}
                            transition="all 0.2s"
                        >
                            Select Template
                        </Button>
                    </Stack>
                ) : (
                    <Box maxW={{ base: '100%', md: '55%' }} w="100%">
                        <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={6} p={4}>
                            {ThemeTemplateData.map((item, index) => (
                                <Box
                                    key={index}
                                    onClick={() => showTheme(item.id)}
                                    cursor="pointer"
                                    overflow="hidden"
                                    borderRadius="xl"
                                    boxShadow="lg"
                                    border="2px solid transparent"
                                    transition="all 0.3s ease"
                                    _hover={{ 
                                        transform: 'scale(1.05)', 
                                        boxShadow: '2xl',
                                        borderColor: 'teal.400'
                                    }}
                                >
                                    <Image 
                                        src={item.imageSrc} 
                                        alt={item.imageAlt} 
                                        w="100%" 
                                        h="auto" 
                                        objectFit="cover"
                                    />
                                </Box>
                            ))}
                        </SimpleGrid>
                    </Box>
                )}
            </Container>
            <Footer />
        </>
    );
}