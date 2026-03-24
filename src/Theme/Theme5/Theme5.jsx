import React, { useContext } from 'react';
import { Box, Flex, Heading, Text, VStack, HStack, Image, Icon } from '@chakra-ui/react';
import { ImLocation } from 'react-icons/im';
import { GrMail } from 'react-icons/gr';
import { BsFillTelephoneFill } from 'react-icons/bs';
import ResumeContext from '../../Context/ResumeContext';

// --- Reusable UI Components ---
const SectionHeading = ({ title, color = "teal.600" }) => (
    <Box mb={4}>
        <Heading as="h3" size="md" color={color} textTransform="uppercase" letterSpacing="widest" mb={2}>
            {title}
        </Heading>
        <Box w="30px" h="3px" bg={color} borderRadius="full" />
    </Box>
);

const SidebarHeading = ({ title }) => (
    <Box mb={4} w="100%">
        <Heading as="h3" size="sm" color="white" textTransform="uppercase" letterSpacing="widest" mb={2} borderBottom="1px solid" borderColor="whiteAlpha.400" pb={2}>
            {title}
        </Heading>
    </Box>
);

const Theme5 = (props) => {
    const { checkProj, checkWork, checkAward } = useContext(ResumeContext);
    const { themeData, componentRef } = props;

    const { name, profile, address, phone, email, summary, skill, profileImage } = themeData?.personalData || {};
    const { projectTitles, projectDesc } = themeData?.projectData || {};
    const { educationTitles, educationDesc } = themeData?.educationData || {};
    const { workTitles, workDesc } = themeData?.workData || {};
    const { awards } = themeData?.awardData || {};

    const safeSplit = (text) => (text ? text.split(',').map(s => s.trim()).filter(Boolean) : []);

    return (
        <Box w="100%" display="flex" justifyContent="center" p={4}>
            {/* The A4 Print Container */}
            <Flex
                ref={componentRef}
                id="section-to-print"
                bg="white"
                w="210mm"
                minH="297mm"
                boxShadow="2xl"
                fontFamily="'Inter', sans-serif"
                direction="row"
                overflow="hidden"
            >
                {/* ========================================== */}
                {/* LEFT SIDEBAR (Dark Contrast)               */}
                {/* ========================================== */}
                <Box w="35%" bg="gray.800" color="whiteAlpha.900" p={8} display="flex" flexDirection="column" alignItems="center">

                    {/* Profile Image Wrapper */}
                    {profileImage && (
                        <Box mb={6} p={1} bg="whiteAlpha.200" borderRadius="full">
                            <Image
                                src={profileImage}
                                alt="Profile"
                                boxSize="160px"
                                borderRadius="full"
                                objectFit="cover"
                                border="4px solid white"
                                boxShadow="lg"
                            />
                        </Box>
                    )}

                    {/* Contact Info */}
                    <Box w="100%" mb={8} mt={4}>
                        <SidebarHeading title="Contact" />
                        <VStack spacing={3} align="flex-start" fontSize="sm">
                            {phone && <HStack><Icon as={BsFillTelephoneFill} color="teal.300" /><Text>{phone}</Text></HStack>}
                            {email && <HStack><Icon as={GrMail} color="teal.300" /><Text wordBreak="break-all">{email}</Text></HStack>}
                            {address && <HStack align="flex-start"><Icon as={ImLocation} color="teal.300" mt={1} /><Text>{address}</Text></HStack>}
                        </VStack>
                    </Box>

                    {/* Skills */}
                    {skill && (
                        <Box w="100%" mb={8}>
                            <SidebarHeading title="Expertise" />
                            <VStack align="flex-start" spacing={2} pl={1}>
                                {safeSplit(skill).map((item, index) => (
                                    <HStack key={index} spacing={3}>
                                        <Box w="6px" h="6px" bg="teal.300" borderRadius="full" />
                                        <Text fontSize="sm" fontWeight="500">{item}</Text>
                                    </HStack>
                                ))}
                            </VStack>
                        </Box>
                    )}

                    {/* Awards (Moved to Sidebar to balance layout) */}
                    {!checkAward && awards && (
                        <Box w="100%">
                            <SidebarHeading title="Awards" />
                            <VStack align="flex-start" spacing={2} pl={1}>
                                {safeSplit(awards).map((item, index) => (
                                    <Text key={index} fontSize="xs" lineHeight="tall">
                                        • {item}
                                    </Text>
                                ))}
                            </VStack>
                        </Box>
                    )}
                </Box>

                {/* ========================================== */}
                {/* RIGHT MAIN CONTENT (Bright & Clean)        */}
                {/* ========================================== */}
                <Box w="65%" p={10} bg="white" color="gray.800">

                    {/* Header: Name & Title */}
                    <VStack align="flex-start" spacing={1} mb={8}>
                        <Heading as="h1" fontSize="4xl" fontWeight="800" color="gray.800" textTransform="uppercase" letterSpacing="tight" lineHeight="1">
                            {name || "YOUR NAME"}
                        </Heading>
                        <Text fontSize="xl" fontWeight="600" color="teal.600" textTransform="uppercase" letterSpacing="widest">
                            {profile || "Professional Title"}
                        </Text>
                    </VStack>

                    {/* Summary */}
                    {summary && (
                        <Box mb={8}>
                            <SectionHeading title="Profile" />
                            <Text fontSize="sm" color="gray.600" lineHeight="1.7" textAlign="justify">
                                {summary}
                            </Text>
                        </Box>
                    )}

                    {/* Experience */}
                    {!checkWork && workTitles && Object.keys(workTitles).length > 0 && (
                        <Box mb={8}>
                            <SectionHeading title="Experience" />
                            <VStack align="stretch" spacing={6}>
                                {Object.entries(workTitles).map(([key, value], index) => {
                                    const splitVal = value.includes('&') ? value.split('&') : value.split(',');
                                    const jobTitle = splitVal[0]?.trim();
                                    const company = splitVal[1]?.trim();
                                    const descArr = safeSplit(workDesc?.[`wDescription${index + 1}`]);
                                    const dateStr = descArr.length > 0 ? descArr[0] : "";
                                    const bullets = descArr.slice(1);

                                    return (
                                        <Box key={key}>
                                            <Flex justify="space-between" align="baseline" mb={1}>
                                                <Text fontWeight="700" fontSize="md" color="gray.800">{jobTitle}</Text>
                                                <Text fontSize="xs" fontWeight="600" color="teal.600" bg="teal.50" px={2} py={1} borderRadius="md">{dateStr}</Text>
                                            </Flex>
                                            {company && <Text fontSize="sm" fontWeight="600" color="gray.500" mb={2}>{company}</Text>}
                                            <VStack align="stretch" spacing={1} pl={3} borderLeft="2px solid" borderColor="gray.100">
                                                {bullets.map((bullet, idx) => (
                                                    <Text key={idx} fontSize="13px" color="gray.600" display="flex">
                                                        <Box as="span" mr={2} mt="6px">•</Box>
                                                        {bullet}
                                                    </Text>
                                                ))}
                                            </VStack>
                                        </Box>
                                    );
                                })}
                            </VStack>
                        </Box>
                    )}

                    {/* Projects */}
                    {!checkProj && projectTitles && Object.keys(projectTitles).length > 0 && (
                        <Box mb={8}>
                            <SectionHeading title="Projects" />
                            <VStack align="stretch" spacing={5}>
                                {Object.entries(projectTitles).map(([key, value], index) => {
                                    const descArr = safeSplit(projectDesc?.[`pDescription${index + 1}`]);
                                    return (
                                        <Box key={key}>
                                            <Text fontWeight="700" fontSize="md" color="gray.800" mb={2}>{value}</Text>
                                            <VStack align="stretch" spacing={1} pl={3} borderLeft="2px solid" borderColor="gray.100">
                                                {descArr.map((bullet, idx) => (
                                                    <Text key={idx} fontSize="13px" color="gray.600" display="flex">
                                                        <Box as="span" mr={2} mt="6px">•</Box>
                                                        {bullet}
                                                    </Text>
                                                ))}
                                            </VStack>
                                        </Box>
                                    );
                                })}
                            </VStack>
                        </Box>
                    )}

                    {/* Education */}
                    {educationTitles && Object.keys(educationTitles).length > 0 && (
                        <Box mb={6}>
                            <SectionHeading title="Education" />
                            <VStack align="stretch" spacing={4}>
                                {Object.entries(educationTitles).map(([key, value], index) => {
                                    const splitVal = value.includes('&') ? value.split('&') : value.split(',');
                                    const degree = splitVal[0]?.trim();
                                    const school = splitVal[1]?.trim();
                                    const descArr = safeSplit(educationDesc?.[`eDescription${index + 1}`]);
                                    const dateStr = descArr.length > 0 ? descArr[0] : "";

                                    return (
                                        <Box key={key}>
                                            <Flex justify="space-between" align="baseline">
                                                <Text fontWeight="700" fontSize="sm" color="gray.800">{degree}</Text>
                                                <Text fontSize="xs" fontWeight="600" color="gray.500">{dateStr}</Text>
                                            </Flex>
                                            {school && <Text fontSize="sm" color="gray.600">{school}</Text>}
                                        </Box>
                                    );
                                })}
                            </VStack>
                        </Box>
                    )}

                </Box>
            </Flex>
        </Box>
    );
};

export default Theme5;