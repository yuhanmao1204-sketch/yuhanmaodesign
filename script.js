/* v=20260809p */
const translations = {
    en: {
        nav: {
            langSwitch: "中文"
        },
        hero: {
            title: "Mao Yuhan <img class=\"hero-inline-icon\" src=\"image-1.png\" alt=\"\" aria-hidden=\"true\"> UX Designer based in Shanghai <img class=\"hero-inline-icon\" src=\"image-2.png\" alt=\"\" aria-hidden=\"true\"> I use information architecture and data visualization <img class=\"hero-inline-icon\" src=\"image-3.png\" alt=\"\" aria-hidden=\"true\"> to turn complex systems into clear, efficient, <img class=\"hero-inline-icon\" src=\"image-4.png\" alt=\"\" aria-hidden=\"true\"> human-centered product experiences"
        },
        work: {
            uxTitle: "Professional UX Projects",
            uxDesc: "",
            personalTitle: "Independent Product Experiments",
            personalDesc: "",
            aboutTitle: "About Me",
            aboutDesc: "",
            viewBtn: "View"
        },
        footer: {
            text: "Let's work together"
        },
        uxWorkPage: {
            backHome: "Back Home",
            title: "Portfolio",
            projects: [
                "Citi Bank Processing Risk Management Procedure Tool Development",
                "CGTN Global Website &amp; HarmonyOS In-Car Application",
                "Sine Wave",
                "BBC iPlayer Youth Experience"
            ],
            philosophyTitle: "My design philosophy",
            philosophyText: "I believe good design replaces chaos with structure, ambiguity with clarity, and care with carelessness. I always ask: what is the person on the other side trying to do, and how can I make it easier?",
            reachOutTitle: "Reach out",
            contacts: ["Email", "Instagram", "Linkedin"]
        },
        sineWavePage: {
            backToPortfolio: "Back to Portfolio",
            kicker: "UI/UX Case Study",
            title: "From Interface to Experience: Building a Scenario-Centered Immersive Design System for Sinewave",
            role: "UX Designer (responsible for the PC redesign and incubating the app experience from 0 to 1)<br>User research | Interaction design | UI design | Design systems | Cross-team collaboration",
            intro: [
                "Sinespace, under Sinewave, is a cross-platform virtual social world that supports both VR and PC. Users can create content, trade virtual goods, and join activities in the space. To improve the user experience and respond to metaverse and AI-driven interface design trends, the team launched a redesign of both the PC and mobile experiences. I led the comprehensive digital upgrade of the Sinewave entertainment platform by building a unified cross-platform design system across PC and app, transforming complex customization services into immersive experiences centered on scenarios such as a home theater or a luxury yacht, helping the brand earn the trust of high-end customers.",
                "To strengthen the brand's immersive identity, I rebuilt the information architecture, simplified critical flows, and unified the interaction language to connect the desktop and app experience into one cohesive product system."
            ],
            metaLeft: "UI/UX",
            metaRight: "Yuhan Mao",
            goalsTitle: "Design Goals",
            goalsIntro: "This project rebuilt the information structure, simplified the core flow, and established a unified design language to create an immersive and efficient cross-platform experience.",
            goals: [
                "Unified experience: establish a consistent cross-platform design language and interaction principles.",
                "Scenario-driven storytelling: organize content and functions around specific usage scenarios rather than product parameters.",
                "Build trust: communicate Sinewave's premium and dependable brand perception through a clear, professional, and immersive interface."
            ],
            problemTitle: "Problem Analysis",
            problems: [
                {
                    tag: "Outfit flow was cumbersome",
                    title: "The core task path was too long, creating a high risk of user drop-off",
                    text: "· Even a simple avatar outfit change required more than five steps (open inventory - find item - click to wear - confirm - preview), and users could not preview multiple items together.<br>· The flow contained several irreversible steps, making the psychological and operational cost of trying new looks very high."
                },
                {
                    tag: "Left and right functional areas were confusing",
                    title: "A confusing information architecture reduced exploration efficiency",
                    text: "· Core work areas such as avatar editing were split across two separate side panels with weak functional relationships.<br>· To complete the core loop of create - preview - adjust, users had to constantly shift their focus from left to right, increasing cognitive load and interrupting the task flow."
                },
                {
                    tag: "Some item buttons appeared repeatedly in the UI",
                    title: "Inconsistent controls weakened the product's professional feel",
                    text: "· The same function, such as confirm selection, used different button styles and sizes across pop-ups, sidebars, and other containers.<br>· Some controls looked similar while doing different things, and others performed the same function while appearing in inconsistent positions, which led to user mistakes."
                }
            ],
            problemCaption: "Original system interface",
            researchTitle: "User Research and Insights",
            researchIntro: "Through a large-scale quantitative survey, I precisely identified three core user groups from 163 million potential users. The research showed that a phased and focused strategy, with priority given to high-value creators, was critical to product success. Below are the three creator segments with the highest strategic value.",
            personas: [
                {
                    name: "Social Creators | High-Value Core Users",
                    stat: "29.7 million users (18.2% of total)",
                    highlight: "Primarily fashion-conscious mature men aged 25-44 who are often the main financial providers of their households and rely heavily on online social interaction because of family responsibilities.",
                    need: "Core need: they want to create clothing and games, express personal taste through design, and gain financial returns from their creations. They need an integrated platform that supports creative expression, social interaction, and monetization."
                },
                {
                    name: "Product Ecosystem Builders",
                    stat: "22.79 million users (14.0% of total)",
                    highlight: "A more mature group of gaming enthusiasts with entrepreneurial drive, strong social adaptability, outstanding creativity, and deep gaming experience. Gender distribution is balanced, and they are highly interested in in-game building and trading, with a wide creation scope including vehicles, body parts, weapons, and clothing.",
                    need: "Core need: they are strongly motivated by building and trading in games, and are typical achiever-explorer players. They need a technical platform that supports a complex UGC economy and collaborative gameplay."
                },
                {
                    name: "Stylish Social Singles",
                    stat: "30.29 million users (18.6% of total)",
                    highlight: "The youngest user group, aged 18-24, with a balanced gender ratio and mostly single. They are not hardcore gamers, but they are highly digitally sensitive, more interested in game design than average, and very active socially.",
                    need: "Core need: they want to express personal style through avatars and spaces, and use them to build social identity."
                }
            ],
            summaryTitle: "Summary",
            summaryText: "The research showed that creator segments, including social creators and game creators, account for only 32.2% of total users but contribute 53% of potential spending, validating the product strategy of a creator-driven ecosystem. At the same time, stylish social singles act as content consumers and social amplifiers, forming a complementary loop with the creator economy. The design strategy should prioritize the creative and commercial needs of core creators while also offering younger social users an immersive space for self-expression.",
            strategyTitle: "Design Strategy",
            strategyIntro: "I broke down the vague function of outfit editing into three clear usage scenarios and built a new interaction framework around them:",
            strategySteps: [
                "Quick outfit scenario (for stylish social singles and general users)",
                "Deep customization scenario (for social creators and game creators)",
                "Professional avatar creation scenario (for core creators)"
            ],
            planTitle: "Solution Plan",
            plans: [
                {
                    label: "Plan 1",
                    title: "Fixed Functional Editing Zone",
                    text: "By fixing the functional editing area, the design creates a stable creative workbench, resolves confusion between the left and right functional zones, reduces cognitive load, and keeps user attention fully focused on creation."
                },
                {
                    label: "Plan 2",
                    title: "Dual-Mode Editing for Different Scenarios and Levels of Expertise",
                    text: "A simplified mode was designed for the quick outfit scenario, with a straightforward flow that supports fast presentation and social needs.<br>An advanced mode was retained for the deep customization scenario, providing precise controls for creators with more professional goals. This directly responds to the differentiated goals of different user groups."
                },
                {
                    label: "Plan 3",
                    title: "Integrate the Workflow and Strengthen Scenario Immersion",
                    text: "Key improvement: the outfit interaction flow was redesigned. The interruptive pattern of jumping to the inventory window after each click was removed and replaced with direct in-scene preview and selection, greatly shortening the operation path.<br>Stronger immersion: by improving the visual atmosphere and interaction fluency of the dressing scene, and by removing duplicated controls through clearer icon and button rules, users can focus on personalized expression rather than the interface itself."
                },
                {
                    label: "Plan 4",
                    title: "Expand Creative Dimensions and Empower the Creator Ecosystem",
                    text: "New advanced features such as avatar face sculpting, makeup editing, and body proportion adjustment build a complete professional avatar creation scenario. These capabilities directly serve the core need of social creators and game creators for high-freedom creation, and lay the foundation for the virtual goods economy."
                }
            ],
            outputTitle: "Project Phase Plan",
            phaseStages: [
                {
                    title: "Early Design Research",
                    tasks: [
                        "Page analysis",
                        "Competitor analysis"
                    ]
                },
                {
                    title: "User Experience",
                    tasks: [
                        "User analysis",
                        "User personas",
                        "Pain points in the previous interface design",
                        "User interviews",
                        "User testing and behavior analysis"
                    ]
                },
                {
                    title: "Design Guidelines",
                    tasks: [
                        "Design the product information architecture",
                        "Establish the product's primary visual direction",
                        "Build the design component library"
                    ]
                },
                {
                    title: "Design / Interaction Deliverables",
                    tasks: [
                        "Produce high-fidelity designs",
                        "Create interaction transition details",
                        "Developer handoff",
                        "Design QA"
                    ]
                }
            ],
            architectureTitle: "Information Architecture",
            ia: [
                "Entry",
                "Avatar Setup",
                "Style Edit",
                "Body &amp; Shape",
                "Wardrobe",
                "Accessories",
                "Saved Looks",
                "Publish",
                "Storefront",
                "Social Showcase"
            ],
            galleryTitle: "Final Interface Showcase",
            galleryGroups: [
                "Desktop",
                "Mobile"
            ],
            gallery: [
                "Avatar studio",
                "Store browsing",
                "Mobile editing",
                "Inventory management"
            ]
        },
        iplayerPage: {
            backToPortfolio: "Back to Portfolio",
            pageTitle: "Reimagining the Viewing Experience for a New Generation: Building an Immersive and Participatory Content Platform for BBC iPlayer",
            heroCopy: "This project was a collaboration with BBC iPlayer, dedicated to providing the new generation of young viewers with more participatory watching experiences on their own terms. We migrated BBC iPlayer's visual language and brand atmosphere, presenting the lifestyle of the audience through a youthful expression, and conducted research on how young people engage with and communicate around video viewing.",
            metaRole: "UI/UX",
            metaName: "YUHAN MAO",
            overviewCopy: "This project created a new series of brand promotional short videos for BBC iPlayer to attract young viewers onto the platform. On one hand, it constructs a diverse iPlayer watching experience for the audience; on the other, these short videos form a visual atmosphere of multi-content video recommendations on the homepage. The video production combined 3D modeling and rendering pipelines to meet the platform's demand for youthful, diversified content communication.",
            researchTitle: "User Research",
            researchCopy: "We conducted interviews and research on the target users' TV-watching behaviors, and used a model-based approach to visualize and analyze action patterns. The findings showed that users' postures while watching videos tend to be sitting or lying down, their motivation leans towards leisure and relaxation, and there are also usage scenarios of watching while eating, building models, or socializing.",
            modelTitle: "Model Testing",
            modelCopy: "The initial idea was to design a multi-task mode video leaderboard, where each TV program had motion graphic previews as visual cues, recommending suitable activities to the user — for example, suggesting beer pairing while watching a football match. The design aimed to create a relaxed viewing atmosphere and enhance the overall watching experience.",
            iaTitle: "Information Architecture",
            journeyTitle: "User Journey Map"
        },
        citiPage: {
            hero: {
                title: "From Data to Decisions: A Visual Redesign of Citi Bank's Processing Risk Workflow",
                meta: "Enterprise Data Visualization | FinTech | Dashboard Design",
                summary: "Focusing on the eight core risk-factor datasets in Citi Bank's processing risk management workflow, I transformed lengthy and highly specialized Excel reports into an intuitive and interactive data-visualization dashboard. Through rigorous visual encoding and interaction design, the solution helps risk analysts quickly grasp the overall risk landscape and drill down into specific details, reducing data interpretation time by about 50%.<br><br><span class=\"citi-hero-note\">(Disclaimer: All information in this case study has been anonymized. All data shown is simulated and is used only to demonstrate the design method and process.)</span>"
            },
            challenge: {
                title: "Core Challenges",
                cards: [
                    {
                        title: "Oversight Blind Spot",
                        body: "The Global Processing Risk Oversight Committee (GPOC) could not quickly grasp the overall status of MSPREs, leaving decisions without sufficient data support."
                    },
                    {
                        title: "Broken Process",
                        body: "Requests, approvals, and follow-up for risk waivers and concessions depended on offline documents, making it impossible to connect them with risk data and close the management loop."
                    },
                    {
                        title: "Inefficient Collaboration",
                        body: "Frontline business teams (SORM) and the risk management team (ORM-P) lacked a unified collaboration platform during MSPRE identification and reporting."
                    }
                ]
            },
            pain: {
                title: "User Interviews / Personas",
                cards: [
                    {
                        title: "Oversight Blind Spot",
                        body: "The Global Processing Risk Oversight Committee (GPOC) could not quickly grasp the overall status of MSPREs, leaving decisions without sufficient data support."
                    },
                    {
                        title: "Broken Process",
                        body: "Requests, approvals, and follow-up for risk waivers and concessions depended on offline documents, making it impossible to connect them with risk data and close the management loop."
                    },
                    {
                        title: "Inefficient Collaboration",
                        body: "Frontline business teams (SORM) and the risk management team (ORM-P) lacked a unified collaboration platform during MSPRE identification and reporting."
                    }
                ]
            },
            personas: [
                {
                    name: "Alex - Risk Analyst",
                    quote: "Now I can open the dashboard every Monday morning, and the red blocks immediately show me what needs my attention most. One click tells me exactly where the problem is.",
                    details: "Responsibilities: update weekly data and run control assessments<br>Goal: generate a \"Top 10 Risks This Week\" view with one click<br>Pain point: Excel formulas are error-prone and filtering is time-consuming"
                },
                {
                    name: "Jamie - Process Owner",
                    quote: "I no longer have to dig through emails to figure out who owns which remediation item. The system reminds me automatically.",
                    details: "Responsibilities: ensure controls are effective and drive remediation<br>Goal: receive overdue action reminders and see risk trends<br>Pain point: remediation tasks are often forgotten"
                },
                {
                    name: "Taylor - Independent Risk Officer",
                    quote: "It is difficult for an independent risk officer to track whether every MSPRE has completed technical suitability assessment because the spreadsheet offers no status reminders. When reporting, I have to take screenshots for PowerPoint and still cannot see the heat level of the whole portfolio in real time.",
                    details: "Responsibilities: report the overall risk picture to GPOC<br>Goal: generate risk heatmaps and aggregated reports<br>Pain point: manually consolidate data from multiple business lines"
                }
            ],
            behavior: {
                title: "User Behavior Analysis",
                intro: "All three user groups need to identify high-risk items quickly, but they require different levels of depth and perspective. The system therefore needs role-adaptive views and seamless drill-down from overview to detail.",
                table: {
                    headings: ["Stage", "Risk Alert", "Find Root Cause", "Define Remediation", "Track Execution", "Report Closure"],
                    rows: [
                        {
                            label: "User Behavior",
                            cells: [
                                "Receive the month-end report and discover MSPRE indicators turning red",
                                "Review control assessments, technical suitability, and incident records",
                                "Meet with the process owner to define actions",
                                "Check progress weekly and update status",
                                "Report risk reduction to GPOC"
                            ]
                        },
                        {
                            label: "Legacy Pain Points",
                            cells: [
                                "Open Excel manually and filter all records for the MSPRE",
                                "Information is scattered across multiple sheets with no linkage",
                                "Recorded verbally, so details are easy to miss",
                                "Tracked separately in Excel",
                                "Creating PPTs and analyzing information separately is time-consuming and labor-intensive"
                            ]
                        },
                        {
                            label: "Design Opportunity",
                            cells: [
                                "The dashboard automatically highlights information that needs attention and allows one-click entry to the detail page",
                                "Present data visualizations directly in the secondary page",
                                "Create tasks in the system and automatically assign owners and due dates",
                                "The dashboard automatically shows tasks that are about to become overdue and reminds users automatically",
                                "Generate risk reports"
                            ]
                        }
                    ]
                }
            },
            architecture: {
                title: "Information Architecture",
                root: "Processing Risk Dashboard",
                level1: [
                    "Global dashboard (trend charts, risk levels, to-dos)",
                    "MSPRE list (filter / search)",
                    "MSPRE detail page (core)",
                    "Reporting center (predefined reports + export PDF)"
                ],
                level2: [
                    "Risk and control assessment (radar chart + root-cause analysis)",
                    "Technical suitability scoring",
                    "Remediation tracking (task list)",
                    "Historical incidents"
                ]
            },
            strategy: {
                title: "Design Strategy",
                cards: [
                    {
                        tag: "Dashboard Main Page"
                    },
                    {
                        tag: "Secondary Page"
                    }
                ],
                notes: [
                    "User switching: different users see different scopes of data and to-dos to avoid information overload",
                    "Detailed business-line information",
                    "Risk categories: color blocks represent risk scores"
                ],
                imageNotes: [
                    "Risk categories: executives can identify concentrated risk areas at a glance and click the color blocks to drill down to the corresponding MSPRE list.",
                    "Risk visualization helps track risk trends and supports quarterly risk appetite reporting."
                ],
                reference: {
                    title: "User Journey Map",
                    headers: {
                        stage: "Stage",
                        columns: [
                            "Risk Alert",
                            "Find Root Cause",
                            "Define Remediation Plan",
                            "Track Execution",
                            "Report & Close"
                        ]
                    },
                    rows: [
                        {
                            label: "User Actions",
                            cells: [
                                "Receive the month-end risk report email<br>Open Excel and filter rows with risk scores above 80<br>Mark the high-risk MSPREs",
                                "For each high-risk MSPRE, open the \"Control Assessment,\" \"Technical Suitability,\" and \"Incident Record\" sheets separately<br>Manually cross-reference related fields to locate the issue",
                                "Meet with process owners<br>Discuss improvement plans in the meeting<br>Prepare Excel notes for the remediation plan afterward",
                                "Manually check high-risk task status each week<br>Send email reminders to owners of overdue tasks",
                                "Extract before-and-after risk information from Excel<br>Organize the information into PPT and write commentary<br>Email the project summary to the GPOC owner"
                            ]
                        },
                        {
                            label: "User Touchpoints & Tools",
                            cells: [
                                "Outlook email<br>Excel (conditional formatting, filtering)",
                                "Switch between multiple Excel sheets<br>Manually compare risk information",
                                "Use Teams to communicate with owners<br>Use Zoom meetings to align risk details with owners<br>Record notes in Excel",
                                "Email exchanges to communicate project progress with owners<br>Jira (task tracking system)",
                                "Excel<br>PowerPoint<br>Outlook<br>Jira"
                            ]
                        },
                        {
                            label: "Design Intervention",
                            cells: [
                                "The dashboard automatically shows changes in high-risk MSPREs instead of relying on email filtering",
                                "The detail page uses data visualization to present information analysis and shows the root-cause distribution with one click",
                                "Create remediation tasks inside the system and directly assign owners and due dates",
                                "The dashboard to-do list displays the task list so users can quickly review work items",
                                "Generate data risk reports with one click and export to PPT or PDF"
                            ]
                        }
                    ],
                    curve: {
                        label: "Emotional Curve",
                        points: [
                            {
                                title: "Neutral but Anxious",
                                body: "Worried about project progress or missing something"
                            },
                            {
                                title: "Low Point",
                                body: "Complicated, time-consuming, and error-prone;<br>one MSPRE takes two hours"
                            },
                            {
                                title: "Recovery",
                                body: "Consensus is reached, but records are scattered"
                            },
                            {
                                title: "Fluctuation",
                                body: "Overdue items happen often,<br>and email reminders are inefficient"
                            },
                            {
                                title: "Peak",
                                body: "Tasks are completed,<br>but reporting is still cumbersome"
                            }
                        ]
                    }
                }
            },
            results: {
                title: "Project Outcomes",
                feedbackTitle: "User Feedback",
                reflectionTitle: "Project Reflection",
                metrics: [
                    { label: "Risk identification time reduced from an average of 12 days to 2 days", value: "83%" },
                    { label: "Overdue remediation action rate reduced", value: "35%" },
                    { label: "User adoption rate within the first 3 months of active use", value: "92%" },
                    { label: "Reporting efficiency improved from 4 hours to 15 minutes, reaching", value: "16x" }
                ],
                summaries: [
                    {
                        title: "Impact Metrics",
                        body: "Risk identification, remediation tracking, reporting efficiency, and overall adoption all improved significantly."
                    },
                    {
                        title: "Next Steps",
                        body: "Continue strengthening the task closure loop and report automation to reduce cross-system manual work."
                    },
                    {
                        title: "My Role",
                        body: "Enterprise data-visualization and risk-control dashboard design focused on multi-role collaboration and drill-down data experiences."
                    }
                ]
            }
        },
        cgtnPage: {
            hero: {
                kickerTitle: "Seamless Cross-Device Experience: Designing a HarmonyOS In-Car Audio Experience for CGTN",
                meta: "HarmonyOS Ecosystem Collaboration | In-Car UX | Cross-Device Experience Design | Scenario-Based Product Design"
            },
            intro: {
                title: "Product Introduction",
                body: "The CGTN audio news app is an integrated mobile and in-car audio product built for Huawei HarmonyOS, designed to help users stay informed with CGTN news while driving. By connecting mobile devices and vehicles through Huawei Hicar and its multi-device capabilities, the app extends phone services into the car, enabling seamless interconnection among the vehicle, the phone, and other IoT devices, and creating a phone-centered smart travel experience across the whole user journey."
            },
            goals: {
                title: "Design Goals",
                cards: [
                    {
                        title: "Safety First",
                        body: "Keep information minimal, interactions short, and voice support as the default priority."
                    },
                    {
                        title: "Seamless Connectivity",
                        body: "Use HarmonyOS capabilities to synchronize listening status, saved content, and playlists across devices."
                    },
                    {
                        title: "Efficient Content Access",
                        body: "Optimize the structure and delivery format of news content for driving scenarios."
                    }
                ]
            },
            overview: {
                cards: [
                    {
                        title: "Attention Competition",
                        body: "How do we deliver essential information within extremely short, fragmented interaction windows such as red lights or short stops without distracting the driver?"
                    },
                    {
                        title: "Interaction Constraints",
                        body: "Touch interaction becomes dangerous and inefficient while driving, so the experience must rely on a hybrid interaction model centered on voice and highly simplified visuals."
                    },
                    {
                        title: "Fragmented Experience",
                        body: "How can we let users continue listening seamlessly between phone and car, achieving a zero-friction handoff where playback resumes automatically in the car and continues on the phone after getting out?"
                    }
                ]
            },
            personas: {
                title: "User Personas",
                cards: [
                    {
                        title: "Contextual Information Seeker",
                        intro: "Younger users who see the car as part of a \"third living space\" and care deeply about convenience and smart experiences.",
                        need1: "<strong>Scenario &amp; Needs:</strong> They expect the system to provide intelligent recommendations based on travel context. For example, short-form news audio during commutes and deeper content or series during long trips.",
                        need2: "They also expect strong time-based continuity. For example, if an important news alert arrives on the phone, the car system should proactively ask whether it should start playing it after they get in.",
                        insight: "<strong>Design Implication:</strong> The design needs contextual awareness and intelligent recommendation capabilities, while fully leveraging HarmonyOS distributed features to coordinate services between phone and car."
                    },
                    {
                        title: "Deep Audio Enthusiast",
                        intro: "Typically business professionals or highly educated commuters who treat driving time as valuable time to absorb information.",
                        need1: "<strong>Scenario &amp; Needs:</strong> In driving mode, they want uninterrupted companionship from long-form content such as feature reports and international news, and rely heavily on voice interaction for eyes-free actions like play, pause, and save.",
                        need2: "Outside driving mode, they may actively browse news lists and build personalized playlists in advance for the next journey."
                    }
                ]
            },
            insights: {
                title: "Core Design Insights",
                cards: [
                    {
                        title: "Insight 1: Safety is the absolute foundation of the experience, and interactions must obey the rigid constraints of driving mode",
                        body1: "In \"driving mode,\" every interaction decision must prioritize both cognitive safety and operational safety.",
                        body2: "Visual: information on screen should be drastically simplified, and long content lists should be avoided.",
                        body3: "Interaction: the experience should evolve from user-initiated actions to machine-suggested actions, with voice and one-tap controls as the primary service mechanisms.",
                        body4: "This means the design language must support a clear, smooth, and automatic transition between the two modes."
                    },
                    {
                        title: "Insight 2: The ultimate goal of the experience is \"seamlessness,\" which directly maps to comfort and convenience in audio consumption scenarios",
                        body1: "At the core of users' expectations for smart mobility is seamless connection between devices and services. A single lag or lost playback position can break the immersion of the \"third living space.\"",
                        body2: "Continuity is therefore the core value of this project. The design must ensure task continuity and service continuity for news content between phone and car, so users focus only on the content rather than the device."
                    },
                    {
                        title: "Insight 3: Move from a functional tool to a scenario-based service and elevate brand value",
                        body1: "Once CGTN is no longer just an app on a phone, but a smart information companion integrated into in-car scenarios, its brand value shifts from \"content distribution\" to a travel assistant.",
                        body2: "By delivering scenario-fit content with seamless experiences, we are not only meeting information needs but also shaping users' perception of technological sophistication and convenience, closely aligning with Hicar's vision of full-scenario intelligent connectivity across people, cars, and homes."
                    }
                ]
            },
            analysis: {
                title: "Design Solution Analysis",
                intro: "Built around the dual definition of \"driving mode\" and the \"third living space,\" we integrated strategy, information architecture, and the user journey into one complete solution."
            },
            strategy: {
                title: "Design Strategy",
                intro: "In driving scenarios, we organized the collaboration strategy between the in-car experience and the mobile experience around the core goals of safety, continuity, and efficient access.",
                cards: [
                    {
                        title: "Build a dynamic safety interaction framework that responds to driving mode constraints",
                        body: "The interface and interaction logic switch automatically with vehicle state (driving / non-driving mode), turning safety specifications into core design principles. In non-driving states, the mobile app can present richer news lists, summaries, images, and category navigation, allowing browsing and search."
                    },
                    {
                        title: "Design a seamless continuity experience to enable cross-device task continuation",
                        body: "Leverage HarmonyOS distributed capabilities to transform phone-car hardware coordination into a service flow that feels invisible to the user."
                    },
                    {
                        title: "Upgrade from a \"feature\" to a scenario-based intelligent service",
                        body: "Let news content adapt proactively to travel scenarios, moving from \"listen to whatever is playing\" to \"receive what is needed at the right time.\" Combined with the idea of the \"third living space\" and CGTN's content resources, this supports intelligent recommendation logic."
                    }
                ],
                mobileLabel: "Mobile",
                carLabel: "In-Car"
            },
            architecture: {
                title: "Information Architecture",
                intro: "This framework systematically responds to all key challenges identified in the earlier research. It is not just a UI guideline, but a complete service design built on safety, connected through seamlessness, and elevated by intelligence, aiming to create a reassuring, convenient, and companionable mobile news experience for drivers."
            },
            journey: {
                title: "User Journey",
                stageLabel: "STAGES",
                stages: ["Before the Commute", "During the Commute", "After Arriving and Leaving the Car"],
                rows: [
                    {
                        label: "Needs",
                        cells: [
                            "• Check the time<br>• Need to arrive at work on time<br>• Check traffic conditions<br>• Understand the weather<br>• Catch up on morning news",
                            "• Listen to radio programs<br>• Check road conditions<br>• View maps<br>• Listen to the day's news",
                            "• Park the car<br>• Want the radio program to continue after leaving the car<br>• Be able to keep listening during office hours"
                        ]
                    },
                    {
                        label: "DOING",
                        cells: [
                            "• Check the weather on the phone<br>• Open the app on the phone to listen to morning news<br>• Use a map app to review traffic conditions",
                            "• Use the car's center display to choose radio, music, or news<br>• Use the center display to view the route",
                            "• Park the car<br>• Get out<br>• Walk to the office area"
                        ]
                    },
                    {
                        label: "Touch Point",
                        cells: [
                            "• Watch / TV<br>• Phone / mobile apps<br>• Clock<br>• Car keys",
                            "• Center display / map / pedestrians<br>• Car keys / steering wheel<br>• Rearview mirror / turn signals<br>• Traffic lights / surrounding vehicles",
                            "• Center display / office desk<br>• Car keys / phone<br>• Rearview mirror<br>• Parking lot"
                        ]
                    },
                    {
                        label: "PAIN POINTS",
                        cells: [
                            "• Getting information requires jumping across different apps on the phone<br>• During rushed mornings, the information channels are too fragmented and waste time",
                            "• Users must keep operating the in-car center display while also driving<br>• Driving attention gets interrupted by multiple simultaneous needs, which affects safety",
                            "• The product switches from the in-car device to the mobile phone<br>• Content continuity must be preserved<br>• The experience flow should feel integrated"
                        ]
                    },
                    {
                        label: "OPPORTUNITIES",
                        cells: [
                            "• Intelligent in-car interaction can solve multiple user needs at once<br>• Voice interaction reduces frequent phone operations and helps users obtain information quickly",
                            "• Simplify in-car operations<br>• Make the interaction flow fast and direct<br>• Build a morning-news integrated radio program",
                            "• Improve the experience across both the car space and office space<br>• Keep the experience consistent when users move between spaces"
                        ]
                    }
                ]
            },
            showcase: {
                mobileTitle: "Interface Showcase",
                carTitle: "In-Car Interface Showcase"
            }
        },
        personalPracticePage: {
            backToHome: "Back to Home",
            pageTitle: "Personal Practice Work",
            meta: "Personal Portfolio · Visual Exploration",
            block0Title: "When She Blooms",
            block0Copy1: "This digital video work constructs a visual laboratory exploring the autonomy of life through a lens reminiscent of biological observation. Translating the botanical imagery from Emily Dickinson’s poetry into a contemporary context, the piece employs plants as metaphor to calmly affirm that blooming is not a performance tailored to external rhythms, but an inevitable realization of inner force within its own time and space.",
            block0Copy2: "The film attempts to transform a “scientific observational” perspective into a medium for speculation. Under an almost laboratory-like gaze, those life forms deemed “untimely” instead reveal their most authentic vitality. Through its visual strategy, the work creates a tension between rational observation and poetic contemplation, inviting the viewer to quietly await the destined miracle of “blooming.”",
            block1Medium: "Digital Video",
            block1Authors: "By Mao Yuhan · Zhang Wenjie",
            block1Copy: "June 2025 — Award-winning work at the Osaka Kansai International Art Festival",
            block1Link: "View work page",
            block2Copy: "November 2025 — Selected for the 13th Shanghai Fine Arts Exhibition.",
            block3Copy: "December 2025 — Reported by Wenhui Bao, Guangming Online and other media outlets.",
            block4Copy: "December 2025 — Invited to exhibit at Digital Botanical Garden · Hong Kong-Shenzhen Bi-City Biennale of Urbanism/Architecture.",
            block5Copy: "January 2026 — Reported by China Daily",
        },
        aboutPage: {
            backHome: "Back Home",
            title: "About Me",
            locationLabel: "Location",
            locationValue: "China Shanghai",
            emailLabel: "Email",
            emailValue: "yuhanmao1204@gmail.com",
            employmentTitle: "Employment History",
            skillsTitle: "Professional Skill",
            educationTitle: "Education",
            awardsTitle: "Awards",
            jobs: [
                {
                    date: "10/2022 - 06/2025",
                    role: "UX Designer",
                    company: "GienTech Technology Co., Ltd.",
                    projectA: "Citi Bank Processing Risk Management Procedure Tool Development",
                    bulletA1: "Gather in-depth insights into project requirements, user pain points, and business needs by applying discussion and interview combined approaches during communications with users and managers.",
                    bulletA2: "Built zero-code prototypes aligned with the visual style, components, and patterns defined by the design system while effectively addressing diverse business needs.",
                    projectB: "Citi Bank Finance Dashboard Analytics Reporting [FDRA] Toolkit Development",
                    bulletB1: "Interacted with designers, developers, and stakeholders across different regions and time zones to ensure a shared understanding of design requirements and implementation details.",
                    bulletB2: "Worked seamlessly with the dev team and performed interface walkthroughs to identify usability issues and inconsistencies that could affect user experience."
                },
                {
                    date: "05/2021 - 09/2022",
                    role: "UX Designer",
                    company: "Sine Wave (Shanghai) Entertainment",
                    paragraph1: "Partnered with a multinational team comprising members from China, the UK, and India in the development of Sinespace, a digital conference product.",
                    paragraph2: "Administered interviews, surveys, and usability testing to ensure the product met users' requirements, and designed UX and UI visual components, layout, and user flow for Sinespace mobile and desktop apps.",
                    paragraph3: "Evaluated and tested the product's functionality based on user feedback and testing results and generated design specifications."
                },
                {
                    date: "08/2020 - 05/2021",
                    role: "UX Designer",
                    company: "CCTV News Content Co., Ltd.",
                    projectA: "2020 CCTV New Version",
                    paragraphA1: "Analyzed the existing UI of CCTV's Newsite through user interviews, surveys, and usability testing to identify areas for improvement and interacted with the editorial team to understand project requirements.",
                    paragraphA2: "Defined visual style, color scheme, and other design elements to ensure a cohesive brand experience across CCTV's website and assisted the front-end team in implementing design optimizations.",
                    projectB: "CGTN Radio App on Huawei HarmonyOS",
                    paragraphB1: "Engaged in designing CGTN Radio apps for mobile devices and the Huawei carrier screen and formulated product visual concepts and styles based on user personas and user flow analysis results.",
                    paragraphB2: "Cooperated with a multidisciplinary team to ensure the design vision was effectively translated into the final product and created product specifications."
                }
            ],
            skills: [
                "B2B/Enterprise UX",
                "Design Systems &amp; Guidelines",
                "Data Visualization",
                "User Research",
                "Design System Governance &amp; Maintenance",
                "Cross-functional/ Cross-cultural Collaboration",
                "Usability Testing",
                "Team Collaboration"
            ],
            education: [
                {
                    date: "09/2018-12/2019",
                    degree: "User Experience Design (MA)",
                    school: "University of Arts London - London College of Communication"
                },
                {
                    date: "09/2014-06/2018",
                    degree: "Book Design (BA)",
                    school: "Beijing Institute Of Graphic Communication"
                },
                {
                    date: "08/2016-06/2017",
                    degree: "Graphic Design Exchange Program",
                    school: "University of Arts London - London Camberwell College of Arts"
                }
            ],
            awards: [
                {
                    date: "12/2025",
                    text: "\"When She Blooms\" exhibited at Digital Botanical Garden - Bi-City Biennale (SZHK) - selected as key visual."
                },
                {
                    date: "11/2025",
                    text: "\"When She Blooms\" was officially selected for the Shanghai Art Exhibition."
                },
                {
                    date: "11/2025",
                    text: "\"When She Blooms\" was featured in media outlets including Wen Wei Po and Guangming Online."
                },
                {
                    date: "09/2025",
                    text: "Cinepenty - \"When She Blooms\" - Award-winning work at the Osaka Kansai International Art Festival."
                },
                {
                    date: "02/2020",
                    text: "Undergraduate graduation project preserved in the university's permanent collection."
                },
                {
                    date: "12/2018",
                    text: "Undergraduate graduation project received the Excellence Award at the China Print Biennale."
                },
                {
                    date: "08/2016",
                    text: "Recipient of the National Scholarship (RMB 100,000) under the National Overseas Study Program."
                }
            ]
        }
    },
    zh: {
        nav: {
            langSwitch: "English"
        },
        hero: {
            title: "毛宇涵 <img class=\"hero-inline-icon\" src=\"image-1.png\" alt=\"\" aria-hidden=\"true\"> UX设计师在上海 <img class=\"hero-inline-icon\" src=\"image-2.png\" alt=\"\" aria-hidden=\"true\"> 擅长信息架构与数据可视化设计 <img class=\"hero-inline-icon\" src=\"image-3.png\" alt=\"\" aria-hidden=\"true\"> 通过信息架构和数据可视化 <img class=\"hero-inline-icon\" src=\"image-4.png\" alt=\"\" aria-hidden=\"true\"> 将复杂系统转化为清晰、高效、有温度的产品体验。"
        },
        work: {
            uxTitle: "Professional UX Projects",
            uxDesc: "",
            personalTitle: "Independent Product Experiments",
            personalDesc: "",
            aboutTitle: "About Me",
            aboutDesc: "",
            viewBtn: "查看"
        },
        footer: {
            text: "让我们一起合作"
        },
        uxWorkPage: {
            backHome: "返回首页",
            title: "作品集",
            projects: [
                "花旗银行风险管理流程工具开发",
                "CGTN 全球官网与 HarmonyOS 车载应用",
                "Sine Wave",
                "BBC iPlayer 青年体验"
            ],
            philosophyTitle: "我的设计理念",
            philosophyText: "每一份作品集背后都有其独特的观点。一个优秀的项目页能够传达这种视角，让人得以窥见作品背后的人。它是否受某种特定艺术运动影响？是否代表一种感知世界的方式？究竟是什么驱动这些内容呈现为现在的样子？",
            reachOutTitle: "联系方式",
            contacts: ["邮箱", "Instagram", "LinkedIn"]
        },
        sineWavePage: {
            backToPortfolio: "返回作品集",
            kicker: "UI/UX Case Study",
            title: "从界面到体验：为Sinewave构建以场景为核心的沉浸式设计体系",
            role: "主导UX设计师（负责PC端改版与App端从0到1孵化）<br>用户调研 | 交互设计 | UI设计 | 设计系统 | 跨团队协作",
            intro: [
                "Sinewave旗下的《Sinespace》是一个支持VR与PC的跨平台虚拟社交空间，用户可在此创建内容、交易虚拟物品并参与活动。为提升用户体验并适应元宇宙及AI驱动的界面设计趋势，启动了PC端和手机端的界面改版项目。主导Sinewave娱乐技术平台的全面数字化升级，通过构建一套跨端（PC+App）的统一设计体系，将复杂的定制服务转化为以‘家庭影院’、‘豪华游艇’等场景为核心的沉浸式体验，助力品牌赢得高端客户信任。",
                "为了强化品牌沉浸式体验与统一的产品认知，我重新梳理了信息架构、简化了核心任务流程，并建立统一的交互语言，将桌面端与 App 端整合为一套连贯的产品体验。"
            ],
            metaLeft: "UI/UX",
            metaRight: "Yuhan Mao",
            goalsTitle: "设计目标",
            goalsIntro: "本项目希望通过重构信息架构、简化核心流程和建立统一的设计规范，打造一个直观、高效且令人愉悦的跨平台体验，从而提升用户参与度和商业价值。",
            goals: [
                "统一体验：建立跨端一致的设计语言与交互原则。",
                "场景化叙事：以具体应用场景（而非产品参数）为核心组织内容与功能。",
                "建立信任：通过清晰、专业、沉浸式的界面，传递Sinewave的高端与可靠。"
            ],
            problemTitle: "问题分析",
            problems: [
                {
                    tag: "换装流程繁琐",
                    title: "核心任务路径冗长，用户流失风险高",
                    text: "· 一次简单的虚拟形象换装，需要超过5个步骤（进入仓库-查找物品-点击佩戴-确认-预览），且无法进行多物品搭配预览。<br>· 流程中存在多个不可逆的操作节点，用户尝试新搭配的心理成本和操作成本极高。"
                },
                {
                    tag: "左右功能区混乱",
                    title: "信息架构混乱导致用户探索效率低下",
                    text: "· 核心工作区（如角色编辑）被割裂在左右两个独立面板，且功能关联性弱。<br>· 用户完成“创建-预览-调整”的核心循环需要在左右视线间频繁切换，认知负荷高，任务流被打断。"
                },
                {
                    tag: "个别ITEM按钮在UI界面显示重复",
                    title: "交互按键不一致，损害产品专业度",
                    text: "· 同一功能（如“确认选择”）在弹窗、侧边栏等不同容器内，使用了不同样式、大小的按钮。<br>· 存在视觉上相似但功能不同的控件，以及功能相同但位置不固定的控件，导致用户产生误操作。"
                }
            ],
            problemCaption: "原系统界面",
            researchTitle: "用户研究与洞察",
            researchIntro: "通过大规模的定量问卷调查，从1.63亿潜在用户中精准识别出3个核心用户群体。研究表明，采用分阶段、有侧重的策略，优先服务高价值创作者，是产品成功的关键。以下是其中最具战略价值的三个创作者群体画像分析",
            personas: [
                {
                    name: "社交创作者 | 高价值核心用户",
                    stat: "2,970万人（占总体18.2%）",
                    highlight: "主要为注重时尚的成熟男性（25-44岁），是家庭经济支柱，因家庭责任主要在线上进行社交活动",
                    need: "核心诉求：渴望创作服装与游戏，通过设计展示个人品味，并从中获得经济回报。寻求能够同时满足创作表达、社交互动和经济回报的一体化平台"
                },
                {
                    name: "产品生态构建者",
                    stat: "2,279万人（占总体14.0%）",
                    highlight: "中年游戏爱好者，具有企业家精神，社交适应性强，创造力突出，经验丰富的游戏玩家，年龄层偏成熟，男女比例均衡，对游戏内建造和交易兴趣浓厚，创作范围广泛（载具、身体部件、武器、服装等）",
                    need: "核心诉求：对游戏中建造与交易有浓厚兴趣，是典型的“成就者”与“探索者”型玩家。需要支持复杂UGC经济和协作游戏体验的技术平台"
                },
                {
                    name: "时尚社交单身者",
                    stat: "3,029万人（占总体18.6%）",
                    highlight: "最年轻的用户群体（18-24岁），男女比例均衡，单身状态，非硬核游戏玩家但网络敏感度高，对游戏设计有超出平均水平的兴趣，社交活跃度高",
                    need: "核心诉求：渴望通过虚拟形象和空间展示个人风格，建立社交身份认同"
                }
            ],
            summaryTitle: "总结",
            summaryText: "研究数据显示，创作者群体（社交创作者+游戏创作者）虽然只占用户总数的32.2%，却贡献了53%的潜在消费，这验证了“创作者驱动生态”的产品战略。同时，时尚社交单身者作为内容消费者和社交传播节点，与创作者经济形成互补闭环。设计策略应优先满足核心创作者的创作、交易需求，同时为年轻社交用户提供沉浸式的自我展示空间",
            strategyTitle: "设计策略",
            strategyIntro: "我将模糊的“换装编辑”这一功能，分解为三个清晰的使用场景，并据此构建了全新的交互框架：",
            strategySteps: [
                "快速换装场景（为时尚社交单身者与普通用户）",
                "深度定制场景（为社交创作者与游戏创作者）",
                "专业化身创作场景（为核心创作者）"
            ],
            planTitle: "方案计划",
            plans: [
                {
                    label: "计划一",
                    title: "固定功能编辑区",
                    text: "通过固定功能编辑区域，创建了稳定的“创作工作台”，解决了左右功能区混乱的问题，降低了用户的认知负荷，使注意力完全聚焦于创作本身。"
                },
                {
                    label: "计划二",
                    title: "双模式编辑，适配不同场景与专业度",
                    text: "为快速换装场景设计了简易模式，流程直观，满足快速展示与社交需求。<br>为深度定制场景保留了高级模式，提供精细控件，服务于创作者的专业诉求。这直接回应了不同用户群体的差异化目标。"
                },
                {
                    label: "计划三",
                    title: "整合工作流，提升场景沉浸感",
                    text: "关键改进：重新设计了换装交互流程。取消了点击后跳转至背包窗口的打断式操作，转变为在场景内直接预览与选择，极大缩短了操作路径。<br>增强沉浸感：通过提升换装场景的视觉氛围和交互流畅度，并使用清晰的图标与按钮规范移除重复控件，让用户专注于个性化表达，而非界面本身。"
                },
                {
                    label: "计划四",
                    title: "扩展创作维度，赋能创作者生态",
                    text: "新增的Avatar捏脸、换妆及身体比例编辑等高级功能，构建了完整的“专业化身创作场景”，直接满足了社交创作者和游戏创作者对高自由度创作的核心诉求，为虚拟商品 economy 奠定了基础。"
                }
            ],
            outputTitle: "项目阶段规划",
            phaseStages: [
                {
                    title: "前期设计调研",
                    tasks: [
                        "页面分析",
                        "竞品分析"
                    ]
                },
                {
                    title: "用户体验",
                    tasks: [
                        "用户分析",
                        "用户画像",
                        "旧版界面设计痛点",
                        "用户采访",
                        "用户测试及行为分析"
                    ]
                },
                {
                    title: "设计规范",
                    tasks: [
                        "设计产品信息框架",
                        "建立产品主视觉方向",
                        "建立设计组件库"
                    ]
                },
                {
                    title: "设计/交互产出",
                    tasks: [
                        "产出高保真设计",
                        "制作交互跳转细节",
                        "对接开发",
                        "设计走查"
                    ]
                }
            ],
            architectureTitle: "信息架构",
            ia: [
                "入口",
                "形象设置",
                "风格编辑",
                "体型与外观",
                "服装搭配",
                "配饰",
                "保存造型",
                "发布",
                "商店",
                "社交展示"
            ],
            galleryTitle: "最终界面展示",
            galleryGroups: [
                "桌面版",
                "手机版"
            ],
            gallery: [
                "虚拟形象工作台",
                "商店浏览",
                "移动端编辑",
                "物品管理"
            ]
        },
        iplayerPage: {
            backToPortfolio: "返回作品集",
            pageTitle: "为新一代观众重塑观看体验：为BBC iPlayer构建沉浸式参与式内容平台",
            heroCopy: "这个项目与 BBC iPlayer 进行了项目合作，致力于为年轻人这一新世代按照其方式，以 BBC iPlayer 提供更多参与式的观影体验。迁移 BBC iPlayer 的视觉语言与品牌氛围，在年轻化的表达中呈现观众的生活方式，并对年轻人的观影参与式交流进行了研究。",
            metaRole: "UI/UX",
            metaName: "YUHAN MAO",
            overviewCopy: "该项目为 BBC iPlayer 创造了新的品牌宣传短视频，以吸引年轻人进入该视频平台。其优势在于一方面，它为观众营造了 player 的多样观看体验；另一方面，这些短视频也为用户在网站首页形成多元视频推荐的视觉氛围。短视频制作结合了 3D 建模与渲染流程，以满足平台对于年轻化、多样化内容传播的需求。",
            researchTitle: "用户调研",
            researchCopy: "我们进行了针对目标用户观看电视行为的采访及调研，并用模型的方式可视化并进行动作行为分析。调研结果发现用户观看视频的动作偏向于坐姿和躺姿，观看目的偏向于休闲和放松，同时也有边吃饭、做模型、社交时观看的使用场景。",
            modelTitle: "模型测试",
            modelCopy: "最初的想法是设计一个多任务模式的视频排行榜，每个电视节目都有动态图形预览作为色彩，以向用户推荐合适的活动，例如建议用户在观看足球比赛时喝啤酒。设计的目的是营造轻松的观看氛围，并提升整体观看体验。",
            iaTitle: "信息框架",
            journeyTitle: "用户旅程图"
        },
        citiPage: {
            hero: {
                title: "从数字到决策：花旗银行处理风险数据的可视化重构",
                meta: "企业级数据可视化 | 金融科技 | Dashboard设计",
                summary: "针对花旗银行处理风险管理中核心的8大风险因素数据，我将原先冗长、专业的Excel报表，转化为一个直观、可交互的数据可视化看板。通过严谨的视觉编码与交互设计，帮助风险分析师快速洞察全局风险态势，并下钻探查数据细节，将数据解读时间缩短了约50%。<br><br><span class=\"citi-hero-note\">（免责声明：本案例如下信息均已脱敏，所有数据均为模拟数据，仅展示设计方法与流程。）</span>"
            },
            challenge: {
                title: "核心挑战",
                cards: [
                    {
                        title: "监管黑洞",
                        body: "全球处理风险监督委员会（GPOC）无法快速获取 MSPREs（最重要的处理风险暴露）的整体态势，决策缺乏数据支撑。"
                    },
                    {
                        title: "流程断裂",
                        body: "风险豁免与让步的申请、审批与追踪流程依赖线下文档，无法与风险数据关联，形成管理闭环。"
                    },
                    {
                        title: "协作低效",
                        body: "一线业务（SORM）与风险管理团队（ORM-P）在 MSPRE 的识别与上报过程中缺乏统一的协作平台。"
                    }
                ]
            },
            pain: {
                title: "用户访谈/画像",
                cards: [
                    {
                        title: "监管黑洞",
                        body: "全球处理风险监督委员会（GPOC）无法快速获取 MSPREs（最重要的处理风险暴露）的整体态势，决策缺乏数据支撑。"
                    },
                    {
                        title: "流程断裂",
                        body: "风险豁免与让步的申请、审批与追踪流程依赖线下文档，无法与风险数据关联，形成管理闭环。"
                    },
                    {
                        title: "协作低效",
                        body: "一线业务（SORM）与风险管理团队（ORM-P）在 MSPRE 的识别与上报过程中缺乏统一的协作平台。"
                    }
                ]
            },
            personas: [
                {
                    name: "Alex - 风险分析师",
                    quote: "现在我可以每周一早上打开仪表板，红色区块就是我最需要关注的地方，点击下去就知道问题在哪",
                    details: "职责：每周更新数据，运行控制评估<br>目标：一键生成“本周 Top 10 风险项”<br>痛点：Excel 公式易出错，筛选费时"
                },
                {
                    name: "Jamie - 流程负责人",
                    quote: "再也不用在邮件里翻来翻去找谁负责哪个整改了，系统自动提醒我",
                    details: "职责：确保控制有效，整改风险<br>目标：收到逾期行动提醒，看到风险趋势<br>痛点：整改任务经常忘记跟进"
                },
                {
                    name: "Taylor - 独立风险官",
                    quote: "独立风险官很难追踪每个 MSPRE 是否完成了技术适配评估，表格无状态提醒。汇报时我要截图做 PPT，无法实时看整个组合的风险热度。",
                    details: "职责：向 GPOC 汇报整体风险画像<br>目标：生成风险热力图和聚合报告<br>痛点：手工汇总多个业务线数据"
                }
            ],
            behavior: {
                title: "用户行为分析",
                intro: "三类用户都需要“快速识别高风险项”，但深度和视角不同。因此系统必须支持角色自适应视图和从宏观到微观的无缝下钻。",
                table: {
                    headings: ["阶段", "风险预警", "寻找问题根源", "制定整改方案", "追踪执行", "汇报关闭"],
                    rows: [
                        {
                            label: "用户行为",
                            cells: [
                                "收到月末报告，发现 MSPRE 指标变红",
                                "查看控制评估、技术适配、事件记录",
                                "与流程负责人开会确定行动",
                                "每周检查进度，更新状态",
                                "向 GPOC 汇报风险降低"
                            ]
                        },
                        {
                            label: "旧系统痛点",
                            cells: [
                                "手动打开Excel，筛选该MSPRE所有记录",
                                "分散在多个Sheet，并且无关联",
                                "口头记录，容易遗漏",
                                "单独用Excel跟踪",
                                "制作PPT，单独分析信息费时费力"
                            ]
                        },
                        {
                            label: "设计机会",
                            cells: [
                                "仪表盘自动高亮需要关注的信息，一键进入详情页面",
                                "二级页面直接呈现数据可视化图表",
                                "系统内创建任务，自动指派任务责任人和截止日期",
                                "dashboard 自动显示即将逾期任务，自动提醒用户",
                                "生成风险报告"
                            ]
                        }
                    ]
                }
            },
            architecture: {
                title: "信息框架",
                root: "Processing Risk Dashboard",
                level1: [
                    "全局仪表板（线状图，风险级，待办）",
                    "MSPRE列表（筛选/搜索）",
                    "MSPRE详情页（核心）",
                    "报告中心（预定义报告+导出PDF）"
                ],
                level2: [
                    "风险与控制评估（雷达图+根因分析）",
                    "技术适配评分",
                    "整改行动跟踪（任务列表）",
                    "历史事件"
                ]
            },
            strategy: {
                title: "设计策略",
                cards: [
                    {
                        tag: "主页面Dashboard"
                    },
                    {
                        tag: "二级页面"
                    }
                ],
                notes: [
                    "用户切换：不同用户看到的数据范围和待办不同，避免信息过载",
                    "业务线详细信息",
                    "风险类别：色块颜色代表风险评分"
                ],
                imageNotes: [
                    "风险类别：高管一眼识别风险集中区域，点击色块下钻到对应的MSPRE列表。",
                    "风险可视化：帮助追踪风险趋势，支持季度风险偏好报告"
                ],
                reference: {
                    title: "用户旅程图",
                    headers: {
                        stage: "阶段",
                        columns: [
                            "风险预警",
                            "寻找问题根源",
                            "制定整改方案",
                            "追踪执行",
                            "汇报关闭"
                        ]
                    },
                    rows: [
                        {
                            label: "用户行为",
                            cells: [
                                "收到月末风险报告邮件<br>打开Excel，筛选风险评分&gt;80的行<br>标记出高风险MASPRE",
                                "对每个高风险MEPRE，分别打开“控制评估”“技术适配”“事件记录”三个Sheet<br>手动关联相关字段，找出问题点所在",
                                "与流程负责人开会<br>会议讨论改进方案<br>会后准备Excel备注修改方案",
                                "每周手动检查高风险任务改动状态<br>给逾期任务的负责人发邮件提醒",
                                "从Excel中提取信息风险前后对比<br>将信息整理到PPT中，撰写文字说明<br>邮件发送项目总结给GPOC负责人"
                            ]
                        },
                        {
                            label: "用户触点与工具",
                            cells: [
                                "Outlook邮件<br>Excel（条件格式、筛选）",
                                "Excel多sheet切换<br>手动对比风险信息",
                                "Teams于负责人进行信息沟通<br>Zoom会议对接负责人风险信息<br>Excel备注记录",
                                "邮件往来与负责人沟通项目进展<br>Jira（任务追踪系统）",
                                "Excel<br>Power point<br>Outlook<br>Jira"
                            ]
                        },
                        {
                            label: "设计介入",
                            cells: [
                                "Dashboard自动显示高风险MSPRE变化，代替邮件筛选信息",
                                "详情页使用数据可视化的形式显示数据信息分析，一键显示问题根本原因分布",
                                "系统内创建整改任务，可直接指派任务负责人和任务截止日期",
                                "Dashboard待办列表显示任务清单，方便用户查看工作任务",
                                "一键生成数据风险报告，导出数据至PPT或生成PDF格式"
                            ]
                        }
                    ],
                    curve: {
                        label: "情绪曲线",
                        points: [
                            {
                                title: "中性偏焦虑",
                                body: "担心项目进度或疏忽"
                            },
                            {
                                title: "低谷",
                                body: "繁杂耗时且易错，<br>一个MSPRE耗时两小时"
                            },
                            {
                                title: "回升",
                                body: "达成共识，但记录分散"
                            },
                            {
                                title: "波动",
                                body: "逾期经常发生，<br>邮件提醒效率低"
                            },
                            {
                                title: "高峰",
                                body: "任务完成，<br>但汇报过程繁琐"
                            }
                        ]
                    }
                }
            },
            results: {
                title: "项目成果",
                feedbackTitle: "用户反馈",
                reflectionTitle: "项目反思",
                metrics: [
                    { label: "风险定位时间缩短，平均12天缩短至2天", value: "83%" },
                    { label: "整改行动逾期率降低", value: "35%" },
                    { label: "用户采纳率3个月内活跃使用率", value: "92%" },
                    { label: "汇报效率4小时 -> 15分钟，提升至原来的", value: "16倍" }
                ],
                summaries: [
                    {
                        title: "成效指标",
                        body: "风险定位、整改追踪、汇报效率和整体采纳率均获得显著提升。"
                    },
                    {
                        title: "未来规划",
                        body: "继续强化任务闭环和报表自动化能力，减少跨系统手工处理。"
                    },
                    {
                        title: "我的角色",
                        body: "企业级数据可视化与风控 Dashboard 设计，聚焦多角色协作与数据下钻体验。"
                    }
                ]
            }
        },
        cgtnPage: {
            hero: {
                kickerTitle: "跨设备无缝体验：为CGTN打造鸿蒙全场景车载音频体验",
                meta: "鸿蒙生态合作项目 | 车机端UX | 跨设备体验设计 | 场景化产品设计"
            },
            intro: {
                title: "产品介绍",
                body: "CGTN 音频新闻 app 是针对华为鸿蒙系统开发的手机车机一体的音频软件，为用户提供驾驶场景下了解 CGTN 新闻的需求。将移动设备和汽车连接起来，利用华为 Hicar 的最强属性以及多设备互联能力，将手机的应用和服务延展到汽车，做到汽车和手机、其他 IOT 设备之间全互联，为消费者打造以手机为核心的全场景智慧出行体验。"
            },
            goals: {
                title: "设计目标",
                cards: [
                    {
                        title: "安全第一",
                        body: "界面信息极简，交互路径极短，优先支持语音。"
                    },
                    {
                        title: "无缝连接",
                        body: "利用鸿蒙能力，实现收听状态、收藏内容、播放列表的多端同步。"
                    },
                    {
                        title: "内容高效获取",
                        body: "为驾驶场景优化新闻内容的结构与播报形式。"
                    }
                ]
            },
            overview: {
                cards: [
                    {
                        title: "注意力争夺",
                        body: "如何在极短的“碎片化”交互窗口内（等红灯、短暂停车）传递核心信息，而不分散驾驶注意力。"
                    },
                    {
                        title: "交互局限性",
                        body: "触控交互在行车中变得危险且低效，需要设计以语音交互和极简视觉为核心的混合交互模式。"
                    },
                    {
                        title: "体验割裂",
                        body: "如何让用户在手机和车机之间无缝衔接收听进度，实现“上车自动续播，下车手机接手”的零感知流转。"
                    }
                ]
            },
            personas: {
                title: "用户画像",
                cards: [
                    {
                        title: "情境化信息获取者",
                        intro: "年轻用户，将汽车视为“第三生活空间”的一部分，注重体验的便捷与智能化。",
                        need1: "<strong>场景与需求：</strong>期待系统能基于出行场景提供智能推荐。例如，通勤时推送短平快的新闻音频；长途旅行时推荐深度内容或系列报道。",
                        need2: "对时间体验有高期待，例如，手机接收到一条重要新闻推送，上车后车机应主动问是否播放。",
                        insight: "<strong>设计启示：</strong>设计需具备场景感知与智能推荐能力，并充分利用鸿蒙的分布式能力，实现手机与车机的服务协同。"
                    },
                    {
                        title: "深度音频偏好者",
                        intro: "通常是商务人士或高知通勤族，视驾驶时间为宝贵的“信息充电”时段。",
                        need1: "<strong>场景与需求：</strong>驾驶模式下，追求不间断的深度内容陪伴（如专题报道、国际要闻），极度依赖语音交互实现播放、暂停、收藏等“盲操作”。",
                        need2: "非驾驶模式下，可能主动浏览新闻列表，定制个性化播放清单，为接下来的行程做准备。"
                    }
                ]
            },
            insights: {
                title: "核心设计洞察",
                cards: [
                    {
                        title: "洞察一：安全是体验的绝对基石，交互需遵循“驾驶模式”的刚性约束",
                        body1: "在“驾驶模式”下，所有交互设计必须优先考虑认知安全与操作安全。",
                        body2: "视觉：界面信息极度简化，禁止出现长列表面。",
                        body3: "交互：从“用户主动式交互”向“机器建议式交互”演进，优先通过语音与一键式按钮提供服务。",
                        body4: "这要求我们的设计语言必须在两种模式间实现清晰、平滑、自动的切换。"
                    },
                    {
                        title: "洞察二：体验的终极目标是“无缝”，它直接对应与听音场景中的“舒适与便捷”",
                        body1: "用户对“智慧出行”的底层需求，是实现设备与服务间的无缝连接。一次卡顿、一次进度丢失，都会破坏“第三生活空间”的沉浸感。",
                        body2: "因此，连续性体验是本项目的核心价值。设计必须保证新闻内容在手机与车机间实现“任务接续”与“服务接续”，让用户感知不到设备的存在，只关注于内容本身。"
                    },
                    {
                        title: "洞察三：从“功能工具”迈向场景化服务，提升品牌认知价值",
                        body1: "当CGTN不再仅仅是手机上的一个App，而是能融入车载场景、提供智能化信息服务的伴侣时，其品牌价值就从“内容分发”被重塑为用户的出行助理。",
                        body2: "通过提供契合场景的内容与无缝的体验，我们不仅在满足用户的信息需求，更在塑造其对“科技感”与“便捷性”的品牌认知，这与“Hicar”人车家全场景智慧互联的愿景高度契合。"
                    }
                ]
            },
            analysis: {
                title: "设计方案分析",
                intro: "围绕“驾驶模式”与“第三生活空间”的双重定义，我们将策略、信息框架与用户旅程整合为一套完整方案。"
            },
            strategy: {
                title: "设计策略",
                intro: "在驾驶场景中，以安全、连续和高效获取为核心目标，梳理车机端与手机端的协同策略。",
                cards: [
                    {
                        title: "建立动态安全交互框架，响应“驾驶模式”约束",
                        body: "随车辆状态（驾驶/非驾驶模式）自动切换的界面与交互逻辑，将安全规范内化为设计原则。非驾驶状态中可使用手机App显示丰富的新闻列表、摘要、图片及分类导航，允许用户进行浏览、搜索等深度操作。"
                    },
                    {
                        title: "设计无缝连续性体验，实现跨设备“任务接续”",
                        body: "利用HarmonyOS的分布式能力，将“手机-车机”的硬件协同转化为用户感知不到的“服务流转”。"
                    },
                    {
                        title: "从“功能”到“场景化智能服务”的升级",
                        body: "让新闻内容主动适配出行场景，从“播什么听什么”变为“适时提供所需”。结合“第三生活空间”理念和CGTN节目资源，设计智能推荐逻辑。"
                    }
                ],
                mobileLabel: "手机版",
                carLabel: "车机端"
            },
            architecture: {
                title: "信息架构",
                intro: "本框架系统性地回应了前期研究中的所有核心挑战。它不仅仅是一套界面设计规范，更是一个以安全为基石、以无缝为纽带、以智能为升华的完整服务设计，旨在为驾驶者打造一个安心、便捷、充满陪伴感的移动新闻体验。"
            },
            journey: {
                title: "用户旅程",
                stageLabel: "STAGES",
                stages: ["开车通勤前", "通勤路途中", "到达目的地下车后"],
                rows: [
                    {
                        label: "Needs",
                        cells: [
                            "• 查看时间<br>• 需要按时到达公司<br>• 查看通勤路况<br>• 了解天气状况<br>• 了解早间新闻",
                            "• 收听电台节目<br>• 查看路况<br>• 查看地图<br>• 收听当天新闻",
                            "• 驻停汽车<br>• 希望下车后电台节目继续可以收听<br>• 办公时间也可收听节目"
                        ]
                    },
                    {
                        label: "DOING",
                        cells: [
                            "• 通过手机查询了解天气状况<br>• 打开手机软件收听早间新闻<br>• 通过地图软件了解路况信息",
                            "• 使用汽车中控屏选择电台、音乐、新闻<br>• 使用中控屏查看路线",
                            "• 驻停汽车<br>• 下车<br>• 前往办公区"
                        ]
                    },
                    {
                        label: "Touch Point",
                        cells: [
                            "• 手表 / 电视<br>• 手机 / 手机软件<br>• 钟表<br>• 车钥匙",
                            "• 汽车中控 / 地图 / 行人<br>• 车钥匙 / 方向盘<br>• 后视镜 / 转向灯<br>• 路灯 / 来往车辆",
                            "• 汽车中控 / 办公桌<br>• 车钥匙 / 手机<br>• 后视镜<br>• 停车场"
                        ]
                    },
                    {
                        label: "PAIN POINTS",
                        cells: [
                            "• 了解信息需要通过手机跳转不同 app 查看<br>• 早间赶时间的情况下，信息获取渠道过于繁杂，浪费时间",
                            "• 用户在兼顾驾驶的同时需要不断操作车载中控<br>• 用户的驾驶注意力会被各种需求打断，影响驾驶",
                            "• 产品从车载设备切换至手机移动设备<br>• 保证节目内容不断<br>• 体验流程一体化"
                        ]
                    },
                    {
                        label: "OPPORTUNITIES",
                        cells: [
                            "• 车机智能互动解决用户同时的多项需求<br>• 语音智能交互减少用户频繁操作手机，并快速获取信息",
                            "• 简化车内操作<br>• 交互流程快捷直达用户需求<br>• 设置早间新闻信息综合电台节目",
                            "• 优化车内空间和办公空间的体验感<br>• 设备在空间切换时保持体验一致性"
                        ]
                    }
                ]
            },
            showcase: {
                mobileTitle: "界面展示",
                carTitle: "车机端界面展示"
            }
        },
        personalPracticePage: {
            backToHome: "返回首页",
            pageTitle: "个人作品实践",
            meta: "个人作品集 · 视觉探索",
            block0Title: "When She Blooms",
            block0Copy1: "作品以数字影像为媒介，通过生物学观察般的镜头语言，构建一个关于生命自主性的视觉实验场。作品将狄金森诗歌中的植物意象进行当代转译，以植物为隐喻，冷静地论证：绽放并非迎合外部时序的表演，而是其内在力量在自主时空中的必然完成。",
            block0Copy2: "影片尝试将“科学观察”的视角转化为思辨的媒介。在近乎实验场般的凝视中，那些被界定为“不合时宜”的生命状态反而展现出最本真的生命力。影像策略使观者在理性观察与诗意沉思的张力中，引领观者静候这一注定发生的“绽放”奇迹。",
            block1Medium: "数字影像",
            block1Authors: "作者：毛宇涵　章雯婕",
            block1Copy: "2025年9月入选大阪关西国际艺术节",
            block1Link: "查看作品页面",
            block2Copy: "2025年11月入选第十三届上海美术大展",
            block3Copy: "2025年12月被文汇报、光明网等媒体报道",
            block4Copy: "2025年12月 受邀参展数字植物园·深港城市建筑双城双年展",
            block5Copy: "2026年1月被中国日报报道"
        },
        aboutPage: {
            backHome: "返回首页",
            title: "About Me",
            locationLabel: "Location",
            locationValue: "中国 上海",
            emailLabel: "Email",
            emailValue: "yuhanmao1204@gmail.com",
            employmentTitle: "Employment History",
            skillsTitle: "Professional Skill",
            educationTitle: "Education",
            awardsTitle: "Awards",
            jobs: [
                {
                    date: "10/2022 - 06/2025",
                    role: "UX 设计师",
                    company: "中电金信有限公司",
                    projectA: "花旗银行 Processing Risk Management Procedure Tool Development",
                    bulletA1: "通过与用户和管理者的沟通，结合讨论与访谈的方法，深入洞察项目需求、用户痛点与业务目标。",
                    bulletA2: "在遵循设计系统中的视觉风格、组件与模式的基础上，搭建零代码原型并有效响应多样化业务需求。",
                    projectB: "花旗银行 Finance Dashboard Analytics Reporting [FDRA] Toolkit Development",
                    bulletB1: "与不同时区和地区的设计师、开发者及相关方协作，确保各方对设计需求和实现细节形成统一理解。",
                    bulletB2: "与开发团队紧密配合，并通过界面走查识别影响体验的可用性问题与不一致之处。"
                },
                {
                    date: "05/2021 - 09/2022",
                    role: "UX 设计师",
                    company: "盛旋（上海）软件设计有限公司",
                    paragraph1: "与来自中国、英国和印度的国际化团队协作，共同开发数字会议产品 Sinespace。",
                    paragraph2: "通过访谈、问卷和可用性测试确保产品满足用户需求，并为 Sinespace 移动端与桌面端设计 UX / UI 视觉组件、布局与用户流程。",
                    paragraph3: "依据用户反馈与测试结果评估并验证产品功能，同时产出设计规范。"
                },
                {
                    date: "08/2020 - 05/2021",
                    role: "UX 设计师",
                    company: "央视国际视频通讯有限公司",
                    projectA: "2020 CCTV New Version",
                    paragraphA1: "通过用户访谈、问卷与可用性测试分析央视网站现有界面，识别优化方向，并与编辑团队沟通以明确项目需求。",
                    paragraphA2: "定义视觉风格、色彩体系和其他设计元素，确保央视网站品牌体验统一，并协助前端团队推进设计优化落地。",
                    projectB: "CGTN Radio App on Huawei HarmonyOS",
                    paragraphB1: "参与 CGTN Radio 移动端应用及华为载体屏的设计，基于用户画像和用户流程分析结果制定产品视觉概念与风格。",
                    paragraphB2: "与跨学科团队协作，确保设计愿景准确落地到最终产品，并完成产品规格文档。"
                }
            ],
            skills: [
                "B2B / 企业级 UX",
                "设计系统与规范",
                "数据可视化",
                "用户研究",
                "设计系统治理与维护",
                "跨职能 / 跨文化协作",
                "可用性测试",
                "团队协作"
            ],
            education: [
                {
                    date: "09/2018-12/2019",
                    degree: "用户体验设计（硕士）",
                    school: "伦敦艺术大学-伦敦传媒学院"
                },
                {
                    date: "09/2014-06/2018",
                    degree: "书籍设计（学士）",
                    school: "北京印刷学院"
                },
                {
                    date: "08/2016-06/2017",
                    degree: "平面设计交换项目",
                    school: "伦敦艺术大学-坎伯韦尔学院"
                }
            ],
            awards: [
                {
                    date: "12/2025",
                    text: "《When She Blooms》于 Digital Botanical Garden - 深港双城双年展（SZHK）展出，并被选为主视觉。"
                },
                {
                    date: "11/2025",
                    text: "《When She Blooms》正式入选上海艺术展。"
                },
                {
                    date: "11/2025",
                    text: "《When She Blooms》被《文汇报》和光明网等媒体报道。"
                },
                {
                    date: "09/2025",
                    text: "Cinepenty - 《When She Blooms》于大阪关西国际艺术节获奖。"
                },
                {
                    date: "02/2020",
                    text: "本科毕业设计被学校永久馆藏。"
                },
                {
                    date: "12/2018",
                    text: "本科毕业设计获得中国印刷双年展优秀奖。"
                },
                {
                    date: "08/2016",
                    text: "获国家留学基金委国家奖学金（人民币 100,000 元）。"
                }
            ]
        }
    }
};

