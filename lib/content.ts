// Built-in site content. This is what the site shows until the Sanity content editor
// is connected; once it is, anything filled in there overrides the matching field here.
// Source: The Nicholson Group's old website pages and professional qualifications,
// as marked up by Caleb Nicholson (December 2026).

export type Settings = {
  firmName: string
  shortName: string
  tagline: string
  phone: string
  email: string
  street: string
  city: string
  state: string
  zip: string
  hours: string
  logoUrl?: string
  quotesContact: string
  quotesNote: string
}

export type Group = { label: string; items: string[] }

export type Person = {
  name: string
  title: string
  credentials?: string
  email?: string
  phone?: string
  photoUrl?: string
  /** Scan of the state license certificate, shown on Our People */
  certificateUrl?: string
  bio: string[]
  qualifications?: Group[]
}

export type Region = { name: string; summary: string; communities: string[] }

export type Content = {
  heroHeadline: string
  heroSubhead: string
  welcome: string[]
  homeIntro: string[]
  statementHeadline: string
  statementText: string
  firmOverview: string[]
  closingLine: string
  values: string[]
  commitmentIntro: string[]
  commitment: string[]
  standards: string[]
  appraisalPurposes: string[]
  consultingIntro: string
  consultingServices: string[]
  peopleIntro: string[]
  clientsIntro: string[]
  clientGroups: Group[]
  experienceIntro: string[]
  propertyGroups: Group[]
  areaIntro: string[]
  regions: Region[]
}

export const settings: Settings = {
  firmName: 'The Nicholson Group',
  shortName: 'TNG',
  tagline: 'integrity matters',
  phone: '262-369-5400',
  email: 'caleb@tngvalue.com',
  street: '555 S. Industrial Drive, Suite 207',
  city: 'Hartland',
  state: 'WI',
  zip: '53029',
  hours: '',
  quotesContact: 'Michael J. Tompkins',
  quotesNote: 'For appraisal fee quotes and timing please contact Michael J. Tompkins.',
}

export const people: Person[] = [
  {
    name: 'Michael J. Tompkins',
    title: 'Partner',
    credentials: 'Wisconsin Certified General Appraiser #608',
    certificateUrl: '/people/michael-tompkins-license.jpg',
    phone: '262-369-5400 x2',
    email: 'mike@tngvalue.com',
    bio: [
      'Specializing in the valuation of investment and owner-user properties throughout the State of Wisconsin for more than 30 years with extensive experience appraising office, industrial, retail, hotel/motels, multi-family, medical office, car washes, mixed-use, and senior healthcare properties including nursing homes, senior apartments, independent and assisted living, and retirement communities.',
    ],
    qualifications: [
      {
        label: 'Experience',
        items: [
          'The Nicholson Group LLC, Milwaukee, WI. Commercial Real Estate Appraiser (1993 – present).',
          'American Appraisal Associates (Real Estate Advisory Group), Milwaukee, WI. Commercial Appraiser & Area Manager (1989 – 1993). Administration, coordination and appraisal of commercial properties throughout the United States including prominent downtown office, regional malls, industrial parks, and large-scale developmental properties. Coordinated the annual appraisal of over one billion in portfolio assets for a prominent pension fund advisory firm. Additional professional experience includes published co-authored articles in real estate journals, and development and company-wide implementation and training in application of computer modeling.',
        ],
      },
      {
        label: 'Education',
        items: [
          'University of Wisconsin – Madison, Madison, WI. Bachelor of Business Administration (1983 – 1988). Double major: Real Estate and Urban Land Economics; Finance, Investments & Banking.',
          'Appraisal Institute: numerous real estate appraisal courses.',
        ],
      },
      {
        label: 'Court Experience',
        items: ['Experience in expert testimony concerning the market value of real estate.'],
      },
      {
        label: 'Professional Affiliations',
        items: [
          'Wisconsin Certified General Appraiser #608 (1994 – present)',
          'National Council of Real Estate Investment Fiduciaries, Valuation Committee (1991 – 1993)',
        ],
      },
      {
        label: 'Personal Affiliations',
        items: [
          'Western Lakes Fire District, Board of Directors (2017 – present)',
          'Dousman Fire District, Board of Directors (2013 – 2016)',
        ],
      },
    ],
  },
  {
    name: 'Caleb E. Nicholson',
    title: 'Partner',
    credentials: 'Wisconsin Certified General Appraiser #2255',
    photoUrl: '/people/caleb-nicholson.jpg',
    certificateUrl: '/people/caleb-nicholson-license.jpg',
    phone: '262-369-5400 x3',
    email: 'caleb@tngvalue.com',
    bio: [
      'A partner at The Nicholson Group LLC, a Southeast Wisconsin real estate valuation and consulting firm dedicated to providing reliable and well documented valuations, feasibility, market studies and other consulting services in a professional and timely manner.',
      'Prior to joining The Nicholson Group LLC, Caleb studied Business Administration at Winona State University. While attending Winona State University, Caleb was a member of the football team where he learned many of the values that are reflected in his work today: integrity, honesty, teamwork, humility, respect, and perseverance. He is knowledgeable about many aspects of the real estate industry, particularly property valuation. In addition, his concentrated research on properties in the Milwaukee, Madison and Fox Valley areas have afforded him a quality understanding of numerous real estate markets in Wisconsin.',
      'A member of The Nicholson Group since 2007 brings experience in commercial real estate valuation, Mr. Nicholson is an expert in all aspects of the market, including commercial land, business/industrial parks, apartment buildings, office buildings, industrial facilities and retail properties.',
    ],
    qualifications: [
      { label: 'Academic Background', items: ['Winona State University – Bachelor of Business Administration'] },
      { label: 'State Certification', items: ['Wisconsin Certified General Appraiser #2255'] },
      {
        label: 'Appraisal Institute Courses Taken',
        items: [
          '15-Hour National USPAP',
          'Business Practices and Ethics',
          'Basic Appraisal Principles',
          'Basic Appraisal Procedures',
          'Finance, Statistics, and Valuation Modeling',
          'Market Analysis & Highest and Best Use',
          'Report Writing & Case Studies',
          'Site Valuation and Cost Approach',
          'Sales Comparison Approach',
          'Income Approach Part I',
          'Income Approach Part II',
        ],
      },
    ],
  },
]

