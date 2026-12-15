export interface LegalSubSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subSections?: LegalSubSection[];
}

export const LEGAL_META = {
  company: "TapRent Nig. Ltd",
  effectiveDate: "01/01/2027",
  lastUpdated: "01/01/2027",
  registeredAddress: "6 OG Street, Budo Osin, Ilorin East LGA",
  email: "support@usetaprent.com",
  website: "https://www.usetaprent.com",
} as const;

export const TERMS_PREAMBLE =
  'TapRent Nig. Ltd ("TapRent", "we", "us" or "our"), together with our affiliates, provides a variety of featured services that you can enjoy on our platform. We respect the privacy of individuals who use the TapRent website, mobile application, platform and related services (collectively, the "TapRent Platform" or "Platform"). Therefore, these Terms of Use cover your access to and use of our services.';

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "accepting-our-terms",
    number: "1.0",
    title: "Accepting Our Terms",
    paragraphs: [
      "These Terms are a binding legal agreement between you (User) and TapRent, including its Applicable Law and Dispute Resolution provisions which include an arbitration agreement. By creating an account or using our services, you confirm that you accept these Terms. If you do not accept these Terms, you have no right to use (and may not use) our Platform or our services.",
    ],
  },
  {
    id: "about-taprent",
    number: "2.0",
    title: "About TapRent",
    paragraphs: [
      "TapRent is an online property marketing platform designed to connect four principal categories of users:",
    ],
    bullets: [
      "Landlords – property owners or persons authorized to list properties;",
      "Agents – persons or businesses authorized to market or manage properties;",
      "Tenants – persons searching for or occupying properties; and",
      "Service Providers – persons or businesses offering property-related services.",
    ],
  },
  {
    id: "eligibility",
    number: "3.0",
    title: "Eligibility",
    paragraphs: [
      "Accounts and Registration: You must be at least 18 years of age to use our Services. By agreeing to these Terms of Use and Privacy Policy, you represent and warrant that: (a) you are at least 18 years of age; (b) you have not previously been suspended or removed from the Services within the last 6 months; and (c) your registration and your use of the Services is in compliance with all applicable laws and regulations.",
      "We adopted this age limit to create an account with TapRent to ensure that all users are within the age limit and responsible enough to keep our TapRent community safe. By proceeding to create an account with TapRent, you agree to abide by this policy.",
    ],
  },
  {
    id: "use-of-services",
    number: "4.0",
    title: "Use of the Services; Restrictions",
    paragraphs: [
      "As long as you comply with these Terms of Use, we grant you a non-exclusive, limited, revocable, personal, non-transferable license to use our Services. Except as expressly stated herein, these Terms of Use do not provide you with a license to use, reproduce, distribute, display or provide access to any portion of the Services on third-party apps, websites, or otherwise. The Services may include software for use in connection with our Services.",
      "To access our Services, you will be required to register for an account. When you register for an account, you will be asked to provide us with some information about yourself, such as email address, phone number, or other contact information. You agree that the information you provide is accurate and that you will keep it accurate and up-to-date at all times. When you register, you will be asked to provide a password. You are solely responsible for maintaining the confidentiality of your account and password, and you are responsible for all actions taken via your account. You may not share your user account(s) with others. Unless you have entered into a commercial agreement with us permitting you to use the Services for transactions on behalf of another person, you may only use the Services for/on your own behalf.",
    ],
  },
  {
    id: "indemnification",
    number: "5.0",
    title: "Indemnification",
    paragraphs: [
      "You agree to indemnify, defend, and hold harmless TapRent Nig. Ltd, its affiliates, and their respective directors, officers, employees, and agents from any and all claims and demands made by any third party due to or arising out of: (a) your access to or use of the Services; (b) your breach of these Terms of Use; (c) your violation of any law or the rights of a third party; (d) any dispute or issue between you and any third party; (e) any user content you upload to, or otherwise make available through, our Services; (f) your willful misconduct; and (g) any other party's access to or use of the Services using your account and password. TapRent Nig. Ltd reserves the right, at its own expense, to assume the exclusive defense and control of any matter otherwise subject to indemnification by you, and in that case, you agree to cooperate with TapRent Nig. Ltd's defense of that claim.",
    ],
  },
  {
    id: "limitation-of-liability",
    number: "6.0",
    title: "Limitation of Liabilities & Exclusive Remedies",
    paragraphs: [
      "IN NO EVENT WILL TAPRENT NIG. LTD OR ANY OF ITS AFFILIATES BE LIABLE FOR ANY INDIRECT, CONSEQUENTIAL, SPECIAL, INCIDENTAL, OR PUNITIVE DAMAGES (INCLUDING DAMAGES FOR LOSS OF PROFITS, GOODWILL, OR ANY OTHER INTANGIBLE LOSS) ARISING OUT OF, BASED ON, OR RESULTING FROM THESE TERMS OF USE OR YOUR USE OR ACCESS, OR INABILITY TO USE OR ACCESS, THE SERVICES OR ANY MATERIALS ON THE SERVICES, WHETHER BASED ON: (A) BREACH OF CONTRACT; (B) BREACH OF WARRANTY; (C) NEGLIGENCE; OR (D) ANY OTHER CAUSE OF ACTION, EVEN IF TAPRENT HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.",
      "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, TAPRENT ASSUMES NO LIABILITY OR RESPONSIBILITY FOR ANY (I) ERRORS, MISTAKES, OR INACCURACIES OF SERVICES OR PRODUCTS ADVERTISED; (II) PERSONAL INJURY OR EMOTIONAL DAMAGES RESULTING FROM YOUR ACCESS TO OR USE OF THE SERVICES; (III) ANY UNAUTHORIZED ACCESS TO OR USE OF OUR SECURE SERVERS AND/OR ANY AND ALL PERSONAL INFORMATION STORED THEREIN; (IV) ANY INTERRUPTION OR CESSATION OF TRANSMISSION TO OR FROM THE SERVICES; (V) ANY BUGS, VIRUSES, TROJAN HORSES, OR THE LIKE THAT MAY BE TRANSMITTED TO OR THROUGH OUR SERVICES BY ANY THIRD PARTY; (VI) ANY ERRORS OR OMISSIONS IN ANY MATERIALS OR FOR ANY LOSS OR DAMAGE INCURRED AS A RESULT OF THE USE OF ANY CONTENTS POSTED, EMAILED, TRANSMITTED, OR OTHERWISE MADE AVAILABLE THROUGH THE SERVICES; OR (VII) USER MATERIALS OR THE DEFAMATORY, OFFENSIVE, OR ILLEGAL CONDUCT OF ANY THIRD PARTY.",
      "THE AGGREGATE LIABILITY OF TAPRENT AND ANY OF ITS AFFILIATES TO YOU FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THE USE OF, OR INABILITY TO USE, ANY PORTION OF THE SERVICES OR OTHERWISE UNDER THESE TERMS OF USE, WHETHER UNDER CONTRACT, TORT, OR OTHERWISE, IS LIMITED TO THE AMOUNT YOU HAVE PAID TO TAPRENT FOR THE SERVICES IN THE 6 MONTHS PRIOR TO THE EVENTS OR CIRCUMSTANCES GIVING RISE TO THE CLAIMS. SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF LIABILITY FOR CONSEQUENTIAL DAMAGES. ACCORDINGLY, THE ABOVE LIMITATIONS MAY NOT APPLY TO YOU. EACH PROVISION OF THESE TERMS OF USE THAT PROVIDES FOR A LIMITATION OF LIABILITY, DISCLAIMER OF WARRANTIES, OR EXCLUSION OF DAMAGES IS INTENDED TO AND DOES ALLOCATE THE RISKS BETWEEN THE PARTIES UNDER THESE TERMS. THIS ALLOCATION IS AN ESSENTIAL ELEMENT OF THE AGREEMENT OF THE PARTIES. THE LIMITATIONS IN THIS SECTION WILL APPLY EVEN IF ANY LIMITED REMEDY FAILS ITS ESSENTIAL PURPOSE.",
    ],
    subSections: [
      {
        heading: "6.1 Software / Platform / Third-Party Service Disclaimer",
        paragraphs: [
          'TapRent Nig. Ltd ("the Company") is a real estate technology platform. The Company is not a law firm, does not practice law, and does not provide legal advice, legal opinions, or direct legal drafting services.',
          "All automated document templates, intake forms, and informational materials available on or generated by this platform are for administrative and educational facilitation only. Any subsequent human review, modification, or professional endorsement of a document is performed exclusively by independent, licensed legal practitioners enrolled at the Supreme Court of Nigeria.",
          "The Company acts solely as a technology intermediary to facilitate connections between users and independent lawyers or other third-party companies. The Company assumes no liability for the professional advice, document accuracy, or legal services rendered by such independent legal or non-legal practitioners, or for any outcomes resulting from the use of documents generated through the platform. Use of this platform does not establish an attorney-client relationship between the user and the Company.",
        ],
      },
    ],
  },
  {
    id: "resolving-disputes",
    number: "7.0",
    title: "How Do I Resolve Disputes With TapRent?",
    paragraphs: [
      "At TapRent, nothing matters more to us than the relationships we have built with our valued customers. If you have any questions or concerns, we are always ready to serve you online through our support portal and communication channels. In the unlikely event that you experience an issue that cannot be resolved through the Platform support portal, TapRent and its customers agree to the dispute resolution process set forth below. This agreement is designed to help TapRent and its customers personally discuss any concerns and resolve them fairly and efficiently.",
      "If, however, a dispute cannot be resolved through the mandatory informal dispute resolution process (which includes a telephone settlement conference if requested), TapRent and its customers agree to address the dispute through binding individual arbitration. Class and representative proceedings are not allowed. In arbitration, a neutral decision maker (called an arbitrator) will hear both sides of a dispute and issue a binding decision. An arbitrator applies the same law and can award the same individual remedies as a court. The procedures are streamlined in arbitration, including less discovery and appellate review, to help ensure dispute resolution is less burdensome and more cost-effective for everyone.",
      "TapRent is committed to addressing any customer concerns, whatever the issues might be.",
    ],
    subSections: [
      {
        heading:
          "7.1 Dispute Resolution Agreement (Including Mandatory Informal Dispute Resolution and Arbitration Terms)",
        paragraphs: [
          'This is a binding legal agreement ("Agreement") between You and TapRent Nig. Ltd and its past, present, and future parents, subsidiaries, affiliates, and related entities (both domestic and foreign), as well as all of their respective officers, agents, employees, representatives, predecessors in interest, successors, and assigns ("TapRent"). Please review the Agreement carefully. It affects Your rights. Electronic acceptance of the Agreement, use of our services, or continued patronage of all our features constitutes acceptance of this Agreement regardless of whether You are the original owner of the account, user, or other recipient of the account. You agree that all users or explorers of our services are subject to and agree to be bound by the Agreement. If You are the parent or guardian of a minor user or recipient of our services, You agree to the Agreement on their behalf. In the event of a conflict between the Agreement and any other applicable terms with TapRent, the Agreement shall govern.',
        ],
      },
    ],
  },
  {
    id: "arbitration-notice",
    number: "8.0",
    title: "Individual Arbitration Requirement",
    paragraphs: [
      "THIS AGREEMENT REQUIRES THE PARTIES TO RESOLVE DISPUTES THROUGH ARBITRATION ON AN INDIVIDUAL BASIS RATHER THAN THROUGH A COURT SYSTEM OR CLASS ACTION. DISCOVERY AND APPEAL RIGHTS ARE MORE LIMITED IN ARBITRATION THAN IN COURT.",
    ],
  },
  {
    id: "scope-of-dispute",
    number: "9.0",
    title: "Scope of Dispute",
    paragraphs: [
      '"Dispute" shall be interpreted broadly to cover any claim or controversy arising out of or relating in any way whatsoever to (i) the relationship between You and TapRent; (ii) the advertising, marketing, sale, condition, or performance of our Platform and partners or affiliates; and (iii) claims that are currently the subject of a purported class action in which You are not a member of a certified class. Dispute shall encompass any claim or controversy that arose before the Agreement or after termination.',
    ],
  },
  {
    id: "informal-dispute-procedure",
    number: "10.0",
    title: "Mandatory Informal Dispute Resolution Procedure",
    paragraphs: [
      'If You intend to initiate an arbitration, You must first send a fully completed notice of the Dispute (the "Notice") to TapRent. The Notice must include: (i) the claimant\'s name and contact information (email address, mailing/physical address, and telephone number); (ii) a description of the nature and basis of the Dispute; (iii) the specific product or account at issue; and (iv) the nature, amount, and basis of the relief sought with a detailed calculation of it. The Notice must be personally signed by You (if You are sending the Notice) or by a TapRent representative. Your Notice shall be sent by email to support@usetaprent.com.',
      "Once the Notice is received by us, You and TapRent agree to participate and negotiate (personally and, if You and TapRent are represented, with counsel) in good faith about the Dispute for sixty (60) days. This personal participation includes a telephone settlement conference between You and TapRent if it is requested by TapRent.",
      "If the Dispute is not resolved within sixty (60) days after receipt of the Notice (or a longer period agreed to by the Parties), You or TapRent may initiate an arbitration in accordance with the Agreement.",
      'Neither Party to this Agreement may initiate an arbitration unless that Party has fully complied with this Section. If either Party violates this Section, a court of competent jurisdiction has the authority to enjoin the prosecution of the arbitration or small claims court proceeding, and, unless prohibited by law, the Arbitration and Mediation Act ("AMA") administrator, Judicial Arbitration and Mediation Services ("JAMS"), or an alternate arbitration administrator shall neither accept nor administer such arbitration nor assess Arbitration Fees in connection with such arbitration. TapRent may elect to raise, and seek monetary relief in connection with, non-compliance with this Section in arbitration or small claims court.',
      "Any relevant limitations period and filing fee or other deadlines will be tolled during the sixty (60) day Mandatory Informal Dispute Resolution Procedure unless that period is extended by agreement of the Parties.",
    ],
  },
  {
    id: "class-action-waiver",
    number: "11.0",
    title: "Class Action Waiver and Individual Relief",
    paragraphs: [
      "You and TapRent agree to the fullest extent permitted by law that each may bring claims (whether in court or in arbitration) against the other only in an individual capacity, and not as a plaintiff or claimant, or class member in any purported class, collective, consolidated, private attorney general, or representative proceeding. This means that You and TapRent may not bring a claim on behalf of a class or group and may not bring a claim on behalf of any other person unless doing so as a parent of a minor, a guardian, or in another similar capacity for an individual who cannot otherwise bring their own individual claim. Nothing in this Section prevents You or TapRent from participating in a class-wide settlement.",
      "The arbitrator may award relief, including, but not limited to, monetary, declaratory, injunctive, or other equitable relief only in favor of the individual Party seeking relief and only to the extent necessary to provide relief warranted by that Party's individual claim. Further, unless You and TapRent agree otherwise, the arbitrator may not consolidate more than one person's claims and may not otherwise preside over any form of a representative or class proceeding. If any prohibition in this Class Action Waiver and Individual Relief provision is found to be unenforceable with respect to a particular claim or request for relief and any appeals have been exhausted (or if the decision is otherwise final), then such claim or request for relief shall proceed in a court of competent jurisdiction, but it shall be stayed pending arbitration of all other claims and requests for relief.",
    ],
  },
  {
    id: "severability",
    number: "12.0",
    title: "Severability",
    paragraphs: [
      "Except as otherwise provided in this Agreement, if any portion of this Agreement is found to be void, invalid, or otherwise unenforceable, then that portion shall be deemed to be severable and, if possible, modified or replaced by a valid, enforceable provision that matches the intent of the original provision as closely as possible. The remainder of this Agreement shall continue to be enforceable and valid according to the terms contained herein.",
    ],
  },
  {
    id: "third-party-materials",
    number: "13.0",
    title: "Third-Party Materials Disclaimer",
    paragraphs: [
      "TAPRENT NIG. LTD DISCLAIMS ANY RESPONSIBILITY FOR ANY DISCLOSURE OF INFORMATION OR ANY OTHER PRACTICES OF ANY THIRD-PARTY MATERIALS PROVIDER. TAPRENT EXPRESSLY DISCLAIMS ANY WARRANTY REGARDING WHETHER YOUR PERSONAL INFORMATION IS CAPTURED BY ANY THIRD-PARTY MATERIALS PROVIDER OR THE USE TO WHICH SUCH PERSONAL INFORMATION MAY BE PUT BY SUCH THIRD-PARTY MATERIALS PROVIDER.",
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "data-controller",
    number: "14.0",
    title: "Data Controller",
    paragraphs: [
      "TapRent Nig. Ltd is responsible for the personal information processed through the TapRent Platform, subject to the role of third-party service providers and other parties who may independently process information.",
      "TapRent will process personal information in accordance with applicable Nigerian data-protection laws and regulations.",
    ],
    bullets: [
      "Company: TapRent Nig. Ltd",
      "Registered Address: 6 OG Street, Budo Osin, Ilorin East LGA",
      "Email / Privacy & Data Protection Contact: support@usetaprent.com",
      "Website / App: https://www.usetaprent.com",
    ],
  },
  {
    id: "information-we-collect",
    number: "15.0",
    title: "Information We Collect",
    paragraphs: [
      "Depending on how you use TapRent, we may collect the following categories of information:",
    ],
    subSections: [
      {
        heading: "A. Account and Identity Information",
        bullets: [
          "Full name;",
          "Username;",
          "Email address;",
          "Telephone number;",
          "Photograph/profile picture;",
          "Date of birth where required;",
          "Nationality or identification information where required for verification;",
          "Account credentials;",
          "Information supplied during account registration; and",
          "Location as applicable.",
        ],
      },
      {
        heading: "B. Landlord and Agent Information",
        bullets: [
          "Property ownership or authority information;",
          "Property addresses;",
          "Property photographs and videos;",
          "Property descriptions;",
          "Rental prices;",
          "Agency information;",
          "Professional registration information where applicable;",
          "Identification or verification documents;",
          "Business information; and",
          "Banking/payment information where required.",
        ],
      },
      {
        heading: "C. Tenant Information",
        bullets: [
          "Identity and contact information;",
          "Preferred location;",
          "Rental preferences;",
          "Employment or occupation information where voluntarily provided;",
          "Identification or verification information;",
          "Tenancy-related information;",
          "Communications with landlords or agents; and",
          "Payment information where applicable.",
        ],
      },
      {
        heading: "D. Service Provider Information",
        bullets: [
          "Name/business name;",
          "Contact information;",
          "Service category;",
          "Business address;",
          "Photographs;",
          "Qualifications or certifications;",
          "Professional registration information;",
          "Service descriptions;",
          "Pricing information;",
          "Reviews and ratings; and",
          "Payment information.",
        ],
      },
      {
        heading: "E. Technical Information",
        paragraphs: [
          "When you use the Platform, we may automatically collect:",
        ],
        bullets: [
          "IP address;",
          "Device type, operating system, browser type, and application version;",
          "Device identifiers;",
          "Approximate location;",
          "Log information and access times;",
          "Pages/screens viewed and search activity;",
          "Crash and diagnostic information; and",
          "Similar technical information.",
        ],
      },
    ],
  },
  {
    id: "communications",
    number: "16.0",
    title: "Communications",
    paragraphs: [
      "We may retain communications made through the Platform, including enquiries, complaints, support requests and other communications with TapRent or other users where necessary to operate the Platform, resolve disputes, prevent fraud or to comply with law.",
    ],
  },
  {
    id: "how-we-use-personal-information",
    number: "17.0",
    title: "How We Use Personal Information",
    paragraphs: ["TapRent may use personal information to:"],
    bullets: [
      "Create and manage user accounts;",
      "Provide and operate the Platform;",
      "Connect Landlords and Agents with prospective Tenants;",
      "Connect Tenants with relevant properties;",
      "Connect users with Service Providers;",
      "Publish property and service listings;",
      "Facilitate communications between users;",
      "Verify identity, accounts, listings or professional information where applicable;",
      "Process or facilitate payments where applicable;",
      "Provide customer support;",
      "Prevent fraud, abuse, scams and other unlawful activity;",
      "Investigate complaints and disputes;",
      "Maintain Platform security;",
      "Improve our products, services and user experience;",
      "Send service-related notifications;",
      "Send marketing communications where legally permitted and subject to applicable preferences;",
      "Conduct analytics and research;",
      "Comply with legal and regulatory obligations; and",
      "Protect the rights, property and safety of TapRent, users and other persons.",
    ],
  },
  {
    id: "legal-basis",
    number: "18.0",
    title: "Legal Basis for Processing",
    paragraphs: [
      "TapRent will process personal information only where there is a lawful basis to do so. Depending on the circumstances, this may include:",
    ],
    bullets: [
      "Your consent;",
      "Performance of a contract or steps requested before entering into a contract;",
      "Compliance with a legal obligation;",
      "Protection of vital interests;",
      "Legitimate interests, where permitted by applicable law; or",
      "Another lawful basis recognized by applicable Nigerian data-protection law.",
    ],
    subSections: [
      {
        paragraphs: [
          "Where processing is based on consent, you may withdraw consent subject to legal and operational limitations.",
        ],
      },
    ],
  },
  {
    id: "information-sharing",
    number: "19.0",
    title: "Information Sharing",
    paragraphs: [
      "TapRent may share personal information where reasonably necessary with:",
    ],
    subSections: [
      {
        heading: "19.1 Other TapRent Users",
        paragraphs: [
          "Certain information may be displayed to other users to enable the Platform to function. For example:",
        ],
        bullets: [
          "A Landlord or Agent may receive a Tenant's contact information where the Tenant chooses to enquire about a property;",
          "A Tenant may receive the contact details of a Landlord or Agent associated with a listing;",
          "Users may see information contained in public property listings; and",
          "Users may access relevant Service Provider information.",
        ],
      },
      {
        heading: "19.2 Service Providers",
        paragraphs: [
          "TapRent will seek to limit information disclosed to what is reasonably necessary for the relevant interaction. We may use your information when dealing with a third-party provider for services such as:",
        ],
        bullets: [
          "Cloud hosting and database management;",
          "Communications, email and SMS;",
          "Marketing and analytics;",
          "Payment processing;",
          "Identity verification;",
          "Customer support;",
          "Cybersecurity, software infrastructure, and technical maintenance.",
        ],
      },
      {
        heading: "19.3 Authorities and Legal Proceedings",
        paragraphs: [
          "These providers may process personal information only as necessary to provide their services and subject to applicable contractual and legal requirements. TapRent may also disclose information where reasonably necessary to:",
        ],
        bullets: [
          "Comply with applicable law or respond to lawful government or regulatory requests;",
          "Comply with a court order;",
          "Investigate fraud or criminal activity;",
          "Protect users or the public; or",
          "Establish, exercise or defend legal rights.",
        ],
      },
    ],
  },
  {
    id: "public-listings",
    number: "20.0",
    title: "Property Listings and Public Information",
    paragraphs: [
      "Landlords, Agents and Service Providers should understand that information deliberately submitted for public display may be visible to other users or members of the public. Such information may include, but is not limited to:",
    ],
    bullets: [
      "Property photographs and location;",
      "Rental price and property description;",
      "Business/service information and professional profile information; and",
      "Contact information where the Platform provides for its display.",
    ],
    subSections: [
      {
        paragraphs: [
          "Users should not upload sensitive personal information into a public listing unless specifically required and authorized. By creating an account and operating on our Platform, you agree with no limitations that TapRent is not responsible for any breach of personal information that a user voluntarily publishes publicly through the Platform.",
        ],
      },
    ],
  },
  {
    id: "communication-between-users",
    number: "21.0",
    title: "Communication Between Users",
    paragraphs: [
      "TapRent may provide communication tools allowing users to contact one another. TapRent will not ask you to provide passwords to your account, OTP, PIN, or banking security code through an unsolicited message, or to any sensitive third-party platform connected to our Platform to resolve matters, or for any other reasons not covered by this policy. Therefore, users should exercise caution when sharing:",
    ],
    bullets: [
      "Identity documents;",
      "Passwords;",
      "Banking or financial information;",
      "Personal addresses;",
      "Security codes; or",
      "Other sensitive information.",
    ],
  },
  {
    id: "location-information",
    number: "22.0",
    title: "Location Information",
    paragraphs: [
      "Where the Platform provides location-based features, TapRent may process approximate or precise location information depending on the permissions granted by the user and the functionality being used. Location information may be used to:",
    ],
    bullets: [
      "Display nearby properties;",
      "Identify relevant Service Providers;",
      "Improve search results;",
      "Provide location-based features; and",
      "Improve Platform functionality.",
    ],
    subSections: [
      {
        paragraphs: [
          "Users may control location permissions through their device settings, subject to the effect that disabling location services may have on certain features.",
        ],
      },
    ],
  },
  {
    id: "cookies",
    number: "23.0",
    title: "Cookies and Similar Technologies",
    paragraphs: [
      "TapRent may use cookies, software development kits, pixels, device identifiers and similar technologies to:",
    ],
    bullets: [
      "Maintain login sessions and remember preferences;",
      "Analyze Platform usage and improve functionality;",
      "Detect fraud and security threats; and",
      "Measure advertising or marketing performance where applicable.",
    ],
    subSections: [
      {
        paragraphs: [
          "Where required, TapRent will provide appropriate cookie controls and allow users to manage applicable preferences. Some essential technologies may be required for the Platform to function.",
        ],
      },
    ],
  },
  {
    id: "marketing",
    number: "24.0",
    title: "Marketing",
    paragraphs: [
      "TapRent may send information about products, services, properties, Service Providers, promotions or other opportunities where permitted by law. Users may opt out of marketing communications by:",
    ],
    bullets: [
      "Using the unsubscribe facility provided in the communication;",
      "Changing applicable account settings; or",
      "Contacting TapRent support for guidance.",
    ],
    subSections: [
      {
        paragraphs: [
          "Even where a user opts out of marketing, TapRent may continue sending essential service, security, account or transaction-related communications.",
        ],
      },
    ],
  },
  {
    id: "subscription-and-refund-policy",
    number: "24.01",
    title: "Subscription and Refund Policy",
    subSections: [
      {
        heading: "1. Monthly Subscription Refunds",
        paragraphs: [
          "Monthly subscription cancellations are eligible for prorated refunds based on the unused portion of the subscription period, subject to verification and applicable terms. Refund requests must be submitted through customer support.",
        ],
      },
      {
        heading: "2. Pay-As-You-Go Services",
        paragraphs: [
          "Payments made for pay-as-you-go services are strictly non-refundable once the requested service has been initiated or delivered, except where a duplicate payment, technical failure, or platform error is verified.",
        ],
      },
      {
        heading: "3. Unsuccessful Withdrawals",
        paragraphs: [
          "Failed or unsuccessful withdrawals are refundable where the customer provides sufficient supporting evidence and the Platform's Customer Support team successfully verifies the transaction failure. Verified amounts will be refunded or credited to the customer's account.",
        ],
      },
      {
        heading: "4. Duplicate and Erroneous Payments",
        paragraphs: [
          "Duplicate charges or payments made in error due to a verified system malfunction will be eligible for a refund.",
        ],
      },
      {
        heading: "5. Refund Processing",
        paragraphs: [
          "Approved refunds will be processed through the original payment method or credited to the customer's platform wallet, where applicable. Processing timelines may depend on the payment provider or financial institution.",
        ],
      },
      {
        heading: "6. Subscription Cancellation and Renewal",
        paragraphs: [
          "Users may cancel subscriptions at any time. Cancellation prevents subsequent automatic renewals but does not automatically guarantee a full refund.",
        ],
      },
      {
        heading: "7. Abuse and Misuse",
        paragraphs: [
          "The Platform reserves the right to reject fraudulent, abusive, unsupported, or misleading refund claims and may suspend accounts involved in payment manipulation.",
        ],
      },
      {
        heading: "8. Policy Amendments",
        paragraphs: [
          "The Platform reserves the right to modify this policy when necessary. Any changes will be communicated through the Platform, and continued use of the services constitutes acceptance of the revised policy, subject to applicable law.",
        ],
      },
      {
        heading: "9. Refund Request Window & Customer Support",
        paragraphs: [
          "All refund requests must be submitted within fourteen (14) calendar days from the date of the relevant transaction. Requests submitted after this period may be declined, except where otherwise required by applicable law.",
          "Customer Support: All refund and payment-related complaints must be submitted through the Platform's designated customer support channels. Nothing in this policy shall limit any consumer rights or refund entitlements provided under applicable law.",
        ],
      },
    ],
  },
  {
    id: "data-security",
    number: "25.0",
    title: "Data Security",
    paragraphs: [
      "TapRent takes reasonable technical and organizational measures designed to protect personal information against unauthorized access, accidental loss, destruction, alteration, disclosure, misuse, and unlawful processing.",
      "Security measures may include access controls, authentication, encryption where appropriate, monitoring, backups and internal security procedures. However, no internet-based system can be guaranteed to be completely secure. Users are responsible for keeping their passwords and account credentials confidential and should immediately notify TapRent of suspected unauthorized account access.",
    ],
  },
  {
    id: "data-retention",
    number: "26.0",
    title: "Data Retention",
    paragraphs: [
      "TapRent will retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including:",
    ],
    bullets: [
      "Providing Platform services and maintaining account records;",
      "Resolving disputes and preventing fraud;",
      "Complying with legal obligations;",
      "Maintaining financial and business records; and",
      "Establishing or defending legal claims.",
    ],
    subSections: [
      {
        paragraphs: [
          "When personal information is no longer required, TapRent may delete, anonymize or securely dispose of it in accordance with applicable law and its retention procedures.",
        ],
      },
    ],
  },
  {
    id: "data-subject-rights",
    number: "27.0",
    title: "Data Subject Rights",
    paragraphs: ["Subject to applicable law, users may have rights to:"],
    bullets: [
      "Request access to personal information held about them;",
      "Request correction of inaccurate or incomplete information;",
      "Request deletion of personal information in appropriate circumstances;",
      "Object to certain processing;",
      "Request restriction of processing where legally applicable;",
      "Withdraw consent where processing is based on consent;",
      "Request portability of information where applicable;",
      "Lodge a complaint concerning the processing of personal information; and",
      "Exercise other rights available under applicable Nigerian data-protection law.",
    ],
    subSections: [
      {
        paragraphs: [
          "Requests should be sent to our Privacy/Data Protection Contact at support@usetaprent.com. TapRent may need to verify the identity of the person making a request before responding or executing the request.",
        ],
      },
    ],
  },
  {
    id: "childrens-privacy",
    number: "28.0",
    title: "Children's Privacy",
    paragraphs: [
      "The Platform is intended for users who are 18 years and above. Users under this specified age will not be approved by any means by TapRent with the understanding that minors may not be capable of making informed sensitive or financial decisions.",
      "TapRent does not knowingly collect personal information from children in circumstances where such collection is prohibited by applicable law. If a parent or guardian believes that a child has provided personal information improperly, please contact TapRent immediately.",
    ],
  },
  {
    id: "third-party-websites",
    number: "29.0",
    title: "Third-Party Websites and Services",
    paragraphs: [
      "The Platform may contain links, integrations or references to third-party websites, applications or services. TapRent does not control the privacy practices of third parties. Users should review the privacy policies of those third parties before providing personal information to them.",
      "By accepting these user policies, users agree to NOT hold TapRent Nig. Ltd responsible for any damages caused by or through any third-party platforms or entities.",
    ],
  },
  {
    id: "international-transfers",
    number: "30.0",
    title: "International Data Transfers",
    paragraphs: [
      "TapRent may use service providers located outside Nigeria. Where personal information is transferred outside Nigeria, TapRent will take reasonable steps to ensure that the transfer and processing comply with applicable data-protection requirements. Details of relevant international transfers and safeguards may be provided upon request where required by law.",
    ],
  },
  {
    id: "data-breaches",
    number: "31.0",
    title: "Data Breaches",
    paragraphs: [
      "Where TapRent becomes aware of a personal-data breach, it will assess and respond to the incident in accordance with applicable law, including applicable notification obligations. TapRent may take steps to contain, investigate and remediate the incident and notify affected persons or relevant authorities where required.",
    ],
  },
  {
    id: "user-responsibility",
    number: "32.0",
    title: "User Responsibility",
    paragraphs: [
      "Users must provide information that is accurate and lawful. Users must not:",
    ],
    bullets: [
      "Create accounts using another person's identity;",
      "Upload another person's personal information without lawful authority;",
      "Publish sensitive personal information unnecessarily;",
      "Use the Platform to harass or threaten another person;",
      "Misuse information obtained through the Platform;",
      "Collect or scrape user information without authorization; or",
      "Use personal information obtained through TapRent for unlawful purposes.",
    ],
  },
  {
    id: "agents-landlords-service-providers",
    number: "33.0",
    title: "Agents, Landlords and Service Providers",
    paragraphs: [
      "Landlords, Agents and Service Providers who obtain personal information about Tenants or other users through TapRent must process that information lawfully and only for legitimate purposes for which it was intended.",
      "They CANNOT sell, misuse, publish, disclose or otherwise process another user's personal information without an appropriate lawful basis. Where a Landlord, Agent or Service Provider independently determines how it processes personal information, it may have separate data-protection responsibilities in addition to TapRent's responsibilities.",
    ],
  },
  {
    id: "changes-to-policy",
    number: "34.0",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "By using this Platform, you agree and acknowledge that TapRent reserves all rights to update or amend these Terms of Use and Privacy Policy from time to time to reflect:",
    ],
    bullets: [
      "Changes in the Platform;",
      "New features;",
      "Changes in applicable law;",
      "Changes in technology; or",
      "Changes in our data processing practices.",
    ],
    subSections: [
      {
        paragraphs: [
          'Such updates may be made without prior notice or consent from our platform users or any affiliated third-party entities. The updated version will be published through the Platform with a revised "Last Updated" date. Where required by law, TapRent will provide additional notice or obtain consent.',
        ],
      },
    ],
  },
  {
    id: "contact-and-complaints",
    number: "35.0",
    title: "Contact and Complaints",
    paragraphs: [
      "Questions, requests or complaints concerning privacy or personal information should be directed to:",
    ],
    bullets: [
      "Company: TapRent Nig. Ltd",
      "Privacy / Data Protection Contact: support@usetaprent.com",
      "Registered Address: 6 OG Street, Budo Osin, Ilorin East LGA",
    ],
    subSections: [
      {
        paragraphs: [
          "Users may also have the right to contact the Nigeria Data Protection Commission (NDPC) regarding data-protection concerns.",
        ],
      },
    ],
  },
  {
    id: "governing-law",
    number: "36.0",
    title: "Governing Law",
    paragraphs: [
      "This Privacy Policy shall be interpreted in accordance with applicable laws of the Federal Republic of Nigeria, including applicable Nigerian data-protection legislation and regulations. Nothing in this Privacy Policy removes any mandatory right or protection available to a data subject under applicable law.",
    ],
  },
];

export const PRIVACY_ACKNOWLEDGEMENT =
  "By creating an account or using the TapRent Platform, you acknowledge that you have had an opportunity to read and understand this Privacy Policy and that your personal information may be processed as described above and in accordance with all applicable law.";

