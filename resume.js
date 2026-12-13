// ─────────────────────────────────────────────────────────────
// Resume content. Used by the "Experience" section on index.html
// and by resume.html (the printable page that resume.pdf is made from).
//
// Public site: keep the phone number and street address out of here.
//
// To refresh resume.pdf after editing this file, run from this folder:
//   & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD\resume.pdf" "file:///$PWD/resume.html"
// ─────────────────────────────────────────────────────────────

window.RESUME = {
  location: "Houston, TX",
  summary:
    "Network and security engineer experienced across current and legacy networking platforms. " +
    "Designs, implements and maintains network infrastructure, schedules major maintenance and " +
    "upgrades, and automates network work with Python, keeping communication smooth between " +
    "staff, clients and management.",

  experience: [
    {
      title: "Network Operations Engineer",
      org: "Memorial Hermann Health System",
      place: "Houston, TX (Remote)",
      dates: "09/2023 – Present",
      bullets: [
        "Network and systems monitoring with SolarWinds.",
        "IP addressing and reservations with Infoblox.",
        "Troubleshooting and monitoring of Brocade, Cisco and Aruba switches and routers.",
        "Monitoring of Aruba wireless network devices and VMware vCenter.",
        "Remote desktop management of Windows Server systems.",
        "Working with legacy systems such as IBM Mainframe.",
      ],
    },
    {
      title: "Network Systems Engineer",
      org: "T-Mobile",
      place: "Houston, TX (Remote)",
      dates: "10/2019 – 07/2023",
      bullets: [
        "T-Mobile network systems migration, including migrating Cisco network configurations.",
        "Developed methods of procedure (MOPs) used to migrate and integrate network systems.",
        "T-Mobile 5G and 4G network systems integration.",
        "Configuration and validation of Cisco ASR and ISR routers and Nexus switches.",
        "Network systems automation with Python.",
        "Configuration analysis and troubleshooting, working with the team to resolve issues.",
        "Routing protocols: OSPF, BGP and EIGRP.",
        "Ticketing with ServiceNow and PIER; monitoring with Netcool and SevOne.",
        "Monitoring and alarming systems: OneConsole, OneData, Netexpert and OVO.",
        "T-Mobile network tools including MFNA, EDR and TACACS.",
        "Telecommunication protocol configuration analysis (DRA, PCRF/PCF).",
        "Project integration documentation, analysis and follow-up.",
        "Professional communication with vendors and customers.",
      ],
    },
    {
      title: "Network and Security Systems Engineer",
      org: "MEGlobal",
      place: "Freeport, TX",
      dates: "08/2019 – 10/2019",
      bullets: [
        "Network and systems device configuration and administration.",
        "Cisco firewall and Firepower administration through FMC (Firepower Management Center).",
        "IBM QRadar SIEM administration.",
        "SolarWinds monitoring tool administration.",
        "Symantec SEPM antivirus server configuration and administration.",
        "Network systems design documentation and analysis.",
        "Acronis backup software administration.",
      ],
    },
    {
      title: "Network Engineer (Contract)",
      org: "Honeywell",
      place: "Houston, TX",
      dates: "08/2017 – 06/2019",
      bullets: [
        "Full configuration and administration of layer 2 and layer 3 switches and routers.",
        "Configured, administered and troubleshot Cisco ASA and Tofino industrial control firewalls.",
        "Industrial network levels per ISA-95 (five levels, starting at level 0).",
        "Designed and implemented FTE (Fault Tolerant Ethernet) network standards.",
        "Redundant network design and implementation with HSRP.",
        "Configured and troubleshot routing protocols (OSPF, EIGRP, static).",
        "Cisco wireless controller and access point configuration.",
        "Managed network traffic using QoS and access lists.",
        "Security features on layer 2 and layer 3 devices; operating system hardening and physical security analysis.",
        "Installed and configured WhatsUp Gold to monitor network and systems devices.",
        "Installed, maintained and patched Honeywell Experion PKS R500 and R500.2 servers.",
        "Installed and configured Console, Flex, FW, EW and RCI machines against project standards.",
        "Set up a dedicated NTP server and NTP settings on network and system devices.",
        "Switch StackWise configuration and management.",
        "SNMP, NTP, SSH and HTTP protocols; packet capture and analysis.",
        "Network reports to analyze and plan performance improvements.",
        "Maintained McAfee server security and deployed it to all project nodes.",
        "Windows server and workstation configuration assessment.",
        "Virtualization with VMware, VirtualBox and KVM.",
        "USB drive encryption device configuration (SMX).",
        "Documented and audited network and systems devices; factory acceptance testing (FAT).",
      ],
    },
    {
      title: "Network / Project Supervisor",
      org: "Republic Parking Systems",
      place: "Houston, TX",
      dates: "02/2015 – 06/2017",
      bullets: [
        "Managed LAN/WAN infrastructure including Cisco routers and switches.",
        "Configured and maintained static and dynamic routing (RIPv1/2, IGRP, EIGRP, OSPF).",
        "Layer 2 security: dedicated VLAN ID for trunk ports, non-trunking user ports, port security.",
        "Handled STP, VTP and VLAN issues on Catalyst 2900, 3500, 3600 and 3750 switches.",
        "Troubleshot network problems and IP address conflicts.",
        "Maintained ticket vending parking machines and resolved issues during business hours.",
        "Communicated with customers and senior management.",
      ],
    },
  ],

  education: [
    { degree: "B.S. Information Technology", school: "University of Houston–Clear Lake, Houston, TX", year: "2016" },
    { degree: "Associate level, Systems Administration", school: "Houston Community College, Houston, TX", year: "2014" },
    { degree: "B.S. Applied Physics", school: "University of Asmara, Asmara, Eritrea", year: "2003" },
  ],

  skills: [
    { group: "Routing", items: ["OSPF", "EIGRP", "BGP", "RIP", "Static routing", "HSRP", "GLBP"] },
    { group: "Switching", items: ["VLAN", "VTP", "STP / RSTP / MSTP", "EtherChannel", "PVLAN", "802.1Q", "QoS"] },
    { group: "WAN", items: ["MPLS", "SD-WAN (Viptela)", "DMVPN", "PPP", "HDLC", "Frame Relay"] },
    { group: "Security", items: ["Palo Alto firewalls", "Cisco ASA", "Cisco Firepower", "VPN", "ACLs", "NAT/PAT", "TACACS+", "RADIUS", "AAA"] },
    { group: "Wireless", items: ["Aruba", "Cisco WLC", "802.11x", "WPA/WPA2"] },
    { group: "Hardware", items: ["Cisco Catalyst", "Nexus", "ISR / ASR", "Brocade", "Aruba"] },
    { group: "Monitoring", items: ["SolarWinds", "WhatsUp Gold", "SNMP", "Wireshark", "Netcool", "SevOne", "IBM QRadar"] },
    { group: "Systems", items: ["Windows Server", "Windows 7/8/10", "Red Hat", "Ubuntu", "VMware", "VirtualBox", "KVM", "Infoblox"] },
    { group: "Automation", items: ["Python", "Paramiko", "Visual Basic"] },
  ],
};
