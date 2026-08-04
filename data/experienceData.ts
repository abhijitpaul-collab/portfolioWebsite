export interface ExperienceRole {
  role: string
  org: string
  period: string
  highlights: string[]
}

export interface ExperienceEntry {
  company: string
  roles: ExperienceRole[]
}

const experienceData: ExperienceEntry[] = [
  {
    company: 'T-Mobile USA',
    roles: [
      {
        role: 'Engineering Manager',
        org: 'Postpaid Commerce & Prepaid Web (Metro by T-Mobile, Assurance Wireless, Prepaid by T-Mobile)',
        period: 'May 2025 — Present',
        highlights: [
          'Own digital strategy and end-to-end engineering delivery across acquisition, checkout, billing, payments, troubleshooting, activation, account management, and self-service journeys.',
          'Lead multiple engineering teams and govern a $40M+ annual, multi-brand digital portfolio spanning 30 direct FTEs and 300+ global contractors.',
          'Co-architected a multi-agent SDLC pipeline (Figma validation, low-level design generation, code authoring, code review, test authoring, test-result validation) with human-in-the-loop governance, now in production use for T-Mobile.com, MetroByTMobile.com, MyAccount, and prepaid web.',
          'Coordinate delivery across Product, Business, CARE, Retail, Finance, Security, SRE, and global engineering partners; own release governance, RCA authorship, OneTrust and CPNI processes.',
        ],
      },
      {
        role: 'Senior Engineer & Solution Architect',
        org: 'Postpaid Commerce & Prepaid Web',
        period: 'February 2020 — May 2025',
        highlights: [
          'Helped expand web from a support channel into a primary acquisition and self-service channel across postpaid, prepaid, Metro by T-Mobile, and Assurance Wireless.',
          'Helped launch the Metro by T-Mobile commerce experience from the ground up, creating a new prepaid digital revenue stream.',
          'Co-owned digital strategy, roadmap prioritization, and KPI definition with product and business leaders, contributing to a 20% conversion uplift and 35% reduction in cart abandonment.',
          'Led HSI and Fiber digital flows from a standing start, helping grow enterprise digital share from 0% to 23%.',
          'Migrated front-end architecture to React, contributing to a 4x site performance improvement and Largest Contentful Paint under 2.5 seconds.',
          'Improved mean time to resolution by 4x through embedded SRE practices, production observability (Splunk, Grafana), automation, and disciplined release and incident processes.',
          'Delivered major digital programs including BOPUIS, new plan flows, 100 Days of Shop, add-a-phone/tablet/HINT-line flows, and instant activation.',
        ],
      },
    ],
  },
  {
    company: 'Tech Mahindra',
    roles: [
      {
        role: 'Senior Full Stack Developer / Module Manager',
        org: 'Telecom, Automotive & Healthcare client programs',
        period: 'March 2014 — February 2020',
        highlights: [
          'Supported Ford Direct / Ford Motor Company digital initiatives (2017–2020), including the Ford Personalization Enablement program, building personalized web experiences with Adobe Experience Manager, AngularJS, REST integrations, Jenkins, Protractor, and Karma.',
          'Delivered multiple AT&T telecom programs prior to Ford, including IP usage billing, Wireline Gig Power Integration, Wireline Modify Flow, and CMS platform engineering.',
          'Built deep experience in telecom wireline/wireless digital platforms, customer account flows, billing experiences, and content management systems.',
          'Contributed to healthcare digital asset management and AEM–Salesforce proof-of-concept efforts.',
        ],
      },
    ],
  },
  {
    company: 'Cognizant Technology Solutions',
    roles: [
      {
        role: 'Business Associate / Programmer Analyst — Java/J2EE Developer',
        org: 'Enterprise Automation & Quality Engineering',
        period: 'October 2010 — March 2014',
        highlights: [
          'Contributed to enterprise automation and testing platforms: Testing as a Service, Built-in Automation Testing, QA Metrics Portal, aLite automation, and Intelligent Test Delivery Platform.',
          'Built a foundation in Java/J2EE, Spring MVC, JSP, JSF, JavaScript, MySQL, Apache Tomcat, HP QC, QTP, Jenkins, and Maven.',
        ],
      },
    ],
  },
]

export default experienceData