export const content: Content = {
  heroHeadline: 'Independent commercial real estate appraisals for Wisconsin lenders and owners.',
  heroSubhead:
    'Since 1993, The Nicholson Group has delivered well-supported, USPAP-compliant valuations for financial institutions, attorneys, investors, and property owners across the state.',
  welcome: [
    "Welcome to The Nicholson Group's website. These pages provide a brief introduction of who we are, what we do and why we do it.",
  ],
  homeIntro: [
    'These are not just words to us but represent the cornerstones of our firm. We are proud of the real estate valuation services we provide and the manner in which we provide them. Please take a moment to navigate our site and let us know if we can be of service to you.',
  ],
  statementHeadline: 'Integrity matters.',
  statementText:
    'Our firm is characterized by valuation knowledge and experience, credibility, objectivity and client commitment that have earned us high levels of respect throughout the real estate community.',
  firmOverview: [
    'The Nicholson Group is a Southeast Wisconsin real estate valuation firm established in 1993 and has become one of the preeminent valuation consulting firms in Wisconsin. The Nicholson Group provides real estate appraisal services to a variety of clients including financial institutions, law firms, corporations, real estate operating companies and governmental bodies. We provide complete support from initial consultation through providing our independent and unbiased opinions in narrative reports. We pride ourselves in our ability to provide quality-oriented services with high established levels of integrity, trust and client commitment. These are not just words to us but represent the cornerstones of our firm. We are proud of the real estate valuation services we provide and the manner in which we provide them.',
    'While the appraisal industry is dominated by single-person shops and large national firms from outside the area, we thrive on the synergy created in a small firm environment that offers continual learning through challenging assignments, knowledge sharing and local market expertise. The Nicholson Group is dedicated to providing reliable, well documented appraisals, market studies and consulting services in a personal and timely manner. Our services are provided to the highest possible standards including complying with: the Uniform Standards of Professional Appraisal Practice ("USPAP"); and, the Standards of Professional Appraisal Practice and Code of Professional Ethics of the Appraisal Institute.',
    'We are very experienced and proficient with many types of properties including industrial, office, shopping centers, apartments and land. Appraisers within the firm have particular specialties in the valuation of hotels, golf courses and marinas as well as being recognized for expertise with senior-oriented enterprises such as skilled nursing facilities, CBRFs, assisted living facilities and RCACs.',
    'Our firm is characterized by valuation knowledge and experience, credibility, objectivity and client commitment that have earned us high levels of respect throughout the real estate community.',
  ],
  closingLine: 'Integrity matters at The Nicholson Group.',
  values: ['Integrity', 'Trust', 'Commitment', 'Expertise', 'Responsiveness'],
  commitmentIntro: [
    'Our steadfast commitment to our clients and ourselves is simple, that is, to be the best at all we do – professionally and personally. We strive to be the benchmark of excellence against which our competition measures themselves. To accomplish this, we commit ourselves to these core beliefs and values:',
  ],
  commitment: [
    'These core beliefs and values are the basis for all our relationships and decisions. These guide us towards excellence and long term client relationships. The Nicholson Group is a service business. Our first priority is to provide timely products and services to our clients, with emphasis on integrity, independence and quality. The Nicholson Group is proud of the quality of the service that we deliver. The advice and opinions we provide are based on extensive experience and a solid foundation of market knowledge.',
  ],
  standards: [
    'Uniform Standards of Professional Appraisal Practice (USPAP)',
    'Standards of Professional Appraisal Practice and Code of Professional Ethics of the Appraisal Institute',
  ],
  appraisalPurposes: [
    'Financing',
    'Acquisition & disposition',
    'Estate and gift tax',
    'Insurance',
    'Financial reporting',
    'Property assessment appeal',
  ],
  consultingIntro:
    'In addition to providing the preceding traditional real estate appraisal services, our professionals have proven success in providing the following client services:',
  consultingServices: [
    'Highest and best use analysis',
    'Market studies',
    'Investment analysis',
    'Partial interests',
    'Dispute resolution',
    'Contaminated properties',
  ],
  peopleIntro: [
    "The Nicholson Group's experience, talent and success are uniformly respected in the business, financial and legal communities. Our clients are reassured knowing that the full depth of our expertise and experience is at their disposal - that their problems are being handled by professionals who have been there before. All our appraisers are employees, not independent contractors. Each person in the firm plays a distinct role in the success of our business as well as that of our clients. We believe the achievements of our people depend on our ability as a firm to mentor and grow with each person throughout his/her career.",
    'We invite you to learn about the people that have made us so successful.',
  ],
  clientsIntro: [
    'Professionals are known by the clients they successfully serve. We are proud of the long-term relationships with our clientele. There is no better evidence of meeting our commitments than what our clients say about us. We encourage you to contact any of our clients and get their opinions of our work and commitment to service. Referrals are our livelihood! Specific references will be provided upon request.',
  ],
  clientGroups: [
    {
      label: 'Financial Institutions',
      items: [
        'Associated Bank', 'BMO Bank', 'Collins State Bank', 'CIBM Bank', 'CIBC Bank', 'Citizens Bank',
        'First American Bank', 'First Business Bank', 'First Citizens Bank', 'First Federal Bank', 'Ixonia Bank',
        'Johnson Financial Group', 'Landmark Credit Union', 'National Exchange Bank', 'Old National Bank', 'PNC Bank',
        'Pyramax Bank', 'Summit Credit Union', 'Town Bank', 'U.S. Bank', 'Waukesha State Bank', 'Westbury Bank',
        'Wintrust Financial Corporation',
      ],
    },
    {
      label: 'Real Estate Operating Companies',
      items: [
        'First Park 94', 'General Capital Group', 'Interstate Partners', 'Irgens Partners', 'Metropolitan Associates',
        'Pabst Farms Development Co.', 'Wangard Partners', 'Whitnall Summit Company', 'Zilber Ltd. & Towne Realty Inc.',
      ],
    },
    {
      label: 'Municipal/Public',
      items: [
        'Arrowhead Union High School', 'Carroll University', 'City of Beloit', 'City of Brookfield', 'City of Delafield',
        'City of Delavan', 'City of Fitchburg', 'City of Fond du Lac', 'City of Glendale', 'City of Greenfield',
        'City of Janesville', 'City of Milwaukee', 'City of Neenah', 'City of New Berlin', 'City of Oconomowoc',
        'City of Pewaukee', 'City of Plymouth', 'City of Racine', 'City of Sun Prairie', 'City of Watertown',
        'City of Waukesha', 'City of Wausau', 'City of Wauwatosa', 'City of West Allis', 'City of West Bend',
        'Racine County', 'Redevelopment Authority of the City of Milwaukee (RACM)', 'Marquette University',
        'Milwaukee Area Technical College', 'Milwaukee County', 'Milwaukee Metropolitan Sewerage District (MMSD)',
        'Milwaukee Public Schools', 'UW-Milwaukee Real Estate Foundation', 'Village of Greendale', 'Village of Hartland',
        'Village of Menomonee Falls', 'Village of Mount Pleasant', 'Village of Mukwonago', 'Village of Pewaukee',
        'Village of Pleasant Prairie', 'Village of Somers', 'Village of West Milwaukee', 'Waukesha County',
        'Waukesha School District', 'WI Department of Administration', 'WI Department of Justice',
        'WI Department of Transportation', 'Wisconsin Lutheran College',
      ],
    },
    {
      label: 'Attorneys',
      items: [
        'Crivello Nichols & Hall', 'Foley & Lardner', 'Godfrey & Kahn', 'Michael Best & Friedrich',
        'Municipal Law & Litigation Group', 'Quarles & Brady', 'Reinhart Boerner Van Duren', 'Seibel Law Offices LLC',
        'Stafford Rosenbaum', 'von Briesen & Roper',
      ],
    },
    {
      label: 'Corporate',
      items: [
        '7 Mile Fair Inc.', 'Advanced Disposal', 'Boys & Girls Club of Milwaukee',
        'Bradley Center Sports & Entertainment Corp.', 'Brewery Works Inc', 'Bucks Ventures and Development',
        'CH Coakley', 'Food Ingredients Inc.', 'Hans Weissgerber Group', 'Hunzinger Construction Co',
        'Hyatt Regency Milwaukee', 'Johnsonville LLC', 'Journal - Sentinel, Inc.', 'La Macchia Holdings LLC',
        'Local 75 Plumbers Union', 'Milwaukee World Festivals Inc.', 'Rockwell Automation', 'Sargento Foods',
        'Sartori Company', 'Teamsters General Local No. 200', 'Zilber Charitable Foundation',
      ],
    },
  ],
  experienceIntro: [
    'Our experience is extensive and includes the more typical commercial, industrial and land properties. Several of our appraisers have established and proven expertise specializing in the valuation of senior care and recreational properties.',
  ],
  propertyGroups: [
    {
      label: 'Commercial',
      items: ['Apartments', 'Office', 'Medical office', 'Shopping centers', 'Retail stores', 'Restaurants', 'Parking structures', 'NNN leased', 'Educational'],
    },
    {
      label: 'Industrial',
      items: ['Light industrial', 'Heavy industrial', 'Warehouse/Distribution', 'R&D Facilities', 'Self-storage', 'Special purpose'],
    },
    { label: 'Senior Care', items: ['Assisted living (CBRFs, RCACs)', 'Skilled nursing', 'Memory care', 'Residential treatment'] },
    { label: 'Recreational', items: ['Hotels', 'Resorts', 'Golf courses', 'Fitness centers', 'Marinas'] },
    { label: 'Land', items: ['Commercial', 'Industrial', 'Business/industrial parks', 'Land leases'] },
  ],
  areaIntro: [
    'We serve the entire State of Wisconsin. Our primary territory is Metro Milwaukee, Metro Madison, and the Fox Valley, and we regularly take assignments statewide.',
  ],
  regions: [
    {
      name: 'Metro Milwaukee',
      summary: 'Our home market, covering Milwaukee, Waukesha, Washington, and Ozaukee counties.',
      communities: ['Milwaukee', 'Waukesha', 'Brookfield', 'Hartland', 'Pewaukee', 'Oconomowoc', 'West Allis', 'Wauwatosa', 'Mequon', 'West Bend'],
    },
    {
      name: 'Metro Madison',
      summary: 'Dane County and the surrounding region.',
      communities: ['Madison', 'Middleton', 'Sun Prairie', 'Fitchburg', 'Verona', 'Waunakee'],
    },
    {
      name: 'Fox Valley',
      summary: 'The Fox Cities, Oshkosh, and the greater Green Bay area.',
      communities: ['Appleton', 'Oshkosh', 'Neenah', 'Menasha', 'Fond du Lac', 'Green Bay'],
    },
    {
      name: 'Statewide',
      summary: 'Assignments across the rest of Wisconsin.',
      communities: ['Sheboygan', 'Wausau', 'Stevens Point', 'La Crosse', 'Eau Claire', 'Janesville', 'Kenosha', 'Racine'],
    },
  ],
}
