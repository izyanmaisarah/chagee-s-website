/* =========================================
   CHAGEE MALAYSIA
   GLOBAL STORES JAVASCRIPT
   Complete Store Directory
========================================= */

"use strict";


/* =========================================
   COMPLETE STORE DATA
========================================= */

const storeData = [

    /* =====================================
       LIST FIRST
    ===================================== */

    {
        name: "CHAGEE MY WOLO KL",
        address: "Part of Ground and Mezzanine Floors, WOLO Kuala Lumpur, Corner of Jalan Bukit Bintang, 55100 Kuala Lumpur."
    },
    {
        name: "CHAGEE MY MID VALLEY KL",
        address: "Unit 27-G, Ground Floor, Boulevard Office, Lingkaran Syed Putra, Mid Valley City, 59200 Kuala Lumpur, Federal Territory of Kuala Lumpur."
    },
    {
        name: "CHAGEE SRI PETALING",
        address: "No.127G, Jalan Radin Bagus, Bandar Baru Sri Petaling, 57000 Kuala Lumpur."
    },
    {
        name: "CHAGEE SUNWAY VELOCITY",
        address: "Unit G-15, Ground Floor, Lingkaran SV, Sunway Velocity, 55100 Federal Territory of Kuala Lumpur."
    },
    {
        name: "CHAGEE SUNWAY PYRAMID",
        address: "LG2.142B Sunway Pyramid Mall, No 3, Jalan Pjs 11/15, Bandar Sunway, 46150 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE PAVILION KUALA LUMPUR",
        address: "Lot L6.43.00, 168, Jln Bukit Bintang, Bukit Bintang, 55100 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur"
    },
    {
        name: "CHAGEE TAMAN SAHABAT",
        address: "D' Tea Pavillion Taman Sahabat, Lot 1450, Lorong Song 3C, Tabuan Height, 93350 Kuching, Sarawak."
    },
    {
        name: "CHAGEE PAVILION BUKIT JALIL",
        address: "Lot 3.78.00, Pavilion Bukit Jalil, No. 2, Persiaran Jalil 8, Bandar Bukit Jalil, 57000 Kuala Lumpur."
    },
    {
        name: "CHAGEE PETALING STREET",
        address: "10, Jalan Sultan, City Centre, 50000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE SUNWAY PYRAMID FLAGSHIP",
        address: "OB5.G.2, Oasis Boulevard, Ground Floor, Sunway Pyramid Mall, No 3, Jalan Pjs 11/15, Bandar Sunway, 46150 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE GENTING SKY AVENUE",
        address: "Lot No. T2-13A of Level T2, SkyAvenue, Genting Highlands Resort, 69000 Genting Highlands, Pahang, Malaysia."
    },
    {
        name: "CHAGEE MY CITTA MALL",
        address: "Unit G-15, Citta Mall, Jalan PJU 1a/48 Pusat Perdagangan Dana 1, 47301 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE MY AEON BUKIT MERTAJAM",
        address: "Lot G06 & G06A, Ground Floor, AEON Bukit Mertajam, Jalan Rozhan, 14000 Bukit Mertajam, Pulau Pinang."
    },
    {
        name: "CHAGEE BOULEVARD COMMERCIAL CENTRE MIRI",
        address: "Lot 2376, Ground Floor & First Floor, Boulevard Commercial Centre, Jalan Boulevard 1, 98000 Miri, Sarawak."
    },
    {
        name: "CHAGEE SKS CITY MALL JBCC",
        address: "L2-23 & L2-23AA, Level 2, SKS City Mall JBCC, Jalan Storey, 80300 Johor Bahru."
    },
    {
        name: "CHAGEE MY Shell MEX SB DT",
        address: "PT83499, MAJU EXPRESSWAY SOUTHBOUND, 43300, SERI KEMBANGAN, SELANGOR."
    },
    {
        name: "CHAGEE MY Lotus Ampang",
        address: "No 13 & 13 (External Seating), Ground Floor, Lotus Ampang, Jalan Pandan Prima, Dataran Pandan Prima, 55100 Kuala Lumpur."
    },


    /* =====================================
       LIST SECOND
    ===================================== */

    {
        name: "CHAGEE Tarcor Park Malacca",
        address: "188-15, (G2), Jalan Persisiran Pantai Limbongan, 75200 Melaka"
    },
    {
        name: "CHAGEE MY KANGAR JAYA MALL",
        address: "LOT GF-01, KANGAR JAYA MALL LOT 20683,MUKIM SERIAB, PERLIS INDERA KAYANGAN"
    },
    {
        name: "CHAGEE MY NU EMPIRE",
        address: "Lot G-28 & G-28S, Ground Floor, Empire Shopping Gallery, Jalan SS 16/1, SS 16, 47500 Subang Jaya, Selangor"
    },
    {
        name: "CHAGEE MY Gurney Plaza Flagship",
        address: "Unit 170-G-42 & G-42, Gurney Plaza, Persiaran Gurney, 10250 George Town, Pulau Pinang."
    },
    {
        name: "CHAGEE MY Megah Rise Mall",
        address: "Lot G-10 & G-11, Ground Floor, Megah Rise Mall, Jalan SS 24/8, Taman Megah, 47301 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE MY Senai Airport",
        address: "Lot S7 & S8, Aeromall, Johor Bahru Senai International Airport, 81250 Johor Bahru, Johor Darul Ta'zim"
    },
    {
        name: "CHAGEE MY KL East Mall",
        address: "Lot G1-28, Ground Floor 1, KL East Mall, 832, Jalan Lingkaran Tengah 2, KL Timur, 53100 Kuala Lumpur"
    },
    {
        name: "CHAGEE MY Tamarind Square",
        address: "D3-03-09, Tamarind Square, Persiaran Multimedia, Cyber 10, 63000 Cyberjaya, Selangor."
    },
    {
        name: "CHAGEE MY Vivacity Megamall",
        address: "Lot G-K008, Ground Floor, Vivacity Megamall, Q112B, 93350 Kuching, Sarawak"
    },
    {
        name: "CHAGEE MY Lotus Tanjung Pinang",
        address: "No G4, Ground Floor, Lotus's Tanjung Pinang, No 1, Jalan Seri Tanjung Pinang, Tanjung Tokong, 10470 Penang."
    },
    {
        name: "CHAGEE MY East Coast Mall",
        address: "GF-06 & GF-06 Alfresco, Ground Floor, East Coast Mall, Jalan Putra Square 6, Putra Square, 25300 Kuantan, Pahang"
    },
    {
        name: "CHAGEE MY Summer Mall",
        address: "Lot GF-P4, Ground Floor, Summer Mall, Lot 7455, Block 1, Jln Datuk Mohammad Musa, 94300 Kota samarahan, Sarawak"
    },
    {
        name: "CHAGEE MY AEON Bandaraya Melaka",
        address: "Lot G90, Ground Floor, AEON Bandaraya Melaka Shopping Centre, 2, Jalan Lagenda 2, Taman 1Lagenda, 75400 Melaka."
    },
    {
        name: "CHAGEE MY Plaza Merdeka",
        address: "Unit G-46, Ground Floor, Plaza Merdeka, Lot 88, Jalan Pearl, 93000, Sarawak."
    },
    {
        name: "CHAGEE MY IOI Mall Damansara",
        address: "Lot CC-01A & 02, Concourse Floor, IOI Damansara Mall, 2A, Persiaran Surian, Tropicana Indah, 47810 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE MY Melawati Mall",
        address: "Unit GF-28, Ground Floor, Melawati Mall, 355, Jalan Bandar Melawati, Pusat Bandar Melawati, 53100 Kuala Lumpur, Selangor."
    },
    {
        name: "CHAGEE MY AEON Taman Equine",
        address: "Lot LG05, AEON Taman Equine Shopping Center, No. 2, Jalan Equine, Taman Equine, Bandar Putra Permai, 43000 Seri Kembangan, Selangor."
    },
    {
        name: "CHAGEE MY Lotus Kuala Selangor",
        address: "Lot 26 + 26 External, Jalan Medan Niaga 2, Medan Niaga Kuala Selangor, 45000 Kuala Selangor, Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE MY Sunway Kluang Mall",
        address: "Lot No. G-10, Ground Floor, Kluang Mall, Jln Rambutan, Taman Suria, 86000 Kluang, Johor Darul Ta'zim."
    },
    {
        name: "CHAGEE MY Bintang Megamall Miri",
        address: "Lot G.19A, Ground Floor, Bintang Megamall, Lot 1264, Jalan Miri Pujut, Bintang Jaya, 98000 Miri, Sarawak."
    },
    {
        name: "CHAGEE MY Lotus Kepong",
        address: "G12A + G12A External Seating, Lotus's Kepong, No.3, Jalan 7A/62A, Bandar Menjalara, 52200 Kuala Lumpur."
    },
    {
        name: "CHAGEE MY Tasek Central",
        address: "L1-80, Level 1, Tasek Central, 2, Jalan Pendekar 16, Taman Ungku Tun Aminah, 81300 Johor Bahru, Johor Darul Ta'zim."
    },
    {
        name: "CHAGEE MY Lucerne Residences",
        address: "Unit 1-26, Lucerne Residences, Jalan Sungai Tiram 6, 11900 Bayan Lepas, Pulau Pinang."
    },
    {
        name: "CHAGEE MY Bangi Seksyen 7",
        address: "Unit 60, Ground Floor, Jalan 7/7a, Seksyen 7, 43650 Bangi, Selangor."
    },
    {
        name: "CHAGEE MY Setapak Central",
        address: "Unit G-50, Ground Floor, Setapak Central Mall, 53300 Setapak, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE MY Sentul Point",
        address: "A-G-18, Sentul Point, 8, Jalan Sentul Pasar, Sentul, 51000 Kuala Lumpur."
    },
    {
        name: "CHAGEE MY Semporna",
        address: "Lot 31, Ground Floor, Semporna Seafront Resort Township, 91300 Semporna, Sabah."
    },
    {
        name: "CHAGEE MY Labuan",
        address: "Ground & First Floor, U0383, Jalan Bunga Anggereik, 87000 Wilayah Persekutuan Labuan."
    },
    {
        name: "CHAGEE MY Alam Damai",
        address: "No. 2, Ground Floor, Jalan Damai Perdana 1/8A, Bandar Damai Perdana, 43200 Cheras, Selangor."
    },
    {
        name: "CHAGEE MY Sunway Square",
        address: "L1-4, Level One, Sunway Square, Jalan Lagoon Selatan, Bandar Sunway, 47500 Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE MY Pusat Perniagaan Cengal Metro",
        address: "No. 10-G, Jalan PPC 1, Pusat Perniagaan Cengal, 08000 Sungai Petani, Kedah"
    },
    {
        name: "CHAGEE MY The Campus",
        address: "Lot G-06, The Campus, Batu 5, Jalan Kerja Ayer Lama, Ampang Jaya 68000, Ampang."
    },


    /* =====================================
       LIST THIRD
    ===================================== */

    {
        name: "CHAGEE MY Southville City",
        address: "A-G-12, Savanna Lifestyle Shop, Jalan Southville 2, Southville City, 43800 Dengkil, Selangor"
    },
    {
        name: "CHAGEE MY Larkin Jaya",
        address: "NO. 9, JALAN GERODA 2/1, LARKIN JAYA, 80350 JOHOR BAHRU, JOHOR."
    },
    {
        name: "CHAGEE MY Teluk Cempedak",
        address: "No. 69 GF, Jalan Telok Sisek, Teluk Cempedak, 25050. Kuantan, Pahang."
    },
    {
        name: "CHAGEE MY Batang Kali",
        address: "No. 3 (Ground Floor), Jalan Mahagoni 7/1A, Seksyen 4, Perniagaan Jalan Mahagoni, 44300 Batang Kali, Selangor."
    },
    {
        name: "CHAGEE MY Pelangi Avenue",
        address: "No. 03, Blok A, Pusat Komersial Pelangi, Jalan Sri Pelangi 4, Taman Pelangi, 80400 Johor Bahru, Johor."
    },
    {
        name: "CHAGEE MY Bandar Bukit Raja",
        address: "No. 14G (Ground Floor), Jalan Rodat 2/KU5, Bandar Bukit Raja, 41050 Klang, Selangor."
    },
    {
        name: "CHAGEE MY Setia Taipan",
        address: "No. 64-G, Jalan Setia Gemilang BM U13/BM, 40170 Setia Alam, Selangor."
    },
    {
        name: "CHAGEE MY The Mines",
        address: "Unit L3-18B (Prov), The Mines Shopping Mall, Jalan Dulang, Mines Wellness City, L3-18B(P), 43300 Seri Kembangan, Selangor."
    },
    {
        name: "CHAGEE MY 1st Avenue",
        address: "G-03, 05A, 12 & G-03A, Ground Floor, 1st Avenue, 182, Jalan Magazine, 10300 George Town, Pulau Pinang."
    },
    {
        name: "CHAGEE MY Radia Commercial",
        address: "No. G-17, Komersial Radia, Persiaran Arked, Bukit Jelutong, Seksyen U8, 40150 Shah Alam, Selangor."
    },
    {
        name: "CHAGEE MY KB Mall",
        address: "Lot G26, Ground Floor, KB Mall, 1, Jalan Hamzah, Bandar Kota Bharu, 15050 Kota Bharu, Kelantan."
    },
    {
        name: "CHAGEE MY Publika Shopping Gallery",
        address: "Lot No. 54 & 55, Level G2, Publika Shopping Gallery, 1, Jalan Dutamas 1, Solaris Dutamas, 50480 Kuala Lumpur."
    },
    {
        name: "CHAGEE MY AEON Shah Alam",
        address: "Lot G57, Ground Floor, AEON Mall, 1, Jalan Akuatik 13/64, Seksyen 13, 40100 Shah Alam, Selangor."
    },
    {
        name: "CHAGEE MY AEON Bandar Dato Onn",
        address: "Lot GB2, Ground Floor, AEON Mall, 3, Jalan Dato' Onn 3, Bandar Dato Onn, 81100 Johor Bahru, Johor Darul Ta'zim."
    },
    {
        name: "CHAGEE MY Batu Pahat Mall",
        address: "Lot G-73A, Ground Floor, Batu Pahat Mall, Jalan Kluang, 83000 Batu Pahat, Johor."
    },
    {
        name: "CHAGEE MY Damansara Uptown",
        address: "No. 69, Ground Floor, Jalan SS 21/37, Damansara Utama, 47400 Petaling Jaya, Selangor"
    },
    {
        name: "CHAGEE MY Puncak Jalil",
        address: "No. 60, Ground Floor, Jalan PUJ 3/2, Taman Puncak Jalil, Pusat Bandar Putra Permai, 43300 Seri Kembangan, Selangor."
    },
    {
        name: "CHAGEE MY Kota Warisan",
        address: "Unit 65-G (Ground Floor), Jalan Warisan Sentral 1, KIP Sentral, 43900 Sepang, Selangor."
    },
    {
        name: "CHAGEE MY AEON Seri Manjung",
        address: "G-71, Aeon Seri Manjung, Pusat Perniagaan, Jalan Manjung Point 3, 32040 Seri Manjung. Perak."
    },
    {
        name: "CHAGEE MY Quill City Mall",
        address: "G-12, Ground Floor, Quill City Mall, Jalan Sultan Ismail, 50250 Kuala Lumpur."
    },
    {
        name: "CHAGEE MY Rasah Prima",
        address: "Lot 52-G, Jalan Rasah Prima 3, Pusat Komersial Rasah Prima, 70100 Seremban, Negeri Sembilan."
    },
    {
        name: "CHAGEE MY Petros MFS Batu Kawa DT",
        address: "Lot 7797, Block 225, Kuching North Land District, 93250 Kuching Sarawak."
    },
    {
        name: "CHAGEE MY Subang Parade",
        address: "Lot G27A(1), GC03A(i)&(ii) & GC05, Ground Floor, Subang Parade Shopping Centre, 5, Jalan SS16/1, 47500 Subang Jaya, Selangor."
    },
    {
        name: "CHAGEE MY Sutera Mall",
        address: "GF-256 & GF-257, Sutera Mall, Jalan Sutera Tanjung 8/4, Taman Sutera Utama, 81300 Skudai, Johor Darul Ta'zim."
    },
    {
        name: "CHAGEE MY Petaling Jaya",
        address: "No. 38, Ground Floor, Jalan 52/4, PJ New Town, 46200 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE MY Mutiaramas Gemilang Bentong",
        address: "P3-G & P9-2, Jalan MG 1, Pusat Perniagaan Mutiara Gemilang, 28700 Bentong, Pahang."
    },
    {
        name: "CHAGEE MY Pusat Komersial Changlun",
        address: "Lot 82, Ground Floor, Pusat Komersial Changlun, Jalan Taman Merbau, Kampung Baru Changloon, 06100 Changlun, Kedah."
    },
    {
        name: "CHAGEE MY Aman Suria",
        address: "A-G-38, Jalan PJU 1/43, Aman Suria, 47301 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE MY Meranti Jaya",
        address: "123, Jalan Meranti Jaya 3/1, Taman Meranti Jaya, 47100 Puchong, Selangor."
    },
    {
        name: "CHAGEE MY Sunway Putra Mall",
        address: "No. G-1-8 & G-1-9, Ground Floor, Sunway Putra Mall. 100, 50350 Kuala Lumpur."
    },
    {
        name: "CHAGEE MY BMC Mall",
        address: "G.22 & G.22L, BMC Mall, Jalan Temenggung 21/9, Bandar Mahkota Cheras, 43200, Selangor."
    },
    {
        name: "CHAGEE MY KTCC Mall",
        address: "LOT G-25, Ground floor, KTCC Mall, 219, Jalan Sultan Zainal Abidin, 20200 Kuala Terengganu, Terengganu."
    },
    {
        name: "CHAGEE MY Lakefields Sungai Besi",
        address: "25, Jalan Tasik Utama 3, The Trillium, Lake Fields, Sungai Besi, 57000 Kuala Lumpur."
    },
    {
        name: "CHAGEE MY Setia Ecohill",
        address: "NO 37 (Ground Floor), Jalan Ecohill 1/5B, SETIA ECOHILL TAIPAN, 43500 Semenyih, Selangor."
    },


    /* =====================================
       LIST FOURTH
    ===================================== */

    {
        name: "CHAGEE KEPONG MENJALARA",
        address: "No. 29-G, Jalan 11/62A, Bandar Menjalara, Kepong 52200, Kuala Lumpur."
    },
    {
        name: "CHAGEE MOUNT AUSTIN",
        address: "No.2, Jalan Austin Height 8/4, Taman Mount Austin, 81100 Johor Bahru, Johor."
    },
    {
        name: "CHAGEE TOPPEN SHOPPING CENTRE",
        address: "Lot L1.105, Toppen Shopping Centre, Taman Desa Tebrau, 81100 Johor Bahru, Johor."
    },
    {
        name: "CHAGEE KIMBERLY STREET",
        address: "No.39, Lebuh Kimberly, Georgetown, 10100 Georgetown, Penang."
    },
    {
        name: "CHAGEE SS2",
        address: "No.43, Jalan SS2/64, 47300 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE CHERAS TRADERS SQUARE",
        address: "No.53A-G, Jalan Dataran Cheras 3, Dataran Perniagaan Cheras, 43200 Cheras, Selangor."
    },
    {
        name: "CHAGEE KUANTAN STAR CITY",
        address: "A-29, Ground Floor, Lorong Seri Kuantan 80, Starcity, 25300 Kuantan, Pahang."
    },
    {
        name: "CHAGEE BANDAR PUTERI",
        address: "No.11, Jalan Puteri 1/4, Bandar Puteri, 47100 Puchong, Selangor."
    },
    {
        name: "CHAGEE ICON CITY",
        address: "No.27-G, Jalan Icon City, 14000 Bukit Mertajam, Penang."
    },
    {
        name: "CHAGEE IPOH PARADE",
        address: "Lot G26B, Ground Floor, Ipoh Parade, No.105, Jalan Sultan Abdul Jalil, Greentown, 30450 Ipoh, Perak, Malaysia."
    },
    {
        name: "CHAGEE THE GARDENS MALL",
        address: "Lot T-K01, Third Floor, The Gardens Mid Valley City, Lingkaran Syed Putra, 59200 Kuala Lumpur."
    },
    {
        name: "CHAGEE SOLARIS MONT KIARA",
        address: "Unit No. J-0G-04, Ground Floor, No.2, Jalan Solaris, Solaris Mont’ Kiara, Off Jalan Duta Kiara, 50480 Kuala Lumpur."
    },
    {
        name: "CHAGEE BUKIT TINGGI",
        address: "No. 32-0 & 32-1, Lorong Batu Nilam 21A, Bandar Bukit Tinggi, 41200 Klang."
    },
    {
        name: "CHAGEE TAMAN SUTERA UTAMA",
        address: "No. 92, Jalan Sutera Tanjung 8/3, Taman Sutera Utama, 81300 Skudai, Johor"
    },
    {
        name: "CHAGEE KEPONG RIMBUNAN",
        address: "No. 102A, Ground Floor, Jalan Rimbunan Raya, Laman Rimbunan Kepong, 52100 Kuala Lumpur."
    },
    {
        name: "CHAGEE KOTA DAMANSARA",
        address: "Unit B-6-G, Sunway Giza Mall, No.2 Jalan PJU 5/14, Dataran Sunway, Kota Damansara, 47810 Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE IOI CITY MALL",
        address: "G-K05, IOI City Mall, Lebuh IRC, IOI Resort City, 62502 Putrajaya, Selangor."
    },
    {
        name: "CHAGEE SS15",
        address: "No 68, Jalan SS 15/4, Ss 15, 47500 Subang Jaya, Selangor"
    },
    {
        name: "CHAGEE TAIPAN USJ",
        address: "No.36, Jalan USJ 10/1E, Taipan, UEP Subang Jaya, 47620 Selangor."
    },
    {
        name: "CHAGEE BATU PAHAT",
        address: "No.30 (Ground Floor), Jalan Desa Botani 1, Taman Desa Botani, 83000 Batu Pahat, Johor."
    },
    {
        name: "CHAGEE BUTTERWORTH",
        address: "No.28, Butterworth Business Centre, Jalan Raja Uda, Butterworth, 12300, Pulau Pinang."
    },
    {
        name: "CHAGEE SETAPAK",
        address: "Unit Shop 18, The Palette Hub Komersial Danau Kota, No. 8, Jalan Langkawi, 53300 Kuala Lumpur."
    },
    {
        name: "CHAGEE MUAR",
        address: "No.1, Ground Floor, Jalan Pesta 1/5, Off Jalan Bakri Taman Tun Dr. Ismail, 84000 Muar, Johor."
    },
    {
        name: "CHAGEE PERMAS JAYA",
        address: "No. 10, Jalan Permas 10/5, Bandar Baru Permas Jaya, Johor Bahru 81750, Johor"
    },
    {
        name: "CHAGEE SETIA ALAM",
        address: "No.9-1-2, Jalan Setia Prima (H) U13/H, Setia Alam Seksyen U13, 40170 Shah Alam, Selangor."
    },
    {
        name: "CHAGEE SURIA SABAH",
        address: "Plaza 1 and 2, Ground floor, Suria Sabah Shopping Mall, 1 Jalan Tun Fuad Stephens, Kota Kinabalu 88000."
    },
    {
        name: "CHAGEE TAMAN SEGAR",
        address: "No. 54, Jalan Manis 3, Taman Bukit Segar, 56100 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE SEREMBAN GATEWAY",
        address: "No. 5B-G, Gerbang Seremban, Off Jalan Sungai Ujong, 70200 Seremban, Negeri Sembilan."
    },
    {
        name: "CHAGEE KAMPAR",
        address: "No. 23, Jalan Batu Karang, Taman Bandar Baru, 31900 Kampar Perak."
    },
    {
        name: "CHAGEE KLUANG",
        address: "15(GF), Jalan Langsat, 86000 Kluang, Johor."
    },
    {
        name: "CHAGEE SUNWAY CARNIVAL",
        address: "Lot 1F-K15, Sunway Carnival Mall 3068, Jalan Todak Pusat Bandar Seberang Jaya, Seberang Jaya, 13700 Perai, Pulau Pinang."
    },
    {
        name: "CHAGEE PANDAN INDAH",
        address: "24G, Jalan Pandan Indah 4/6a, Pandan Indah, 55100 Kuala Lumpur, Selangor."
    },
    {
        name: "CHAGEE SUTERA AVENUE",
        address: "Unit No. A-G-16, Lot 16, Ground floor, Block A, Lorong Lebuh Sutera, Sutera Avenue, Sembulan, 88100 Kota Kinabalu, Sabah."
    },
    {
        name: "CHAGEE KULAI",
        address: "263, Jalan Kenanga 29/8, Indahpura, 81000 Kulai, Johor."
    },
    {
        name: "CHAGEE SUNGAI LONG",
        address: "35, Jalan SL 1/4 , Bandar Sungai Long, 43000 Kajang, Selangor."
    },
    {
        name: "CHAGEE THE SPRING KUCHING",
        address: "KG11B, Ground Floor, 304, Persiaran, 93300 Kuching, Sarawak."
    },
    {
        name: "CHAGEE OLIVE HILL",
        address: "G-7, Jalan BS 3/12, Taman Bukit Serdang, Seksyen 3, 43300 Seri Kembangan, Selangor."
    },
    {
        name: "CHAGEE MID VALLEY SOUTHKEY",
        address: "S-038A, Second Floor, 1, Persiaran Southkey 1, Southkey, 80150 Johor Bahru, Johor."
    },
    {
        name: "CHAGEE KOTA KEMUNING",
        address: "33G, Jalan Anggerik Vanilla X 31/X, Kota Kemuning, 40460 Shah Alam, Selangor."
    },


    /* =====================================
       LIST FIFTH
    ===================================== */

    {
        name: "CHAGEE GATEWAY KLIA2",
        address: "L2-60A, Level 2, Terminal KLIA 2, KL International Airport Jalan KLIA 2/1 64000 KLIA, Sepang Selangor Darul Ehsan, Malaysia."
    },
    {
        name: "CHAGEE ANGGUN CITY",
        address: "97-1, Persiaran Anggun City, Pusat Komersial Anggun City, 48000 Rawang, Selangor."
    },
    {
        name: "CHAGEE EXPRESS PARADIGM MALL",
        address: "CF-56(P), Paradigm Mall, No.1, Jalan SS7/ 26A, Kelana Jaya, 47301 Petaling Jaya, Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE EXPRESS MAIN PLACE",
        address: "LG-26 & LG-27, LG Floor, Main Place Mall, Jalan USJ 21/10, Persiaran Kewajipan, 47630, UEP Subang Jaya, Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE QUEENSBAY MALL",
        address: "3F-026, Queensbay Mall, 100 Persiaran Bayan Indah 11900 Bayan Lepas, Pulau Pinang"
    },
    {
        name: "CHAGEE AVENUE K",
        address: "C-13, Level C, Avenue K, 156, Jalan Ampang, Kampung Baru, 50450 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE THE SPRING BINTULU",
        address: "GE45, Ground Floor, The Spring Bintulu Shopping Centre,Lot 4282, Jalan Tun Abdul Razak, 97000 Bintulu, Sarawak, Malaysia."
    },
    {
        name: "CHAGEE PEARL POINT",
        address: "G-02, Ground Floor, Pearl Shopping Gallery, No. 599, Jln Klang Lama, Taman United, 58000 Kuala Lumpur."
    },
    {
        name: "CHAGEE TAWAU",
        address: "No.8, Lot.15, T2@Apas, Jalan T2, Mile 1, Jalan Apas, 91000 Tawau, Sabah."
    },
    {
        name: "CHAGEE AEON MALURI",
        address: "Lot G08, AEON STYLE Taman Maluri, Jalan Jejaka, Maluri, 55100 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE THE EXCHANGE 106",
        address: "G-26A, Exchange 106 @ TRX, Menara TRX, Lingkaran TRX, Tun Razak Exchange, 55188 Kuala Lumpur."
    },
    {
        name: "CHAGEE ECO BOTANIC",
        address: "No 23, Jalan Eko Botani 3/5, Taman Eko Botani, 79100 Iskandar Puteri, Johor."
    },
    {
        name: "CHAGEE AMAN CENTRAL",
        address: "G-61 & G-73, Aman Central, Lebuhraya Darul Aman, 05100 Alor Setar, Kedah."
    },
    {
        name: "CHAGEE BOND SQUARE",
        address: "Lot 9, No.19, Ground Floor Jalan Niaga Simee 1, Bond Square, Pusat Perniagaan Simee, 31400 Ipoh, Perak Darul Ridzuan."
    },
    {
        name: "CHAGEE KULIM",
        address: "No.33 & 33-1, Jalan KLC 4, Kulim Landmark Central, 09000 Kulim, Kedah."
    },
    {
        name: "CHAGEE ECO PALLADIUM",
        address: "K-01-05, Pusat Perdagangan Ekoflora, Jalan Ekoflora 7/3, Taman Ekoflora, 81100 Johor Bahru, Johor."
    },
    {
        name: "CHAGEE ECO MAJESTIC",
        address: "No.45, Eco Majestic, 1, Jalan Eco Majestic 10/1A, 43500 Semenyih, Selangor."
    },
    {
        name: "CHAGEE BOULEVARD 2",
        address: "Lot 1-3A, MKH Boulevard 2, Jalan Bukit, Taman Bukit Mewah, 43000 Kajang, Selangor."
    },
    {
        name: "CHAGEE MYTOWN",
        address: "G-K-017, Mytown Shopping Centre, No.6, Jalan Cochrane, Seksyen 90, 55100 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE BUKIT JALIL LINK 2",
        address: "C-1-G, The Link 2, (Ground Floor), No. 5, Jalan Jalil Perkasa 1, Bukit Jalil, 57000 Kuala Lumpur."
    },
    {
        name: "CHAGEE JADE HILLS",
        address: "No 58-1, Jln Dataran Jade 6, Dataran Jade, Jade Hills, 43000 Kajang, Selangor"
    },
    {
        name: "CHAGEE DESA PARKCITY WATERFRONT",
        address: "GF-23A, Ground Floor, The Waterfront @ Desa Park City, Desa Parkcity, 52200 Wilayah Persekutuan, Wilayah Persekutuan Kuala Lumpur"
    },
    {
        name: "CHAGEE ICONIC POINT",
        address: "Ground Floor No.7, Jalan Iconic Point, Iconic Point, 14100 Simpang Ampat, Pulau Pinang"
    },
    {
        name: "CHAGEE HANN`S ESPLANADE SIBU",
        address: "Parcel No. R27, Ground Floor, Hann’s Esplanade Sibu, No.6, Jalan Wong King Huo, Pekan Sibu, 96000 Sibu Sarawak."
    },
    {
        name: "CHAGEE AEON TEBRAU CITY",
        address: "Lot F30 & FK6, First Floor, Aeon Mall Tebrau City, No 1, Jalan Desa Tebrau Taman Desa Tebrau 81100 Johor Bahru, Johor."
    },
    {
        name: "CHAGEE DT CALTEX S2 CITY PARK",
        address: "Caltex S2, Lot No. 33692, Persiaran S2/1, 70300 Seremban, Negeri Sembilan. (TBC)"
    },
    {
        name: "CHAGEE AEON BUKIT TINGGI",
        address: "KG01, Ground Floor, Aeon Bukit Tinggi Shopping Centre, No 1, Persiaran Batu Nilam 1/KS 6, Bandar Bukit Tinggi 2, 41200 Klang, Selangor."
    },
    {
        name: "CHAGEE TTDI",
        address: "24, Jalan Datuk Sulaiman, Taman Tun Dr Ismail, 60000 Kuala Lumpur."
    },
    {
        name: "CHAGEE SERI MANJUNG SITIAWAN",
        address: "The Ground & First Floor, No. 22, Jalan PPMP 3/1, Pusat Perniagaan Manjung Point III, 32040 Seri Manjung, Perak."
    },
    {
        name: "CHAGEE MIRI TIMES SQUARE",
        address: "D-G-22 of Parent Lot 1408, Block D, Times Square, Marina Park City, Jalan Bendahara 98000 Miri."
    },
    {
        name: "CHAGEE AMAN JAYA",
        address: "Block E-5, PT 60651, Jalan Jati 1/1 Pusat Perniagaan Amanjaya 08000 Sungai Petani, Kedah."
    },
    {
        name: "CHAGEE TAMAN CONNAUGHT",
        address: "No. 124, Jalan Cerdas, Taman Connaught, 56000 Cheras, Kuala Lumpur."
    },
    {
        name: "CHAGEE SETIA CITY MALL",
        address: "LG-139 & 140, Lower Ground, Setia City Mall, No. 7, Persiaran Setia Dagang, Sek U13, 40170 Setia Alam, Selangor."
    },


    /* =====================================
       LIST SIXTH
    ===================================== */

    {
        name: "CHAGEE PETRONAS TAMAN PUTRA",
        address: "Jaya, 4, Jalan Bunga Tanjung 10, Taman Muda, 56100 Ampang Jaya, Federal Territory of Kuala Lumpur"
    },
    {
        name: "CHAGEE AEON IPOH STATION 18",
        address: "Lot KG1, AEON Mall, No 2, Susunan Stesen 18, Station 18, 31650 Ipoh, Perak."
    },
    {
        name: "CHAGEE BAMBOO HILLS",
        address: "Unit P16, Taman Bukit Bambu (Bamboo Hills), Off Lebuhraya Duta-Ulu Kelang, Taman Bamboo, 51200 Kuala Lumpur."
    },
    {
        name: "CHAGEE SANDAKAN",
        address: "Block A2, No. 10, Ground Floor, Utama Place 2 & 5, Bandar Utama (IJM), Mile 6 North Road, 90000 Sandakan, Sabah."
    },
    {
        name: "CHAGEE IOI MALL PUCHONG",
        address: "EG001A, Ground Floor, IOI Mall Puchong, Jalan Puchong, Bandar Puchong Jaya, 47170 Puchong, Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE ALL SEASONS PLACE",
        address: "6H-1-20, 6H-AF1-20 and 6H-1-T1, Level 1, All Seasons Place, Lebuh Thean Teik, Air Itam, 11500 George Town, Penang"
    },
    {
        name: "CHAGEE DA SQUARE",
        address: "B-G-2, Ground Floor, Lot 2005 & Lot 2006, Persiaran Perdana, Bandar Sri Damansara PJU 9, 52200 Kuala Lumpur."
    },
    {
        name: "CHAGEE KARPAL SINGH DRIVE",
        address: "Unit No 29C-01-08, Persiaran Karpal Singh 2, 11600, Jelutong Penang."
    },
    {
        name: "CHAGEE TAMAN DANAU DESA",
        address: "Jln 5/109f, Taman Danau Desa, 58100 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur"
    },
    {
        name: "CHAGEE SERI BOTANI DT",
        address: "Fast Food Outlet No. 4 (FF04) at Botani Village, Bandar Seri Botani, Ipoh"
    },
    {
        name: "CHAGEE AEON BUKIT INDAH",
        address: "Lot KG01, AEON Bukit Indah Shopping Centre, No. 8, Jalan Indah 15/2, Bukitc Indah, 81200 Iskandar Puteri, Johor."
    },
    {
        name: "CHAGEE PD WATERFRONT",
        address: "1-G-08, Persiaran Waterfront, PD Waterfront, 71000 Port Dickson, Negeri Sembilan."
    },
    {
        name: "CHAGEE EXPRESS KSL CITY MALL JOHOR",
        address: "G-K5 & K6, Ground Floor, KSL City Mall, 33, Jalan Seladang, Taman Abad, 80250 Johor Bahru, Johor"
    },
    {
        name: "CHAGEE ABC ALOR SETAR",
        address: "Lot 9A, PT 111, Kompleks Perniagaan Ampang, Lebuhraya Sultanah Bahiyah, 05050, Alor Setar, Kedah."
    },
    {
        name: "CHAGEE SERI ISKANDAR",
        address: "4 (GROUND FLOOR), Persiaran SIBC 2, Bandar Seri Iskandar, 32610 Seri Iskandar, Perak"
    },
    {
        name: "CHAGEE TERUBONG AVENUE",
        address: "No. 1-G-17, Tingkat Paya Terubong 4, Terubong Avenue, 11060 Ayer Itam, Penang."
    },
    {
        name: "CHAGEE TAMAN MOLEK",
        address: "14, Jalan Molek 1/5C, Taman Molek, 81100 Johor Bahru."
    },
    {
        name: "CHAGEE PALO 101",
        address: "Lot 189-C, Palo 101, Jalan Sultan Iskandar, Taman Jubilee, 30000 Ipoh, Perak"
    },
    {
        name: "CHAGEE NU SENTRAL",
        address: "Lot CC.10D, Level Concourse, Nu Sentral Shopping Centre, Jalan Tun Sambathan, 50470 Kuala Lumpur."
    },
    {
        name: "CHAGEE ELMINA LAKESIDE MALL",
        address: "GF-85, Ground Floor, Elmina Lakeside Mall"
    },
    {
        name: "CHAGEE YONG PENG",
        address: "No 2, Jalan Sutera, Taman Sutera, 83700 Yong Peng, Johor."
    },
    {
        name: "CHAGEE TAIPING LAKE GARDEN",
        address: "No.12 & 12A, Off Jalan Pekeliling, Taman Tasik Commercial Centre (TTCC), 34000 Taiping, Perak"
    },
    {
        name: "CHAGEE DAMANSARA JAYA",
        address: "No. 3, Jalan SS 22/19, Damansara Jaya, 47400, Petaling Jaya, Selangor."
    },
    {
        name: "CHAGEE ECO ARDENCE",
        address: "Lot E-G-02. Huni Square Eco Ardence City, Eco Ardence 40170 Shah Alam, Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE PLAZA SHAH ALAM",
        address: "Lot G16, Ground Floor, Plaza Shah Alam, Sekysen 9, 40100 Shah Alam Selangor."
    },
    {
        name: "CHAGEE ECO GRANDEUR",
        address: "Lot 1, Grandeur Lab, Eco Grandeur, 42300 Shah Alam, Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE CENTRAL i-CITY",
        address: "Lot LG-21, Lower Ground, Central i-City Shopping Centre, No 1, Persiaran Multimedia, i-City, Seksyen 7, 40000 Shah Alam, Selangor."
    },
    {
        name: "CHAGEE QUAYSIDE MALL",
        address: "Quayside Mall, Persiaran Freesia Gamuda Kemuning 25.7, 42500 Telok Panglima Garang, Kuala Langat, Selangor Darul Ehsan."
    },
    {
        name: "CHAGEE BANGSAR TELAWI",
        address: "22-G, Jalan Telawi 5, Bangsar, 59100 Kuala Lumpur"
    },
    {
        name: "CHAGEE MACHANG BUBOK",
        address: "179, Jln Machang Bubok, Taman Machang Bubok, 14020 Bukit Mertajam, Pulau Pinang"
    },
    {
        name: "CHAGEE JURU AUTO CITY DT",
        address: "Auto City River Park, 1945, Jalan Perusahaan, 13600 Perai, Pulau Pinang"
    },
    {
        name: "CHAGEE THE GARAGE",
        address: "2A-01-03, Jalan Penang, 10000 Georgetown, Pulau Pinang."
    },
    {
        name: "CHAGEE 168 PARK SELAYANG MALL",
        address: "LG-07, 168 Park Selayang, Bandar Selayang, Daerah Gombak, 68100 Selayang, Selangor"
    },
    {
        name: "CHAGEE COMMUNE KULAI DT",
        address: "Jalan Kiambang 10, Bandar Indahpura, 81000 Kulai, Johor"
    },
    {
        name: "CHAGEE TELUK INTAN",
        address: "No. 3 & 3A, Jalan Intan 2, Bandar Baru Teluk Intan, 36000 Teluk Intan, Perak."
    },
    {
        name: "CHAGEE JAYA ONE PJ",
        address: "G.006 72A, Jln Profesor Diraja Ungku Aziz, Seksyen 13, 46200 Petaling Jaya, Selangor"
    },
    {
        name: "CHAGEE CENTREPOINT BU",
        address: "G113 & G114, Ground Floor, Centre Point Bandar Utama,, Bandar Utama, 47400 Petaling Jaya, Selangor"
    },


    /* =====================================
       LIST SEVENTH
    ===================================== */

    {
        name: "CHAGEE MAHKOTA PARADE",
        address: "Malaysia/Melaka/Mahkota Parade, 1, Jln Merdeka, Taman Costa Mahkota, 75000 Melaka"
    },
    {
        name: "CHAGEE SETIA TROPIKA",
        address: "No 79,Jalan Setia Tropika 1/15,Taman Setia Tropika,81200 Johor Bahru."
    },
    {
        name: "CHAGEE G VILLAGE",
        address: "Lot G-09, Ground Floor G-village, Desa Pandan, 55100 Kuala Lumpur"
    },
    {
        name: "CHAGEE TEMERLOH",
        address: "50, Jalan Ahmad Shah 1, Pusat Komersil Temerloh, 28000 Temerloh, Pahang"
    },
    {
        name: "CHAGEE SAUJANA PUTRA",
        address: "No 23, Jln SP 1/1, Bandar Saujana Putra, 41200, Selangor"
    },
    {
        name: "CHAGEE KUCHAI LAMA",
        address: "NO, 8 (Ground Floor), Jalan Kuchai Maju 8, Kuchai Entrepreneurs Park, 58200 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE BANDAR AINSDALE DT",
        address: "Ground Floor, Petronas Bandar Ainsdale, PT 36340, Mukim Labu, Daerah Seremban, Negeri Sembilan."
    },
    {
        name: "CHAGEE CITY MALL KK",
        address: "S-0-3, Lot 3, Ground Floor, Block A, City Mall, Jalan Lintas, Luyang Commercial Centre, 88300 Kota Kinabalu, Sabah."
    },
    {
        name: "CHAGEE AEON KUCHING CENTRAL",
        address: "Lot G31, Ground Floor, AEON Mall Kuching Central, 88, Jalan Tun Datuk Patinggi Haji Ahmad Zaidi Adruce, 93200 Kuching, Sarawak."
    },
    {
        name: "CHAGEE AEON TAIPING",
        address: "Lot G09, Ground Floor, AEON Mall Taiping, Jalan Kamunting, 34600 Taiping, Perak."
    },
    {
        name: "CHAGEE SEGAMAT",
        address: "No. 13 (Ground Floor), Jalan Utama 3 /2, Pusat Komersial Sri Utama, 85000 Segamat, Johor."
    },
    {
        name: "CHAGEE AEON NILAI",
        address: "Lot G37, Aeon Mall Nilai, No. 2, Persiaran Pusat Bandar, Putra Point, Putra Nilai, 71800 Nilai, Negeri Sembilan."
    },
    {
        name: "CHAGEE BANDAR SRI PERMAISURI",
        address: "53G, Jalan Dwitasik 1, Dataran Dwitasik, Bandar Sri Permaisuri, 56000 Cheras, Kuala Lumpur."
    },
    {
        name: "CHAGEE IMAGO KK TIMES SQUARE",
        address: "Lot G-107, Ground Floor, Imago Shopping Mall, KK Times Square Phase II, Off Coastal Highway, 88100 Kota Kinabalu, Sabah."
    },
    {
        name: "CHAGEE BANDAR SERI PUTRA",
        address: "No. 5 (Ground Floor), Jalan Seri Putra 1/2, Bandar Seri Putra 43000 Kajang, Selangor."
    },
    {
        name: "CHAGEE WANGSA WALK",
        address: "G-25 (Lot) & AG-25 (Alfresco), Ground Floor, Wangsa Walk Mall, Wangsa Permai, 53300 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur."
    },
    {
        name: "CHAGEE SURIA KLCC",
        address: "Lot 327 & OS 304, Third Floor, Suria KLCC, Persiaran Petronas, Kuala Lumpur City Centre, 50088 Kuala Lumpur."
    },
    {
        name: "CHAGEE ALAMANDA SHOPPING CENTRE",
        address: "G54, Jalan Alamanda, Presint 1, 62000 Putrajaya, Wilayah Persekutuan Putrajaya"
    },
    {
        name: "CHAGEE IOI CITY MALL FLAGSHIP",
        address: "GE-2, Ground Floor, IOI City Mall, Lebuh IRC, IOI Resort City, 62502 Putrajaya, Malaysia"
    },
    {
        name: "CHAGEE CAMERON CENTRUM",
        address: "A-G-9, Ground Floor, Presint 1, Cameron Centrum, 39100 Brinchang, Cameron Highlands, Pahang."
    },
    {
        name: "CHAGEE IOI MALL KULAI",
        address: "G-OSE1, Ground Floor, IOI Mall Kulai, Lebuh Putra Utama, Bandar Putra, 81000 Kulai, Johor"
    },
    {
        name: "CHAGEE YOU CITY",
        address: "Unit No G-12, YOU 3, Jalan Persiaran You City, Taman Suntex, 43200 Cheras, Selangor."
    },
    {
        name: "CHAGEE AEON MALL KOTA BHARU",
        address: "Aeon Mall Kota Bharu, Pusat Beli-Belah Kota Bharu, Lembah Sireh, 15050 Kota Bharu, Kelantan"
    },
    {
        name: "CHAGEE IPC SHOPPING CENTRE",
        address: "Lot G. 28 & G. A28, Ground Floor, IPC Shopping Centre, Jalan PJU 7/2, 47800 Petaling Jaya."
    },
    {
        name: "CHAGEE KUANTAN CITY MALL",
        address: "GF-20 & 20-AL, Ground Floor, Kuantan City Mall, Jalan Putra Square 6, Putra Square, 25300 Kuantan, Pahang."
    }

];