let currentLang = "en";
let scrollEnterObserver;

function getTranslationValue(lang, path) {
    return path.split(".").reduce((value, key) => {
        if (value === undefined || value === null) {
            return undefined;
        }
        return value[key];
    }, translations[lang]);
}

function setLanguage(lang, options = {}) {
    const { persist = true } = options;
    currentLang = lang;
    document.documentElement.lang = lang;
    if (persist) {
        window.localStorage.setItem("preferredLang", lang);
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const keyPath = element.getAttribute("data-i18n");
        const value = getTranslationValue(lang, keyPath);
        if (typeof value === "string" && value.length > 0) {
            element.innerHTML = value;
        }
    });
}

function toggleLanguage() {
    const newLang = currentLang === "en" ? "zh" : "en";
    setLanguage(newLang, { persist: true });
}

window.toggleLanguage = toggleLanguage;

function initScrollEnterEffects() {
    const targets = Array.from(document.querySelectorAll(`
        main img,
        main h1,
        main h2,
        main h3,
        main p,
        main li,
        main figcaption,
        main .back-home-btn,
        main .sine-meta-label,
        main .sine-issue-tag,
        main .sine-plan-pill,
        main .sine-phase-task,
        main .sine-gallery-group-title,
        main .skill-card,
        main .timeline-date,
        main .timeline-role,
        main .timeline-company,
        main .timeline-project,
        main .timeline-award,
        main .about-label,
        main .about-value,
        main .portfolio-card-title,
        main .portfolio-bottom-title,
        main .portfolio-bottom-text,
        main .portfolio-contact-link,
        main .view-btn,
        main .cgtn-feature-image,
        main .cgtn-strategy-visual,
        main .cgtn-mini-illustration,
        main .cgtn-phone-placeholder,
        main .cgtn-car-placeholder,
        main .cgtn-flow-placeholder,
        main .cgtn-showcase-card,
        main .cgtn-phone-large,
        main .cgtn-car-screen,
        main .cgtn-web-panel,
        main .cgtn-widget-large,
        main .cgtn-widget-medium,
        main .cgtn-widget-small,
        main .cgtn-zero-banner,
        main .cgtn-dashboard-image,
        main .cgtn-analysis-showcase-mobile-item,
        main figure,
        main .iplayer-editable,
        main .iplayer-hero-meta,
        main .iplayer-top-return,
        main .iplayer-logo-image,
        main .personal-practice-page-title,
        main .personal-practice-meta,
        main .personal-practice-frame,
        main .personal-practice-editor,
        main .pp-img,
        main .pp-block-title,
        main .pp-copy,
        main .pp-grid
    `)).filter((element) => !element.classList.contains("hero-inline-icon"));

    targets.forEach((element, index) => {
        element.classList.add("scroll-enter");
        element.style.setProperty("--enter-delay", `${(index % 6) * 55}ms`);
    });

    const vh = window.innerHeight || document.documentElement.clientHeight;
    targets.forEach((element) => {
        const r = element.getBoundingClientRect();
        if (r.top <= vh * 1.05 && r.bottom >= -50) {
            element.classList.add("is-visible");
        }
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        targets.forEach((element) => element.classList.add("is-visible"));
        return;
    }

    if (scrollEnterObserver) {
        scrollEnterObserver.disconnect();
    }

    scrollEnterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("is-visible");
            scrollEnterObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.01,
        rootMargin: "0px 0px 120px 0px"
    });

    targets.forEach((element) => {
        scrollEnterObserver.observe(element);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLang = window.localStorage.getItem("preferredLang");
    const initialLang = savedLang && translations[savedLang] ? savedLang : "en";
    setLanguage(initialLang, { persist: false });
    initScrollEnterEffects();
    initHeroVideoControls();
    initImageProtection();
});

