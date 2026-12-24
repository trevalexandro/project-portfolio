import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { User } from "lucide-react";
import Image from 'next/image';
import React, { JSX } from "react";
import SectionContainer from "./section-container";

interface AccordionItem {
    name: string;
    imageSrc: string;
};

const NUM_SEPARATOR_COMPONENTS:number = 3;

const getSeparatorComponents = ():JSX.Element[] => {
    const separatorComponents:JSX.Element[] = [];
    for(let i = 0; i < NUM_SEPARATOR_COMPONENTS; i++) {
        separatorComponents.push(<Separator orientation="vertical" className="invisible lg:visible mx-20" key={`separator ${i}`} />);
    }
    return separatorComponents;
};

const getAccordionComponent = ():JSX.Element => {
    const accordionItems:AccordionItem[] = [
        { name: 'Backend', imageSrc: '/Backend Core Compentencies Icons.svg' },
        { name: 'Front-End', imageSrc: '/Front-End Core Competencies Icons.svg' },
        { name: 'Data', imageSrc: '/Data Core Compentencies Icons.svg' },
        { name: 'Cloud/Container Infrastructure', imageSrc: '/Cloud_Container Infrastructure Core Compentencies Icons.svg' },
        { name: 'Other Technologies', imageSrc: '/Other Core Compentencies Icons.svg' }
    ];

    return (
        <div>
            <Accordion type='multiple' defaultValue={accordionItems.map(accordionItem => accordionItem.name)}>
            {
                accordionItems.map(accordionItem => {
                    return (
                        <AccordionItem value={accordionItem.name} key={accordionItem.name}>
                            <AccordionContent className='flex flex-col items-center'>
                                <p className="self-center mb-3">{accordionItem.name}</p>
                                <Image width={328} height={110} src={accordionItem.imageSrc} alt={accordionItem.name} />
                            </AccordionContent>
                        </AccordionItem>
                    );
                })
            }
            </Accordion>
        </div>
    );
};


const CoreCompetenciesSection = ():JSX.Element => {
    return (
        <SectionContainer sectionName="Core Competencies" id='coreCompetencies'>
            <div className='flex flex-col lg:flex-row self-center lg:items-center'> 
                <div className="flex flex-col items-center mb-5 lg:mb-0">
                    <User size={200} />
                    <p className='lg:max-w-md'>
                        Charismatic, productivity multiplying engineer & people leader with over a decade of experience.
                        Successfully led enterprise projects reducing charge-offs by $10 million & manual reporting by 30 hours 
                        per month. Delivered multiple third-party advertiser integrations for high profile hotel chains such as 
                        Hilton & Marriott. Spearheaded design, implementation, and delivery of scalable, highly available, event 
                        driven microservices, critical data marts, and rich user interfaces leveraging AI tooling to maximize 
                        efficiency. Solid technical background, owning individual contributor duties while managing tens of 
                        remote engineers throughout the U.S., South America, and Brazil. Consistently collaborated with 
                        product/business partners to develop roadmaps & provide budget estimates.
                    </p>
                </div>
                {getSeparatorComponents()}
                {getAccordionComponent()}
            </div>
        </SectionContainer>
    );
};

export default CoreCompetenciesSection;