/* =========================================
   INITIALIZE STORE DIRECTORY
========================================= */

function initializeStores() {

    const storeList = document.getElementById("storeList");

    const searchInput = document.getElementById("storeSearch");

    const searchForm = document.getElementById("storeSearchForm");

    const searchButton = document.getElementById("searchButton");

    const noStores = document.getElementById("noStores");

    const nearbyHeading = document.querySelector(".nearby-heading");


    /* =====================================
       CHECK REQUIRED HTML ELEMENTS
    ===================================== */

    if (!storeList) {

        console.error(
            "Store directory error: #storeList was not found."
        );

        return;

    }

    if (!searchInput) {

        console.error(
            "Store directory error: #storeSearch was not found."
        );

    }

    if (!searchForm) {

        console.error(
            "Store directory error: #storeSearchForm was not found."
        );

    }


    /* =====================================
       PREVENT DUPLICATE INITIALIZATION
    ===================================== */

    if (storeList.dataset.initialized === "true") {

        return;

    }

    storeList.dataset.initialized = "true";


    /* =====================================
       STORE COUNT
    ===================================== */

    let storeCount = document.getElementById("storeCount");

    if (!storeCount) {

        storeCount = document.createElement("p");

        storeCount.id = "storeCount";

        storeCount.className = "store-count";

        storeCount.setAttribute("role", "status");

        storeCount.setAttribute("aria-live", "polite");

        storeList.parentNode.insertBefore(
            storeCount,
            storeList
        );

    }


    /* =====================================
       LOCATION ICON SVG
    ===================================== */

    const locationIconSVG = `

        <svg xmlns="http://www.w3.org/2000/svg"
             width="24"
             height="24"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"></path>

            <circle cx="12"
                    cy="10"
                    r="2.5">
            </circle>

        </svg>

    `;


    /* =====================================
       DIRECTIONS ICON SVG
    ===================================== */

    const directionsIconSVG = `

        <svg xmlns="http://www.w3.org/2000/svg"
             width="20"
             height="20"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <path d="M7 17L17 7"></path>

            <path d="M7 7h10v10"></path>

        </svg>

    `;


    /* =====================================
       NORMALIZE SEARCH TEXT
    ===================================== */

    function normalizeText(text) {

        return String(text || "")

            .toLowerCase()

            .normalize("NFD")

            .replace(/[\u0300-\u036f]/g, "")

            .replace(/[’'`]/g, "")

            .replace(/[^a-z0-9]+/g, " ")

            .replace(/\s+/g, " ")

            .trim();

    }


    /* =====================================
       SEARCH ALIASES
       Alternative location names
    ===================================== */

    const searchAliases = {

        "kl": "kuala lumpur",

        "pj": "petaling jaya",

        "jb": "johor bahru",

        "kk": "kota kinabalu",

        "penang": "pulau pinang",

        "malacca": "melaka",

        "georgetown": "george town",

        "ns": "negeri sembilan",

        "klia2": "klia 2"

    };


    /* =====================================
       EXPAND SEARCH ALIASES
    ===================================== */

    function expandAliases(text) {

        let expandedText = normalizeText(text);

        Object.entries(searchAliases).forEach(
            function ([shortName, fullName]) {

                const pattern = new RegExp(
                    "\\b" + shortName + "\\b",
                    "g"
                );

                expandedText = expandedText.replace(
                    pattern,
                    fullName
                );

            }
        );

        return expandedText;

    }


    /* =====================================
       PREPARE SEARCH INDEX
    ===================================== */

    const searchableStores = storeData.map(
        function (store) {

            const combinedText =
                store.name + " " + store.address;

            return {

                store: store,

                searchText: normalizeText(combinedText),

                expandedText: expandAliases(combinedText)

            };

        }
    );


    /* =====================================
       GOOGLE MAPS URL
    ===================================== */

    function createGoogleMapsURL(store) {

        const location =
            store.name + ", " +
            store.address + ", Malaysia";

        return (

            "https://www.google.com/maps/dir/?api=1" +

            "&destination=" +

            encodeURIComponent(location)

        );

    }


    /* =====================================
       CREATE INDIVIDUAL STORE CARD
    ===================================== */

    function createStoreCard(store) {

        /* STORE CARD */

        const storeCard = document.createElement("article");

        storeCard.className = "store-card store-item";


        /* LOCATION ICON */

        const locationIcon = document.createElement("span");

        locationIcon.className = "store-location-icon";

        locationIcon.setAttribute("aria-hidden", "true");

        locationIcon.innerHTML = locationIconSVG;


        /* STORE NAME */

        const storeName = document.createElement("h4");

        storeName.className = "store-name";

        storeName.textContent = store.name;


        /* STORE ADDRESS */

        const storeAddress = document.createElement("p");

        storeAddress.className = "store-address";

        storeAddress.textContent = store.address;


        /* GOOGLE MAPS LINK */

        const directionsLink = document.createElement("a");

        directionsLink.className =
            "store-direction store-map-link";

        directionsLink.href = createGoogleMapsURL(store);

        directionsLink.target = "_blank";

        directionsLink.rel = "noopener noreferrer";

        directionsLink.setAttribute(

            "aria-label",

            "Get directions to " + store.name

        );


        /* DIRECTIONS TEXT */

        const directionsText = document.createElement("span");

        directionsText.textContent = "Get Directions";


        /* DIRECTIONS ICON */

        const directionsIcon = document.createElement("span");

        directionsIcon.setAttribute("aria-hidden", "true");

        directionsIcon.innerHTML = directionsIconSVG;


        /* COMBINE DIRECTIONS LINK */

        directionsLink.appendChild(directionsText);

        directionsLink.appendChild(directionsIcon);


        /* COMBINE STORE CARD */

        storeCard.appendChild(locationIcon);

        storeCard.appendChild(storeName);

        storeCard.appendChild(storeAddress);

        storeCard.appendChild(directionsLink);


        return storeCard;

    }


    /* =====================================
       DISPLAY STORE LIST
    ===================================== */

    function renderStores(stores, keyword = "") {

        /* CLEAR EXISTING CONTENT */

        storeList.replaceChildren();


        /* RESET SCROLLBAR */

        storeList.scrollTop = 0;


        /* NO SEARCH RESULTS */

        if (stores.length === 0) {

            storeList.hidden = true;

            if (noStores) {

                noStores.hidden = false;

                noStores.textContent =
                    'No stores found for "' +
                    keyword +
                    '". Please try another keyword.';

            } else {

                storeList.hidden = false;

                const emptyMessage =
                    document.createElement("p");

                emptyMessage.className = "store-loading";

                emptyMessage.textContent =
                    "No stores found. Please try another keyword.";

                storeList.appendChild(emptyMessage);

            }

            storeCount.textContent = "0 stores found";

            if (nearbyHeading) {

                nearbyHeading.textContent = "SEARCH RESULTS";

            }

            return;

        }


        /* SHOW STORE LIST */

        storeList.hidden = false;


        /* HIDE NO RESULTS MESSAGE */

        if (noStores) {

            noStores.hidden = true;

        }


        /* CREATE DOCUMENT FRAGMENT */

        const fragment = document.createDocumentFragment();


        /* CREATE ALL STORE CARDS */

        stores.forEach(function (store) {

            const storeCard = createStoreCard(store);

            fragment.appendChild(storeCard);

        });


        /* INSERT STORE CARDS INTO HTML */

        storeList.appendChild(fragment);


        /* UPDATE STORE COUNT */

        if (keyword.trim() === "") {

            storeCount.textContent =

                "Showing all " +

                stores.length +

                " stores";

        } else {

            storeCount.textContent =

                stores.length +

                (stores.length === 1
                    ? " store found"
                    : " stores found");

        }


        /* UPDATE SECTION HEADING */

        if (nearbyHeading) {

            nearbyHeading.textContent =

                keyword.trim() === ""

                    ? "NEARBY STORES"

                    : "SEARCH RESULTS";

        }

    }


    /* =====================================
       SEARCH STORE FUNCTION
    ===================================== */

    function searchStores() {

        if (!searchInput) {

            renderStores(storeData);

            return;

        }

        const originalKeyword = searchInput.value.trim();

        const keyword = normalizeText(originalKeyword);

        const expandedKeyword = expandAliases(originalKeyword);


        /* EMPTY SEARCH - DISPLAY ALL STORES */

        if (keyword === "") {

            renderStores(storeData);

            return;

        }


        /* SPLIT SEARCH INTO INDIVIDUAL WORDS */

        const searchWords = keyword.split(" ");

        const expandedWords = expandedKeyword.split(" ");


        /* FILTER STORE DATA */

        const filteredStores = searchableStores.filter(

            function (entry) {

                const directMatch = searchWords.every(

                    function (word) {

                        return entry.searchText.includes(word);

                    }

                );

                const expandedMatch = expandedWords.every(

                    function (word) {

                        return entry.expandedText.includes(word);

                    }

                );

                return directMatch || expandedMatch;

            }

        ).map(

            function (entry) {

                return entry.store;

            }

        );


        /* DISPLAY FILTERED RESULTS */

        renderStores(

            filteredStores,

            originalKeyword

        );

    }


    /* =====================================
       SEARCH FORM SUBMISSION
       Search button and Enter key
    ===================================== */

    if (searchForm) {

        searchForm.addEventListener(

            "submit",

            function (event) {

                event.preventDefault();

                searchStores();

            }

        );

    } else if (searchButton) {

        searchButton.addEventListener(

            "click",

            function (event) {

                event.preventDefault();

                searchStores();

            }

        );

    }


    /* =====================================
       LIVE SEARCH
       Filter while user is typing
    ===================================== */

    if (searchInput) {

        searchInput.addEventListener(

            "input",

            function () {

                searchStores();

            }

        );


        /* SEARCH INPUT CLEAR BUTTON */

        searchInput.addEventListener(

            "search",

            function () {

                searchStores();

            }

        );


        /* KEYBOARD SUPPORT */

        searchInput.addEventListener(

            "keydown",

            function (event) {

                /* ENTER KEY FALLBACK */

                if (
                    event.key === "Enter" &&
                    !searchForm
                ) {

                    event.preventDefault();

                    searchStores();

                }


                /* ESCAPE KEY - RESET SEARCH */

                if (event.key === "Escape") {

                    event.preventDefault();

                    searchInput.value = "";

                    renderStores(storeData);

                }

            }

        );

    }


    /* =====================================
       INITIAL STORE DISPLAY
       Automatically display all stores
    ===================================== */

    renderStores(storeData);


    /* =====================================
       DEBUG INFORMATION
    ===================================== */

    console.info(

        "CHAGEE Store Directory loaded successfully."

    );

    console.info(

        "Total stores:",

        storeData.length

    );

}


/* =========================================
   START STORE DIRECTORY
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeStores,

        { once: true }

    );

} else {

    initializeStores();

}


/* =========================================
   END OF STORES JAVASCRIPT
========================================= */