function initImageProtection() {
    document.addEventListener("contextmenu", (event) => {
        const target = event.target;
        if (target && target.nodeType === 1 && (target.tagName === "IMG" || target.closest("img"))) {
            event.preventDefault();
            return false;
        }
    }, true);
    document.addEventListener("dragstart", (event) => {
        const target = event.target;
        if (target && target.nodeType === 1 && target.tagName === "IMG") {
            event.preventDefault();
            if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = "none";
                event.dataTransfer.setData("text/plain", "");
            }
            return false;
        }
    }, true);
    document.addEventListener("copy", (event) => {
        try {
            const sel = window.getSelection();
            if (!sel || sel.rangeCount === 0) return;
            const range = sel.getRangeAt(0);
            const frag = range.cloneContents();
            if (frag.querySelector && frag.querySelector("img")) {
                event.preventDefault();
                if (event.clipboardData) {
                    const plain = sel.toString();
                    if (plain) event.clipboardData.setData("text/plain", plain);
                }
                return false;
            }
        } catch (e) {}
    }, true);
}

function initHeroVideoControls() {
    const wrap = document.querySelector(".pp-hero-video-wrap");
    if (!wrap) return;
    const video = wrap.querySelector("video.pp-hero-video");
    const playBtn = wrap.querySelector(".pp-video-play");
    const muteBtn = wrap.querySelector(".pp-video-mute");
    const muteInline = wrap.querySelector(".pp-video-mute-inline");
    const fullscreenBtn = wrap.querySelector(".pp-video-fullscreen");
    const volumeRange = wrap.querySelector(".pp-video-volume-range");
    const progressWrap = wrap.querySelector(".pp-video-progress-wrap");
    const progressTrack = wrap.querySelector(".pp-video-progress-track");
    const progressFill = wrap.querySelector(".pp-video-progress-fill");
    const progressThumb = wrap.querySelector(".pp-video-progress-thumb");
    const timeCur = wrap.querySelector(".pp-video-time-current");
    const timeTotal = wrap.querySelector(".pp-video-time-total");
    if (!video || !playBtn || !muteBtn) return;

    const fmt = (sec) => {
        if (!isFinite(sec) || sec < 0) sec = 0;
        const s = Math.floor(sec % 60);
        const m = Math.floor((sec / 60) % 60);
        const h = Math.floor(sec / 3600);
        const mm = String(m).padStart(2, "0");
        const ss = String(s).padStart(2, "0");
        return h > 0 ? `${String(h).padStart(2, "0")}:${mm}:${ss}` : `${mm}:${ss}`;
    };

    let hideTimer = null;
    const clearHide = () => { if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; } };
    const showUI = () => {
        clearHide();
        wrap.classList.add("is-video-hovered");
    };
    const scheduleHide = (delay = 700) => {
        clearHide();
        hideTimer = setTimeout(() => {
            if (!video.paused) wrap.classList.remove("is-video-hovered");
        }, delay);
    };

    const setHovered = (on) => {
        if (on) { showUI(); scheduleHide(900); }
        else scheduleHide(500);
    };

    wrap.addEventListener("mouseenter", () => setHovered(true));
    wrap.addEventListener("mousemove", () => setHovered(true));
    wrap.addEventListener("mouseleave", () => setHovered(false));
    wrap.addEventListener("touchstart", () => { showUI(); scheduleHide(2400); }, { passive: true });

    const syncPausedState = () => {
        if (video.paused) wrap.classList.add("is-paused");
        else wrap.classList.remove("is-paused");
    };

    const sync = () => {
        if (video.paused) {
            playBtn.classList.remove("is-playing");
            const lbl = playBtn.querySelector(".pp-video-btn-label");
            if (lbl) lbl.textContent = "播放";
        } else {
            playBtn.classList.add("is-playing");
            const lbl = playBtn.querySelector(".pp-video-btn-label");
            if (lbl) lbl.textContent = "暂停";
        }
        const syncMuteBtn = (btn) => {
            if (!btn) return;
            const lbl = btn.querySelector(".pp-video-btn-label");
            if (video.muted || video.volume <= 0.001) {
                btn.classList.add("is-muted");
                if (lbl) lbl.textContent = "解除静音";
            } else {
                btn.classList.remove("is-muted");
                if (lbl) lbl.textContent = "静音";
            }
        };
        syncMuteBtn(muteBtn);
        syncMuteBtn(muteInline);
        if (volumeRange) {
            const pct = Math.round((video.muted ? 0 : (video.volume || 0)) * 100);
            volumeRange.value = String(pct);
            volumeRange.style.setProperty("--vol-fill", `${pct}%`);
        }
        const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
        if (fullscreenBtn) {
            const lbl = fullscreenBtn.querySelector(".pp-video-btn-label");
            if (isFs) {
                fullscreenBtn.classList.add("is-fullscreen");
                if (lbl) lbl.textContent = "退出全屏";
            } else {
                fullscreenBtn.classList.remove("is-fullscreen");
                if (lbl) lbl.textContent = "全屏";
            }
        }
        syncPausedState();
    };

    const onFullscreenChange = () => { sync(); syncPausedState(); scheduleHide(900); };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);
    document.addEventListener("MSFullscreenChange", onFullscreenChange);

    const setProgressUI = (pct) => {
        pct = Math.max(0, Math.min(1, isFinite(pct) ? pct : 0));
        if (progressFill) progressFill.style.width = `${pct * 100}%`;
        if (progressThumb) {
            progressThumb.style.left = `${pct * 100}%`;
            progressThumb.setAttribute("aria-valuenow", String(Math.round(pct * 100)));
        }
    };

    const syncTime = () => {
        const cur = video.currentTime || 0;
        const tot = (isFinite(video.duration) && video.duration > 0) ? video.duration : 0;
        if (timeCur) timeCur.textContent = fmt(cur);
        if (timeTotal) timeTotal.textContent = fmt(tot);
        if (!isDragging) setProgressUI(tot > 0 ? cur / tot : 0);
    };

    const seekFromEvent = (evt) => {
        if (!progressTrack || !(isFinite(video.duration) && video.duration > 0)) return;
        const rect = progressTrack.getBoundingClientRect();
        const x = (evt.touches && evt.touches[0] ? evt.touches[0].clientX : (evt.clientX ?? 0)) - rect.left;
        const pct = rect.width > 0 ? Math.max(0, Math.min(1, x / rect.width)) : 0;
        if (!isDragging) setProgressUI(pct);
        video.currentTime = pct * video.duration;
        return pct;
    };

    let isDragging = false;
    let docMove = null;
    let docUp = null;

    if (progressTrack) {
        progressTrack.addEventListener("mousedown", (e) => {
            e.preventDefault();
            isDragging = true;
            if (progressTrack) progressTrack.classList.add("is-dragging");
            showUI();
            seekFromEvent(e);

            docMove = (ev) => {
                if (!isDragging) return;
                const rect = progressTrack.getBoundingClientRect();
                const x = (ev.clientX ?? 0) - rect.left;
                const pct = rect.width > 0 ? Math.max(0, Math.min(1, x / rect.width)) : 0;
                setProgressUI(pct);
                if (isFinite(video.duration) && video.duration > 0) video.currentTime = pct * video.duration;
            };
            docUp = () => {
                isDragging = false;
                if (progressTrack) progressTrack.classList.remove("is-dragging");
                document.removeEventListener("mousemove", docMove);
                document.removeEventListener("mouseup", docUp);
                document.removeEventListener("touchmove", docMove);
                document.removeEventListener("touchend", docUp);
                docMove = null;
                docUp = null;
                scheduleHide(700);
            };
            document.addEventListener("mousemove", docMove);
            document.addEventListener("mouseup", docUp);
        });

        progressTrack.addEventListener("touchstart", (e) => {
            const t = e.touches && e.touches[0];
            if (!t) return;
            isDragging = true;
            if (progressTrack) progressTrack.classList.add("is-dragging");
            showUI();
            seekFromEvent(e);

            docMove = (ev) => {
                if (!isDragging) return;
                const tt = ev.touches && ev.touches[0];
                if (!tt) return;
                const rect = progressTrack.getBoundingClientRect();
                const pct = rect.width > 0 ? Math.max(0, Math.min(1, (tt.clientX - rect.left) / rect.width)) : 0;
                setProgressUI(pct);
                if (isFinite(video.duration) && video.duration > 0) video.currentTime = pct * video.duration;
            };
            docUp = () => {
                isDragging = false;
                if (progressTrack) progressTrack.classList.remove("is-dragging");
                document.removeEventListener("mousemove", docMove);
                document.removeEventListener("mouseup", docUp);
                document.removeEventListener("touchmove", docMove);
                document.removeEventListener("touchend", docUp);
                docMove = null;
                docUp = null;
                scheduleHide(1800);
            };
            document.addEventListener("touchmove", docMove, { passive: true });
            document.addEventListener("touchend", docUp);
        }, { passive: true });

        if (progressThumb) {
            progressThumb.addEventListener("keydown", (e) => {
                if (!(isFinite(video.duration) && video.duration > 0)) return;
                const step = e.shiftKey ? 10 : 5;
                let t = video.currentTime;
                if (e.key === "ArrowLeft") { t = Math.max(0, t - step); e.preventDefault(); }
                else if (e.key === "ArrowRight") { t = Math.min(video.duration, t + step); e.preventDefault(); }
                else if (e.key === "Home") { t = 0; e.preventDefault(); }
                else if (e.key === "End") { t = video.duration; e.preventDefault(); }
                else return;
                video.currentTime = t;
            });
        }
    }

    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    video.addEventListener("volumechange", sync);
    video.addEventListener("loadedmetadata", () => { sync(); syncTime(); });
    video.addEventListener("timeupdate", syncTime);
    video.addEventListener("ended", syncPausedState);
    sync();
    syncTime();
    syncPausedState();
    scheduleHide(1100);

    playBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showUI();
        if (video.paused) {
            const p = video.play();
            if (p && typeof p.then === "function") p.catch(() => {});
        } else {
            video.pause();
        }
        scheduleHide(900);
    });

    muteBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showUI();
        video.muted = !video.muted;
        scheduleHide(900);
    });

    if (muteInline) {
        muteInline.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            showUI();
            video.muted = !video.muted;
            scheduleHide(900);
        });
    }

    if (volumeRange) {
        const applyVolume = (val, opts) => {
            const num = Number(val);
            const v = Math.max(0, Math.min(1, isFinite(num) ? num : 0));
            video.volume = v;
            if (v <= 0.001) {
                if (!video.muted) video.muted = true;
            } else if (video.muted) {
                video.muted = false;
            }
            volumeRange.value = String(Math.round(v * 100));
            volumeRange.style.setProperty("--vol-fill", `${Math.round(v * 100)}%`);
            if (opts && opts.scheduleHide) scheduleHide(900);
        };
        volumeRange.addEventListener("input", (e) => {
            showUI();
            applyVolume(Number(e.target.value) / 100, { scheduleHide: false });
        });
        volumeRange.addEventListener("change", (e) => {
            showUI();
            applyVolume(Number(e.target.value) / 100, { scheduleHide: true });
        });
    }

    const toggleFullscreen = async () => {
        showUI();
        try {
            const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
            if (isFs) {
                if (document.exitFullscreen) await document.exitFullscreen();
                else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
                else if (document.msExitFullscreen) document.msExitFullscreen();
            } else {
                const target = wrap || video;
                if (target.requestFullscreen) await target.requestFullscreen();
                else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
                else if (target.msRequestFullscreen) target.msRequestFullscreen();
            }
        } catch (err) {
            // 浏览器策略拒绝 fullscreen 时静默
        }
        scheduleHide(900);
    };

    if (fullscreenBtn) {
        fullscreenBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFullscreen();
        });
    }

    video.addEventListener("dblclick", () => {
        toggleFullscreen();
    });

    video.addEventListener("click", () => {
        showUI();
        if (video.paused) {
            const p = video.play();
            if (p && typeof p.then === "function") p.catch(() => {});
        } else {
            video.pause();
        }
        scheduleHide(700);
    });
}

document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".lang-switch");
    if (!trigger) {
        return;
    }

    toggleLanguage();
});

window.addEventListener("load", () => {
    document.querySelectorAll("video[data-delayed-autoplay]").forEach((video) => {
        try {
            video.muted = true;
            video.playsInline = true;
            const p = video.play();
            if (p && typeof p.then === "function") {
                p.catch(() => {});
            }
        } catch (e) {}
    });
});
