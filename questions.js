window.QUESTIONS = [
  {
    "id": "c1-01",
    "chapter": 1,
    "topic": "Utility computing",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "How does utility computing charge for computing resources?",
    "options": [
      "By actual consumption",
      "By a fixed lifetime license",
      "Only through hardware ownership",
      "By the number of employees"
    ],
    "answer": 0,
    "why": "The lecture describes utility computing as on-demand provisioning billed according to actual consumption rather than a flat rate.",
    "page": 11,
    "sourceType": "course"
  },
  {
    "id": "c1-04",
    "chapter": 1,
    "topic": "Deployment models",
    "difficulty": "easy",
    "style": "scenario",
    "prompt": "An organization wants cloud infrastructure operated solely for its own use. Which deployment model fits that requirement?",
    "options": [
      "Private cloud",
      "Public cloud",
      "Community cloud",
      "Multi-tenant public cloud"
    ],
    "answer": 0,
    "why": "The lecture defines a private cloud as infrastructure operated solely for an organization and describes it as single-tenant.",
    "page": 42,
    "sourceType": "course"
  },
  {
    "id": "c1-07",
    "chapter": 1,
    "topic": "Service models",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "In IaaS, which area does the user retain control over according to the lecture?",
    "options": [
      "Operating systems, storage, and deployed applications",
      "The provider's physical data-center infrastructure",
      "All underlying cloud networking and servers",
      "The provider's entire virtualization layer"
    ],
    "answer": 0,
    "why": "IaaS users do not manage the underlying cloud infrastructure, but they can control operating systems, storage, deployed applications, and possibly limited networking components.",
    "page": 53,
    "sourceType": "course"
  },
  {
    "id": "c1-11",
    "chapter": 1,
    "topic": "SLA basics",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does a cloud service SLA establish between the provider and client?",
    "options": [
      "Expected service levels, performance metrics, and responsibilities",
      "Ownership of the provider's data centers",
      "A guarantee that outages can never occur",
      "The client's application source code"
    ],
    "answer": 0,
    "why": "The lecture defines an SLA as an agreement outlining expected service level, performance metrics, and responsibilities of both parties.",
    "page": 66,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-e-01",
    "chapter": 1,
    "topic": "Personal computing",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which statement accurately describes Personal computing, as presented in the lecture?",
    "options": [
      "Private-cloud benefits include greater resource control, customization for business needs, and stronger visibility and access control for sensitive workloads.",
      "The lecture says cloud privacy concerns are affected by sensitive information in data centers, provider practices, data-center locations, and cultural differences.",
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits."
    ],
    "answer": 2,
    "why": "The lecture contrasts personal computing's local installation and high up-front cost with cloud provisioning.",
    "optionWhy": [
      "This describes Private-cloud benefits (Chapter 1, PDF page 47), rather than Personal computing.",
      "This describes Cloud privacy concerns (Chapter 1, PDF page 64), rather than Personal computing.",
      "The lecture contrasts personal computing's local installation and high up-front cost with cloud provisioning.",
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Personal computing."
    ],
    "page": 7,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-e-04",
    "chapter": 1,
    "topic": "Green computing",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which statement accurately describes Green computing, as presented in the lecture?",
    "options": [
      "A private cloud is dedicated to one organization and may be hosted on-premises, in a rented off-site data center, or on a provider's infrastructure.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles.",
      "Public-cloud benefits include rapid scalability, avoiding investment in on-premises infrastructure, pay-for-use savings, and quick setup of resources.",
      "Cloud data may be stored closer to where it is used, while appearing to users to be stored in a location-independent manner."
    ],
    "answer": 1,
    "why": "The lecture defines green computing through lower energy use, carbon emissions, and e-waste across a product lifecycle.",
    "optionWhy": [
      "This describes Private-cloud hosting (Chapter 1, PDF page 46), rather than Green computing.",
      "The lecture defines green computing through lower energy use, carbon emissions, and e-waste across a product lifecycle.",
      "This describes Public-cloud benefits (Chapter 1, PDF page 45), rather than Green computing.",
      "This describes Location-independent cloud storage (Chapter 1, PDF page 32), rather than Green computing."
    ],
    "page": 13,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-e-05",
    "chapter": 1,
    "topic": "Parallel computing",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "A research team splits a large computation into smaller tasks that run concurrently. Which statement about Parallel computing best applies the lecture's explanation?",
    "options": [
      "Web-based email, streaming movies, editing documents, and storing pictures are examples of cloud services used in daily routines.",
      "Cloud data may be stored closer to where it is used, while appearing to users to be stored in a location-independent manner.",
      "When applications share a system, their peak resource demands may not be synchronized, so multiplexing can increase resource utilization.",
      "Parallel computing performs many calculations simultaneously by dividing large problems into smaller ones that can be solved concurrently."
    ],
    "answer": 3,
    "why": "The notes describe splitting large problems into smaller pieces and solving them at the same time.",
    "optionWhy": [
      "This describes Everyday cloud services (Chapter 1, PDF page 26), rather than Parallel computing.",
      "This describes Location-independent cloud storage (Chapter 1, PDF page 32), rather than Parallel computing.",
      "This describes Cloud resource multiplexing (Chapter 1, PDF page 59), rather than Parallel computing.",
      "The notes describe splitting large problems into smaller pieces and solving them at the same time."
    ],
    "page": 16,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-e-07",
    "chapter": 1,
    "topic": "Everyday cloud services",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which statement accurately describes Everyday cloud services, as presented in the lecture?",
    "options": [
      "Hybrid-cloud architecture can provide flexible compute, network, and storage resources for data gathered from edge and IoT settings.",
      "Web-based email, streaming movies, editing documents, and storing pictures are examples of cloud services used in daily routines.",
      "A private cloud is dedicated to one organization and may be hosted on-premises, in a rented off-site data center, or on a provider's infrastructure.",
      "Public-cloud benefits include rapid scalability, avoiding investment in on-premises infrastructure, pay-for-use savings, and quick setup of resources."
    ],
    "answer": 1,
    "why": "The lecture gives web email, online movies, document editing, and picture storage as everyday cloud examples.",
    "optionWhy": [
      "This describes Hybrid cloud for edge and IoT (Chapter 1, PDF page 50), rather than Everyday cloud services.",
      "The lecture gives web email, online movies, document editing, and picture storage as everyday cloud examples.",
      "This describes Private-cloud hosting (Chapter 1, PDF page 46), rather than Everyday cloud services.",
      "This describes Public-cloud benefits (Chapter 1, PDF page 45), rather than Everyday cloud services."
    ],
    "page": 26,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-e-08",
    "chapter": 1,
    "topic": "Data center",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "A provider organizes networked computers and storage to process and distribute large amounts of data. Which statement about Data center best applies the lecture's explanation?",
    "options": [
      "Hybrid-cloud architecture can provide flexible compute, network, and storage resources for data gathered from edge and IoT settings.",
      "Cloud computing offers on-demand, scalable and elastic compute and storage services; resources can be metered and users charged for what they use.",
      "A data center is made up of networked computers and storage that vendors use to organize, process, store, and disseminate large amounts of data.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles."
    ],
    "answer": 2,
    "why": "The notes describe a data center as networked computers and storage used to handle large amounts of data.",
    "optionWhy": [
      "This describes Hybrid cloud for edge and IoT (Chapter 1, PDF page 50), rather than Data center.",
      "This describes Shared and metered cloud resources (Chapter 1, PDF page 30), rather than Data center.",
      "The notes describe a data center as networked computers and storage used to handle large amounts of data.",
      "This describes Green computing (Chapter 1, PDF page 13), rather than Data center."
    ],
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-e-09",
    "chapter": 1,
    "topic": "Shared and metered cloud resources",
    "difficulty": "easy",
    "style": "scenario",
    "prompt": "Scenario: An organization wants resources that can be provisioned on demand, measured, and charged by use. Which option is the course-supported explanation of Shared and metered cloud resources?",
    "options": [
      "The lecture describes microservices as an application made of loosely coupled, independently deployable smaller components; it says cloud-native applications are deployed in containers and orchestration tools schedule deployment.",
      "Cloud computing offers on-demand, scalable and elastic compute and storage services; resources can be metered and users charged for what they use.",
      "Cloud computing provides ubiquitous access to shared pools of configurable resources and higher-level services that can be rapidly provisioned with minimal management effort, often over the Internet.",
      "The lecture says cloud privacy concerns are affected by sensitive information in data centers, provider practices, data-center locations, and cultural differences."
    ],
    "answer": 1,
    "why": "The lecture connects on-demand services and scalability/elasticity with metering and charging for used resources.",
    "optionWhy": [
      "This describes Microservices in the hybrid-cloud lecture (Chapter 1, PDF page 49), rather than Shared and metered cloud resources.",
      "The lecture connects on-demand services and scalability/elasticity with metering and charging for used resources.",
      "This describes Cloud computing definition (Chapter 1, PDF page 24), rather than Shared and metered cloud resources.",
      "This describes Cloud privacy concerns (Chapter 1, PDF page 64), rather than Shared and metered cloud resources."
    ],
    "page": 30,
    "sourceType": "course"
  },
  {
    "id": "c1-02",
    "chapter": 1,
    "topic": "Cloud characteristics",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "A campus service sees a sustained rise in users. Its team adds servers to maintain performance. Which cloud characteristic does this decision demonstrate?",
    "options": [
      "Scalability",
      "Vendor lock-in",
      "Data dispersion",
      "Service availability"
    ],
    "answer": 0,
    "why": "Scalability is a system's capacity to handle growing work or users by adding resources without compromising performance.",
    "page": 31,
    "sourceType": "course"
  },
  {
    "id": "c1-08",
    "chapter": 1,
    "topic": "Service models",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A developer deploys an application using provider-supported programming languages and tools, without managing servers or the operating system. Which service model is this?",
    "options": [
      "PaaS",
      "IaaS",
      "SaaS",
      "Private cloud"
    ],
    "answer": 0,
    "why": "PaaS lets a user deploy applications with languages and tools supported by the provider; the provider manages the underlying network, servers, operating systems, and storage.",
    "page": 54,
    "sourceType": "course"
  },
  {
    "id": "c1-09",
    "chapter": 1,
    "topic": "Advantages",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Why can sharing a system among applications improve resource utilization, as described in the lecture?",
    "options": [
      "Their peak resource demands may occur at different times",
      "Every application uses identical resources continuously",
      "Sharing eliminates the need to measure usage",
      "Sharing prevents workloads from changing"
    ],
    "answer": 0,
    "why": "The lecture notes that peak demands for multiple applications are not synchronized, so multiplexing shared resources can raise utilization.",
    "page": 59,
    "sourceType": "course"
  },
  {
    "id": "c1-10",
    "chapter": 1,
    "topic": "Challenges",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "The lecture uses which term for difficulty moving from one cloud provider to another?",
    "options": [
      "Vendor lock-in",
      "Elasticity",
      "Resource pooling",
      "Service availability"
    ],
    "answer": 0,
    "why": "The lecture identifies provider differences and migration difficulty as vendor lock-in.",
    "page": 62,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-m-01",
    "chapter": 1,
    "topic": "Personal computing",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "Scenario: A student manages software on a personal machine and pays for its hardware before using it. Which option is the course-supported explanation of Personal computing?",
    "options": [
      "Parallel computing performs many calculations simultaneously by dividing large problems into smaller ones that can be solved concurrently.",
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate.",
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits."
    ],
    "answer": 2,
    "why": "The lecture contrasts personal computing's local installation and high up-front cost with cloud provisioning.",
    "optionWhy": [
      "This describes Parallel computing (Chapter 1, PDF page 16), rather than Personal computing.",
      "This describes Utility computing (Chapter 1, PDF page 11), rather than Personal computing.",
      "The lecture contrasts personal computing's local installation and high up-front cost with cloud provisioning.",
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Personal computing."
    ],
    "page": 7,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-m-03",
    "chapter": 1,
    "topic": "Utility computing",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A team wants computing capacity on demand and a bill based on what it actually consumes. Which statement about Utility computing best applies the lecture's explanation?",
    "options": [
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate.",
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles.",
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits."
    ],
    "answer": 0,
    "why": "The lecture describes utility computing as on-demand provisioning billed by actual consumption.",
    "optionWhy": [
      "The lecture describes utility computing as on-demand provisioning billed by actual consumption.",
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Utility computing.",
      "This describes Green computing (Chapter 1, PDF page 13), rather than Utility computing.",
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Utility computing."
    ],
    "page": 11,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-m-04",
    "chapter": 1,
    "topic": "Green computing",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "Scenario: An organization evaluates its technology lifecycle by energy use, emissions, and discarded equipment. Which option is the course-supported explanation of Green computing?",
    "options": [
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits.",
      "Parallel computing performs many calculations simultaneously by dividing large problems into smaller ones that can be solved concurrently.",
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles."
    ],
    "answer": 3,
    "why": "The lecture defines green computing through lower energy use, carbon emissions, and e-waste across a product lifecycle.",
    "optionWhy": [
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Green computing.",
      "This describes Parallel computing (Chapter 1, PDF page 16), rather than Green computing.",
      "This describes Utility computing (Chapter 1, PDF page 11), rather than Green computing.",
      "The lecture defines green computing through lower energy use, carbon emissions, and e-waste across a product lifecycle."
    ],
    "page": 13,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-m-05",
    "chapter": 1,
    "topic": "Parallel computing",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "A learner is checking a definition of Parallel computing. Which course statement is correct?",
    "options": [
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Parallel computing performs many calculations simultaneously by dividing large problems into smaller ones that can be solved concurrently.",
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate.",
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits."
    ],
    "answer": 1,
    "why": "The notes describe splitting large problems into smaller pieces and solving them at the same time.",
    "optionWhy": [
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Parallel computing.",
      "The notes describe splitting large problems into smaller pieces and solving them at the same time.",
      "This describes Utility computing (Chapter 1, PDF page 11), rather than Parallel computing.",
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Parallel computing."
    ],
    "page": 16,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-m-07",
    "chapter": 1,
    "topic": "Everyday cloud services",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "Scenario: A learner uses web email, streams a movie, edits a document, and stores photos online. Which option is the course-supported explanation of Everyday cloud services?",
    "options": [
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "A data center is made up of networked computers and storage that vendors use to organize, process, store, and disseminate large amounts of data.",
      "Cloud computing provides ubiquitous access to shared pools of configurable resources and higher-level services that can be rapidly provisioned with minimal management effort, often over the Internet.",
      "Web-based email, streaming movies, editing documents, and storing pictures are examples of cloud services used in daily routines."
    ],
    "answer": 3,
    "why": "The lecture gives web email, online movies, document editing, and picture storage as everyday cloud examples.",
    "optionWhy": [
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Everyday cloud services.",
      "This describes Data center (Chapter 1, PDF page 27), rather than Everyday cloud services.",
      "This describes Cloud computing definition (Chapter 1, PDF page 24), rather than Everyday cloud services.",
      "The lecture gives web email, online movies, document editing, and picture storage as everyday cloud examples."
    ],
    "page": 26,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-m-08",
    "chapter": 1,
    "topic": "Data center",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "A learner is checking a definition of Data center. Which course statement is correct?",
    "options": [
      "Web-based email, streaming movies, editing documents, and storing pictures are examples of cloud services used in daily routines.",
      "A data center is made up of networked computers and storage that vendors use to organize, process, store, and disseminate large amounts of data.",
      "Cloud computing provides ubiquitous access to shared pools of configurable resources and higher-level services that can be rapidly provisioned with minimal management effort, often over the Internet.",
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost."
    ],
    "answer": 1,
    "why": "The notes describe a data center as networked computers and storage used to handle large amounts of data.",
    "optionWhy": [
      "This describes Everyday cloud services (Chapter 1, PDF page 26), rather than Data center.",
      "The notes describe a data center as networked computers and storage used to handle large amounts of data.",
      "This describes Cloud computing definition (Chapter 1, PDF page 24), rather than Data center.",
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Data center."
    ],
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c1-06",
    "chapter": 1,
    "topic": "Deployment models",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A company wants private infrastructure for confidential workloads but wants to use public-cloud capacity for short-term development and testing. Which model best fits the lecture's example?",
    "options": [
      "Hybrid cloud",
      "Private cloud only",
      "Public cloud only",
      "Utility computing without a deployment model"
    ],
    "answer": 0,
    "why": "The lecture presents hybrid cloud as allowing workloads to be allocated to fit business needs, such as public resources for short-term development and testing and private infrastructure for sensitive data.",
    "page": 51,
    "sourceType": "course"
  },
  {
    "id": "c1-12",
    "chapter": 1,
    "topic": "SLA basics",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A client wants to assess uptime, response time, and latency against agreed targets. Which SLA components should they review?",
    "options": [
      "Service availability and performance metrics",
      "Only the provider's hardware inventory",
      "Only the contract termination date",
      "Virtualization and data dispersion"
    ],
    "answer": 0,
    "why": "The lecture lists availability as uptime and performance metrics such as response time, latency, and throughput.",
    "page": 67,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-01",
    "chapter": 1,
    "topic": "Personal computing",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "A student manages software on a personal machine and pays for its hardware before using it. Which statement about Personal computing best applies the lecture's explanation?",
    "options": [
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles.",
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate.",
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits."
    ],
    "answer": 0,
    "why": "The lecture contrasts personal computing's local installation and high up-front cost with cloud provisioning.",
    "optionWhy": [
      "The lecture contrasts personal computing's local installation and high up-front cost with cloud provisioning.",
      "This describes Green computing (Chapter 1, PDF page 13), rather than Personal computing.",
      "This describes Utility computing (Chapter 1, PDF page 11), rather than Personal computing.",
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Personal computing."
    ],
    "page": 7,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-02",
    "chapter": 1,
    "topic": "Mobile computing",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "Scenario: A field worker values portable, real-time access but must plan around connectivity and battery limits. Which option is the course-supported explanation of Mobile computing?",
    "options": [
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits.",
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles.",
      "Parallel computing performs many calculations simultaneously by dividing large problems into smaller ones that can be solved concurrently."
    ],
    "answer": 0,
    "why": "The notes list portability and real-time access as advantages and security, connectivity, battery, and bandwidth as limitations.",
    "optionWhy": [
      "The notes list portability and real-time access as advantages and security, connectivity, battery, and bandwidth as limitations.",
      "This describes Utility computing (Chapter 1, PDF page 11), rather than Mobile computing.",
      "This describes Green computing (Chapter 1, PDF page 13), rather than Mobile computing.",
      "This describes Parallel computing (Chapter 1, PDF page 16), rather than Mobile computing."
    ],
    "page": 10,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-03",
    "chapter": 1,
    "topic": "Utility computing",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "A reviewer must reject claims that misstate Utility computing. Which interpretation is supported by the lecture?",
    "options": [
      "Parallel computing performs many calculations simultaneously by dividing large problems into smaller ones that can be solved concurrently.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles.",
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits.",
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate."
    ],
    "answer": 3,
    "why": "The lecture describes utility computing as on-demand provisioning billed by actual consumption.",
    "optionWhy": [
      "This describes Parallel computing (Chapter 1, PDF page 16), rather than Utility computing.",
      "This describes Green computing (Chapter 1, PDF page 13), rather than Utility computing.",
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Utility computing.",
      "The lecture describes utility computing as on-demand provisioning billed by actual consumption."
    ],
    "page": 11,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-04",
    "chapter": 1,
    "topic": "Green computing",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "An organization evaluates its technology lifecycle by energy use, emissions, and discarded equipment. Which statement about Green computing best applies the lecture's explanation?",
    "options": [
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Utility computing provisions resources on demand and charges users according to actual consumption rather than a flat rate.",
      "Parallel computing performs many calculations simultaneously by dividing large problems into smaller ones that can be solved concurrently.",
      "Green computing aims to reduce energy consumption, carbon emissions, and electronic waste throughout technology products' lifecycles."
    ],
    "answer": 3,
    "why": "The lecture defines green computing through lower energy use, carbon emissions, and e-waste across a product lifecycle.",
    "optionWhy": [
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Green computing.",
      "This describes Utility computing (Chapter 1, PDF page 11), rather than Green computing.",
      "This describes Parallel computing (Chapter 1, PDF page 16), rather than Green computing.",
      "The lecture defines green computing through lower energy use, carbon emissions, and e-waste across a product lifecycle."
    ],
    "page": 13,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-06",
    "chapter": 1,
    "topic": "Cloud computing definition",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "A reviewer must reject claims that misstate Cloud computing definition. Which interpretation is supported by the lecture?",
    "options": [
      "A data center is made up of networked computers and storage that vendors use to organize, process, store, and disseminate large amounts of data.",
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Cloud computing provides ubiquitous access to shared pools of configurable resources and higher-level services that can be rapidly provisioned with minimal management effort, often over the Internet.",
      "Web-based email, streaming movies, editing documents, and storing pictures are examples of cloud services used in daily routines."
    ],
    "answer": 2,
    "why": "The lecture's definition emphasizes shared configurable resources, rapid provisioning, minimal management effort, and often Internet access.",
    "optionWhy": [
      "This describes Data center (Chapter 1, PDF page 27), rather than Cloud computing definition.",
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Cloud computing definition.",
      "The lecture's definition emphasizes shared configurable resources, rapid provisioning, minimal management effort, and often Internet access.",
      "This describes Everyday cloud services (Chapter 1, PDF page 26), rather than Cloud computing definition."
    ],
    "page": 24,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-07",
    "chapter": 1,
    "topic": "Everyday cloud services",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "A learner uses web email, streams a movie, edits a document, and stores photos online. Which statement about Everyday cloud services best applies the lecture's explanation?",
    "options": [
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "A data center is made up of networked computers and storage that vendors use to organize, process, store, and disseminate large amounts of data.",
      "Cloud computing provides ubiquitous access to shared pools of configurable resources and higher-level services that can be rapidly provisioned with minimal management effort, often over the Internet.",
      "Web-based email, streaming movies, editing documents, and storing pictures are examples of cloud services used in daily routines."
    ],
    "answer": 3,
    "why": "The lecture gives web email, online movies, document editing, and picture storage as everyday cloud examples.",
    "optionWhy": [
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Everyday cloud services.",
      "This describes Data center (Chapter 1, PDF page 27), rather than Everyday cloud services.",
      "This describes Cloud computing definition (Chapter 1, PDF page 24), rather than Everyday cloud services.",
      "The lecture gives web email, online movies, document editing, and picture storage as everyday cloud examples."
    ],
    "page": 26,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-08",
    "chapter": 1,
    "topic": "Data center",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "Scenario: A provider organizes networked computers and storage to process and distribute large amounts of data. Which option is the course-supported explanation of Data center?",
    "options": [
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Cloud computing provides ubiquitous access to shared pools of configurable resources and higher-level services that can be rapidly provisioned with minimal management effort, often over the Internet.",
      "A data center is made up of networked computers and storage that vendors use to organize, process, store, and disseminate large amounts of data.",
      "Web-based email, streaming movies, editing documents, and storing pictures are examples of cloud services used in daily routines."
    ],
    "answer": 2,
    "why": "The notes describe a data center as networked computers and storage used to handle large amounts of data.",
    "optionWhy": [
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Data center.",
      "This describes Cloud computing definition (Chapter 1, PDF page 24), rather than Data center.",
      "The notes describe a data center as networked computers and storage used to handle large amounts of data.",
      "This describes Everyday cloud services (Chapter 1, PDF page 26), rather than Data center."
    ],
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c1-extra-h-09",
    "chapter": 1,
    "topic": "Shared and metered cloud resources",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "A reviewer must reject claims that misstate Shared and metered cloud resources. Which interpretation is supported by the lecture?",
    "options": [
      "Personal computing involves local installation and maintenance, customization to user needs, very low utilization, and high up-front cost.",
      "Cloud data may be stored closer to where it is used, while appearing to users to be stored in a location-independent manner.",
      "Mobile computing includes mobile communication, hardware, and software; it offers portability, productivity, and real-time access, while facing security, connectivity, battery-life, and bandwidth limits.",
      "Cloud computing offers on-demand, scalable and elastic compute and storage services; resources can be metered and users charged for what they use."
    ],
    "answer": 3,
    "why": "The lecture connects on-demand services and scalability/elasticity with metering and charging for used resources.",
    "optionWhy": [
      "This describes Personal computing (Chapter 1, PDF page 7), rather than Shared and metered cloud resources.",
      "This describes Location-independent cloud storage (Chapter 1, PDF page 32), rather than Shared and metered cloud resources.",
      "This describes Mobile computing (Chapter 1, PDF page 10), rather than Shared and metered cloud resources.",
      "The lecture connects on-demand services and scalability/elasticity with metering and charging for used resources."
    ],
    "page": 30,
    "sourceType": "course"
  },
  {
    "id": "c2-01",
    "chapter": 2,
    "topic": "Virtualization basics",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What is a virtual machine in the lecture?",
    "options": [
      "A software computer that runs an operating system and applications",
      "A physical data center used by one customer",
      "A storage API with no compute resources",
      "A type of service-level agreement"
    ],
    "answer": 0,
    "why": "The lecture defines a VM as a software computer that runs an operating system and applications, with virtual hardware such as CPU, memory, disk, and a network interface.",
    "page": 14,
    "sourceType": "course"
  },
  {
    "id": "c2-03",
    "chapter": 2,
    "topic": "Hypervisors",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does a hypervisor (VMM) do?",
    "options": [
      "Creates and runs virtual machines by sharing host resources",
      "Stores files in a hierarchical folder structure",
      "Measures a cloud service's SLA uptime",
      "Encrypts data without using keys"
    ],
    "answer": 0,
    "why": "The lecture calls the hypervisor a virtual machine monitor: software that creates and runs VMs and shares host resources such as memory and processing.",
    "page": 16,
    "sourceType": "course"
  },
  {
    "id": "c2-06",
    "chapter": 2,
    "topic": "Storage models",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "How is object storage accessed, according to the lecture?",
    "options": [
      "Through an API rather than a network share or file system",
      "Only as a raw disk attached to one VM",
      "Only through NFS or SMB paths",
      "By mounting each object as a physical drive"
    ],
    "answer": 0,
    "why": "The lecture says object storage holds individual objects and is accessed through an API rather than a network share.",
    "page": 45,
    "sourceType": "course"
  },
  {
    "id": "c2-11",
    "chapter": 2,
    "topic": "Volume encryption",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "In externally managed volume encryption, where are encryption keys managed?",
    "options": [
      "Outside the instance, such as in a key-management service or HSM",
      "Only inside the volume beside the data",
      "In the guest's file path",
      "By the hypervisor without a key manager"
    ],
    "answer": 0,
    "why": "The lecture says externally managed encryption runs the engine in the instance while keys are handled outside it by a key-management server, service, or HSM.",
    "page": 65,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-e-01",
    "chapter": 2,
    "topic": "Application virtualization",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which statement accurately describes Application virtualization, as presented in the lecture?",
    "options": [
      "In the lecture's CPU virtualization model, privileged instructions trap while non-critical instructions execute identically; the VMM can intercept trapping events.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet.",
      "A hypervisor creates virtual CPUs in software and presents them to guest systems for their use.",
      "Virtual compute can reduce idle physical CPU time because a hypervisor can create virtual CPUs and schedule workloads to use physical processors more fully."
    ],
    "answer": 1,
    "why": "The lecture says the application is installed on a separate server but can be used from a local workstation.",
    "optionWhy": [
      "This describes CPU virtualization (Chapter 2, PDF page 40), rather than Application virtualization.",
      "The lecture says the application is installed on a separate server but can be used from a local workstation.",
      "This describes Virtual compute (Chapter 2, PDF page 28), rather than Application virtualization.",
      "This describes Virtual-compute utilization (Chapter 2, PDF page 29), rather than Application virtualization."
    ],
    "page": 21,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-e-03",
    "chapter": 2,
    "topic": "Desktop virtualization",
    "difficulty": "easy",
    "style": "scenario",
    "prompt": "Scenario: An employee needs the same desktop environment from different connected devices and locations. Which option is the course-supported explanation of Desktop virtualization?",
    "options": [
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location.",
      "Images are predefined storage volumes in object storage that contain operating systems and other virtual drives used to launch instances.",
      "A volume snapshot is an instant backup that copies the volume's storage blocks into a file in an object-storage container.",
      "The lecture identifies object storage as suitable for unstructured data, including images, videos, documents, backups, archives, analytics, and static website hosting."
    ],
    "answer": 0,
    "why": "The lecture emphasizes remote desktop access and user mobility.",
    "optionWhy": [
      "The lecture emphasizes remote desktop access and user mobility.",
      "This describes Instance images (Chapter 2, PDF page 51), rather than Desktop virtualization.",
      "This describes Volume snapshots (Chapter 2, PDF page 50), rather than Desktop virtualization.",
      "This describes Object storage use cases (Chapter 2, PDF page 46), rather than Desktop virtualization."
    ],
    "page": 23,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-e-05",
    "chapter": 2,
    "topic": "Server virtualization",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "A data center wants several isolated server environments to run on one physical machine. Which statement about Server virtualization best applies the lecture's explanation?",
    "options": [
      "Domain 0 is Xen's privileged guest OS; it accesses hardware, manages devices, and allocates or maps hardware resources for guest domains.",
      "The lecture identifies object storage as suitable for unstructured data, including images, videos, documents, backups, archives, analytics, and static website hosting.",
      "Server virtualization divides one physical server into multiple isolated virtual servers, each able to run its own operating system independently.",
      "A hypervisor creates virtual CPUs in software and presents them to guest systems for their use."
    ],
    "answer": 2,
    "why": "The lecture says one physical server can host multiple unique and isolated virtual servers.",
    "optionWhy": [
      "This describes Xen Domain 0 (Chapter 2, PDF page 36), rather than Server virtualization.",
      "This describes Object storage use cases (Chapter 2, PDF page 46), rather than Server virtualization.",
      "The lecture says one physical server can host multiple unique and isolated virtual servers.",
      "This describes Virtual compute (Chapter 2, PDF page 28), rather than Server virtualization."
    ],
    "page": 25,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-e-06",
    "chapter": 2,
    "topic": "Data virtualization",
    "difficulty": "easy",
    "style": "scenario",
    "prompt": "Scenario: Analysts need one logical view of data from several differently stored sources. Which option is the course-supported explanation of Data virtualization?",
    "options": [
      "Data virtualization combines data from different sources into a logical view without requiring users to know the technical details of how the data was collected, stored, or formatted.",
      "Images are predefined storage volumes in object storage that contain operating systems and other virtual drives used to launch instances.",
      "VM escape occurs when a malicious user or VM gets outside VMM or hypervisor control, potentially accessing other VMs or bringing the VMM down.",
      "A volume is a virtual hard drive assigned to a VM; the lecture distinguishes persistent volumes from local ephemeral storage whose data is lost when an instance shuts down."
    ],
    "answer": 0,
    "why": "The notes emphasize a unified logical view that hides source and format details.",
    "optionWhy": [
      "The notes emphasize a unified logical view that hides source and format details.",
      "This describes Instance images (Chapter 2, PDF page 51), rather than Data virtualization.",
      "This describes VM escape (Chapter 2, PDF page 70), rather than Data virtualization.",
      "This describes Volume lifecycle (Chapter 2, PDF page 48), rather than Data virtualization."
    ],
    "page": 26,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-e-08",
    "chapter": 2,
    "topic": "Virtual compute",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "Guest systems need CPU resources presented in software by a hypervisor. Which statement about Virtual compute best applies the lecture's explanation?",
    "options": [
      "Operating-system-level virtualization creates isolated containers on one physical server; the lecture says the containers behave like servers.",
      "A hypervisor creates virtual CPUs in software and presents them to guest systems for their use.",
      "Domain 0 is Xen's privileged guest OS; it accesses hardware, manages devices, and allocates or maps hardware resources for guest domains.",
      "Storage virtualization pools physical storage from multiple devices into what appears to be one storage pool managed by a virtual storage system."
    ],
    "answer": 1,
    "why": "The notes identify the hypervisor as the component that creates and presents virtual CPUs.",
    "optionWhy": [
      "This describes Operating-system virtualization (Chapter 2, PDF page 27), rather than Virtual compute.",
      "The notes identify the hypervisor as the component that creates and presents virtual CPUs.",
      "This describes Xen Domain 0 (Chapter 2, PDF page 36), rather than Virtual compute.",
      "This describes Storage virtualization (Chapter 2, PDF page 24), rather than Virtual compute."
    ],
    "page": 28,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-e-10",
    "chapter": 2,
    "topic": "Virtual storage arrays",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which statement accurately describes Virtual storage arrays, as presented in the lecture?",
    "options": [
      "The lecture describes specialized storage arrays providing virtual disks to multiple servers over a high-speed storage network, following the use of RAID to combine disks.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet.",
      "The lecture warns that powerful access to virtual network interfaces in shared infrastructure can be abused for network attacks such as sniffing and spoofing.",
      "Server virtualization divides one physical server into multiple isolated virtual servers, each able to run its own operating system independently."
    ],
    "answer": 0,
    "why": "The notes describe storage moving from server-local disks and RAID to larger arrays that provide virtual disks over a storage network.",
    "optionWhy": [
      "The notes describe storage moving from server-local disks and RAID to larger arrays that provide virtual disks over a storage network.",
      "This describes Application virtualization (Chapter 2, PDF page 21), rather than Virtual storage arrays.",
      "This describes Shared communication infrastructure (Chapter 2, PDF page 68), rather than Virtual storage arrays.",
      "This describes Server virtualization (Chapter 2, PDF page 25), rather than Virtual storage arrays."
    ],
    "page": 30,
    "sourceType": "course"
  },
  {
    "id": "c2-02",
    "chapter": 2,
    "topic": "Virtualization basics",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "One physical machine runs several isolated guest systems at once. What role does virtualization play in this arrangement?",
    "options": [
      "It separates services from their underlying physical delivery so multiple systems can share hardware",
      "It replaces all guest operating systems with one application",
      "It makes every guest a separate physical server",
      "It removes the need for a host machine"
    ],
    "answer": 0,
    "why": "The lecture explains that virtualization creates software versions of resources and allows multiple operating systems and applications to share the same hardware.",
    "page": 14,
    "sourceType": "course"
  },
  {
    "id": "c2-04",
    "chapter": 2,
    "topic": "Hypervisors",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "Where does a Type 1 hypervisor run?",
    "options": [
      "Directly on the underlying host system",
      "Inside a web browser on each guest",
      "Only as an application within a host operating system",
      "Inside object storage"
    ],
    "answer": 0,
    "why": "The lecture describes Type 1 as a native or bare-metal hypervisor that runs directly on the host and has direct access to hardware resources.",
    "page": 33,
    "sourceType": "course"
  },
  {
    "id": "c2-05",
    "chapter": 2,
    "topic": "Xen architecture",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "In the Xen architecture described, what is Domain 0?",
    "options": [
      "The privileged guest OS that accesses hardware and manages devices",
      "An unprivileged domain with no resource responsibilities",
      "The physical server's storage array",
      "A public-cloud tenant"
    ],
    "answer": 0,
    "why": "Domain 0 is the privileged guest OS. It accesses hardware directly, manages devices, and allocates or maps resources for guest domains.",
    "page": 36,
    "sourceType": "course"
  },
  {
    "id": "c2-07",
    "chapter": 2,
    "topic": "Storage models",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A workload needs fixed-size blocks that behave like a raw disk and are attached to a VM. Which storage model fits the lecture?",
    "options": [
      "Volume storage",
      "Object storage",
      "File storage",
      "Data virtualization"
    ],
    "answer": 0,
    "why": "The lecture describes volume storage as fixed-size blocks acting like a raw disk, attached to a VM and requiring a file system.",
    "page": 49,
    "sourceType": "course"
  },
  {
    "id": "c2-12",
    "chapter": 2,
    "topic": "Volume encryption",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Which option uses an inline software encryption proxy to encrypt and decrypt data?",
    "options": [
      "Proxy encryption",
      "Instance-managed encryption",
      "Externally managed encryption",
      "Data dispersion"
    ],
    "answer": 0,
    "why": "The lecture defines proxy encryption as using an inline software encryption proxy for encryption and decryption.",
    "page": 66,
    "sourceType": "course"
  },
  {
    "id": "c2-14",
    "chapter": 2,
    "topic": "IaaS security",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "What is NoHype described as doing?",
    "options": [
      "Removing the hypervisor while retaining a virtualized cloud infrastructure",
      "Encrypting a volume with an external key service",
      "Combining public and private clouds",
      "Converting object storage into a file system"
    ],
    "answer": 0,
    "why": "The lecture introduces NoHype as removing the hypervisor while retaining the need for a virtualized cloud infrastructure.",
    "page": 59,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-m-01",
    "chapter": 2,
    "topic": "Application virtualization",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "Scenario: An administrator hosts an application on a server and lets staff use it from their workstations. Which option is the course-supported explanation of Application virtualization?",
    "options": [
      "Data virtualization combines data from different sources into a logical view without requiring users to know the technical details of how the data was collected, stored, or formatted.",
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location.",
      "Operating-system-level virtualization creates isolated containers on one physical server; the lecture says the containers behave like servers.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet."
    ],
    "answer": 3,
    "why": "The lecture says the application is installed on a separate server but can be used from a local workstation.",
    "optionWhy": [
      "This describes Data virtualization (Chapter 2, PDF page 26), rather than Application virtualization.",
      "This describes Desktop virtualization (Chapter 2, PDF page 23), rather than Application virtualization.",
      "This describes Operating-system virtualization (Chapter 2, PDF page 27), rather than Application virtualization.",
      "The lecture says the application is installed on a separate server but can be used from a local workstation."
    ],
    "page": 21,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-m-03",
    "chapter": 2,
    "topic": "Desktop virtualization",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "An employee needs the same desktop environment from different connected devices and locations. Which statement about Desktop virtualization best applies the lecture's explanation?",
    "options": [
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location.",
      "Network virtualization creates multiple logically independent virtual networks on one physical network and can provide virtual switches, routers, firewalls, load balancers, and VPNs.",
      "Data virtualization combines data from different sources into a logical view without requiring users to know the technical details of how the data was collected, stored, or formatted.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet."
    ],
    "answer": 0,
    "why": "The lecture emphasizes remote desktop access and user mobility.",
    "optionWhy": [
      "The lecture emphasizes remote desktop access and user mobility.",
      "This describes Network virtualization (Chapter 2, PDF page 22), rather than Desktop virtualization.",
      "This describes Data virtualization (Chapter 2, PDF page 26), rather than Desktop virtualization.",
      "This describes Application virtualization (Chapter 2, PDF page 21), rather than Desktop virtualization."
    ],
    "page": 23,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-m-05",
    "chapter": 2,
    "topic": "Server virtualization",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "A learner is checking a definition of Server virtualization. Which course statement is correct?",
    "options": [
      "Network virtualization creates multiple logically independent virtual networks on one physical network and can provide virtual switches, routers, firewalls, load balancers, and VPNs.",
      "Storage virtualization pools physical storage from multiple devices into what appears to be one storage pool managed by a virtual storage system.",
      "Server virtualization divides one physical server into multiple isolated virtual servers, each able to run its own operating system independently.",
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location."
    ],
    "answer": 2,
    "why": "The lecture says one physical server can host multiple unique and isolated virtual servers.",
    "optionWhy": [
      "This describes Network virtualization (Chapter 2, PDF page 22), rather than Server virtualization.",
      "This describes Storage virtualization (Chapter 2, PDF page 24), rather than Server virtualization.",
      "The lecture says one physical server can host multiple unique and isolated virtual servers.",
      "This describes Desktop virtualization (Chapter 2, PDF page 23), rather than Server virtualization."
    ],
    "page": 25,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-m-07",
    "chapter": 2,
    "topic": "Operating-system virtualization",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "Scenario: A host needs multiple isolated container environments on one physical server. Which option is the course-supported explanation of Operating-system virtualization?",
    "options": [
      "Network virtualization creates multiple logically independent virtual networks on one physical network and can provide virtual switches, routers, firewalls, load balancers, and VPNs.",
      "Storage virtualization pools physical storage from multiple devices into what appears to be one storage pool managed by a virtual storage system.",
      "Operating-system-level virtualization creates isolated containers on one physical server; the lecture says the containers behave like servers.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet."
    ],
    "answer": 2,
    "why": "The lecture describes containers as isolated environments created at the OS level that behave like servers.",
    "optionWhy": [
      "This describes Network virtualization (Chapter 2, PDF page 22), rather than Operating-system virtualization.",
      "This describes Storage virtualization (Chapter 2, PDF page 24), rather than Operating-system virtualization.",
      "The lecture describes containers as isolated environments created at the OS level that behave like servers.",
      "This describes Application virtualization (Chapter 2, PDF page 21), rather than Operating-system virtualization."
    ],
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c2-09",
    "chapter": 2,
    "topic": "Storage models",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A team needs a shared file repository mounted by several servers at once, organized in directories and addressed by file paths. Which model best matches the lecture?",
    "options": [
      "File storage",
      "Volume storage",
      "Object storage",
      "Ephemeral instance storage"
    ],
    "answer": 0,
    "why": "The lecture says file storage is hierarchical, can be mounted by multiple servers, and is accessed by file path; it lists shared repositories as a use case.",
    "page": 52,
    "sourceType": "course"
  },
  {
    "id": "c2-13",
    "chapter": 2,
    "topic": "IaaS security",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A security review asks what a VM escape could allow an attacker to do. Which answer matches the lecture?",
    "options": [
      "Escape hypervisor control and potentially access other VMs or bring down the VMM",
      "Move a volume snapshot into object storage",
      "Scale resources dynamically with demand",
      "Mount shared files with NFS"
    ],
    "answer": 0,
    "why": "The lecture defines VM escape as getting outside VMM or hypervisor control, potentially enabling access to other VMs or taking down the VMM.",
    "page": 70,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-01",
    "chapter": 2,
    "topic": "Application virtualization",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "An administrator hosts an application on a server and lets staff use it from their workstations. Which statement about Application virtualization best applies the lecture's explanation?",
    "options": [
      "Network virtualization creates multiple logically independent virtual networks on one physical network and can provide virtual switches, routers, firewalls, load balancers, and VPNs.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet.",
      "Operating-system-level virtualization creates isolated containers on one physical server; the lecture says the containers behave like servers.",
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location."
    ],
    "answer": 1,
    "why": "The lecture says the application is installed on a separate server but can be used from a local workstation.",
    "optionWhy": [
      "This describes Network virtualization (Chapter 2, PDF page 22), rather than Application virtualization.",
      "The lecture says the application is installed on a separate server but can be used from a local workstation.",
      "This describes Operating-system virtualization (Chapter 2, PDF page 27), rather than Application virtualization.",
      "This describes Desktop virtualization (Chapter 2, PDF page 23), rather than Application virtualization."
    ],
    "page": 21,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-03",
    "chapter": 2,
    "topic": "Desktop virtualization",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "A reviewer must reject claims that misstate Desktop virtualization. Which interpretation is supported by the lecture?",
    "options": [
      "Data virtualization combines data from different sources into a logical view without requiring users to know the technical details of how the data was collected, stored, or formatted.",
      "Server virtualization divides one physical server into multiple isolated virtual servers, each able to run its own operating system independently.",
      "Network virtualization creates multiple logically independent virtual networks on one physical network and can provide virtual switches, routers, firewalls, load balancers, and VPNs.",
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location."
    ],
    "answer": 3,
    "why": "The lecture emphasizes remote desktop access and user mobility.",
    "optionWhy": [
      "This describes Data virtualization (Chapter 2, PDF page 26), rather than Desktop virtualization.",
      "This describes Server virtualization (Chapter 2, PDF page 25), rather than Desktop virtualization.",
      "This describes Network virtualization (Chapter 2, PDF page 22), rather than Desktop virtualization.",
      "The lecture emphasizes remote desktop access and user mobility."
    ],
    "page": 23,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-04",
    "chapter": 2,
    "topic": "Storage virtualization",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "An administrator combines capacity from several physical storage devices into one managed pool. Which statement about Storage virtualization best applies the lecture's explanation?",
    "options": [
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet.",
      "Network virtualization creates multiple logically independent virtual networks on one physical network and can provide virtual switches, routers, firewalls, load balancers, and VPNs.",
      "Storage virtualization pools physical storage from multiple devices into what appears to be one storage pool managed by a virtual storage system.",
      "Data virtualization combines data from different sources into a logical view without requiring users to know the technical details of how the data was collected, stored, or formatted."
    ],
    "answer": 2,
    "why": "The notes describe software aggregating physical capacity into a centrally managed pool.",
    "optionWhy": [
      "This describes Application virtualization (Chapter 2, PDF page 21), rather than Storage virtualization.",
      "This describes Network virtualization (Chapter 2, PDF page 22), rather than Storage virtualization.",
      "The notes describe software aggregating physical capacity into a centrally managed pool.",
      "This describes Data virtualization (Chapter 2, PDF page 26), rather than Storage virtualization."
    ],
    "page": 24,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-06",
    "chapter": 2,
    "topic": "Data virtualization",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "A reviewer must reject claims that misstate Data virtualization. Which interpretation is supported by the lecture?",
    "options": [
      "Data virtualization combines data from different sources into a logical view without requiring users to know the technical details of how the data was collected, stored, or formatted.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet.",
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location.",
      "Operating-system-level virtualization creates isolated containers on one physical server; the lecture says the containers behave like servers."
    ],
    "answer": 0,
    "why": "The notes emphasize a unified logical view that hides source and format details.",
    "optionWhy": [
      "The notes emphasize a unified logical view that hides source and format details.",
      "This describes Application virtualization (Chapter 2, PDF page 21), rather than Data virtualization.",
      "This describes Desktop virtualization (Chapter 2, PDF page 23), rather than Data virtualization.",
      "This describes Operating-system virtualization (Chapter 2, PDF page 27), rather than Data virtualization."
    ],
    "page": 26,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-07",
    "chapter": 2,
    "topic": "Operating-system virtualization",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "A host needs multiple isolated container environments on one physical server. Which statement about Operating-system virtualization best applies the lecture's explanation?",
    "options": [
      "Desktop virtualization stores a user's operating system remotely in a data center so the user can access the desktop from another connected device and location.",
      "Operating-system-level virtualization creates isolated containers on one physical server; the lecture says the containers behave like servers.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet.",
      "Network virtualization creates multiple logically independent virtual networks on one physical network and can provide virtual switches, routers, firewalls, load balancers, and VPNs."
    ],
    "answer": 1,
    "why": "The lecture describes containers as isolated environments created at the OS level that behave like servers.",
    "optionWhy": [
      "This describes Desktop virtualization (Chapter 2, PDF page 23), rather than Operating-system virtualization.",
      "The lecture describes containers as isolated environments created at the OS level that behave like servers.",
      "This describes Application virtualization (Chapter 2, PDF page 21), rather than Operating-system virtualization.",
      "This describes Network virtualization (Chapter 2, PDF page 22), rather than Operating-system virtualization."
    ],
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-09",
    "chapter": 2,
    "topic": "Virtual-compute utilization",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "A reviewer must reject claims that misstate Virtual-compute utilization. Which interpretation is supported by the lecture?",
    "options": [
      "With virtualization, a layer is inserted between hardware and the operating system; it converts portions of real hardware into virtual hardware for guests.",
      "Virtual compute can reduce idle physical CPU time because a hypervisor can create virtual CPUs and schedule workloads to use physical processors more fully.",
      "The lecture describes specialized storage arrays providing virtual disks to multiple servers over a high-speed storage network, following the use of RAID to combine disks.",
      "A hypervisor creates virtual CPUs in software and presents them to guest systems for their use."
    ],
    "answer": 1,
    "why": "The lecture says virtual CPUs can help extract more performance from physical CPUs that might otherwise be idle.",
    "optionWhy": [
      "This describes Virtualization layer (Chapter 2, PDF page 32), rather than Virtual-compute utilization.",
      "The lecture says virtual CPUs can help extract more performance from physical CPUs that might otherwise be idle.",
      "This describes Virtual storage arrays (Chapter 2, PDF page 30), rather than Virtual-compute utilization.",
      "This describes Virtual compute (Chapter 2, PDF page 28), rather than Virtual-compute utilization."
    ],
    "page": 29,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-10",
    "chapter": 2,
    "topic": "Virtual storage arrays",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "Several servers need virtual disks from a shared high-speed storage array. Which statement about Virtual storage arrays best applies the lecture's explanation?",
    "options": [
      "A hypervisor creates virtual CPUs in software and presents them to guest systems for their use.",
      "Virtual compute can reduce idle physical CPU time because a hypervisor can create virtual CPUs and schedule workloads to use physical processors more fully.",
      "The lecture describes specialized storage arrays providing virtual disks to multiple servers over a high-speed storage network, following the use of RAID to combine disks.",
      "With virtualization, a layer is inserted between hardware and the operating system; it converts portions of real hardware into virtual hardware for guests."
    ],
    "answer": 2,
    "why": "The notes describe storage moving from server-local disks and RAID to larger arrays that provide virtual disks over a storage network.",
    "optionWhy": [
      "This describes Virtual compute (Chapter 2, PDF page 28), rather than Virtual storage arrays.",
      "This describes Virtual-compute utilization (Chapter 2, PDF page 29), rather than Virtual storage arrays.",
      "The notes describe storage moving from server-local disks and RAID to larger arrays that provide virtual disks over a storage network.",
      "This describes Virtualization layer (Chapter 2, PDF page 32), rather than Virtual storage arrays."
    ],
    "page": 30,
    "sourceType": "course"
  },
  {
    "id": "c2-extra-h-12",
    "chapter": 2,
    "topic": "Xen architecture",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "A reviewer must reject claims that misstate Xen architecture. Which interpretation is supported by the lecture?",
    "options": [
      "In the lecture's CPU virtualization model, privileged instructions trap while non-critical instructions execute identically; the VMM can intercept trapping events.",
      "Domain 0 is Xen's privileged guest OS; it accesses hardware, manages devices, and allocates or maps hardware resources for guest domains.",
      "The lecture describes Xen as an open-source micro-kernel hypervisor that separates policy from mechanism and relies on Domain 0 for management tasks.",
      "Application virtualization lets a user access an application from a different computer than the one where it is installed; a server can deliver the application to a local workstation over the Internet."
    ],
    "answer": 2,
    "why": "The notes distinguish Xen's mechanisms from policies handled by Domain 0.",
    "optionWhy": [
      "This describes CPU virtualization (Chapter 2, PDF page 40), rather than Xen architecture.",
      "This describes Xen Domain 0 (Chapter 2, PDF page 36), rather than Xen architecture.",
      "The notes distinguish Xen's mechanisms from policies handled by Domain 0.",
      "This describes Application virtualization (Chapter 2, PDF page 21), rather than Xen architecture."
    ],
    "page": 34,
    "sourceType": "course"
  },
  {
    "id": "b1-jr-01",
    "chapter": 1,
    "topic": "NIST cloud characteristics",
    "difficulty": "easy",
    "style": "fundamental",
    "audience": "junior",
    "sourceType": "bonus",
    "prompt": "In NIST’s cloud definition, what does on-demand self-service let a consumer do?",
    "options": [
      "Provision computing capabilities as needed without provider staff interaction",
      "Use only resources scheduled by provider staff",
      "Avoid measuring resource use",
      "Run cloud resources only on private hardware"
    ],
    "answer": 0,
    "why": "Consumers can provision capabilities automatically when needed, without requiring human interaction with each provider.",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "sourceLabel": "NIST SP 800-145"
  },
  {
    "id": "b1-jr-02",
    "chapter": 1,
    "topic": "NIST cloud characteristics",
    "difficulty": "easy",
    "style": "applied",
    "audience": "junior",
    "sourceType": "bonus",
    "prompt": "A cloud customer can rapidly add resources during a busy period and release them later. Which NIST characteristic does this illustrate?",
    "options": [
      "Rapid elasticity",
      "Broad network access",
      "Measured service",
      "Resource pooling"
    ],
    "answer": 0,
    "why": "Rapid elasticity means capabilities can be provisioned and released rapidly to match demand.",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "sourceLabel": "NIST SP 800-145"
  },
  {
    "id": "b1-sr-01",
    "chapter": 1,
    "topic": "NIST cloud characteristics",
    "difficulty": "hard",
    "style": "scenario",
    "audience": "senior",
    "sourceType": "bonus",
    "prompt": "A platform reports each tenant’s use of storage and processing, then uses those measurements to control and report consumption. Which cloud characteristic is most directly demonstrated?",
    "options": [
      "Measured service",
      "Broad network access",
      "On-demand self-service",
      "Rapid elasticity"
    ],
    "answer": 0,
    "why": "Measured service monitors, controls, and reports resource use, providing transparency for both provider and consumer.",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "sourceLabel": "NIST SP 800-145"
  },
  {
    "id": "b1-sr-02",
    "chapter": 1,
    "topic": "NIST deployment models",
    "difficulty": "medium",
    "style": "applied",
    "audience": "senior",
    "sourceType": "bonus",
    "prompt": "An infrastructure is provisioned for the exclusive use of one organization, though it may be owned or operated by a third party. Which NIST deployment model fits?",
    "options": [
      "Private cloud",
      "Public cloud",
      "Community cloud",
      "Hybrid cloud"
    ],
    "answer": 0,
    "why": "A private cloud is provisioned for exclusive use by a single organization; ownership and location can vary.",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "sourceLabel": "NIST SP 800-145"
  },
  {
    "id": "b1-int-01",
    "chapter": 1,
    "topic": "NIST service models",
    "difficulty": "medium",
    "style": "fundamental",
    "audience": "interview",
    "sourceType": "bonus",
    "prompt": "In the NIST service models, which model gives a consumer the ability to deploy applications while the provider manages the underlying infrastructure?",
    "options": [
      "Platform as a Service (PaaS)",
      "Infrastructure as a Service (IaaS)",
      "Software as a Service (SaaS)",
      "Private cloud"
    ],
    "answer": 0,
    "why": "PaaS lets consumers deploy applications using provider-supported tools while the provider manages the underlying cloud infrastructure.",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "sourceLabel": "NIST SP 800-145"
  },
  {
    "id": "b1-int-02",
    "chapter": 1,
    "topic": "NIST cloud characteristics",
    "difficulty": "hard",
    "style": "scenario",
    "audience": "interview",
    "sourceType": "bonus",
    "prompt": "An interviewer asks for the complete NIST set of essential cloud characteristics. Which answer is correct?",
    "options": [
      "On-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service",
      "Virtualization, multitenancy, encryption, backups, and containers",
      "Public access, fixed capacity, manual provisioning, and monthly billing",
      "IaaS, PaaS, SaaS, and private cloud"
    ],
    "answer": 0,
    "why": "NIST identifies five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service.",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "sourceLabel": "NIST SP 800-145"
  },
  {
    "id": "b2-jr-01",
    "chapter": 2,
    "topic": "Amazon S3 objects",
    "difficulty": "easy",
    "style": "fundamental",
    "audience": "junior",
    "sourceType": "bonus",
    "prompt": "In Amazon S3, where are objects stored?",
    "options": [
      "In buckets",
      "In hypervisor memory",
      "Only on an EC2 instance store volume",
      "In an IAM policy"
    ],
    "answer": 0,
    "why": "Amazon S3 stores objects in buckets; an object includes a key and its content.",
    "sourceUrl": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingObjects.html",
    "sourceLabel": "Amazon S3: Objects overview"
  },
  {
    "id": "b2-jr-02",
    "chapter": 2,
    "topic": "EC2 Auto Scaling",
    "difficulty": "easy",
    "style": "applied",
    "audience": "junior",
    "sourceType": "bonus",
    "prompt": "An EC2 Auto Scaling group is configured with a desired capacity. What does this value represent?",
    "options": [
      "The group's target number of instances",
      "The maximum size of an EBS snapshot",
      "The number of buckets an account may create",
      "The number of availability zones in a region"
    ],
    "answer": 0,
    "why": "Desired capacity is the target number of instances that the Auto Scaling group attempts to maintain, within its configured limits.",
    "sourceUrl": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
    "sourceLabel": "Amazon EC2 Auto Scaling user guide"
  },
  {
    "id": "b2-sr-01",
    "chapter": 2,
    "topic": "EC2 instance store",
    "difficulty": "hard",
    "style": "scenario",
    "audience": "senior",
    "sourceType": "bonus",
    "prompt": "An application writes its only copy of important data to an EC2 instance store volume. What happens to that data if the instance is stopped?",
    "options": [
      "It is lost; instance store data does not persist through a stop",
      "It is copied automatically to an EBS snapshot",
      "It moves with the instance to a new host",
      "It remains available in the instance RAM"
    ],
    "answer": 0,
    "why": "Instance store is temporary storage. Its data does not persist when the instance is stopped, hibernated, or terminated.",
    "sourceUrl": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html",
    "sourceLabel": "EC2: Instance store data persistence"
  },
  {
    "id": "b2-sr-02",
    "chapter": 2,
    "topic": "EBS snapshots",
    "difficulty": "medium",
    "style": "fundamental",
    "audience": "senior",
    "sourceType": "bonus",
    "prompt": "How does Amazon EBS describe snapshots after the first snapshot of a volume?",
    "options": [
      "They are incremental and store only blocks changed since the previous snapshot",
      "They are complete copies of every block each time",
      "They exist only while the EC2 instance is running",
      "They automatically encrypt every attached volume with a customer key"
    ],
    "answer": 0,
    "why": "EBS snapshots are incremental: subsequent snapshots save only blocks changed since the latest snapshot.",
    "sourceUrl": "https://docs.aws.amazon.com/ebs/latest/userguide/EBSFeatures.html",
    "sourceLabel": "Amazon EBS features"
  },
  {
    "id": "b2-int-01",
    "chapter": 2,
    "topic": "AWS shared responsibility",
    "difficulty": "medium",
    "style": "fundamental",
    "audience": "interview",
    "sourceType": "bonus",
    "prompt": "Under AWS’s shared responsibility model, who is responsible for security in the cloud?",
    "options": [
      "The customer, for its data, identities, applications, and configuration",
      "AWS alone, including every customer application and access policy",
      "The internet service provider",
      "The hypervisor vendor selected by the customer"
    ],
    "answer": 0,
    "why": "AWS secures the cloud infrastructure; customers remain responsible for security choices for what they run and configure in the cloud.",
    "sourceUrl": "https://docs.aws.amazon.com/whitepapers/latest/aws-risk-and-compliance/shared-responsibility-model.html",
    "sourceLabel": "AWS shared responsibility model"
  },
  {
    "id": "b2-int-02",
    "chapter": 2,
    "topic": "IAM least privilege",
    "difficulty": "hard",
    "style": "scenario",
    "audience": "interview",
    "sourceType": "bonus",
    "prompt": "A role needs permission to read objects from one application bucket. Which IAM policy approach best follows least privilege?",
    "options": [
      "Grant only the required read actions on that bucket’s objects",
      "Grant administrator access to every AWS service",
      "Use a wildcard for all actions and all resources",
      "Share the root user credentials with the application"
    ],
    "answer": 0,
    "why": "Least privilege grants only the permissions required for a task, scoped to the needed resources where possible.",
    "sourceUrl": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html",
    "sourceLabel": "AWS IAM access policies"
  },
  {
    "id": "c3-01",
    "chapter": 3,
    "topic": "PaaS responsibilities",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "In PaaS, who manages the underlying servers and operating system?",
    "options": [
      "The app developer",
      "The app's end users",
      "The DNS registrar",
      "The platform provider"
    ],
    "answer": 3,
    "why": "The platform provider.",
    "page": 5,
    "sourceType": "course"
  },
  {
    "id": "c3-02",
    "chapter": 3,
    "topic": "App Engine",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which platform hosts web apps on Google-managed infrastructure?",
    "options": [
      "Heroku",
      "Azure App Service",
      "Google App Engine",
      "Elastic Beanstalk"
    ],
    "answer": 2,
    "why": "Google App Engine.",
    "page": 7,
    "sourceType": "course"
  },
  {
    "id": "c3-03",
    "chapter": 3,
    "topic": "App Engine storage",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What is a stored object called in App Engine Datastore?",
    "options": [
      "A servlet",
      "An entity",
      "A dyno",
      "A container"
    ],
    "answer": 1,
    "why": "An entity.",
    "page": 12,
    "sourceType": "course"
  },
  {
    "id": "c3-04",
    "chapter": 3,
    "topic": "Heroku",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What is Heroku's isolated application runtime called in the lecture?",
    "options": [
      "A dyno",
      "A datastore entity",
      "An EC2 load balancer",
      "A servlet"
    ],
    "answer": 0,
    "why": "A dyno.",
    "page": 16,
    "sourceType": "course"
  },
  {
    "id": "c3-05",
    "chapter": 3,
    "topic": "Elastic Beanstalk",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does Elastic Beanstalk provision after a developer uploads app code?",
    "options": [
      "Resources such as EC2 instances and load balancers",
      "Only the application's source files",
      "A developer workstation",
      "A local Git repository"
    ],
    "answer": 0,
    "why": "Resources such as EC2 instances and load balancers.",
    "page": 17,
    "sourceType": "course"
  },
  {
    "id": "c3-06",
    "chapter": 3,
    "topic": "Scaling",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does vertical scaling increase?",
    "options": [
      "The number of server instances",
      "The number of routing rules",
      "The number of application releases",
      "Resources on a single server"
    ],
    "answer": 3,
    "why": "Resources on a single server.",
    "page": 21,
    "sourceType": "course"
  },
  {
    "id": "c3-07",
    "chapter": 3,
    "topic": "Load balancing",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does a load balancer distribute?",
    "options": [
      "Source code across branches",
      "CPU cores within a server",
      "Incoming traffic across servers",
      "Images across Dockerfiles"
    ],
    "answer": 2,
    "why": "Incoming traffic across servers.",
    "page": 25,
    "sourceType": "course"
  },
  {
    "id": "c3-08",
    "chapter": 3,
    "topic": "Containers",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does containerization package together?",
    "options": [
      "Every application on the host",
      "Application code and its runtime dependencies",
      "Only the app's source control history",
      "A separate guest OS kernel for each app"
    ],
    "answer": 1,
    "why": "Application code and its runtime dependencies.",
    "page": 35,
    "sourceType": "course"
  },
  {
    "id": "c3-09",
    "chapter": 3,
    "topic": "Docker",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does Docker help developers build, package, and run?",
    "options": [
      "Only relational schemas",
      "Applications in containers",
      "Entire physical servers",
      "Incoming request queues"
    ],
    "answer": 1,
    "why": "Applications in containers.",
    "page": 38,
    "sourceType": "course"
  },
  {
    "id": "c3-10",
    "chapter": 3,
    "topic": "Docker images",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What is a Docker image?",
    "options": [
      "A read-only template for creating containers",
      "A running container's writable layer",
      "A running Docker daemon",
      "A host port mapping"
    ],
    "answer": 0,
    "why": "A read-only template for creating containers.",
    "page": 43,
    "sourceType": "course"
  },
  {
    "id": "c3-11",
    "chapter": 3,
    "topic": "App Engine storage",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A team needs relational SQL for one service and schema-less entities for another. Which pairing matches the lecture?",
    "options": [
      "Datastore for relational data and Cloud SQL for entities",
      "Cloud SQL for both storage models",
      "Datastore for both storage models",
      "Cloud SQL for relational data and Datastore for entities"
    ],
    "answer": 3,
    "why": "Cloud SQL for relational data and Datastore for entities.",
    "page": 12,
    "sourceType": "course"
  },
  {
    "id": "c3-12",
    "chapter": 3,
    "topic": "Azure App Service",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A web team wants Azure to maintain servers and runtime components. What should the team focus on?",
    "options": [
      "Patching the host operating system",
      "Maintaining the physical network",
      "Writing and maintaining the application code",
      "Replacing failed host hardware"
    ],
    "answer": 2,
    "why": "Writing and maintaining the application code.",
    "page": 14,
    "sourceType": "course"
  },
  {
    "id": "c3-13",
    "chapter": 3,
    "topic": "Azure App Service",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Can a team use the Azure offering discussed to host a Python REST API on Linux?",
    "options": [
      "No, it hosts mobile backends only",
      "No, Python requires Windows in this offering",
      "Yes, it supports REST APIs, Python, and Linux",
      "No, REST APIs need a separate IaaS product"
    ],
    "answer": 2,
    "why": "Yes, it supports REST APIs, Python, and Linux.",
    "page": 15,
    "sourceType": "course"
  },
  {
    "id": "c3-14",
    "chapter": 3,
    "topic": "Scaling",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A team changes from two app instances to five with the same CPU and RAM per instance. What changed?",
    "options": [
      "It scaled vertically",
      "It scaled horizontally",
      "It changed its load balancing algorithm",
      "It moved to a larger single host"
    ],
    "answer": 1,
    "why": "It scaled horizontally.",
    "page": 21,
    "sourceType": "course"
  },
  {
    "id": "c3-15",
    "chapter": 3,
    "topic": "Scaling",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Traffic falls after an event. What can an autoscaler do to cut unnecessary compute cost?",
    "options": [
      "Remove excess instances",
      "Assign more traffic to each new instance while keeping all instances",
      "Increase RAM on every instance",
      "Disable the application routes"
    ],
    "answer": 0,
    "why": "Remove excess instances.",
    "page": 22,
    "sourceType": "course"
  },
  {
    "id": "c3-16",
    "chapter": 3,
    "topic": "Scaling",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Workers cannot keep up with incoming jobs. Which metric from the lecture directly captures the backlog?",
    "options": [
      "Container image size",
      "Number of DNS records",
      "Number of Dockerfile instructions",
      "Queue length"
    ],
    "answer": 3,
    "why": "Queue length.",
    "page": 23,
    "sourceType": "course"
  },
  {
    "id": "c3-17",
    "chapter": 3,
    "topic": "Load balancing",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A load balancer sends requests to A, then B, then C, then A again. Which method is it using?",
    "options": [
      "Least connections",
      "IP hash",
      "Vertical scaling",
      "Round robin"
    ],
    "answer": 3,
    "why": "Round robin.",
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c3-18",
    "chapter": 3,
    "topic": "Load balancing",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "One app instance fails while two remain healthy. What can the balancer do to maintain availability?",
    "options": [
      "Send more requests to the failed instance",
      "Increase resources on the failed instance automatically",
      "Route requests to the healthy instances",
      "Replace the app image on the healthy instances"
    ],
    "answer": 2,
    "why": "Route requests to the healthy instances.",
    "page": 28,
    "sourceType": "course"
  },
  {
    "id": "c3-19",
    "chapter": 3,
    "topic": "Docker layers",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Two containers start from the same image. Where do writes specific to each container go?",
    "options": [
      "The shared read-only image",
      "Each container's own writable layer",
      "The Dockerfile on the host",
      "A single writable layer shared by both containers"
    ],
    "answer": 1,
    "why": "Each container's own writable layer.",
    "page": 44,
    "sourceType": "course"
  },
  {
    "id": "c3-20",
    "chapter": 3,
    "topic": "Dockerfile",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "At what stage does RUN pip install -r requirements.txt execute in a Dockerfile?",
    "options": [
      "During image build",
      "Each time a user sends a request",
      "Only after a container port is published",
      "When Docker stops the container"
    ],
    "answer": 0,
    "why": "During image build.",
    "page": 52,
    "sourceType": "course"
  },
  {
    "id": "c3-21",
    "chapter": 3,
    "topic": "PaaS responsibilities",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A team needs to use a runtime the provider does not support. What should it check before choosing the PaaS option described?",
    "options": [
      "Whether the platform accepts that runtime or a supported deployment format",
      "Whether the app has a relational database only",
      "Whether the load balancer uses round robin",
      "Whether every developer can patch the provider's host"
    ],
    "answer": 0,
    "why": "Whether the platform accepts that runtime or a supported deployment format.",
    "page": 5,
    "sourceType": "course"
  },
  {
    "id": "c3-22",
    "chapter": 3,
    "topic": "Load balancing",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A fixed pool has spare capacity, but all requests reach one instance. Which change addresses the immediate problem?",
    "options": [
      "Add more instances without changing routing",
      "Increase the idle instances' memory",
      "Set a lower autoscaling maximum",
      "Distribute requests across the existing pool"
    ],
    "answer": 3,
    "why": "Distribute requests across the existing pool.",
    "page": 19,
    "sourceType": "course"
  },
  {
    "id": "c3-23",
    "chapter": 3,
    "topic": "Scaling",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "Demand doubles each afternoon and falls at night. Which strategy supports performance and avoids paying for idle capacity overnight?",
    "options": [
      "Permanently size all instances for peak demand",
      "Remove instances at peak and add them overnight",
      "Scale out during peak demand and scale back at night",
      "Use a fixed pool and change the request order only"
    ],
    "answer": 2,
    "why": "Scale out during peak demand and scale back at night.",
    "page": 24,
    "sourceType": "course"
  },
  {
    "id": "c3-24",
    "chapter": 3,
    "topic": "Load balancing",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "Servers A, B, and C have 18, 4, and 11 active connections. Which algorithm and target fit a policy favoring the least connected server?",
    "options": [
      "Round robin, A",
      "Least connections, B",
      "IP hash, C",
      "Least connections, A"
    ],
    "answer": 1,
    "why": "Least connections, B.",
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c3-25",
    "chapter": 3,
    "topic": "Load balancing",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "Which method bases the assignment on a client attribute, and what is that attribute?",
    "options": [
      "Round robin, the client's active connection count",
      "IP hash, the client's IP address",
      "Least connections, the client's IP address",
      "IP hash, the server's available RAM"
    ],
    "answer": 1,
    "why": "IP hash, the client's IP address.",
    "page": 27,
    "sourceType": "course"
  },
  {
    "id": "c3-26",
    "chapter": 3,
    "topic": "Scaling and balancing",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "After a burst ends, two of six app instances are removed. How should the two mechanisms cooperate?",
    "options": [
      "Scaling reduces capacity and the balancer routes to the four remaining instances",
      "The balancer creates the removed instances and scaling routes requests",
      "Scaling changes request order and the balancer retains all six destinations",
      "The balancer sends requests only to the removed instances"
    ],
    "answer": 0,
    "why": "Scaling reduces capacity and the balancer routes to the four remaining instances.",
    "page": 29,
    "sourceType": "course"
  },
  {
    "id": "c3-27",
    "chapter": 3,
    "topic": "Containers",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A deployment specifically needs distinct guest kernels for two workloads. Why do ordinary containers in the lecture fail that requirement?",
    "options": [
      "They share one writable layer across all containers",
      "They cannot package application libraries",
      "They cannot be run independently",
      "They share the host's operating system kernel"
    ],
    "answer": 3,
    "why": "They share the host's operating system kernel.",
    "page": 36,
    "sourceType": "course"
  },
  {
    "id": "c3-28",
    "chapter": 3,
    "topic": "Docker benefits",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "An order-processing service needs extra capacity, while a notification service is idle. What deployment design fits the Docker benefits slide?",
    "options": [
      "Run both as a single container and scale them together",
      "Give both services the same fixed number of replicas",
      "Package them separately and scale only the order service",
      "Move both services to a larger shared image without changing instances"
    ],
    "answer": 2,
    "why": "Package them separately and scale only the order service.",
    "page": 40,
    "sourceType": "course"
  },
  {
    "id": "c3-29",
    "chapter": 3,
    "topic": "Docker daemon",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A Docker API request starts a container and sets up its network. Which component processes the request and manages those resources?",
    "options": [
      "Dockerfile",
      "Application image",
      "Docker daemon",
      "Client browser"
    ],
    "answer": 2,
    "why": "Docker daemon.",
    "page": 47,
    "sourceType": "course"
  },
  {
    "id": "c3-30",
    "chapter": 3,
    "topic": "Dockerfile",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "An image build launches the web server and never finishes. Which change correctly separates setup from startup?",
    "options": [
      "Use EXPOSE to launch the server and CMD for dependency installation",
      "Use RUN for build setup and CMD or ENTRYPOINT for server startup",
      "Start the server with RUN and move setup to EXPOSE",
      "Use COPY to start the server at build time"
    ],
    "answer": 1,
    "why": "Use RUN for build setup and CMD or ENTRYPOINT for server startup.",
    "page": 52,
    "sourceType": "course"
  },
  {
    "id": "c4-01",
    "chapter": 4,
    "topic": "SaaS delivery",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Where are a typical SaaS application's software and associated data hosted?",
    "options": [
      "Centrally by the service",
      "Only on every user's workstation",
      "In each browser's executable cache",
      "On the customer's local install media"
    ],
    "answer": 0,
    "why": "Centrally by the service.",
    "page": 6,
    "sourceType": "course"
  },
  {
    "id": "c4-02",
    "chapter": 4,
    "topic": "SaaS delivery",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What SaaS product does the startup example use to manage new customers?",
    "options": [
      "A virtual machine image",
      "A network load balancer",
      "An operating system kernel",
      "A web-based CRM"
    ],
    "answer": 3,
    "why": "A web-based CRM.",
    "page": 7,
    "sourceType": "course"
  },
  {
    "id": "c4-03",
    "chapter": 4,
    "topic": "SaaS benefits",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What SaaS feature helps teams share and collaborate on the same data?",
    "options": [
      "Separate binary installations per user",
      "Independent local data copies only",
      "Central storage",
      "Dedicated hardware per user"
    ],
    "answer": 2,
    "why": "Central storage.",
    "page": 11,
    "sourceType": "course"
  },
  {
    "id": "c4-04",
    "chapter": 4,
    "topic": "SOA",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does SOA stand for?",
    "options": [
      "Software Operations Access",
      "Service Oriented Architecture",
      "Shared Organization Accounts",
      "Service Ownership Agreement"
    ],
    "answer": 1,
    "why": "Service Oriented Architecture.",
    "page": 17,
    "sourceType": "course"
  },
  {
    "id": "c4-05",
    "chapter": 4,
    "topic": "SOA",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which service sends email or messages in the lecture's shopping app example?",
    "options": [
      "Product service",
      "Notification service",
      "Order service",
      "User service"
    ],
    "answer": 1,
    "why": "Notification service.",
    "page": 19,
    "sourceType": "course"
  },
  {
    "id": "c4-06",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does one application instance do in the shared multi-tenant model?",
    "options": [
      "Serves multiple customer organizations",
      "Serves exactly one customer organization",
      "Makes every customer an administrator",
      "Merges all customer access rights"
    ],
    "answer": 0,
    "why": "Serves multiple customer organizations.",
    "page": 31,
    "sourceType": "course"
  },
  {
    "id": "c4-07",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What maintenance advantage can shared infrastructure provide?",
    "options": [
      "Patch every customer's separate stack individually",
      "Avoid all future updates",
      "Make customers maintain the provider's hardware",
      "Apply a platform patch once for the shared environment"
    ],
    "answer": 3,
    "why": "Apply a platform patch once for the shared environment.",
    "page": 35,
    "sourceType": "course"
  },
  {
    "id": "c4-08",
    "chapter": 4,
    "topic": "Authentication",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does authentication verify?",
    "options": [
      "Which data the user may export",
      "Which API operations the role permits",
      "The identity of the user",
      "How much storage the user consumes"
    ],
    "answer": 2,
    "why": "The identity of the user.",
    "page": 41,
    "sourceType": "course"
  },
  {
    "id": "c4-09",
    "chapter": 4,
    "topic": "Authentication",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What does SSO let a user do?",
    "options": [
      "Request a new password for every action",
      "Share one admin account across tenants",
      "Sign in once to access multiple systems",
      "Bypass identity verification for everyone"
    ],
    "answer": 2,
    "why": "Sign in once to access multiple systems.",
    "page": 42,
    "sourceType": "course"
  },
  {
    "id": "c4-10",
    "chapter": 4,
    "topic": "APIs",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What is an API in the context of SaaS integration?",
    "options": [
      "A dedicated physical server for each user",
      "Rules that let software systems communicate",
      "A backup copy of a SaaS application",
      "A directory of user passwords"
    ],
    "answer": 1,
    "why": "Rules that let software systems communicate.",
    "page": 56,
    "sourceType": "course"
  },
  {
    "id": "c4-11",
    "chapter": 4,
    "topic": "SaaS drawbacks",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A team sees cloud document edits synchronize poorly on a slow connection. Which drawback explains this?",
    "options": [
      "Dependence on adequate internet connectivity",
      "Lack of centralized storage by design",
      "Too much local disk space",
      "Excessive local binary updates"
    ],
    "answer": 0,
    "why": "Dependence on adequate internet connectivity.",
    "page": 12,
    "sourceType": "course"
  },
  {
    "id": "c4-12",
    "chapter": 4,
    "topic": "SaaS drawbacks",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Several clients lose access when their SaaS provider goes offline. Which risk does this illustrate?",
    "options": [
      "Excessive local customization",
      "Misuse of API version numbers",
      "Poor choice of browser font",
      "Dependence on provider availability"
    ],
    "answer": 3,
    "why": "Dependence on provider availability.",
    "page": 15,
    "sourceType": "course"
  },
  {
    "id": "c4-13",
    "chapter": 4,
    "topic": "SOA",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "System A sends records in a format System B cannot read. What can the SOA layer do?",
    "options": [
      "Require the systems to use the same runtime before sending anything",
      "Replicate every user's credentials",
      "Drop all records with a different field name",
      "Transform the records into System B's format"
    ],
    "answer": 3,
    "why": "Transform the records into System B's format.",
    "page": 26,
    "sourceType": "course"
  },
  {
    "id": "c4-14",
    "chapter": 4,
    "topic": "SOA",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A Java service needs to exchange data with one built on another platform. Which SOA property allows it?",
    "options": [
      "Vertical scaling",
      "Tenant isolation",
      "Interoperability",
      "Centralized billing"
    ],
    "answer": 2,
    "why": "Interoperability.",
    "page": 28,
    "sourceType": "course"
  },
  {
    "id": "c4-15",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A product shares one application but provisions a dedicated database for each customer. Which model is this?",
    "options": [
      "Shared application and shared database",
      "Shared application with separate databases",
      "Separate application and separate database",
      "Separate applications with one database"
    ],
    "answer": 1,
    "why": "Shared application with separate databases.",
    "page": 33,
    "sourceType": "course"
  },
  {
    "id": "c4-16",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "One customer runs a resource-heavy job and others see slower responses. What is the effect called?",
    "options": [
      "Noisy neighbor",
      "API versioning",
      "Single sign-on",
      "Application reuse"
    ],
    "answer": 0,
    "why": "Noisy neighbor.",
    "page": 36,
    "sourceType": "course"
  },
  {
    "id": "c4-17",
    "chapter": 4,
    "topic": "SaaS integration",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A new Salesforce lead should trigger an email campaign via Mailchimp. What does connecting the two tools achieve?",
    "options": [
      "Automated data sharing between SaaS applications",
      "Local installation of both platforms",
      "Physical migration of the CRM server",
      "Replacement of authentication with a shared password"
    ],
    "answer": 0,
    "why": "Automated data sharing between SaaS applications.",
    "page": 40,
    "sourceType": "course"
  },
  {
    "id": "c4-18",
    "chapter": 4,
    "topic": "Authentication",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A user supplies a password and then an authenticator code. Which method is being used?",
    "options": [
      "Single sign-on alone",
      "API versioning",
      "Role-based authorization alone",
      "Multi-factor authentication"
    ],
    "answer": 3,
    "why": "Multi-factor authentication.",
    "page": 42,
    "sourceType": "course"
  },
  {
    "id": "c4-19",
    "chapter": 4,
    "topic": "APIs",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A client needs to ask for exactly the fields it wants. Which API type in the lecture is designed for that?",
    "options": [
      "Webhook",
      "SOAP",
      "GraphQL",
      "SAML"
    ],
    "answer": 2,
    "why": "GraphQL.",
    "page": 56,
    "sourceType": "course"
  },
  {
    "id": "c4-20",
    "chapter": 4,
    "topic": "Business systems",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "Where should a company primarily track inventory, purchasing, and production?",
    "options": [
      "CRM",
      "ERP",
      "Identity provider",
      "Load balancer"
    ],
    "answer": 1,
    "why": "ERP.",
    "page": 60,
    "sourceType": "course"
  },
  {
    "id": "c4-21",
    "chapter": 4,
    "topic": "SOA",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "System B is temporarily unavailable after System A submits a valid request. Which SOA middleware behavior matches the lecture?",
    "options": [
      "Discard the request once and require A to query B directly",
      "Store the request and retry when B returns",
      "Send the same request to an unrelated service",
      "Return a successful result without processing"
    ],
    "answer": 1,
    "why": "Store the request and retry when B returns.",
    "page": 26,
    "sourceType": "course"
  },
  {
    "id": "c4-22",
    "chapter": 4,
    "topic": "SOA",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A backend service changes its internal language but keeps its public interface stable. Which principle minimizes changes required in consumers?",
    "options": [
      "Loose coupling through a standard interface",
      "Shared source code across all services",
      "Shared database internals across consumers",
      "Vertical scaling of every consumer"
    ],
    "answer": 0,
    "why": "Loose coupling through a standard interface.",
    "page": 28,
    "sourceType": "course"
  },
  {
    "id": "c4-23",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A low-cost platform shares its application and database. What distinguishes individual tenants' data in the lecture's model?",
    "options": [
      "A dedicated database for each tenant",
      "A dedicated app deployment for each tenant",
      "The API version number",
      "A tenant ID associated with the data"
    ],
    "answer": 3,
    "why": "A tenant ID associated with the data.",
    "page": 32,
    "sourceType": "course"
  },
  {
    "id": "c4-24",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A regulated customer requires both a dedicated app instance and a dedicated database. Which option fits, and what is the trade-off?",
    "options": [
      "Shared app and database, with the highest isolation and lowest cost",
      "Shared application with separate databases, with exclusive app compute",
      "Separate application and database, with higher isolation and cost",
      "Separate app with shared database, with a dedicated database per tenant"
    ],
    "answer": 2,
    "why": "Separate application and database, with higher isolation and cost.",
    "page": 34,
    "sourceType": "course"
  },
  {
    "id": "c4-25",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "An update applied to all tenants simultaneously breaks one tenant's workflow. What shared architecture challenge does this show?",
    "options": [
      "Interoperability between programming languages",
      "Insufficient SaaS authentication factors",
      "Upgrade and version control across tenants",
      "CRM and ERP ownership overlap"
    ],
    "answer": 2,
    "why": "Upgrade and version control across tenants.",
    "page": 37,
    "sourceType": "course"
  },
  {
    "id": "c4-26",
    "chapter": 4,
    "topic": "Multi-tenancy",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A user in tenant A can read another tenant's data after a configuration error. Which control failed to achieve its intended outcome?",
    "options": [
      "API naming conventions",
      "Tenant isolation",
      "Horizontal scaling",
      "Application packaging"
    ],
    "answer": 1,
    "why": "Tenant isolation.",
    "page": 38,
    "sourceType": "course"
  },
  {
    "id": "c4-27",
    "chapter": 4,
    "topic": "Authentication and authorization",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A signed-in user can view a report but is denied the export action. Which check governs the denial?",
    "options": [
      "Authorization for the export action",
      "Authentication of the user's identity again",
      "API version negotiation",
      "Application availability"
    ],
    "answer": 0,
    "why": "Authorization for the export action.",
    "page": 45,
    "sourceType": "course"
  },
  {
    "id": "c4-28",
    "chapter": 4,
    "topic": "SaaS integration",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A user grants limited access to a cloud account. What should the integration use to call the provider's API in the example?",
    "options": [
      "The user's provider password",
      "A database backup from the provider",
      "A load balancer session identifier",
      "The issued scoped access token"
    ],
    "answer": 3,
    "why": "The issued scoped access token.",
    "page": 47,
    "sourceType": "course"
  },
  {
    "id": "c4-29",
    "chapter": 4,
    "topic": "SaaS integration",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A signup event reaches middleware, but the destination uses a different schema. What should happen before delivery?",
    "options": [
      "Disable destination authorization",
      "Send the raw payload repeatedly",
      "Replace the target API with local file storage",
      "Transform the payload into the destination format"
    ],
    "answer": 3,
    "why": "Transform the payload into the destination format.",
    "page": 58,
    "sourceType": "course"
  },
  {
    "id": "c4-30",
    "chapter": 4,
    "topic": "API design",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "An API needs a breaking schema change while existing integrations remain in service. Which action fits the lecture's design guidance?",
    "options": [
      "Replace the response contract at the old endpoint immediately",
      "Raise the rate limit and keep the same breaking contract",
      "Publish the changed contract as a new API version and keep the old one available",
      "Change only the URL's resource name for all clients"
    ],
    "answer": 2,
    "why": "Publish the changed contract as a new API version and keep the old one available.",
    "page": 64,
    "sourceType": "course"
  },
  {
    "id": "b3-1",
    "chapter": 3,
    "topic": "Docker port publishing",
    "prompt": "What does the -p option do when creating a container?",
    "options": [
      "Builds a new image",
      "Publishes a container port on the host",
      "Starts a registry",
      "Changes the image tag"
    ],
    "answer": 1,
    "why": "Port publishing creates a mapping between a host port and a container port.",
    "difficulty": "easy",
    "style": "fundamental",
    "audience": "junior",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/",
    "sourceLabel": "Docker Docs: Publishing and exposing ports"
  },
  {
    "id": "b3-2",
    "chapter": 3,
    "topic": "Docker port publishing",
    "prompt": "Which side of 8080:80 is the host port?",
    "options": [
      "80",
      "Both numbers",
      "8080",
      "Neither number"
    ],
    "answer": 2,
    "why": "The short mapping syntax lists the host port first, followed by the container port.",
    "difficulty": "easy",
    "style": "fundamental",
    "audience": "junior",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/",
    "sourceLabel": "Docker Docs: Publishing and exposing ports"
  },
  {
    "id": "b3-3",
    "chapter": 3,
    "topic": "Docker port publishing",
    "prompt": "A developer needs a published service reachable only from the Docker host. Which address should the port binding specify?",
    "options": [
      "0.0.0.0",
      "The public IP of the host",
      "The registry hostname",
      "127.0.0.1"
    ],
    "answer": 3,
    "why": "Binding to the IPv4 loopback address limits access to the Docker host.",
    "difficulty": "hard",
    "style": "applied",
    "audience": "senior",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/",
    "sourceLabel": "Docker Docs: Publishing and exposing ports"
  },
  {
    "id": "b3-4",
    "chapter": 3,
    "topic": "Docker port publishing",
    "prompt": "One container already publishes host port 8080 to its port 80. How can a second container running the same image publish its service on that host?",
    "options": [
      "Use a different host port and still target container port 80",
      "Reuse the exact host address and port for both containers",
      "Change the image tag and reuse port 8080",
      "Expose port 80 in the Dockerfile only"
    ],
    "answer": 0,
    "why": "The host ports must differ for separate bindings on the same address. Both containers may listen internally on port 80.",
    "difficulty": "hard",
    "style": "applied",
    "audience": "senior",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/",
    "sourceLabel": "Docker Docs: Publishing and exposing ports"
  },
  {
    "id": "b3-5",
    "chapter": 3,
    "topic": "Docker port publishing",
    "prompt": "A teammate assumes EXPOSE in a Dockerfile makes the app accessible on a host port. What is missing?",
    "options": [
      "A second EXPOSE instruction for the same port",
      "A port publishing configuration when running the container",
      "A change to the image name",
      "A restart of the image build"
    ],
    "answer": 1,
    "why": "EXPOSE documents intended ports. Publishing is what creates the host port mapping.",
    "difficulty": "medium",
    "style": "scenario",
    "audience": "interview",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/",
    "sourceLabel": "Docker Docs: Publishing and exposing ports"
  },
  {
    "id": "b3-6",
    "chapter": 3,
    "topic": "Docker port publishing",
    "prompt": "An app listens on port 3000 inside its container. The team wants to open it at localhost:9000 on the host. Which mapping fits?",
    "options": [
      "127.0.0.1:3000:9000",
      "127.0.0.1:9000:9000",
      "127.0.0.1:9000:3000",
      "127.0.0.1:3000:3000"
    ],
    "answer": 2,
    "why": "Bind host port 9000 on loopback and forward it to the application's container port 3000.",
    "difficulty": "medium",
    "style": "scenario",
    "audience": "interview",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.docker.com/get-started/docker-concepts/running-containers/publishing-ports/",
    "sourceLabel": "Docker Docs: Publishing and exposing ports"
  },
  {
    "id": "b4-1",
    "chapter": 4,
    "topic": "Tenant isolation",
    "prompt": "In a shared deployment, what can application code use to distinguish customer records?",
    "options": [
      "A deployment timestamp",
      "A public port number",
      "The version of the browser",
      "A tenant identifier"
    ],
    "answer": 3,
    "why": "A tenant identifier can associate shared database records with the owning tenant.",
    "difficulty": "easy",
    "style": "fundamental",
    "audience": "junior",
    "sourceType": "bonus",
    "sourceUrl": "https://learn.microsoft.com/azure/architecture/guide/multitenant/considerations/tenancy-models",
    "sourceLabel": "Microsoft Learn: Multitenant architecture"
  },
  {
    "id": "b4-2",
    "chapter": 4,
    "topic": "Deployment stamps",
    "prompt": "What does an independent deployment stamp serve?",
    "options": [
      "A subset of tenants or users",
      "Every user across all installations by definition",
      "Only the release build system",
      "Only the identity provider"
    ],
    "answer": 0,
    "why": "Each stamp is an independent installation serving an assigned subset of customers.",
    "difficulty": "easy",
    "style": "fundamental",
    "audience": "junior",
    "sourceType": "bonus",
    "sourceUrl": "https://learn.microsoft.com/en-us/azure/architecture/patterns/deployment-stamp",
    "sourceLabel": "Microsoft Learn: Multitenant architecture"
  },
  {
    "id": "b4-3",
    "chapter": 4,
    "topic": "Tenant isolation",
    "prompt": "A customer's workload regularly degrades neighbors' performance. Which option removes resource contention from that tenant on the shared stack?",
    "options": [
      "Give that customer a different URL on the same stack",
      "Move that customer to a dedicated deployment",
      "Rename the shared database",
      "Use a different release tag on the same compute instance"
    ],
    "answer": 1,
    "why": "Dedicated infrastructure removes the tenant's workload from the shared resource pool.",
    "difficulty": "hard",
    "style": "applied",
    "audience": "senior",
    "sourceType": "bonus",
    "sourceUrl": "https://learn.microsoft.com/azure/architecture/guide/multitenant/considerations/tenancy-models",
    "sourceLabel": "Microsoft Learn: Multitenant architecture"
  },
  {
    "id": "b4-4",
    "chapter": 4,
    "topic": "Deployment rings",
    "prompt": "How can a team limit how many tenants receive a risky infrastructure update at once?",
    "options": [
      "Update all stamps at the same time",
      "Make every stamp use a shared database",
      "Roll out the update in deployment rings",
      "Remove release version tracking"
    ],
    "answer": 2,
    "why": "Deployment rings group infrastructure and let teams roll updates out progressively.",
    "difficulty": "hard",
    "style": "applied",
    "audience": "senior",
    "sourceType": "bonus",
    "sourceUrl": "https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/deployment-configuration",
    "sourceLabel": "Microsoft Learn: Multitenant architecture"
  },
  {
    "id": "b4-5",
    "chapter": 4,
    "topic": "Tenant routing",
    "prompt": "What does the tenant mapping layer resolve when a request arrives?",
    "options": [
      "Which programming language the user prefers",
      "What order database columns use",
      "Which region the user's browser was installed in",
      "Which deployment holds the tenant's data"
    ],
    "answer": 3,
    "why": "The mapper identifies the deployment that should handle requests for that tenant.",
    "difficulty": "medium",
    "style": "scenario",
    "audience": "interview",
    "sourceType": "bonus",
    "sourceUrl": "https://learn.microsoft.com/azure/architecture/guide/multitenant/considerations/tenancy-models",
    "sourceLabel": "Microsoft Learn: Multitenant architecture"
  },
  {
    "id": "b4-6",
    "chapter": 4,
    "topic": "Deployment stamps",
    "prompt": "An interviewer asks how to contain an outage to fewer customers. What feature of deployment stamps helps?",
    "options": [
      "Independent stamps isolate failures to the customers assigned to the affected deployment",
      "One central database guarantees every stamp stays available",
      "Routing all customers through a single app instance isolates failures",
      "Sharing the same runtime process keeps failures local"
    ],
    "answer": 0,
    "why": "Independent deployments can limit the impact of an outage to the affected stamp.",
    "difficulty": "medium",
    "style": "scenario",
    "audience": "interview",
    "sourceType": "bonus",
    "sourceUrl": "https://learn.microsoft.com/en-us/azure/architecture/patterns/deployment-stamp",
    "sourceLabel": "Microsoft Learn: Multitenant architecture"
  },
  {
    "id": "c5-01",
    "chapter": 5,
    "topic": "Cloud-native architecture",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which design goals define the cloud-native approach in Chapter 5?",
    "options": [
      "Scalability, resilience, and flexibility",
      "Fixed capacity, manual recovery, and local storage",
      "One codebase, one server, and one release cycle",
      "Dedicated hardware, fixed workloads, and manual setup"
    ],
    "answer": 0,
    "why": "Cloud-native applications use cloud capabilities to adapt to demand, recover from failures, and support change.",
    "page": 7,
    "sourceType": "course"
  },
  {
    "id": "c5-02",
    "chapter": 5,
    "topic": "Microservices",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What is the usual responsibility of one microservice?",
    "options": [
      "All operations that use the same programming language",
      "Data storage for every business function",
      "Every function deployed to the same server",
      "One independently deployable business function"
    ],
    "answer": 3,
    "why": "Each microservice has a focused business responsibility and can be developed, deployed, and scaled independently.",
    "page": 25,
    "sourceType": "course"
  },
  {
    "id": "c5-03",
    "chapter": 5,
    "topic": "Serverless computing",
    "difficulty": "easy",
    "style": "scenario",
    "prompt": "A team uploads a function that should run whenever a new file arrives in an S3 bucket. Which AWS service runs the function in the lecture example?",
    "options": [
      "Amazon API Gateway",
      "Amazon S3",
      "AWS Lambda",
      "Amazon EC2"
    ],
    "answer": 2,
    "why": "The S3 upload supplies the event. Lambda executes the function on demand.",
    "page": 50,
    "sourceType": "course"
  },
  {
    "id": "c5-04",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "What is the smallest deployable unit in Kubernetes, capable of holding one or more containers?",
    "options": [
      "A node",
      "A Pod",
      "A service",
      "A cluster"
    ],
    "answer": 1,
    "why": "A Pod wraps one or more containers and represents a single application instance in the cluster.",
    "page": 89,
    "sourceType": "course"
  },
  {
    "id": "c5-05",
    "chapter": 5,
    "topic": "DevOps",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "A team wants developers and operations staff to share responsibility for releases. Which practice supports this goal?",
    "options": [
      "Hand over production issues to operations without developer involvement",
      "Stop collecting feedback once the release goes live",
      "Monitor releases together and share feedback continuously",
      "Keep the deployment process separate from development work"
    ],
    "answer": 2,
    "why": "DevOps combines shared ownership with monitoring and feedback so both teams can improve releases.",
    "page": 94,
    "sourceType": "course"
  },
  {
    "id": "c5-06",
    "chapter": 5,
    "topic": "Containers and orchestration",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A team has already packaged a service with Docker. Which component runs the containers on a node, and which manages deployment and scaling across nodes?",
    "options": [
      "The Dockerfile runs containers and the runtime schedules deployments.",
      "The container runtime runs containers and Kubernetes orchestrates them.",
      "Kubernetes runs containers directly and the image registry schedules them.",
      "The API gateway runs containers and the service mesh deploys them."
    ],
    "answer": 1,
    "why": "The runtime executes containers on each node. Kubernetes coordinates deployment, scaling, and recovery.",
    "page": 21,
    "sourceType": "course"
  },
  {
    "id": "c5-07",
    "chapter": 5,
    "topic": "Microservices",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "Payment traffic triples while profile traffic stays flat. Which action uses the scaling advantage of microservices most directly?",
    "options": [
      "Add instances of the payment service alone",
      "Scale every component by the same factor",
      "Combine the payment and profile services before scaling",
      "Add instances of the profile service alone"
    ],
    "answer": 0,
    "why": "Independent deployment lets capacity grow where demand increases without scaling unrelated services.",
    "page": 38,
    "sourceType": "course"
  },
  {
    "id": "c5-08",
    "chapter": 5,
    "topic": "Serverless computing",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "What distinguishes Function as a Service (FaaS) from Backend as a Service (BaaS)?",
    "options": [
      "FaaS provides ready-made APIs while BaaS runs user functions.",
      "FaaS handles storage while BaaS schedules container workloads.",
      "FaaS and BaaS both require the user to manage a server.",
      "FaaS runs triggered code while BaaS offers prebuilt backend APIs."
    ],
    "answer": 3,
    "why": "FaaS executes a function you supply. BaaS provides capabilities such as authentication and storage.",
    "page": 43,
    "sourceType": "course"
  },
  {
    "id": "c5-09",
    "chapter": 5,
    "topic": "Cloud-native databases",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "The shipping team owns its own database. Under the database-per-service pattern, how should the orders service normally obtain shipping information?",
    "options": [
      "Read tables directly using the shipping database credentials",
      "Move the shipping tables into a common database for all services",
      "Request the information through the shipping service API",
      "Have both services write directly to the same tables"
    ],
    "answer": 2,
    "why": "The shipping service keeps ownership of its storage and exposes needed information through an API.",
    "page": 71,
    "sourceType": "course"
  },
  {
    "id": "c5-10",
    "chapter": 5,
    "topic": "Infrastructure as Code",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "An engineer describes the network and servers a project needs. The provisioning tool chooses the steps to create them. Which approach is this?",
    "options": [
      "Imperative, because the tool executes steps",
      "Imperative, because the configuration is stored in a file",
      "Declarative, because the author lists every operation in sequence",
      "Declarative, because the configuration specifies the final state"
    ],
    "answer": 3,
    "why": "Declarative configuration describes the target state and leaves the procedure to the tool.",
    "page": 98,
    "sourceType": "course"
  },
  {
    "id": "c5-11",
    "chapter": 5,
    "topic": "Cloud-native architecture",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "An app needs one entry point for clients and automatic retries with mutual TLS between internal services. How should the architecture divide these jobs?",
    "options": [
      "A service mesh handles client entry and a database handles internal retries.",
      "An API gateway routes client requests and a service mesh handles internal communication.",
      "An API gateway handles both jobs while the mesh manages database replicas.",
      "A container runtime routes client requests and a gateway stores service data."
    ],
    "answer": 1,
    "why": "The gateway is the client entry point. The mesh manages service-to-service traffic, including retries and mutual TLS.",
    "page": 20,
    "sourceType": "course"
  },
  {
    "id": "c5-12",
    "chapter": 5,
    "topic": "Serverless computing",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "Two separate function invocations process the same checkout. The second needs the cart from the first. Which design fits stateless execution?",
    "options": [
      "Replace the HTTP trigger with a queue and keep the cart only in memory.",
      "Keep the cart in a local variable and expect the next call to inherit it.",
      "Use a scheduled trigger so both calls share process memory.",
      "Persist the cart in a database and retrieve it on the next invocation."
    ],
    "answer": 3,
    "why": "Function invocations cannot depend on retained session memory. External storage makes state available across calls.",
    "page": 45,
    "sourceType": "course"
  },
  {
    "id": "c5-13",
    "chapter": 5,
    "topic": "API gateways",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "A mobile checkout needs a single response built from product, payment, and shipping data. The team also wants to move rate limiting out of each service. Which two gateway patterns fit, in order?",
    "options": [
      "Aggregation and offloading",
      "Routing and aggregation",
      "Offloading and routing",
      "Routing and offloading"
    ],
    "answer": 0,
    "why": "Aggregation combines several service responses. Offloading moves common work such as rate limiting to the gateway.",
    "page": 63,
    "sourceType": "course"
  },
  {
    "id": "c5-14",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "A Pod needs more memory than node A has available. Nodes B and C satisfy all placement rules. How should the scheduler proceed?",
    "options": [
      "Score all three nodes and check memory only after binding.",
      "Filter out A, score B and C, then bind the Pod to the selected node.",
      "Bind the Pod to A and wait for the memory requirement to change.",
      "Bind the Pod to B and C simultaneously and compare their scores afterward."
    ],
    "answer": 1,
    "why": "The scheduler filters unsuitable nodes before scoring eligible ones and binding the Pod to one node.",
    "page": 88,
    "sourceType": "course"
  },
  {
    "id": "c5-15",
    "chapter": 5,
    "topic": "CI/CD",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A build has passed its tests and security checks. Which sequence tests the packaged release in staging before promoting it to production?",
    "options": [
      "Promote to production, build the image, then test in staging",
      "Build the image, promote to production, then push it to the registry",
      "Build and publish the image, deploy it to staging, test it, then promote it",
      "Test the old staging deployment, promote it, then build the new image"
    ],
    "answer": 2,
    "why": "The pipeline publishes the image before deployment and tests the staged release before production promotion.",
    "page": 108,
    "sourceType": "course"
  },
  {
    "id": "c5-16",
    "chapter": 5,
    "topic": "Containers and orchestration",
    "difficulty": "easy",
    "style": "scenario",
    "prompt": "A program passes tests on a developer’s laptop but fails in production because a library version differs. Which change addresses that mismatch directly?",
    "options": [
      "Run the same container image with its packaged dependencies in both environments",
      "Add production replicas that use the existing library",
      "Route production traffic through a new API gateway",
      "Give each environment a separate dependency installation script"
    ],
    "answer": 0,
    "why": "Packaging the application and its libraries together reduces the differences between development, testing, and production.",
    "page": 13,
    "sourceType": "course"
  },
  {
    "id": "c5-17",
    "chapter": 5,
    "topic": "Microservices",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "An order service publishes a notification and continues working while another service processes it later. Which mechanism fits this asynchronous exchange?",
    "options": [
      "A blocking API call",
      "A shared process stack",
      "A request that waits for an immediate reply",
      "A message broker"
    ],
    "answer": 3,
    "why": "The broker carries messages between services so the sender can continue before the receiver finishes.",
    "page": 37,
    "sourceType": "course"
  },
  {
    "id": "c5-18",
    "chapter": 5,
    "topic": "Serverless computing",
    "difficulty": "easy",
    "style": "scenario",
    "prompt": "After a function sits idle, its first request takes longer than the next few requests. What is this delay called?",
    "options": [
      "Vendor lock-in",
      "A cold start",
      "An execution timeout",
      "Configuration drift"
    ],
    "answer": 1,
    "why": "A cold start adds time to the first invocation while the execution environment starts up.",
    "page": 46,
    "sourceType": "course"
  },
  {
    "id": "c5-19",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Which Kubernetes component stores cluster state, including resource definitions and node information?",
    "options": [
      "etcd",
      "The scheduler",
      "The kubelet",
      "kube-proxy"
    ],
    "answer": 0,
    "why": "Kubernetes keeps cluster state in etcd, a distributed key-value store.",
    "page": 84,
    "sourceType": "course"
  },
  {
    "id": "c5-20",
    "chapter": 5,
    "topic": "CI/CD",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "Developers frequently merge small changes into a shared repository. Automated tests run on each merge. Which practice does this illustrate?",
    "options": [
      "Continuous deployment",
      "Infrastructure provisioning",
      "Continuous integration",
      "Production rollback"
    ],
    "answer": 2,
    "why": "Continuous integration checks changes together in a shared codebase. Deploying a tested build is a later step.",
    "page": 105,
    "sourceType": "course"
  },
  {
    "id": "c5-21",
    "chapter": 5,
    "topic": "Serverless computing",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "An Azure function runs when a file arrives and sends its result to another Azure service. What do the trigger and the optional binding do?",
    "options": [
      "The trigger stores the result and the binding starts the function.",
      "The trigger starts the function and the binding connects it to the destination.",
      "The trigger allocates a server and the binding sets the replica count.",
      "The trigger sets the runtime language and the binding deploys the code."
    ],
    "answer": 1,
    "why": "A trigger defines what starts execution. A binding can integrate the function with another Azure service.",
    "page": 53,
    "sourceType": "course"
  },
  {
    "id": "c5-22",
    "chapter": 5,
    "topic": "Cloud-native databases",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "A team needs SQL queries and wants to scale horizontally as its data grows. Which pair belongs to the distributed SQL category in the lecture?",
    "options": [
      "DynamoDB and Bigtable",
      "MongoDB Atlas and Cassandra",
      "Cloud Spanner and CockroachDB",
      "Bigtable and MongoDB Atlas"
    ],
    "answer": 2,
    "why": "Cloud Spanner and CockroachDB support SQL while distributing work across multiple machines. The other pairs are NoSQL examples.",
    "page": 73,
    "sourceType": "course"
  },
  {
    "id": "c5-23",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "An application needs a display language and a private database password. How should the team supply these separately from the application code?",
    "options": [
      "Use a ConfigMap for the language and a Secret for the password.",
      "Use a Secret for the language and a ConfigMap for the password.",
      "Store both values in a ConfigMap mounted as a volume.",
      "Bake the password into the image and put the language in a Secret."
    ],
    "answer": 0,
    "why": "ConfigMaps hold ordinary settings. A Secret is the Kubernetes object intended for sensitive values such as passwords.",
    "page": 82,
    "sourceType": "course"
  },
  {
    "id": "c5-24",
    "chapter": 5,
    "topic": "Microservices",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "An order has been marked paid, but the reporting service still shows it as pending. The two services keep separate databases and agree after a short delay. Which concept explains this?",
    "options": [
      "Synchronous replication before each write completes",
      "A single transaction across both databases",
      "Automatic rollback of the payment",
      "Eventual consistency between services"
    ],
    "answer": 3,
    "why": "With separate databases, one service may receive an update later than another. Eventual consistency allows the records to converge after that delay.",
    "page": 39,
    "sourceType": "course"
  },
  {
    "id": "c5-25",
    "chapter": 5,
    "topic": "Service mesh",
    "difficulty": "medium",
    "style": "fundamental",
    "prompt": "How does a sidecar-based service mesh divide responsibilities between the proxies and the control plane?",
    "options": [
      "The control plane handles every request while sidecars store the routing policies.",
      "Each proxy sets global policy and the control plane forwards application traffic.",
      "Sidecars handle each service’s traffic and the control plane configures the proxies.",
      "Sidecars schedule service replicas and the control plane builds their images."
    ],
    "answer": 2,
    "why": "A proxy beside each instance handles incoming and outgoing traffic. The mesh control plane supplies the proxy configuration.",
    "page": 68,
    "sourceType": "course"
  },
  {
    "id": "c5-26",
    "chapter": 5,
    "topic": "API gateways",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "A gateway must send requests to the catalog based on the URL, convert HTTP calls to gRPC, and rename a request header. Which functions match those requirements in order?",
    "options": [
      "Routing, protocol translation, request transformation",
      "Load balancing, request transformation, aggregation",
      "Routing, request transformation, protocol translation",
      "Aggregation, protocol translation, load balancing"
    ],
    "answer": 0,
    "why": "Routing selects the backend, protocol translation changes how it is called, and request transformation edits fields such as headers.",
    "page": 60,
    "sourceType": "course"
  },
  {
    "id": "c5-27",
    "chapter": 5,
    "topic": "API gateways",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "All backend services are healthy, yet clients lose access whenever the only gateway instance restarts. Which change addresses the failure and helps detect it next time?",
    "options": [
      "Increase backend replicas and keep a single gateway with longer timeouts.",
      "Run redundant gateway instances, distribute traffic, and monitor their health.",
      "Add retries between internal services and monitor database reads.",
      "Cache gateway routes on the same instance and increase its memory."
    ],
    "answer": 1,
    "why": "One gateway instance can interrupt access to every service. Redundancy keeps another path available, and monitoring helps the team spot failures.",
    "page": 65,
    "sourceType": "course"
  },
  {
    "id": "c5-28",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "hard",
    "style": "fundamental",
    "prompt": "In the Kubernetes control plane, which component checks whether a client may submit a resource and validates the request before the resource is stored?",
    "options": [
      "The scheduler, when it checks node capacity",
      "The kubelet, when it reads the Pod specification",
      "etcd, when it stores the resource definition",
      "The API server, during authorization and validation"
    ],
    "answer": 3,
    "why": "The API server checks permissions and validates incoming requests. It communicates with etcd to persist cluster resources.",
    "page": 85,
    "sourceType": "course"
  },
  {
    "id": "c5-29",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A Pod has already been assigned to a healthy worker. Its runtime can start containers manually, but the node stops running probes and reporting Pod status. Which component should the operator check first?",
    "options": [
      "The kubelet on that worker",
      "The scheduler in the control plane",
      "The proxy that maintains Service network rules",
      "The API gateway that receives client requests"
    ],
    "answer": 0,
    "why": "The kubelet supervises assigned Pods on its node, runs probes, and reports status. Scheduling has already happened, and a working runtime alone cannot perform those duties.",
    "page": 90,
    "sourceType": "course"
  },
  {
    "id": "c5-30",
    "chapter": 5,
    "topic": "Infrastructure as Code",
    "difficulty": "hard",
    "style": "applied",
    "prompt": "After several manual changes, test and production behave differently. The team also needs to identify the last working setup and restore it. Which approach addresses both needs?",
    "options": [
      "Record resource metrics and add more capacity to the test environment.",
      "Keep separate snapshots of the application logs after each deployment.",
      "Use shared infrastructure definitions and keep their revision history in Git.",
      "Increase deployment frequency and make each environment’s changes by hand."
    ],
    "answer": 2,
    "why": "Applying common definitions reduces configuration drift. Git preserves earlier revisions so the team can inspect changes and restore an earlier configuration.",
    "page": 102,
    "sourceType": "course"
  },
  {
    "id": "b5-1",
    "chapter": 5,
    "topic": "Containers and orchestration",
    "difficulty": "easy",
    "style": "fundamental",
    "prompt": "Two standard Linux containers run on the same Linux host. Which resource do they share by design?",
    "options": [
      "A single writable application directory",
      "The host’s operating system kernel",
      "A single set of environment variables",
      "A common writable root filesystem"
    ],
    "answer": 1,
    "why": "The host kernel runs the isolated container processes. Each virtual machine, by comparison, boots its own kernel.",
    "audience": "junior",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.docker.com/learn/content/what-is-a-container/",
    "sourceLabel": "Docker Learn — Containers"
  },
  {
    "id": "b5-2",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "easy",
    "style": "applied",
    "prompt": "A web app in a Pod listens on localhost port 8080. A helper container in the same Pod needs to call it. Which address can the helper use directly?",
    "options": [
      "The cluster API server on port 8080",
      "The worker node’s public IP on port 8080",
      "A new external load balancer on port 8080",
      "localhost:8080"
    ],
    "answer": 3,
    "why": "Containers in one Pod share a network namespace. The helper can reach the app on the same loopback address and port.",
    "audience": "junior",
    "sourceType": "bonus",
    "sourceUrl": "https://kubernetes.io/docs/concepts/workloads/pods/",
    "sourceLabel": "Kubernetes — Pod networking"
  },
  {
    "id": "b5-3",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "A service is healthy, but a required dependency occasionally goes offline. The team wants traffic to pause during the outage without restarting the application. Which probe design fits?",
    "options": [
      "Fail the liveness probe whenever the dependency is unreachable.",
      "Check the dependency only in a startup probe.",
      "Include the dependency in readiness and use liveness to check the application itself.",
      "Fail both readiness and liveness as soon as the dependency goes offline."
    ],
    "answer": 2,
    "why": "A failed readiness check takes the Pod out of normal Service traffic. A separate liveness check avoids restarting a healthy application during a dependency outage.",
    "audience": "senior",
    "sourceType": "bonus",
    "sourceUrl": "https://kubernetes.io/docs/concepts/workloads/pods/probes/",
    "sourceLabel": "Kubernetes — Container probes"
  },
  {
    "id": "b5-4",
    "chapter": 5,
    "topic": "Serverless computing",
    "difficulty": "hard",
    "style": "scenario",
    "prompt": "An event can reach a Lambda function more than once. The function credits a customer account. Which design keeps a second delivery from crediting it again?",
    "options": [
      "Generate a new transaction identifier for each invocation.",
      "Record the event ID and apply the credit in one atomic operation only if the ID is new.",
      "Limit concurrency to one so duplicate events execute in sequence.",
      "Increase the timeout so each invocation has longer to finish."
    ],
    "answer": 1,
    "why": "Idempotent processing gives repeated deliveries the same effect as one. Using a stable event ID and recording it with the credit prevents duplicates even when invocations overlap.",
    "audience": "senior",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html",
    "sourceLabel": "AWS Lambda — Best practices"
  },
  {
    "id": "b5-5",
    "chapter": 5,
    "topic": "Serverless computing",
    "difficulty": "medium",
    "style": "scenario",
    "prompt": "An interviewer describes a Lambda function that creates thumbnails in the same S3 bucket that triggers it on every upload. How can the team keep one bucket and avoid a loop?",
    "options": [
      "Trigger only on the originals/ prefix and write thumbnails under resized/.",
      "Change each thumbnail’s filename but keep triggering on every upload.",
      "Limit the function to one concurrent invocation and keep the trigger unchanged.",
      "Increase the function timeout before uploading each thumbnail."
    ],
    "answer": 0,
    "why": "Filtering the trigger to the input prefix keeps output files from starting the function again. A new filename alone still produces an upload event.",
    "audience": "interview",
    "sourceType": "bonus",
    "sourceUrl": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html",
    "sourceLabel": "AWS Lambda — S3 notifications"
  },
  {
    "id": "b5-6",
    "chapter": 5,
    "topic": "Kubernetes",
    "difficulty": "medium",
    "style": "applied",
    "prompt": "A Kubernetes Deployment runs image v1 with three replicas. The team changes the image to v2, scales to six replicas, then rolls back to the v1 revision. With no autoscaler, what is the desired state?",
    "options": [
      "Image v2 with three replicas",
      "Image v2 with six replicas",
      "Image v1 with three replicas",
      "Image v1 with six replicas"
    ],
    "answer": 3,
    "why": "Deployment rollback restores the earlier Pod template, including the image. Scaling changes the desired replica count separately, so it stays at six.",
    "audience": "interview",
    "sourceType": "bonus",
    "sourceUrl": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
    "sourceLabel": "Kubernetes — Deployment revisions"
  }
];
