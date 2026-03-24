import React, { useContext, useEffect, useState } from 'react';
import { IoMdCloudUpload } from 'react-icons/io';
import { 
    FormControl, Input, Heading, Textarea, Button, Switch, 
    Box, Tabs, TabList, TabPanels, Tab, TabPanel, Flex, Text, useColorModeValue
} from '@chakra-ui/react';
import ResumeContext from '../../Context/ResumeContext';

const UserDataCollect = () => {
    const { themeData, checkAward, setCheckAward, setThemeData, checkProj, checkWork, setCheckProj, setCheckWork } = useContext(ResumeContext);

    const [projectCount, setProjectCount] = useState(0);
    const [educationCount, setEducationCount] = useState(0);
    const [workCount, setWorkCount] = useState(0);

    const [projectData, setProjectData] = useState({ 'projectTitles': { pTitle1: "Project Title " }, 'projectDesc': { pDescription1: "Project Description are Shown here , with Bullet Points" } });
    const [educationData, setEducationData] = useState({ 'educationTitles': { eTitle1: "Education Title" }, 'educationDesc': { eDescription1: "Education Description are Shown here , with Bullet Points" } });
    const [workData, setWorkData] = useState({ 'workTitles': { wTitle1: "Work Title" }, 'workDesc': { wDescription1: "Work Description are Shown here , with Bullet Points" } });
    const [personalData, setPersonalData] = useState({ profileImage: 'https://www.w3schools.com/howto/img_avatar.png', name: "Your Name", summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing eli', profile: "Work Profile", address: "Address Line", phone: "Phone Number", email: "Email Address", skill: 'Your, Skills, are, shown, here' });
    const [awardData, setAwardData] = useState({ awards: 'Your Awards are shown here' });

    // ✅ FIX: All hooks are now safely at the top level of the component!
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.600');
    const sectionBg = useColorModeValue('gray.50', 'gray.700'); 

    // Handlers
    const handleChangePersonal = (e) => {
        const { name, value } = e.target;
        if (name === 'profileImage' && e.target.files[0]) {
            setPersonalData(prev => ({ ...prev, profileImage: URL.createObjectURL(e.target.files[0]) }));
        } else {
            setPersonalData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleChangeProject = (e) => {
        const { name, value, id } = e.target;
        setProjectData(prev => {
            const newData = { ...prev };
            if (name.includes('pName')) newData.projectTitles = { ...newData.projectTitles, [id]: value };
            else newData.projectDesc = { ...newData.projectDesc, [id]: value };
            return newData;
        });
    };

    const handleProjectClick = (e) => { e.preventDefault(); setProjectCount(prev => prev + 1); };

    const handleChangeEducation = (e) => {
        const { name, value, id } = e.target;
        setEducationData(prev => {
            const newData = { ...prev };
            if (name.includes('eName')) newData.educationTitles = { ...newData.educationTitles, [id]: value };
            else newData.educationDesc = { ...newData.educationDesc, [id]: value };
            return newData;
        });
    };

    const handleEducationClick = (e) => { e.preventDefault(); setEducationCount(prev => prev + 1); };

    const handleChangeWork = (e) => {
        const { name, value, id } = e.target;
        setWorkData(prev => {
            const newData = { ...prev };
            if (name.includes('wName')) newData.workTitles = { ...newData.workTitles, [id]: value };
            else newData.workDesc = { ...newData.workDesc, [id]: value };
            return newData;
        });
    };

    const handleWorkClick = (e) => { e.preventDefault(); setWorkCount(prev => prev + 1); };
    const handleChangeAwards = (e) => setAwardData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    useEffect(() => {
        setThemeData(prev => ({ ...prev, personalData, projectData, educationData, workData, awardData }));
    }, [personalData, projectData, educationData, workData, awardData, setThemeData]);

    return (
        <Box 
            w="100%" 
            bg={cardBg} 
            p={6} 
            borderRadius="xl" 
            boxShadow="lg" 
            border="1px solid" 
            borderColor={borderColor}
        >
            <Heading as="h2" size="lg" mb={6} textAlign="center" color="teal.500">
                Build Your Resume
            </Heading>

            <Tabs variant="soft-rounded" colorScheme="teal" isLazy>
                <TabList mb="1em" overflowX="auto" pb={2} css={{
                    '&::-webkit-scrollbar': { height: '4px' },
                    '&::-webkit-scrollbar-thumb': { background: '#38B2AC', borderRadius: '4px' },
                }}>
                    <Tab whiteSpace="nowrap">Personal</Tab>
                    <Tab whiteSpace="nowrap">Education</Tab>
                    <Tab whiteSpace="nowrap">Experience</Tab>
                    <Tab whiteSpace="nowrap">Projects</Tab>
                    <Tab whiteSpace="nowrap">Awards</Tab>
                </TabList>

                <TabPanels>
                    {/* 1. Personal Details Panel */}
                    <TabPanel px={0}>
                        <Flex direction="column" gap={4}>
                            <FormControl isRequired>
                                <Flex align="center" gap={4}>
                                    <Box className='file' flex="1">
                                        <label htmlFor='input-file' style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', borderRadius: '8px', border: '1px dashed #38B2AC', cursor: 'pointer', width: '100%', justifyContent: 'center' }}>
                                            <IoMdCloudUpload size={24} color="#38B2AC" />
                                            <Text fontWeight="500">Upload Profile Photo</Text>
                                        </label>
                                        <input accept="image/*" name='profileImage' onChange={handleChangePersonal} id='input-file' type='file' style={{ display: 'none' }} />
                                    </Box>
                                    <img src={personalData.profileImage} alt="preview" style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
                                </Flex>
                            </FormControl>
                            <FormControl isRequired><Input name='name' onChange={handleChangePersonal} placeholder='Full Name' variant="filled" /></FormControl>
                            <FormControl isRequired><Input name='profile' onChange={handleChangePersonal} placeholder='Professional Title (e.g. Frontend Developer)' variant="filled" /></FormControl>
                            <FormControl isRequired><Input name='email' onChange={handleChangePersonal} type='email' placeholder='Email Address' variant="filled" /></FormControl>
                            <FormControl isRequired><Input name='phone' onChange={handleChangePersonal} type='tel' placeholder='Phone Number' variant="filled" /></FormControl>
                            <FormControl isRequired><Input name='address' onChange={handleChangePersonal} placeholder='City, Country' variant="filled" /></FormControl>
                            <FormControl isRequired><Textarea name='summary' onChange={handleChangePersonal} placeholder='Professional Summary' variant="filled" rows={3} /></FormControl>
                            <FormControl isRequired>
                                <Text mb={2} fontSize="sm" fontWeight="500" color="gray.500">Technical Skills (Comma separated)</Text>
                                <Input name='skill' onChange={handleChangePersonal} placeholder='React, JavaScript, CSS...' variant="filled" />
                            </FormControl>
                        </Flex>
                    </TabPanel>

                    {/* 2. Education Panel */}
                    <TabPanel px={0}>
                        <Flex direction="column" gap={4}>
                            <Button onClick={handleEducationClick} w="100%" colorScheme='teal' variant='outline' borderStyle="dashed">
                                + Add Education
                            </Button>
                            {Array.from({ length: educationCount }).map((_, i) => {
                                const index = i + 1;
                                return (
                                    <Box key={`edu-${index}`} p={4} borderWidth="1px" borderRadius="md" bg={sectionBg}>
                                        <FormControl isRequired mb={3}>
                                            <Input id={`eTitle${index}`} name='eName' onChange={handleChangeEducation} placeholder='Degree & University' bg={cardBg} />
                                        </FormControl>
                                        <FormControl isRequired>
                                            <Textarea id={`eDescription${index}`} name='eDescription' onChange={handleChangeEducation} placeholder='Description (Use commas to separate bullet points)' bg={cardBg} />
                                        </FormControl>
                                    </Box>
                                );
                            })}
                        </Flex>
                    </TabPanel>

                    {/* 3. Work Experience Panel */}
                    <TabPanel px={0}>
                        <Flex direction="column" gap={4}>
                            <Flex align="center" justify="space-between" p={3} borderWidth="1px" borderRadius="md">
                                <Text fontWeight="500">Include Experience Section?</Text>
                                <Switch defaultChecked={true} onChange={() => setCheckWork(!checkWork)} colorScheme='teal' />
                            </Flex>
                            <Button disabled={checkWork} onClick={handleWorkClick} w="100%" colorScheme='teal' variant='outline' borderStyle="dashed">
                                + Add Experience
                            </Button>
                            {Array.from({ length: workCount }).map((_, i) => {
                                const index = i + 1;
                                return (
                                    <Box key={`work-${index}`} p={4} borderWidth="1px" borderRadius="md" bg={sectionBg}>
                                        <FormControl isRequired mb={3}>
                                            <Input disabled={checkWork} id={`wTitle${index}`} name='wName' onChange={handleChangeWork} placeholder='Job Title & Company' bg={cardBg} />
                                        </FormControl>
                                        <FormControl isRequired>
                                            <Textarea disabled={checkWork} id={`wDescription${index}`} name='wDescription' onChange={handleChangeWork} placeholder='Responsibilities (Use commas for bullet points)' bg={cardBg} />
                                        </FormControl>
                                    </Box>
                                );
                            })}
                        </Flex>
                    </TabPanel>

                    {/* 4. Projects Panel */}
                    <TabPanel px={0}>
                        <Flex direction="column" gap={4}>
                            <Flex align="center" justify="space-between" p={3} borderWidth="1px" borderRadius="md">
                                <Text fontWeight="500">Include Projects Section?</Text>
                                <Switch defaultChecked={true} onChange={() => setCheckProj(!checkProj)} colorScheme='teal' />
                            </Flex>
                            <Button disabled={checkProj} onClick={handleProjectClick} w="100%" colorScheme='teal' variant='outline' borderStyle="dashed">
                                + Add Project
                            </Button>
                            {Array.from({ length: projectCount }).map((_, i) => {
                                const index = i + 1;
                                return (
                                    <Box key={`proj-${index}`} p={4} borderWidth="1px" borderRadius="md" bg={sectionBg}>
                                        <FormControl isRequired mb={3}>
                                            <Input disabled={checkProj} id={`pTitle${index}`} name='pName' onChange={handleChangeProject} placeholder='Project Name' bg={cardBg} />
                                        </FormControl>
                                        <FormControl isRequired>
                                            <Textarea disabled={checkProj} id={`pDescription${index}`} name='pDescription' onChange={handleChangeProject} placeholder='Project Details (Use commas for bullet points)' bg={cardBg} />
                                        </FormControl>
                                    </Box>
                                );
                            })}
                        </Flex>
                    </TabPanel>

                    {/* 5. Awards Panel */}
                    <TabPanel px={0}>
                        <Flex direction="column" gap={4}>
                            <Flex align="center" justify="space-between" p={3} borderWidth="1px" borderRadius="md">
                                <Text fontWeight="500">Include Awards Section?</Text>
                                <Switch defaultChecked={true} onChange={() => setCheckAward(!checkAward)} colorScheme='teal' />
                            </Flex>
                            <FormControl isRequired>
                                <Textarea name='awards' disabled={checkAward} onChange={handleChangeAwards} placeholder='List awards or certifications (Use commas to separate)' variant="filled" rows={5} />
                            </FormControl>
                        </Flex>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </Box>
    );
};

export default UserDataCollect;