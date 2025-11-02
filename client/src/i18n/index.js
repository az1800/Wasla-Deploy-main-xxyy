import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Translation resources
const resources = {
  en: {
    translation: {
      // Header translations
      header: {
        search: {
          placeholder: "Search firms...",
        },
        auth: {
          signup: "Sign up",
          login: "Log in",
          logout: "Log out",
        },
      },

      // Homepage translations
      homepage: {
        hero: {
          badge: "Trusted by 10,000+ Businesses",
          title: "Connect With Trusted Accountants",
          subtitle:
            "Streamline your financial management with seamless connections between businesses and accounting firms.",
          buttons: {
            getSolutions: "Get Financial Solutions",
            joinFirm: "Join as an Accounting Firm",
            dispContracts: "Display available Contracts",
          },
        },
        features: {
          network: {
            title: "Trusted Network",
            description: "Connect with verified accounting professionals",
          },
          growth: {
            title: "Growth Solutions",
            description: "Scale your business with expert financial guidance",
          },
          matching: {
            title: "Smart Matching",
            description: "AI-powered matching with the right accountant",
          },
        },
        cta: {
          title: "Ready to grow your accounting firm?",
          description:
            "Join thousands of accounting professionals already helping businesses succeed",
          button: "Start Your Journey",
        },
        stats: {
          businessesServed: "Businesses Served",
          certifiedFirms: "Certified Firms",
          satisfactionRate: "Satisfaction Rate",
        },
      },

      // About Us translations
      aboutUs: {
        badge: "About Our Company",
        title: "Empowering Each Other",
        titleSuffix: "to Succeed",
        description:
          "Every project we've undertaken has been a collaborative effort, where every person involved has left their mark. Together, we've not only constructed buildings but also built enduring connections that define our success story.",
        stats: {
          experience: "Years of Experience",
          projects: "Successful Projects",
          clients: "Happy Clients",
        },
        cta: "Discover Our Story",
        features: {
          innovation: {
            title: "Innovation Driven",
            description:
              "We embrace cutting-edge technologies and methodologies to deliver exceptional results.",
          },
          partnership: {
            title: "Partnership Focus",
            description:
              "Building lasting relationships with our clients through transparent communication and collaboration.",
          },
          results: {
            title: "Results Oriented",
            description:
              "Every decision we make is guided by measurable outcomes and client satisfaction.",
          },
        },
      },

      // Contact Us translations
      contactUs: {
        badge: "Get In Touch",
        title: "Contact Us",
        subtitle:
          "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
        contactMethods: {
          office: {
            title: "Visit Office",
            info: "123 Main Street, City, Country",
          },
          phone: {
            title: "Call Us",
            info: "+158 996 888",
          },
          email: {
            title: "Email Us",
            info: "info@example.com",
          },
          fax: {
            title: "Fax",
            info: "+1-548-2588",
          },
        },
        businessHours: {
          title: "Business Hours",
          weekdays: "Monday - Friday",
          weekdaysTime: "9:00 AM - 6:00 PM",
          saturday: "Saturday",
          saturdayTime: "10:00 AM - 4:00 PM",
          sunday: "Sunday",
          sundayTime: "Closed",
        },
        form: {
          title: "Send us a",
          titleHighlight: "Message",
          subtitle:
            "Fill out the form below and we'll get back to you within 24 hours.",
          fields: {
            fullName: "Full Name",
            email: "Email Address",
            phone: "Phone Number",
            message: "Message",
            namePlaceholder: "Enter your full name",
            emailPlaceholder: "Enter your email",
            phonePlaceholder: "Enter your phone number",
            messagePlaceholder: "Tell us about your project or inquiry...",
          },
          required: "*",
          buttons: {
            send: "Send Message",
            sending: "Sending...",
          },
        },
        whyChooseUs: {
          title: "Why",
          titleHighlight: "Choose Us?",
          subtitle:
            "We're committed to providing exceptional service and building lasting relationships with our clients.",
          features: {
            fastResponse: {
              title: "Fast Response",
              description:
                "We respond to all inquiries within 24 hours, ensuring you get the support you need quickly.",
            },
            expertTeam: {
              title: "Expert Team",
              description:
                "Our experienced professionals are dedicated to delivering high-quality solutions tailored to your needs.",
            },
            secure: {
              title: "Secure & Reliable",
              description:
                "Your data and privacy are our top priorities. We maintain the highest security standards.",
            },
          },
        },
      },

      // FAQ translations
      faq: {
        title: "Frequently Asked Questions",
        subtitle:
          "Find answers to common questions about our platform and services",
        search: {
          placeholder: "Search FAQs...",
          noResults: "No FAQs found",
          noResultsDescription:
            "Try adjusting your search terms or category filter",
          resultsCount: "Showing {{count}} result",
          resultsCount_plural: "Showing {{count}} results",
        },
        categories: {
          all: "All Categories",
          matching: "Matching",
          services: "Services",
          pricing: "Pricing",
          verification: "Verification",
          support: "Support",
          security: "Security",
        },
        cta: {
          title: "Still have questions?",
          description:
            "Our support team is here to help you get the answers you need",
          button: "Contact Support",
        },
        loading: "Loading FAQs...",
      },

      // Get In Touch translations
      getInTouch: {
        badge: "Let's Connect",
        title: "Get in Touch",
        subtitle:
          "Ready to transform your financial management? Join our network of trusted accounting professionals or find the perfect accountant for your business.",
        tabs: {
          subscribe: "Quick Subscribe",
          message: "Send Message",
        },
        forms: {
          subscribe: {
            title: "Join Our Partner Network",
            description:
              "Get updates on new opportunities and grow your accounting practice",
            emailPlaceholder: "Enter your email address",
            subscribe: "Subscribe",
            subscribing: "Subscribing...",
            subscribed: "Subscribed!",
          },
          contact: {
            title: "Send us a Message",
            description:
              "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
            namePlaceholder: "Your name",
            emailPlaceholder: "Your email",
            messagePlaceholder: "Your message...",
            send: "Send Message",
            sending: "Sending...",
            sent: "Message Sent!",
          },
        },
        contactInfo: {
          title: "Other Ways to Reach Us",
        },
        contact: {
          phone: "Phone",
          phoneHours: "Mon-Fri 9AM-6PM",
          email: "Email",
          emailResponse: "We reply within 24 hours",
          office: "Office",
          location: "Riyadh, Saudi Arabia",
          visitNote: "Visit by appointment",
        },
        stats: {
          responseTime: "Response Time",
          partnerFirms: "Partner Firms",
          happyClients: "Happy Clients",
        },
        messages: {
          subscribeSuccess: "Successfully subscribed to our updates!",
          messageSuccess:
            "Message sent successfully! We'll get back to you soon.",
          error: "Something went wrong. Please try again.",
        },
      },

      // Update Profile translations
      updateProfile: {
        title: "Update Profile",
        subtitle: "Keep your firm information up to date",
        loading: "Loading profile data...",

        sections: {
          profilePicture: "Profile Picture",
          basicInformation: "Basic Information",
          securitySettings: "Security Settings",
        },

        fields: {
          firmName: {
            label: "Firm Name",
            placeholder: "Enter your firm name",
          },
          email: {
            label: "Email Address",
            placeholder: "Enter your email address",
          },
          description: {
            label: "Description",
            placeholder: "Tell us about your firm and services...",
          },
          currentPassword: {
            label: "Current Password",
            placeholder: "Enter your current password",
          },
          newPassword: {
            label: "New Password",
            placeholder: "Enter your new password",
          },
        },

        profilePicture: {
          upload: "Click to Upload Image",
          formats: "PNG, JPG, JPEG up to 10MB",
          previewAlt: "Profile picture preview",
        },

        buttons: {
          update: "Update Profile",
          updating: "Updating...",
        },

        messages: {
          updateSuccess: "Profile updated successfully!",
        },

        errors: {
          title: "Error Loading Profile",
          loadingFailed: "Failed to load profile data. Please try again.",
          updateFailed: "Failed to update profile. Please try again.",
          generalError: "An error occurred. Please try again later.",
        },
      },

      // Admin Page translations
      adminPage: {
        title: "Admin Dashboard",
        subtitle: "Manage and oversee platform operations",
        selectMenuItem: "Please select an item from the menu",
        welcome: "Welcome to Admin Dashboard",
        overview: "Monitor key metrics and manage platform components",

        // Menu Items
        menu: {
          objectionTickets: "Objection Tickets",
          accountingFirms: "Accounting Firms",
          clientList: "Client List",
          analytics: "Analytics",
          settings: "Settings",
          support: "Support",
        },

        // Sidebar
        sidebar: {
          adminTitle: "Administrator",
          collapse: "Collapse Sidebar",
          expand: "Expand Sidebar",
          logout: "Logout",
        },

        // Stats
        stats: {
          totalTickets: "Total Tickets",
          pendingReview: "Pending Review",
          activeFirms: "Active Firms",
          totalClients: "Total Clients",
          resolvedToday: "Resolved Today",
          responseTime: "Avg Response Time",
        },
      },

      // Tickets Page translations
      tickets: {
        dashboard: "Tickets Dashboard",
        current: "Current Tickets",
        overview: "Overview of reported issues and service-related tickets",
        loading: "Loading tickets...",
        noTicketsFound: "No tickets found",
        fetchError: "Failed to fetch tickets",
        fetchDetailError: "Failed to fetch ticket details",
        notFound: "Ticket not found",
        updateStatusError: "Failed to update ticket status",
        statusUpdateSuccess: "Ticket status updated successfully!",

        // Ticket Details
        ticketId: "Ticket ID",
        submitted: "Submitted",
        from: "From",
        to: "To",
        service: "Service",
        budget: "Budget",
        attachment: "Attachment",
        attachmentPlural: "s",
        attachments: "Attachments",
        resolution: "Resolution",
        noResolution: "No resolution yet",
        noDescription: "No description provided",
        originalRequest: "Original Request Description",
        issueDescription: "Issue Description",
        details: "Ticket Details",
        client: "Client",
      },

      // Accounting Firms translations
      accountingFirms: {
        title: "Accounting Firms",
        overview:
          "Manage and review accounting firm registrations and verifications",
        noFirmsFound: "No accounting firms found",
        fetchError: "Failed to fetch accounting firms",
        noDetailsFound: "Firm details not found",
        detailsError: "Unable to load firm details",

        // Firm Details
        firmSize: "Team Size",
        industry: "Industry",
        specialization: "Specialization",
        certifications: "Certifications",
        noCertifications: "No certifications available",
        description: "Description",
        noDescription: "No description available",
        services: "Services",
        noServices: "No services listed",
        regLabel: "Commercial Register",
        registered: "Registered",
        lastUpdated: "Last Updated",

        // Status
        verified: "Verified",
        pending: "Pending Review",
        rejected: "Rejected",
      },

      // Client Management translations
      clients: {
        dashboard: "Client Dashboard",
        management: "Client Management",
        overview: "Manage and review client accounts and information",
        loading: "Loading clients...",
        noClientsFound: "No clients found",
        fetchError: "Failed to fetch clients",

        // Client Details
        clientSince: "Client since",
        phoneNumber: "Phone Number",
        transactions: "Transactions",
        transactionsCount: "total",
        accountingFirm: "Accounting Firm",

        // Delete Confirmation
        deleteConfirmTitle: "Delete Client",
        deleteConfirmMessage:
          "Are you sure you want to delete this client? This action cannot be undone.",
        deleteReason: "Reason for deletion",
        selectReason: "Select a reason",
        additionalNotes: "Additional notes",
        deleteSuccess: "Client deleted successfully",
        deleteError: "Failed to delete client",
      },

      // Reasons for actions
      reasons: {
        accountInactive: "Account Inactive",
        violationOfTerms: "Violation of Terms",
        userRequested: "User Requested",
        fraudulentActivity: "Fraudulent Activity",
        duplicateAccount: "Duplicate Account",
        other: "Other",
      },

      // Status translations
      status: {
        pending: "Pending",
        "under-review": "Under Review",
        resolved: "Resolved",
        verified: "Verified",
        rejected: "Rejected",
        active: "Active",
        inactive: "Inactive",
      },

      // Filter translations
      filter: {
        all: "All",
        pending: "Pending",
        verified: "Verified",
        rejected: "Rejected",
        active: "Active",
        resolved: "Resolved",
      },

      // Actions translations
      actions: {
        view: "View",
        edit: "Edit",
        delete: "Delete",
        cancel: "Cancel",
        save: "Save",
        submit: "Submit",
        confirm: "Confirm",
        close: "Close",
        back: "Back",
        next: "Next",
        previous: "Previous",
        search: "Search",
        filter: "Filter",
        export: "Export",
        import: "Import",
        refresh: "Refresh",
        details: "Details",
        verify: "Verify",
        reject: "Reject",
        approve: "Approve",
        respond: "Respond",
        viewDetails: "View Details",
        backToList: "Back to List",
        backToTickets: "Back to tickets",
        deleting: "Deleting...",
        updating: "Updating...",
        loading: "Loading...",
      },

      // Search translations
      search: {
        placeholder: "Search...",
        button: "Search",
        noResults: "No results found",
        searchFor: "Search for",
      },

      // Dashboard translations
      dashboard: {
        adminDashboard: "Admin Dashboard",
        overview: "Overview",
        quickStats: "Quick Statistics",
        recentActivity: "Recent Activity",
        systemHealth: "System Health",
      },

      // Chat Page translations
      chatPage: {
        title: "Messages",
        directChat: "Direct Chat",
        search: "Search conversations...",
        firms: "Firms",
        clients: "Clients",
        requests: "Requests",
        noMessages: "No messages yet",
        loadingUser: "Loading user data...",
        typeMessage: "Type a message...",
        upload: "Upload",
        send: "Send",
        pay: "Pay Now",
        finalDeliverable: "Final Deliverable",
        uploadFinalDeliverable: "Upload Final Deliverable",
        finalDeliverablePreview: "Final Deliverable Preview:",
        showFinalFile: "Show Final File",
        viewFile: "View File",
        cancel: "Cancel",
        paymentError: "Payment processing failed. Please try again.",
        conversationError:
          "Conversation ID is missing. Please select a conversation.",
        requestDetailsError: "Request details not found or budget is missing.",
        fetchError: "Failed to fetch request details. Please try again.",
        uploadSuccess: "File uploaded successfully",
        uploadError: "File upload failed. Please try again.",
        home: "Home",
        messages: "Messages",
        more: "More Options",
        online: "Online",
        offline: "Offline",
        lastSeen: "Last seen",
        now: "now",
        today: "Today",
        yesterday: "Yesterday",
      },

      // Firm Profile translations
      firmProfile: {
        loading: "Loading firm profile...",
        errorLoading: "Error Loading Profile",
        firmNotFound: "Firm Not Found",
        firmNotFoundMessage: "The requested firm profile could not be found.",
        tryAgain: "Try Again",
        browseFirms: "Browse Firms",

        // Hero section
        hero: {
          rating: "Rating",
          clients: "Clients",
          certified: "Certified",
          location: "Riyadh, KSA",
          startConversation: "Start Conversation",
          scheduleMeeting: "Schedule Meeting",
          chat: "Chat",
          editProfile: "Edit Profile",
          requests: "Requests",
          yearsExperience: "Years of Experience",
          successfulProjects: "Successful Projects",
          happyClients: "Happy Clients",
          established: "Est. 2015",
          teamMembers: "Team Members",
          support: "24/7 Support",
        },

        // Profile sections
        sections: {
          aboutOurFirm: "About Our Firm",
          aboutFirm: "About {{firmName}}",
          quickActions: "Quick Actions",
          viewPortfolio: "View Portfolio",
          scheduleConsultation: "Schedule Consultation",
          downloadBrochure: "Download Brochure",
          contactInformation: "Contact Information",
          quickStats: "Quick Stats",
          whyChooseUs: "Why Choose Us",
          readyToGetStarted: "Ready to Get Started?",
          readyToGetStartedText:
            "Let's discuss how we can help streamline your accounting and financial processes",
          startConsultation: "Start Consultation",
        },

        // Contact info
        contact: {
          phone: "+966 11 123 4567",
          email: "contact@{{firmName}}.com",
          hours: "Sun-Thu: 8AM-6PM",
        },

        // Stats
        stats: {
          yearsExperience: "8+",
          yearsExperienceLabel: "Years Experience",
          clients: "200+",
          clientsLabel: "Happy Clients",
          teamMembers: "15",
          teamMembersLabel: "Team Members",
          support: "24/7",
          supportLabel: "Support",
        },

        // Key features
        features: {
          expertise: {
            title: "Expertise",
            description:
              "Comprehensive accounting and financial consulting services",
          },
          technology: {
            title: "Technology",
            description: "Latest accounting software and digital solutions",
          },
          support: {
            title: "Support",
            description: "24/7 client support and consultation services",
          },
          compliance: {
            title: "Compliance",
            description: "Full regulatory compliance and audit support",
          },
          trustedExpertise: {
            title: "Trusted Expertise",
            description:
              "Certified professionals with years of experience in accounting and financial consulting",
          },
          fastResponse: {
            title: "Fast Response",
            description:
              "Quick turnaround times and responsive communication for all your business needs",
          },
          personalizedService: {
            title: "Personalized Service",
            description:
              "Tailored solutions that fit your specific business requirements and goals",
          },
          qualityAssured: {
            title: "Quality Assured",
            description:
              "Rigorous quality checks and compliance with industry standards and regulations",
          },
        },
      },

      // Footer translations
      footer: {
        brand: {
          description:
            "Connecting businesses with trusted accounting professionals. Streamline your financial management with our comprehensive platform.",
        },
        sections: {
          platform: {
            title: "Platform",
            links: {
              findAccountants: "Find Accountants",
              joinFirm: "Join as Firm",
              howItWorks: "How it Works",
              pricing: "Pricing",
              successStories: "Success Stories",
            },
          },
          services: {
            title: "Services",
            links: {
              bookkeeping: "Bookkeeping",
              taxPreparation: "Tax Preparation",
              financialPlanning: "Financial Planning",
              auditServices: "Audit Services",
              businessConsulting: "Business Consulting",
            },
          },
          support: {
            title: "Support",
            links: {
              helpCenter: "Help Center",
              contactUs: "Contact Us",
              faq: "FAQ",
              liveChat: "Live Chat",
              documentation: "Documentation",
            },
          },
          legal: {
            title: "Legal",
            links: {
              privacy: "Privacy Policy",
              terms: "Terms of Service",
              cookies: "Cookie Policy",
              gdpr: "GDPR",
              compliance: "Compliance",
            },
          },
        },
        newsletter: {
          title: "Stay Updated",
          description:
            "Get the latest updates on new features, partner opportunities, and industry insights.",
          placeholder: "Enter your email",
          subscribe: "Subscribe",
          subscribed: "Subscribed",
        },
        achievements: {
          secure: {
            title: "Secure Platform",
            subtitle: "Bank-level security",
          },
          certified: {
            title: "Certified Partners",
            subtitle: "Verified professionals",
          },
          users: {
            title: "10K+ Users",
            subtitle: "Growing community",
          },
        },
        bottom: {
          copyright: "© 2025 AccountingPlatform.",
          madeWith: "Made with",
          location: "in Saudi Arabia",
          links: {
            privacy: "Privacy",
            terms: "Terms",
            cookies: "Cookies",
          },
        },
      },
      services: {
        // Add Service
        addServiceButton: "Add Service",
        addService: {
          title: "Add New Service",
          subtitle: "Create a new service offering for your clients",
          success: "Service added successfully!",
          error: "Something went wrong. Please try again.",
          generalError: "An error occurred while adding the service.",
          emptyData: "You cannot send empty data.",
        },

        // Edit Service
        editService: {
          title: "Edit Service",
          subtitle: "Update your service information",
        },

        // Form fields
        form: {
          serviceName: "Service Name",
          serviceNamePlaceholder: "Enter service name",
          description: "Description",
          descriptionPlaceholder: "Describe your service...",
          price: "Price",
          pricePlaceholder: "Enter price",
          image: "Service Image",
          uploadButton: "Upload Service Image",
          dragText: "or drag photo here",
          supportedFormats: "PNG, JPG, SVG",
          addButton: "Add Service",
          editButton: "Update Service",
        },

        // Card actions
        card: {
          unknownProduct: "Unknown Product",
          edit: "Edit",
          delete: "Delete",
          requestService: "Request Service",
        },

        // Search
        search: {
          placeholder: "Search for a Service",
          button: "Search",
        },

        // General
        noServices: "No services available.",
      },
      userRequests: {
        title: "Your Requests",
        subtitle: "Track and manage your service requests",
        noRequests: "There are no requests",
        noRequestsDesc: "You haven't submitted any requests yet.",
        confirmAccept: "Are you sure you want to accept this request?",
        status: {
          pending: "Pending",
          accepted: "Accepted",
          rejected: "Rejected",
        },
        fields: {
          firmName: "FIRM NAME",
          budget: "BUDGET",
          actualPrice: "ACTUAL PRICE",
          deadline: "DEADLINE",
          description: "DESCRIPTION",
          reason: "REASON",
        },
        buttons: {
          messages: "Messages",
          rateFirm: "Rate Firm",
          delete: "Delete",
          cancel: "Cancel",
        },
      },
      submitRequest: {
        title: "Submit Service Request",
        subtitle:
          "Connect with professional accounting firms for your business needs",

        trustIndicators: {
          secure: "Secure Process",
          fast: "Fast Response",
          quality: "Quality Service",
        },

        process: {
          title: "How it Works",
          step1: {
            title: "Fill Request Form",
            desc: "Provide your service requirements",
          },
          step2: {
            title: "Get Matched",
            desc: "We connect you with suitable firms",
          },
          step3: {
            title: "Start Working",
            desc: "Begin your project collaboration",
          },
        },

        support: {
          title: "Need Help?",
          description:
            "Our support team is here to assist you throughout the process",
          phone: "Phone Support",
          chat: "Live Chat",
        },
      },
      serviceRating: {
        title: "Rate Your Service Experience",
        subtitle: "Share your feedback to help us improve our services",
        loading: "Loading rating information...",

        // Service Details
        serviceDetails: "Service Details",
        serviceType: "Service Type",
        requestId: "Request ID",
        cost: "Cost",

        // Timeline
        timeline: "Timeline",
        issueDate: "Issue Date",
        completion: "Completion",
        status: "Status",
        completed: "Completed",

        // Rating Form
        rateExperience: "Rate Your Experience",
        categories: {
          serviceQuality: "Service Quality",
          communication: "Communication",
          timeliness: "Timeliness",
          valueForMoney: "Value For Money",
          serviceQualityShort: "Service",
          communicationShort: "Communication",
          timelinessShort: "Timeliness",
          valueShort: "Value",
        },

        comments: "Comments",
        commentsPlaceholder: "Share your experience with this service...",
        submitRating: "Submit Rating",
        processing: "Processing...",

        // Success & Messages
        thankYou:
          "Thank you for your feedback! Your rating has been submitted successfully.",

        // Previous Ratings
        previousRatings: "Previous Ratings",
        ratingsCount: "ratings",
        noStatistics: "No rating statistics available yet.",
        noRatings: "No ratings have been submitted yet.",
        anonymousUser: "Anonymous User",
      },
      payment: {
        title: "Secure Payment via Escrow",
        subtitle: "Premium Financial Services Package",

        service: {
          name: "Premium Financial Services",
          accountingService: "Accounting Service",
          request: "Request",
        },

        discount: {
          haveCode: "Have a discount code?",
          enterCode: "Please enter a discount code",
          enterCodePlaceholder: "Enter code",
          apply: "Apply",
          applied: "Discount of {{percentage}}% applied successfully!",
          invalid: "Invalid discount code",
          validationFailed: "Failed to validate coupon. Please try again.",
        },

        security: {
          title: "Secure Escrow Payment",
          description:
            "Your payment will be held safely in escrow until you approve the service delivery. This ensures both parties are protected throughout the transaction.",
          feature1: "Bank-level Security",
          feature2: "Buyer Protection",
          feature3: "Money Back Guarantee",
          feature4: "Dispute Resolution",
        },

        button: {
          paySecurely: "Pay",
          securely: "Securely",
          processing: "Processing...",
        },

        trust: {
          ssl: "SSL Secured",
          encrypted: "256-bit Encrypted",
          secure: "100% Secure",
        },

        errors: {
          fetchFailed: "Failed to fetch request details. Please try again.",
          invalidAmount: "Invalid payment amount",
          missingRequestId: "Missing request ID",
        },
      },
    },
  },
  ar: {
    translation: {
      // Header translations
      header: {
        search: {
          placeholder: "البحث عن المكاتب...",
        },
        auth: {
          signup: "تسجيل",
          login: "تسجيل دخول",
          logout: "تسجيل خروج",
        },
      },

      // Homepage translations - COMPLETE ARABIC
      homepage: {
        hero: {
          badge: "موثوق من قبل أكثر من 10,000 شركة",
          title: "تواصل مع محاسبين موثوقين",
          subtitle:
            "قم بإدارة أموالك بكل سهولة وكفاءة من خلال الربط بين الشركات ومكاتب المحاسبة.",
          buttons: {
            getSolutions: "احصل على حلول محاسبية",
            joinFirm: "انضم كمكتب محاسبي",
            dispContracts: "استعرض العقود المتاحة",
          },
        },
        features: {
          network: {
            title: "شبكة موثوقة",
            description: "تواصل مع محاسبين محترفين موثقين",
          },
          growth: {
            title: "حلول النمو",
            description: "اجعل عملك ينمو مع إرشاد مالي خبير",
          },
          matching: {
            title: "مطابقة ذكية",
            description: "مطابقة بالذكاء الاصطناعي مع المحاسب المناسب",
          },
        },
        cta: {
          title: "مستعد لتنمية مكتبك المحاسبي؟",
          description:
            "انضم إلى آلاف المحاسبين المحترفين الذين يساعدون الشركات على النجاح",
          button: "ابدأ رحلتك",
        },
        stats: {
          businessesServed: "شركة تم خدمتها",
          certifiedFirms: "مكتب معتمد",
          satisfactionRate: "معدل الرضا",
        },
      },

      // About Us translations - COMPLETE ARABIC
      aboutUs: {
        badge: "عن شركتنا",
        title: "تمكين بعضنا البعض",
        titleSuffix: "للنجاح",
        description:
          "كل مشروع قمنا به كان جهدًا تعاونيًا، حيث ترك كل شخص مشارك بصمته. معًا، لم نقم ببناء المباني فحسب، بل بنينا أيضًا روابط دائمة تحدد قصة نجاحنا.",
        stats: {
          experience: "سنة من الخبرة",
          projects: "مشروع ناجح",
          clients: "عميل سعيد",
        },
        cta: "اكتشف قصتنا",
        features: {
          innovation: {
            title: "مدفوع بالابتكار",
            description:
              "نحن نتبنى التقنيات والمنهجيات المتطورة لتقديم نتائج استثنائية.",
          },
          partnership: {
            title: "تركيز على الشراكة",
            description:
              "بناء علاقات دائمة مع عملائنا من خلال التواصل الشفاف والتعاون.",
          },
          results: {
            title: "موجه نحو النتائج",
            description:
              "كل قرار نتخذه مُوجه بنتائج قابلة للقياس ورضا العملاء.",
          },
        },
      },

      // Contact Us translations - COMPLETE ARABIC
      contactUs: {
        badge: "تواصل معنا",
        title: "اتصل بنا",
        subtitle:
          "نحب أن نسمع منك. أرسل لنا رسالة وسنرد عليك في أقرب وقت ممكن.",
        contactMethods: {
          office: {
            title: "زيارة المكتب",
            info: "شارع الرئيسي 123، المدينة، البلد",
          },
          phone: {
            title: "اتصل بنا",
            info: "+158 996 888",
          },
          email: {
            title: "راسلنا",
            info: "info@example.com",
          },
          fax: {
            title: "الفاكس",
            info: "+1-548-2588",
          },
        },
        businessHours: {
          title: "ساعات العمل",
          weekdays: "الاثنين - الجمعة",
          weekdaysTime: "9:00 صباحًا - 6:00 مساءً",
          saturday: "السبت",
          saturdayTime: "10:00 صباحًا - 4:00 مساءً",
          sunday: "الأحد",
          sundayTime: "مغلق",
        },
        form: {
          title: "أرسل لنا",
          titleHighlight: "رسالة",
          subtitle: "املأ النموذج أدناه وسنتواصل معك خلال 24 ساعة.",
          fields: {
            fullName: "الاسم الكامل",
            email: "عنوان البريد الإلكتروني",
            phone: "رقم الهاتف",
            message: "الرسالة",
            namePlaceholder: "أدخل اسمك الكامل",
            emailPlaceholder: "أدخل بريدك الإلكتروني",
            phonePlaceholder: "أدخل رقم هاتفك",
            messagePlaceholder: "أخبرنا عن مشروعك أو استفسارك...",
          },
          required: "*",
          buttons: {
            send: "إرسال الرسالة",
            sending: "جاري الإرسال...",
          },
        },
        whyChooseUs: {
          title: "لماذا",
          titleHighlight: "تختارنا؟",
          subtitle:
            "نحن ملتزمون بتقديم خدمة استثنائية وبناء علاقات دائمة مع عملائنا.",
          features: {
            fastResponse: {
              title: "استجابة سريعة",
              description:
                "نرد على جميع الاستفسارات خلال 24 ساعة، مما يضمن حصولك على الدعم الذي تحتاجه بسرعة.",
            },
            expertTeam: {
              title: "فريق خبير",
              description:
                "محترفونا ذوو الخبرة مكرسون لتقديم حلول عالية الجودة مخصصة لاحتياجاتك.",
            },
            secure: {
              title: "آمن وموثوق",
              description:
                "بياناتك وخصوصيتك هما أولويتانا القصوى. نحافظ على أعلى معايير الأمان.",
            },
          },
        },
      },

      // FAQ translations - COMPLETE ARABIC
      faq: {
        title: "الأسئلة الشائعة",
        subtitle: "اعثر على إجابات للأسئلة الشائعة حول منصتنا وخدماتنا",
        search: {
          placeholder: "البحث في الأسئلة الشائعة...",
          noResults: "لم يتم العثور على أسئلة شائعة",
          noResultsDescription: "حاول تعديل مصطلحات البحث أو فلتر الفئة",
          resultsCount: "عرض {{count}} نتيجة",
          resultsCount_plural: "عرض {{count}} نتائج",
        },
        categories: {
          all: "جميع الفئات",
          matching: "المطابقة",
          services: "الخدمات",
          pricing: "التسعير",
          verification: "التحقق",
          support: "الدعم",
          security: "الأمان",
        },
        cta: {
          title: "لا تزال لديك أسئلة؟",
          description:
            "فريق الدعم لدينا هنا لمساعدتك في الحصول على الإجابات التي تحتاجها",
          button: "اتصل بالدعم",
        },
        loading: "جاري تحميل الأسئلة الشائعة...",
      },

      // Get In Touch translations - COMPLETE ARABIC
      getInTouch: {
        badge: "لنتواصل",
        title: "تواصل معنا",
        subtitle:
          "مستعد لتحويل إدارتك المالية؟ انضم إلى شبكتنا من المحاسبين المحترفين الموثوقين أو اعثر على المحاسب المثالي لعملك.",
        tabs: {
          subscribe: "اشتراك سريع",
          message: "إرسال رسالة",
        },
        forms: {
          subscribe: {
            title: "انضم إلى شبكة شركائنا",
            description:
              "احصل على التحديثات حول الفرص الجديدة وانمِ ممارستك المحاسبية",
            emailPlaceholder: "أدخل عنوان بريدك الإلكتروني",
            subscribe: "اشترك",
            subscribing: "جاري الاشتراك...",
            subscribed: "تم الاشتراك!",
          },
          contact: {
            title: "أرسل لنا رسالة",
            description:
              "لديك أسئلة؟ نحب أن نسمع منك. أرسل لنا رسالة وسنرد عليك في أقرب وقت ممكن.",
            namePlaceholder: "اسمك",
            emailPlaceholder: "بريدك الإلكتروني",
            messagePlaceholder: "رسالتك...",
            send: "إرسال الرسالة",
            sending: "جاري الإرسال...",
            sent: "تم إرسال الرسالة!",
          },
        },
        contactInfo: {
          title: "طرق أخرى للتواصل معنا",
        },
        contact: {
          phone: "الهاتف",
          phoneHours: "الاثنين-الجمعة 9ص-6م",
          email: "البريد الإلكتروني",
          emailResponse: "نرد خلال 24 ساعة",
          office: "المكتب",
          location: "الرياض، المملكة العربية السعودية",
          visitNote: "زيارة بموعد مسبق",
        },
        stats: {
          responseTime: "وقت الاستجابة",
          partnerFirms: "شركة شريكة",
          happyClients: "عميل سعيد",
        },
        messages: {
          subscribeSuccess: "تم الاشتراك بنجاح في تحديثاتنا!",
          messageSuccess: "تم إرسال الرسالة بنجاح! سنتواصل معك قريباً.",
          error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
        },
      },

      // Update Profile translations - COMPLETE ARABIC
      updateProfile: {
        title: "تحديث الملف الشخصي",
        subtitle: "احتفظ بمعلومات شركتك محدثة",
        loading: "جاري تحميل بيانات الملف الشخصي...",

        sections: {
          profilePicture: "صورة الملف الشخصي",
          basicInformation: "المعلومات الأساسية",
          securitySettings: "إعدادات الأمان",
        },

        fields: {
          firmName: {
            label: "اسم الشركة",
            placeholder: "أدخل اسم شركتك",
          },
          email: {
            label: "عنوان البريد الإلكتروني",
            placeholder: "أدخل عنوان بريدك الإلكتروني",
          },
          description: {
            label: "الوصف",
            placeholder: "أخبرنا عن شركتك وخدماتك...",
          },
          currentPassword: {
            label: "كلمة المرور الحالية",
            placeholder: "أدخل كلمة المرور الحالية",
          },
          newPassword: {
            label: "كلمة المرور الجديدة",
            placeholder: "أدخل كلمة المرور الجديدة",
          },
        },

        profilePicture: {
          upload: "انقر لتحميل الصورة",
          formats: "PNG, JPG, JPEG حتى 10 ميجابايت",
          previewAlt: "معاينة صورة الملف الشخصي",
        },

        buttons: {
          update: "تحديث الملف الشخصي",
          updating: "جاري التحديث...",
        },

        messages: {
          updateSuccess: "تم تحديث الملف الشخصي بنجاح!",
        },

        errors: {
          title: "خطأ في تحميل الملف الشخصي",
          loadingFailed:
            "فشل في تحميل بيانات الملف الشخصي. يرجى المحاولة مرة أخرى.",
          updateFailed: "فشل في تحديث الملف الشخصي. يرجى المحاولة مرة أخرى.",
          generalError: "حدث خطأ. يرجى المحاولة مرة أخرى لاحقاً.",
        },
      },

      // Admin Page translations - COMPLETE ARABIC
      adminPage: {
        title: "لوحة تحكم المدير",
        subtitle: "إدارة والإشراف على عمليات المنصة",
        selectMenuItem: "يرجى اختيار عنصر من القائمة",
        welcome: "مرحباً بك في لوحة تحكم المدير",
        overview: "مراقبة المقاييس الرئيسية وإدارة مكونات المنصة",

        // Menu Items
        menu: {
          objectionTickets: "تذاكر الاعتراضات",
          accountingFirms: "مكاتب المحاسبة",
          clientList: "قائمة العملاء",
          analytics: "التحليلات",
          settings: "الإعدادات",
          support: "الدعم",
        },

        // Sidebar
        sidebar: {
          adminTitle: "مدير النظام",
          collapse: "طي الشريط الجانبي",
          expand: "توسيع الشريط الجانبي",
          logout: "تسجيل الخروج",
        },

        // Stats
        stats: {
          totalTickets: "إجمالي التذاكر",
          pendingReview: "في انتظار المراجعة",
          activeFirms: "الشركات النشطة",
          totalClients: "إجمالي العملاء",
          resolvedToday: "تم حلها اليوم",
          responseTime: "متوسط وقت الاستجابة",
        },
      },

      // Tickets Page translations - COMPLETE ARABIC
      tickets: {
        dashboard: "لوحة تحكم التذاكر",
        current: "التذاكر الحالية",
        overview:
          "نظرة عامة على المشاكل المبلغ عنها والتذاكر المتعلقة بالخدمات",
        loading: "جاري تحميل التذاكر...",
        noTicketsFound: "لم يتم العثور على تذاكر",
        fetchError: "فشل في جلب التذاكر",
        fetchDetailError: "فشل في جلب تفاصيل التذكرة",
        notFound: "لم يتم العثور على التذكرة",
        updateStatusError: "فشل في تحديث حالة التذكرة",
        statusUpdateSuccess: "تم تحديث حالة التذكرة بنجاح!",

        // Ticket Details
        ticketId: "رقم التذكرة",
        submitted: "تم الإرسال",
        from: "من",
        to: "إلى",
        service: "الخدمة",
        budget: "الميزانية",
        attachment: "مرفق",
        attachmentPlural: "ات",
        attachments: "المرفقات",
        resolution: "الحل",
        noResolution: "لا يوجد حل بعد",
        noDescription: "لم يتم تقديم وصف",
        originalRequest: "وصف الطلب الأصلي",
        issueDescription: "وصف المشكلة",
        details: "تفاصيل التذكرة",
        client: "العميل",
      },

      // Accounting Firms translations - COMPLETE ARABIC
      accountingFirms: {
        title: "مكاتب المحاسبة",
        overview: "إدارة ومراجعة تسجيلات والتحقق من مكاتب المحاسبة",
        noFirmsFound: "لم يتم العثور على مكاتب محاسبة",
        fetchError: "فشل في جلب مكاتب المحاسبة",
        noDetailsFound: "لم يتم العثور على تفاصيل الشركة",
        detailsError: "غير قادر على تحميل تفاصيل الشركة",

        // Firm Details
        firmSize: "حجم الفريق",
        industry: "الصناعة",
        specialization: "التخصص",
        certifications: "الشهادات",
        noCertifications: "لا توجد شهادات متاحة",
        description: "الوصف",
        noDescription: "لا يوجد وصف متاح",
        services: "الخدمات",
        noServices: "لا توجد خدمات مدرجة",
        regLabel: "السجل التجاري",
        registered: "مسجل",
        lastUpdated: "آخر تحديث",

        // Status
        verified: "موثق",
        pending: "في انتظار المراجعة",
        rejected: "مرفوض",
      },

      // Client Management translations - COMPLETE ARABIC
      clients: {
        dashboard: "لوحة تحكم العملاء",
        management: "إدارة العملاء",
        overview: "إدارة ومراجعة حسابات ومعلومات العملاء",
        loading: "جاري تحميل العملاء...",
        noClientsFound: "لم يتم العثور على عملاء",
        fetchError: "فشل في جلب العملاء",

        // Client Details
        clientSince: "عميل منذ",
        phoneNumber: "رقم الهاتف",
        transactions: "المعاملات",
        transactionsCount: "إجمالي",
        accountingFirm: "مكتب المحاسبة",

        // Delete Confirmation
        deleteConfirmTitle: "حذف العميل",
        deleteConfirmMessage:
          "هل أنت متأكد من أنك تريد حذف هذا العميل؟ لا يمكن التراجع عن هذا الإجراء.",
        deleteReason: "سبب الحذف",
        selectReason: "اختر سبباً",
        additionalNotes: "ملاحظات إضافية",
        deleteSuccess: "تم حذف العميل بنجاح",
        deleteError: "فشل في حذف العميل",
      },

      // Reasons for actions - COMPLETE ARABIC
      reasons: {
        accountInactive: "الحساب غير نشط",
        violationOfTerms: "انتهاك الشروط",
        userRequested: "طلب المستخدم",
        fraudulentActivity: "نشاط احتيالي",
        duplicateAccount: "حساب مكرر",
        other: "أخرى",
      },

      // Status translations - COMPLETE ARABIC
      status: {
        pending: "في الانتظار",
        "under-review": "قيد المراجعة",
        resolved: "تم الحل",
        verified: "موثق",
        rejected: "مرفوض",
        active: "نشط",
        inactive: "غير نشط",
      },

      // Filter translations - COMPLETE ARABIC
      filter: {
        all: "الكل",
        pending: "في الانتظار",
        verified: "موثق",
        rejected: "مرفوض",
        active: "نشط",
        resolved: "تم الحل",
      },

      // Actions translations - COMPLETE ARABIC
      actions: {
        view: "عرض",
        edit: "تعديل",
        delete: "حذف",
        cancel: "إلغاء",
        save: "حفظ",
        submit: "إرسال",
        confirm: "تأكيد",
        close: "إغلاق",
        back: "رجوع",
        next: "التالي",
        previous: "السابق",
        search: "بحث",
        filter: "تصفية",
        export: "تصدير",
        import: "استيراد",
        refresh: "تحديث",
        details: "التفاصيل",
        verify: "التحقق",
        reject: "رفض",
        approve: "موافقة",
        respond: "الرد",
        viewDetails: "عرض التفاصيل",
        backToList: "العودة للقائمة",
        backToTickets: "العودة للتذاكر",
        deleting: "جاري الحذف...",
        updating: "جاري التحديث...",
        loading: "جاري التحميل...",
      },

      // Search translations - COMPLETE ARABIC
      search: {
        placeholder: "بحث...",
        button: "بحث",
        noResults: "لم يتم العثور على نتائج",
        searchFor: "البحث عن",
      },

      // Dashboard translations - COMPLETE ARABIC
      dashboard: {
        adminDashboard: "لوحة تحكم المدير",
        overview: "نظرة عامة",
        quickStats: "إحصائيات سريعة",
        recentActivity: "النشاط الأخير",
        systemHealth: "صحة النظام",
      },

      // Chat Page translations - COMPLETE ARABIC
      chatPage: {
        title: "الرسائل",
        directChat: "دردشة مباشرة",
        search: "البحث في المحادثات...",
        firms: "الشركات",
        clients: "العملاء",
        requests: "الطلبات",
        noMessages: "لا توجد رسائل حتى الآن",
        loadingUser: "جاري تحميل بيانات المستخدم...",
        typeMessage: "اكتب رسالة...",
        upload: "رفع ملف",
        send: "إرسال",
        pay: "ادفع الآن",
        finalDeliverable: "التسليم النهائي",
        uploadFinalDeliverable: "رفع التسليم النهائي",
        finalDeliverablePreview: "معاينة التسليم النهائي:",
        showFinalFile: "عرض الملف النهائي",
        viewFile: "عرض الملف",
        cancel: "إلغاء",
        paymentError: "فشل في معالجة الدفع. يرجى المحاولة مرة أخرى.",
        conversationError: "معرف المحادثة مفقود. يرجى اختيار محادثة.",
        requestDetailsError: "تفاصيل الطلب غير موجودة أو الميزانية مفقودة.",
        fetchError: "فشل في جلب تفاصيل الطلب. يرجى المحاولة مرة أخرى.",
        uploadSuccess: "تم رفع الملف بنجاح",
        uploadError: "فشل في رفع الملف. يرجى المحاولة مرة أخرى.",
        home: "الرئيسية",
        messages: "الرسائل",
        more: "المزيد من الخيارات",
        online: "متصل",
        offline: "غير متصل",
        lastSeen: "آخر ظهور",
        now: "الآن",
        today: "اليوم",
        yesterday: "أمس",
      },

      // Firm Profile translations - COMPLETE ARABIC
      firmProfile: {
        loading: "جاري تحميل ملف الشركة...",
        errorLoading: "خطأ في تحميل الملف الشخصي",
        firmNotFound: "لم يتم العثور على الشركة",
        firmNotFoundMessage: "لا يمكن العثور على ملف الشركة المطلوب.",
        tryAgain: "حاول مرة أخرى",
        browseFirms: "تصفح الشركات",

        // Hero section
        hero: {
          rating: "التقييم",
          clients: "العملاء",
          certified: "معتمد",
          location: "الرياض، المملكة العربية السعودية",
          startConversation: "بدء محادثة",
          scheduleMeeting: "جدولة اجتماع",
          chat: "دردشة",
          editProfile: "تعديل الملف الشخصي",
          requests: "الطلبات",
          yearsExperience: "سنوات من الخبرة",
          successfulProjects: "مشاريع ناجحة",
          happyClients: "عملاء سعداء",
          established: "تأسست 2015",
          teamMembers: "أعضاء الفريق",
          support: "دعم 24/7",
        },

        // Profile sections
        sections: {
          aboutOurFirm: "عن شركتنا",
          aboutFirm: "عن {{firmName}}",
          quickActions: "إجراءات سريعة",
          viewPortfolio: "عرض المحفظة",
          scheduleConsultation: "جدولة استشارة",
          downloadBrochure: "تحميل الكتيب",
          contactInformation: "معلومات الاتصال",
          quickStats: "إحصائيات سريعة",
          whyChooseUs: "لماذا تختارنا",
          readyToGetStarted: "مستعد للبدء؟",
          readyToGetStartedText:
            "دعنا نناقش كيف يمكننا مساعدتك في تبسيط عمليات المحاسبة والمالية الخاصة بك",
          startConsultation: "بدء الاستشارة",
        },

        // Contact info
        contact: {
          phone: "+966 11 123 4567",
          email: "contact@{{firmName}}.com",
          hours: "الأحد-الخميس: 8ص-6م",
        },

        // Stats
        stats: {
          yearsExperience: "8+",
          yearsExperienceLabel: "سنوات خبرة",
          clients: "200+",
          clientsLabel: "عملاء سعداء",
          teamMembers: "15",
          teamMembersLabel: "أعضاء الفريق",
          support: "24/7",
          supportLabel: "دعم",
        },

        // Key features
        features: {
          expertise: {
            title: "الخبرة",
            description: "خدمات محاسبية واستشارات مالية شاملة",
          },
          technology: {
            title: "التكنولوجيا",
            description: "أحدث برامج المحاسبة والحلول الرقمية",
          },
          support: {
            title: "الدعم",
            description: "دعم العملاء والخدمات الاستشارية على مدار الساعة",
          },
          compliance: {
            title: "الامتثال",
            description: "امتثال تنظيمي كامل ودعم التدقيق",
          },
          trustedExpertise: {
            title: "خبرة موثوقة",
            description:
              "محترفون معتمدون مع سنوات من الخبرة في المحاسبة والاستشارات المالية",
          },
          fastResponse: {
            title: "استجابة سريعة",
            description: "أوقات استجابة سريعة وتواصل فعال لجميع احتياجات عملك",
          },
          personalizedService: {
            title: "خدمة شخصية",
            description: "حلول مخصصة تناسب متطلبات وأهداف عملك المحددة",
          },
          qualityAssured: {
            title: "جودة مضمونة",
            description: "فحوصات جودة صارمة والامتثال لمعايير ولوائح الصناعة",
          },
        },
      },

      // Footer translations - COMPLETE ARABIC
      footer: {
        brand: {
          description:
            "ربط الشركات بالمحاسبين المحترفين الموثوقين. قم بتبسيط إدارتك المالية مع منصتنا الشاملة.",
        },
        sections: {
          platform: {
            title: "المنصة",
            links: {
              findAccountants: "ابحث عن محاسبين",
              joinFirm: "انضم كمكتب",
              howItWorks: "كيف تعمل",
              pricing: "التسعير",
              successStories: "قصص النجاح",
            },
          },
          services: {
            title: "الخدمات",
            links: {
              bookkeeping: "مسك الدفاتر",
              taxPreparation: "إعداد الضرائب",
              financialPlanning: "التخطيط المالي",
              auditServices: "خدمات التدقيق",
              businessConsulting: "الاستشارات التجارية",
            },
          },
          support: {
            title: "الدعم",
            links: {
              helpCenter: "مركز المساعدة",
              contactUs: "اتصل بنا",
              faq: "الأسئلة الشائعة",
              liveChat: "دردشة مباشرة",
              documentation: "التوثيق",
            },
          },
          legal: {
            title: "قانوني",
            links: {
              privacy: "سياسة الخصوصية",
              terms: "شروط الخدمة",
              cookies: "سياسة ملفات تعريف الارتباط",
              gdpr: "اللائحة العامة لحماية البيانات",
              compliance: "الامتثال",
            },
          },
        },
        newsletter: {
          title: "ابق على اطلاع",
          description:
            "احصل على آخر التحديثات حول الميزات الجديدة وفرص الشراكة ورؤى الصناعة.",
          placeholder: "أدخل بريدك الإلكتروني",
          subscribe: "اشترك",
          subscribed: "تم الاشتراك",
        },
        achievements: {
          secure: {
            title: "منصة آمنة",
            subtitle: "أمان على مستوى البنوك",
          },
          certified: {
            title: "شركاء معتمدون",
            subtitle: "محترفون موثقون",
          },
          users: {
            title: "أكثر من 10 آلاف مستخدم",
            subtitle: "مجتمع متنامي",
          },
        },
        bottom: {
          copyright: "© 2025 منصة المحاسبة.",
          madeWith: "صُنع بـ",
          location: "في المملكة العربية السعودية",
          links: {
            privacy: "الخصوصية",
            terms: "الشروط",
            cookies: "ملفات تعريف الارتباط",
          },
        },
      },
      services: {
        // Add Service
        addServiceButton: "إضافة خدمة",
        addService: {
          title: "إضافة خدمة جديدة",
          subtitle: "إنشاء عرض خدمة جديد للعملاء",
          success: "تمت إضافة الخدمة بنجاح!",
          error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
          generalError: "حدث خطأ أثناء إضافة الخدمة.",
          emptyData: "لا يمكنك إرسال بيانات فارغة.",
        },

        // Edit Service
        editService: {
          title: "تعديل الخدمة",
          subtitle: "تحديث معلومات الخدمة",
        },
        form: {
          serviceName: "اسم الخدمة",
          serviceNamePlaceholder: "أدخل اسم الخدمة",
          description: "الوصف",
          descriptionPlaceholder: "اوصف خدمتك...",
          price: "السعر",
          pricePlaceholder: "أدخل السعر",
          image: "صورة الخدمة",
          uploadButton: "رفع صورة الخدمة",
          dragText: "أو اسحب الصورة هنا",
          supportedFormats: "PNG, JPG, SVG",
          addButton: "إضافة خدمة",
          editButton: "تحديث الخدمة",
        },

        // Card actions
        card: {
          unknownProduct: "منتج غير معروف",
          edit: "تعديل",
          delete: "حذف",
          requestService: "طلب الخدمة",
        },

        // Search
        search: {
          placeholder: "البحث عن خدمة",
          button: "بحث",
        },

        // General
        noServices: "لا توجد خدمات متاحة.",
      },
      userRequests: {
        title: "طلباتك",
        subtitle: "تتبع وإدارة طلبات الخدمة الخاصة بك",
        noRequests: "لا توجد طلبات",
        noRequestsDesc: "لم تقم بتقديم أي طلبات بعد.",
        confirmAccept: "هل أنت متأكد من أنك تريد قبول هذا الطلب؟",
        status: {
          pending: "قيد الانتظار",
          accepted: "مقبول",
          rejected: "مرفوض",
        },
        fields: {
          firmName: "اسم الشركة",
          budget: "الميزانية",
          actualPrice: "السعر الفعلي",
          deadline: "الموعد النهائي",
          description: "الوصف",
          reason: "السبب",
        },
        buttons: {
          messages: "الرسائل",
          rateFirm: "تقييم الشركة",
          delete: "حذف",
          cancel: "إلغاء",
        },
      },
      submitRequest: {
        title: "تقديم طلب خدمة",
        subtitle: "تواصل مع مكاتب المحاسبة المحترفة لاحتياجات عملك",

        trustIndicators: {
          secure: "عملية آمنة",
          fast: "استجابة سريعة",
          quality: "خدمة عالية الجودة",
        },

        process: {
          title: "كيف يعمل النظام",
          step1: {
            title: "املأ نموذج الطلب",
            desc: "قدم متطلبات الخدمة الخاصة بك",
          },
          step2: {
            title: "احصل على مطابقة",
            desc: "نربطك بالمكاتب المناسبة",
          },
          step3: {
            title: "ابدأ العمل",
            desc: "ابدأ تعاون مشروعك",
          },
        },

        support: {
          title: "تحتاج مساعدة؟",
          description: "فريق الدعم لدينا هنا لمساعدتك طوال العملية",
          phone: "دعم هاتفي",
          chat: "دردشة مباشرة",
        },
      },
      serviceRating: {
        title: "قيم تجربة الخدمة الخاصة بك",
        subtitle: "شارك ملاحظاتك لمساعدتنا في تحسين خدماتنا",
        loading: "جاري تحميل معلومات التقييم...",

        // Service Details
        serviceDetails: "تفاصيل الخدمة",
        serviceType: "نوع الخدمة",
        requestId: "رقم الطلب",
        cost: "التكلفة",

        // Timeline
        timeline: "الجدول الزمني",
        issueDate: "تاريخ الإصدار",
        completion: "تاريخ الإنجاز",
        status: "الحالة",
        completed: "مكتمل",

        // Rating Form
        rateExperience: "قيم تجربتك",
        categories: {
          serviceQuality: "جودة الخدمة",
          communication: "التواصل",
          timeliness: "الالتزام بالوقت",
          valueForMoney: "القيمة مقابل المال",
          serviceQualityShort: "الخدمة",
          communicationShort: "التواصل",
          timelinessShort: "الوقت",
          valueShort: "القيمة",
        },

        comments: "التعليقات",
        commentsPlaceholder: "شارك تجربتك مع هذه الخدمة...",
        submitRating: "إرسال التقييم",
        processing: "جاري المعالجة...",

        // Success & Messages
        thankYou: "شكراً لك على ملاحظاتك! تم إرسال تقييمك بنجاح.",

        // Previous Ratings
        previousRatings: "التقييمات السابقة",
        ratingsCount: "تقييم",
        noStatistics: "لا توجد إحصائيات تقييم متاحة بعد.",
        noRatings: "لم يتم تقديم أي تقييمات بعد.",
        anonymousUser: "مستخدم مجهول",
      },
      payment: {
        title: "دفع آمن عبر الضمان",
        subtitle: "حزمة الخدمات المالية المتميزة",

        service: {
          name: "الخدمات المالية المتميزة",
          accountingService: "خدمة محاسبية",
          request: "طلب",
        },

        discount: {
          haveCode: "لديك كود خصم؟",
          enterCode: "يرجى إدخال كود الخصم",
          enterCodePlaceholder: "أدخل الكود",
          apply: "تطبيق",
          applied: "تم تطبيق خصم {{percentage}}% بنجاح!",
          invalid: "كود خصم غير صالح",
          validationFailed: "فشل في التحقق من الكوبون. يرجى المحاولة مرة أخرى.",
        },

        security: {
          title: "دفع آمن بالضمان",
          description:
            "سيتم الاحتفاظ بدفعتك بأمان في الضمان حتى تقوم بالموافقة على تسليم الخدمة. هذا يضمن حماية كلا الطرفين خلال المعاملة.",
          feature1: "أمان على مستوى البنوك",
          feature2: "حماية المشتري",
          feature3: "ضمان استرداد الأموال",
          feature4: "حل النزاعات",
        },

        button: {
          paySecurely: "ادفع",
          securely: "بأمان",
          processing: "جاري المعالجة...",
        },

        trust: {
          ssl: "محمي بـ SSL",
          encrypted: "مشفر 256-بت",
          secure: "آمن 100%",
        },

        errors: {
          fetchFailed: "فشل في جلب تفاصيل الطلب. يرجى المحاولة مرة أخرى.",
          invalidAmount: "مبلغ دفع غير صالح",
          missingRequestId: "رقم الطلب مفقود",
        },
      },
    },
  },
};

// Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    debug: false,

    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },

    // Additional options for better performance and compatibility
    keySeparator: ".",
    nsSeparator: false,
    returnEmptyString: false,

    // React specific options
    react: {
      useSuspense: false,
    },
  })
  .catch((error) => {
    console.error("i18n initialization failed:", error);
  });

export default i18n;
