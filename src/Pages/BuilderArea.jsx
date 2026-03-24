import React, { useContext } from 'react';
// 1. ADD LightMode TO YOUR CHAKRA IMPORTS
import { Button, Box, Flex, useColorModeValue, LightMode } from '@chakra-ui/react'; 
import UserDataCollect from '../Components/UserDataCollect/UserDataCollect';
import Footer from '../Components/Footer/Footer';
import ResumeContext from '../Context/ResumeContext';
import PropagateLoader from "react-spinners/PropagateLoader";

const BuilderArea = (props) => {
    const { showComponent, setShowComponent, loading, handlePrint } = useContext(ResumeContext);
    
    // Theme colors for dark/light mode
    const previewBg = useColorModeValue('gray.100', 'gray.900');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const toolbarBg = useColorModeValue('white', 'gray.800');

    const handleSelectNewTemplate = () => {
        setShowComponent(!showComponent);
    };

    return (
        <>
            {/* Loading Overlay */}
            {loading && (
                <Flex justify="center" align="center" pos="fixed" top="0" left="0" w="100vw" h="100vh" bg="rgba(0,0,0,0.4)" zIndex="9999">
                    <PropagateLoader id='spinner' color="#319795" size={30} />
                </Flex>
            )}

            {/* Main Split-Screen Layout */}
            <Flex 
                w="100%" 
                h={{ base: "auto", lg: "calc(100vh - 64px)" }} 
                direction={{ base: 'column', lg: 'row' }}
            >
                {/* LEFT SIDE: The Input Form */}
                <Box 
                    w={{ base: '100%', lg: '40%' }} 
                    h={{ base: "auto", lg: "100%" }} 
                    overflowY={{ lg: "auto" }} 
                    p={6}
                    borderRight={{ lg: "1px solid" }}
                    borderColor={borderColor}
                    css={{
                        '&::-webkit-scrollbar': { width: '6px' },
                        '&::-webkit-scrollbar-track': { background: 'transparent' },
                        '&::-webkit-scrollbar-thumb': { background: '#CBD5E0', borderRadius: '4px' },
                    }}
                >
                    <UserDataCollect />
                </Box>

                {/* RIGHT SIDE: Live Preview & Toolbar */}
                <Flex 
                    direction="column"
                    w={{ base: '100%', lg: '60%' }} 
                    h={{ base: "auto", lg: "100%" }} 
                    bg={previewBg} 
                >
                    {/* Action Toolbar */}
                    <Flex 
                        justify="center" 
                        align="center" 
                        p={4} 
                        gap={4} 
                        bg={toolbarBg} 
                        borderBottom="1px solid" 
                        borderColor={borderColor}
                        boxShadow="sm"
                        zIndex="10"
                    >
                        <Button colorScheme='teal' onClick={handlePrint}>
                            Download / Print
                        </Button>
                        <Button colorScheme='teal' variant='outline' onClick={handleSelectNewTemplate}>
                            Change Template
                        </Button>
                    </Flex>

                    {/* The Actual Resume Document Area */}
                    <Box 
                        flex="1" 
                        overflowY="auto" 
                        p={8}
                        display="flex"
                        justifyContent="center"
                        alignItems="flex-start" 
                        css={{
                            '&::-webkit-scrollbar': { width: '8px' },
                            '&::-webkit-scrollbar-track': { background: 'transparent' },
                            '&::-webkit-scrollbar-thumb': { background: '#A0AEC0', borderRadius: '4px' },
                        }}
                    >
                        <Box transform={{ base: "scale(0.8)", md: "scale(0.9)", lg: "scale(0.85)", xl: "scale(1)" }} transformOrigin="top center">
                            
                            {/* 2. WRAP THE THEME IN <LightMode> */}
                            <LightMode>
                                {props.theme}
                            </LightMode>
                            
                        </Box>
                    </Box>
                </Flex>
            </Flex>
            <Footer />
        </>
    );
};

export default BuilderArea;