import React, { useState, useRef, useEffect } from 'react';
export default function ProfileWidget() {
    

    
        const [activeTab, setActiveTab] = useState('aboutMe');
        const [indicatorStyle, setIndicatorStyle] = useState({});
        const tabRefs = useRef({});
        
        useEffect(() => {
            const activeTabElement = tabRefs.current[activeTab];
            if (activeTabElement) {
                setIndicatorStyle({
                    left: activeTabElement.offsetLeft,
                    width: activeTabElement.offsetWidth
                });
            }
        }, [activeTab]);
        
        const tabs = [
            { id: 'aboutMe', label: 'About Me' },
            { id: 'experiences', label: 'Experiences' },
            { id: 'recommended', label: 'Recommended' }
        ];
        
        const content = {
            aboutMe: "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...",
            experiences: "Throughout my 3 years at Salesforce, I've helped numerous clients transform their sales processes and achieve remarkable growth. My expertise includes CRM optimization, sales strategy development, and team training.\n\nI've successfully managed over 50 client implementations and consistently exceed quarterly targets by 120%. My approach focuses on understanding unique business needs and delivering tailored solutions.",
            recommended: "I highly recommend focusing on customer relationship building as the foundation of sales success. Key strategies include:\n\n• Regular follow-ups and personalized communication\n• Understanding client pain points deeply\n• Providing value beyond the sale\n• Building long-term partnerships\n\nThese principles have helped me maintain a 95% client retention rate."
        };
        
        return (
            <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                        <button className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-gray-400 hover:bg-gray-600 transition-colors">
                            <span className="text-lg">?</span>
                        </button>
                        <h2 className="text-white text-xl font-semibold">About Me</h2>
                    </div>
                </div>
                
                <div className="relative mb-6">
                    <div className="flex space-x-1 bg-gray-900 rounded-lg p-1 relative">
                        <div 
                            className="absolute h-[calc(100%-8px)] bg-gray-700 rounded-md top-1 transition-all duration-300 ease-in-out"
                            style={{
                                left: `${indicatorStyle.left}px`,
                                width: `${indicatorStyle.width}px`
                            }}
                        />
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                ref={el => tabRefs.current[tab.id] = el}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors relative z-10 ${
                                    activeTab === tab.id 
                                        ? 'text-white' 
                                        : 'text-gray-400 hover:text-gray-300'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                    {content[activeTab]}
                </div>
            </div>
        );
    };
    

    
