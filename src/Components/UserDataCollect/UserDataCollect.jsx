import React, { useContext, useEffect, useState } from 'react';
import { IoMdCloudUpload } from 'react-icons/io';
import { 
    FormControl, Input, Heading, Textarea, Button, Switch, 
    Box, Tabs, TabList, TabPanels, Tab, TabPanel, Flex, Text, 
    useColorModeValue, FormErrorMessage, useToast 
} from '@chakra-ui/react';
import ResumeContext from '../../Context/ResumeContext';

const UserDataCollect = () => {
    const { checkAward, setCheckAward, setThemeData, checkProj, checkWork, setCheckProj, setCheckWork } = useContext(ResumeContext);
    const toast = useToast();

    // States for counts
    const [projectCount, setProjectCount] = useState(0);
    const [educationCount, setEducationCount] = useState(0);
    const [workCount, setWorkCount] = useState(0);

    // Form Data States
    const [projectData, setProjectData] = useState({ 'projectTitles': {}, 'projectDesc': {} });
    const [educationData, setEducationData] = useState({ 'educationTitles': {}, 'educationDesc': {} });
    const [workData, setWorkData] = useState({ 'workTitles': {}, 'workDesc': {} });
    const [personalData, setPersonalData] = useState({ profileImage: 'https://www.w3schools.com/howto/img_avatar.png', name: "", summary: '', profile: "", address: "", phone: "", email: "", skill: '' });
    const [awardData, setAwardData] = useState({ awards: '' });

    // Validation State
    const [errors, setErrors] = useState({});

    // Theme Variables
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.600');
    const sectionBg = useColorModeValue('gray.50', 'gray.700'); 

    // Validation Logic with Toasts
    const validateField = (name, value, id = null) => {
        let error = "";
        const fieldKey = id || name;

        if (!value || value.trim() === "") {
            error = "This field is required";
        } else {
            if (name === 'email' && !/\S+@\S+\.\S+/.test(value)) {
                error = "Invalid email format";
                // Prevent duplicate toasts while typing
                if (!toast.isActive('email-toast')) {
                    toast({
                        id: 'email-toast',
                        title: "Invalid Email",
                        description: "Please enter a valid email address (e.g., name@example.com)",
                        status: "warning",
                        duration: 3000,
                        isClosable: true,
                        position: "top-right"
                    });
                }
            }
            if (name === 'phone' && !/^[0-9+ \-()]{10,15}$/.test(value)) {
                error = "Invalid phone number";
                if (!toast.isActive('phone-toast')) {
                    toast({
                        id: 'phone-toast',
                        title: "Check Phone Number",
                        description: "Please use a valid format (10-15 digits).",
                        status: "warning",
                        duration: 3000,
                        isClosable: true,
                        position: "top-right"
                    });
                }
            }
        }

        setErrors(prev => ({ ...prev, [fieldKey]: error }));
    };

    // Handlers
    const handleChangePersonal = (e) => {
        const { name, value } = e.target;
        if (name === 'profileImage' && e.target.files[0]) {
            setPersonalData(prev => ({ ...prev, profileImage: URL.createObjectURL(e.target.files[0]) }));
        } else {
            setPersonalData(prev => ({ ...prev, [name]: value }));
            validateField(name, value);
        }
    };

    const handleChangeDynamic = (e, type) => {
        const { name, value, id } = e.target;
        validateField(name, value, id);

        if (type === 'project') {
            setProjectData(prev => {
                const newData = { ...prev };
                if (name.includes('pName')) newData.projectTitles = { ...newData.projectTitles, [id]: value };
                else newData.projectDesc = { ...newData.projectDesc, [id]: value };
                return newData;
            });
        } else if (type === 'education') {
            setEducationData(prev => {
                const newData = { ...prev };
                if (name.includes('eName')) newData.educationTitles = { ...newData.educationTitles, [id]: value };
                else newData.educationDesc = { ...newData.educationDesc, [id]: value };
                return newData;
            });
        } else if (type === 'work') {
            setWorkData(prev => {
                const newData = { ...prev };
                if (name.includes('wName')) newData.workTitles = { ...newData.workTitles, [id]: value };
                else newData.workDesc = { ...newData.workDesc, [id]: value };
                return newData;
            });
        }
    };

    const handleProjectClick = (e) => { e.preventDefault(); setProjectCount(prev => prev + 1); };
    const handleEducationClick = (e) => { e.preventDefault(); setEducationCount(prev => prev + 1); };
    const handleWorkClick = (e) => { e.preventDefault(); setWorkCount(prev => prev + 1); };
    
    const handleChangeAwards = (e) => {
        setAwardData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        if (!checkAward) validateField(e.target.name, e.target.value);
    };

    useEffect(() => {
        setThemeData(prev => ({ ...prev, personalData, projectData, educationData, workData, awardData }));
    }, [personalData, projectData, educationData, workData, awardData, setThemeData]);

    return (
        <Box w="100%" bg={cardBg} p={6} borderRadius="xl" boxShadow="lg" border="1px solid" borderColor={borderColor}>
            <Heading as="h2" size="lg" mb={6} textAlign="center" color="teal.500">Build Your Resume</Heading>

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
                            <FormControl>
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

                            <FormControl isInvalid={!!errors.name} isRequired>
                                <Input name='name' onChange={handleChangePersonal} placeholder='Full Name' variant="filled" />
                                <FormErrorMessage>{errors.name}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={!!errors.profile} isRequired>
                                <Input name='profile' onChange={handleChangePersonal} placeholder='Professional Title (e.g. Frontend Developer)' variant="filled" />
                                <FormErrorMessage>{errors.profile}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={!!errors.email} isRequired>
                                <Input name='email' onChange={handleChangePersonal} type='email' placeholder='Email Address' variant="filled" />
                                <FormErrorMessage>{errors.email}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={!!errors.phone} isRequired>
                                <Input name='phone' onChange={handleChangePersonal} type='tel' placeholder='Phone Number' variant="filled" />
                                <FormErrorMessage>{errors.phone}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={!!errors.address} isRequired>
                                <Input name='address' onChange={handleChangePersonal} placeholder='City, Country' variant="filled" />
                                <FormErrorMessage>{errors.address}</FormErrorMessage>
                            </FormControl>

                            <FormControl isInvalid={!!errors.summary} isRequired>
                                <Textarea name='summary' onChange={handleChangePersonal} placeholder='Professional Summary' variant="filled" rows={3} />
                                <FormErrorMessage>{errors.summary}</FormErrorMessage>
                            </FormControl>
                            
                            <FormControl isInvalid={!!errors.skill} isRequired>
                                <Text mb={2} fontSize="sm" fontWeight="500" color="gray.500">Technical Skills (Comma separated)</Text>
                                <Input name='skill' onChange={handleChangePersonal} placeholder='React, JavaScript, CSS...' variant="filled" />
                                <FormErrorMessage>{errors.skill}</FormErrorMessage>
                            </FormControl>
                        </Flex>
                    </TabPanel>

                    {/* 2. Education Panel */}
                    <TabPanel px={0}>
                        <Flex direction="column" gap={4}>
                            <Button onClick={handleEducationClick} w="100%" colorScheme='teal' variant='outline' borderStyle="dashed">+ Add Education</Button>
                            {Array.from({ length: educationCount }).map((_, i) => {
                                const index = i + 1;
                                return (
                                    <Box key={`edu-${index}`} p={4} borderWidth="1px" borderRadius="md" bg={sectionBg}>
                                        <FormControl isInvalid={!!errors[`eTitle${index}`]} isRequired mb={3}>
                                            <Input id={`eTitle${index}`} name='eName' onChange={(e) => handleChangeDynamic(e, 'education')} placeholder='Degree & University' bg={cardBg} />
                                            <FormErrorMessage>{errors[`eTitle${index}`]}</FormErrorMessage>
                                        </FormControl>
                                        <FormControl isInvalid={!!errors[`eDescription${index}`]} isRequired>
                                            <Textarea id={`eDescription${index}`} name='eDescription' onChange={(e) => handleChangeDynamic(e, 'education')} placeholder='Description (Use commas to separate bullet points)' bg={cardBg} />
                                            <FormErrorMessage>{errors[`eDescription${index}`]}</FormErrorMessage>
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
                                <Switch isChecked={!checkWork} onChange={() => setCheckWork(!checkWork)} colorScheme='teal' />
                            </Flex>
                            <Button isDisabled={checkWork} onClick={handleWorkClick} w="100%" colorScheme='teal' variant='outline' borderStyle="dashed">+ Add Experience</Button>
                            {Array.from({ length: workCount }).map((_, i) => {
                                const index = i + 1;
                                return (
                                    <Box key={`work-${index}`} p={4} borderWidth="1px" borderRadius="md" bg={sectionBg}>
                                        <FormControl isInvalid={!!errors[`wTitle${index}`]} isRequired={!checkWork} mb={3}>
                                            <Input isDisabled={checkWork} id={`wTitle${index}`} name='wName' onChange={(e) => handleChangeDynamic(e, 'work')} placeholder='Job Title & Company' bg={cardBg} />
                                            <FormErrorMessage>{errors[`wTitle${index}`]}</FormErrorMessage>
                                        </FormControl>
                                        <FormControl isInvalid={!!errors[`wDescription${index}`]} isRequired={!checkWork}>
                                            <Textarea isDisabled={checkWork} id={`wDescription${index}`} name='wDescription' onChange={(e) => handleChangeDynamic(e, 'work')} placeholder='Responsibilities (Use commas for bullet points)' bg={cardBg} />
                                            <FormErrorMessage>{errors[`wDescription${index}`]}</FormErrorMessage>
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
                                <Switch isChecked={!checkProj} onChange={() => setCheckProj(!checkProj)} colorScheme='teal' />
                            </Flex>
                            <Button isDisabled={checkProj} onClick={handleProjectClick} w="100%" colorScheme='teal' variant='outline' borderStyle="dashed">+ Add Project</Button>
                            {Array.from({ length: projectCount }).map((_, i) => {
                                const index = i + 1;
                                return (
                                    <Box key={`proj-${index}`} p={4} borderWidth="1px" borderRadius="md" bg={sectionBg}>
                                        <FormControl isInvalid={!!errors[`pTitle${index}`]} isRequired={!checkProj} mb={3}>
                                            <Input isDisabled={checkProj} id={`pTitle${index}`} name='pName' onChange={(e) => handleChangeDynamic(e, 'project')} placeholder='Project Name' bg={cardBg} />
                                            <FormErrorMessage>{errors[`pTitle${index}`]}</FormErrorMessage>
                                        </FormControl>
                                        <FormControl isInvalid={!!errors[`pDescription${index}`]} isRequired={!checkProj}>
                                            <Textarea isDisabled={checkProj} id={`pDescription${index}`} name='pDescription' onChange={(e) => handleChangeDynamic(e, 'project')} placeholder='Project Details (Use commas for bullet points)' bg={cardBg} />
                                            <FormErrorMessage>{errors[`pDescription${index}`]}</FormErrorMessage>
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
                                <Switch isChecked={!checkAward} onChange={() => setCheckAward(!checkAward)} colorScheme='teal' />
                            </Flex>
                            <FormControl isInvalid={!checkAward && !!errors.awards} isRequired={!checkAward}>
                                <Textarea name='awards' isDisabled={checkAward} onChange={handleChangeAwards} placeholder='List awards or certifications (Use commas to separate)' variant="filled" rows={5} />
                                <FormErrorMessage>{errors.awards}</FormErrorMessage>
                            </FormControl>
                        </Flex>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </Box>
    );
};

export default UserDataCollect;
