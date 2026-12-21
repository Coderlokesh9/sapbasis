/* =====================================================================
   Basis Buddy — Super Easy Kid-Friendly to Work-Ready SAP Basis Curriculum
   Every story & example is written so even a 7-year-old understands it!
   Flip "Work Mode" at the top anytime to also see real job words.
   ===================================================================== */

const CHAPTERS = [
  {
    id: 1,
    slug: "what-is-sap-basis",
    icon: "🏰",
    color: "#3b82f6",
    bg: "#eef7ff",
    level: "Start Here",
    title: "What is SAP & Basis?",
    subtitle: "Meet the Magic Toy Shop & its Super Helper!",
    summary: "Learn what SAP is and why the Basis Helper is the hero who keeps the whole shop happy and running!",
    kidStory: `Imagine you open the biggest <strong>Cookie & Toy Shop</strong> in the world! 🍪🧸<br><br>
      Some friends bake cookies. Some friends sell toys. Some friends count coins. If everyone wrote on messy loose papers, things would get lost!<br><br>
      So everyone shares <strong>ONE giant magic notebook</strong> called <strong>SAP</strong>. Now every friend always sees the same answer!<br><br>
      But who unlocks the door in the morning, turns on the lights, fixes broken ovens, gives out name tags, and keeps everything clean? <strong>YOU — the SAP Basis Helper!</strong>`,
    workExplanation: `<strong>SAP</strong> (Systems, Applications, and Products in Data Processing) is the world's leading <strong>ERP</strong> (Enterprise Resource Planning) software. <strong>SAP Basis</strong> is the technical foundation layer — the system administrator and architect role sitting between the OS/Database and the business modules (FI, MM, SD, HR).<br><br>
      <em>3 main SAP teams:</em> Functional consultants design business rules, ABAP developers write custom code, and <strong>Basis admins</strong> run the servers, security, transports, backups, and performance 24/7.`,
    diagram: [
      { emoji: "🧑‍💼", title: "Planners", sub: "Decide the rules & prices", code: "Functional", color: "#f59e0b" },
      { emoji: "👨‍💻", title: "Builders", sub: "Build cool new buttons", code: "ABAP Team", color: "#8b5cf6" },
      { emoji: "🛠️", title: "Basis Hero (YOU!)", sub: "Keeps the whole shop alive!", code: "ADMIN HERO", color: "#16a34a" }
    ],
    points: [
      { icon: "💡", title: "Turns Lights On", text: "Wakes SAP up and checks that every room is smiling and ready." },
      { icon: "🔐", title: "Guards the Doors", text: "Gives each friend a name tag and only the keys they need." },
      { icon: "🚚", title: "Brings New Toys", text: "Moves new tested stuff safely into the real shop." },
      { icon: "🧹", title: "Cleans & Saves", text: "Sweeps up old messes and saves spare copies so nothing is lost!" }
    ],
    tcodes: [
      { code: "SICK", desc: "Asks SAP: 'Hey buddy, are you feeling healthy today?'" },
      { code: "SM51", desc: "Shows all the SAP buildings that are awake right now." },
      { code: "SM02", desc: "Sends a sticky-note message to all your friends inside SAP!" }
    ],
    memoryTrick: "<strong>B-A-S-I-S</strong> sounds like <strong>BASE</strong> — like the strong floor under your Lego castle! Without a strong floor, the castle falls down!",
    realExample: "🧸 <strong>Toy Shop Example:</strong> Think of a big school! The teachers teach (business apps), the builders paint new boards (developers), and the <strong>school caretaker</strong> opens the gates, fixes the bell, and keeps the lights on. <strong>SAP Basis is that awesome caretaker!</strong>",
    labHint: "three-tier",
    quiz: {
      q: "In a big school, who is the SAP Basis Helper most like?",
      options: [
        "Someone who hides all the pencils",
        "The awesome caretaker who keeps lights on, doors safe, and everything working!",
        "The person who eats everyone's lunch",
        "A kid drawing on the wall"
      ],
      answer: 1,
      explain: "Woohoo! Basis is the caretaker & foundation hero who keeps the whole SAP world happy and safe!"
    }
  },
  {
    id: 2,
    slug: "three-tier-architecture",
    icon: "🏗️",
    color: "#8b5cf6",
    bg: "#f5f0ff",
    level: "Core Blueprint",
    title: "The 3-Tier Magic Building",
    subtitle: "Dining Table → Busy Kitchen → Giant Fridge!",
    summary: "Learn the 3 simple floors inside every SAP system — as easy as ordering pizza!",
    kidStory: `Every pizza shop works in <strong>3 super simple steps</strong>! 🍕<br><br>
      1️⃣ <strong>The Table (Presentation Layer):</strong> That's your screen! You tap <em>'I want 1 cheese pizza!'</em><br>
      2️⃣ <strong>The Kitchen (Application Layer):</strong> The smart chefs read your note, check the rules, and cook the pizza!<br>
      3️⃣ <strong>The Giant Fridge (Database Layer):</strong> Where all the cheese, sauce, and saved orders stay safe forever — even if you turn off your computer!`,
    workExplanation: `SAP uses a <strong>3-Tier Client-Server Architecture</strong>:<br>
      • <strong>Presentation Tier:</strong> SAP GUI, WebGUI, or SAP Fiori browser app (lightweight display layer).<br>
      • <strong>Application Tier (AS ABAP / Java):</strong> Contains the Dispatcher, Work Processes, Shared Memory Buffers, Message Server, and Gateway.<br>
      • <strong>Database Tier:</strong> Stores all business tables and repository data (SAP HANA, Oracle, SQL Server, Db2, Sybase ASE). Splitting tiers lets you add more App Servers as users grow!`,
    diagram: [
      { emoji: "💻", title: "1. Screen", sub: "Where you tap & order", code: "Table", color: "#3b82f6" },
      { emoji: "👨‍🍳", title: "2. Kitchen", sub: "Smart workers think & cook", code: "App Server", color: "#f59e0b" },
      { emoji: "🗄️", title: "3. Giant Fridge", sub: "Keeps everything safe forever", code: "Database", color: "#16a34a" }
    ],
    points: [
      { icon: "👨‍👩‍👧‍👦", title: "Easy to Grow", text: "If 100 more hungry kids come, just add 1 more kitchen — keep the same fridge!" },
      { icon: "⚡", title: "Quick Trip", text: "Screen asks → Kitchen cooks → Fridge saves → Kitchen smiles → Screen says Yay!" },
      { icon: "🧺", title: "Countertop (Buffer)", text: "Chefs keep ketchup right on the counter so they don't walk to the fridge every time." },
      { icon: "📱", title: "Two Screens", text: "SAP GUI is the older computer remote. Fiori is the shiny modern phone-friendly app!" }
    ],
    tcodes: [
      { code: "RZ04", desc: "Peek at how many kitchen rooms & workers you have." },
      { code: "ST02", desc: "Check if the kitchen counter (memory) has enough room." },
      { code: "DB02", desc: "Open the fridge door to see how much space is left!" }
    ],
    memoryTrick: "Remember <strong>P → A → D</strong> like a cozy <strong>PAD</strong>: <strong>P</strong>hone/Screen → <strong>A</strong>ction/Kitchen → <strong>D</strong>ata/Fridge!",
    realExample: "🍕 <strong>Pizza Shop Example:</strong> You don't walk straight into a restaurant's giant freezer to grab cheese yourself! You tell the waiter (Screen), the chef cooks it (Kitchen), and the chef gets cheese from the freezer (Database). <strong>SAP works the exact same way!</strong>",
    labHint: "three-tier",
    quiz: {
      q: "Which part of SAP is just like a 'giant fridge' that keeps all data safe forever?",
      options: [
        "The Screen (Presentation Layer)",
        "The Fridge (Database Layer)",
        "Your computer mouse",
        "The screen wallpaper"
      ],
      answer: 1,
      explain: "Spot on! The Database Layer saves every single piece of information safely forever."
    }
  },
  {
    id: 3,
    slug: "clients-in-sap",
    icon: "🏢",
    color: "#0d9488",
    bg: "#ecfdf8",
    level: "Core Blueprint",
    title: "Clients: Rooms in One House",
    subtitle: "How ONE house has separate bedrooms with locks!",
    summary: "Understand Clients 000, 100, 200 & 300 in 10 seconds — just like bedrooms in a house!",
    kidStory: `Think of a <strong>big family house</strong> with separate bedrooms! 🏠<br><br>
      Everyone shares the same roof and lights (that's the <strong>SAP System</strong>).<br><br>
      Each bedroom has a <strong>3-digit number on the door</strong>: <code>000</code>, <code>100</code>, <code>200</code>, <code>300</code>! The toys in Room 100 can't accidentally roll into Room 200!<br><br>
      <strong>Special museum room:</strong> <code>Room 000</code> is the builder's shiny model room. <em>We look at it, never play inside it!</em>`,
    workExplanation: `A <strong>Client</strong> (3-digit <code>MANDT</code> key) is the highest logical/organizational unit in an SAP system. Master data, transaction data, user records, and customizing settings are isolated per client, while ABAP programs (cross-client objects) are shared.<br><br>
      • <strong>000:</strong> SAP's golden reference client (used for upgrades/copies, never for business work).<br>
      • <strong>001:</strong> Copy of 000 created during installation.<br>
      • <strong>066:</strong> Legacy EarlyWatch client.<br>
      • <strong>100 / 200 / 300+:</strong> Customer clients (Customizing, Testing, Training, Production).`,
    diagram: [
      { emoji: "🏛️", title: "Room 000", sub: "Shiny museum room — don't mess it up!", code: "Master Copy", color: "#ef4444" },
      { emoji: "🎨", title: "Room 100", sub: "Paint & set up new rules", code: "Build Room", color: "#3b82f6" },
      { emoji: "🧸", title: "Room 200", sub: "Practice & play safely", code: "Play/Test", color: "#f59e0b" },
      { emoji: "🏪", title: "Room 300", sub: "Real shop with real coins!", code: "Real Work", color: "#16a34a" }
    ],
    points: [
      { icon: "🚪", title: "Separate Toys", text: "Things saved inside Room 100 stay ONLY inside Room 100." },
      { icon: "📺", title: "Shared TV", text: "Programs live in the whole house — fixing a button fixes it in every room!" },
      { icon: "📸", title: "Magic Photocopier", text: "Basis can copy Room 100 into Room 200 like a giant photocopier!" },
      { icon: "🔒", title: "Door Locks", text: "SCC4 lets you lock a room so nobody changes the paint by accident." }
    ],
    tcodes: [
      { code: "SCC4", desc: "List of all rooms & whether people can change things inside." },
      { code: "SCCL", desc: "Copy a room into another room in the SAME house!" },
      { code: "SCC9", desc: "Copy a room from a DIFFERENT house down the street!" },
      { code: "SCC1", desc: "Carry just ONE tiny box from Room 100 to Room 200." },
      { code: "SCC3", desc: "Watch the copy machine progress bar!" }
    ],
    memoryTrick: "<strong>Room 000</strong> = Grandma's super-clean fancy living room with plastic on the sofa. <strong>Don't jump on it!</strong>",
    realExample: "🏠 <strong>Notebook Example:</strong> Think of ONE big binder with 3 colored dividers! Red tab (100) is for your math homework, Blue tab (200) is for drawings, and Green tab (300) is your diary. Same binder, neat separate sections — <strong>that's Clients!</strong>",
    quiz: {
      q: "Why do we NEVER play or do daily work inside Client 000?",
      options: [
        "It's haunted by friendly ghosts",
        "It is the clean master model room saved for upgrades and copying!",
        "Client 000 has no chairs",
        "You can't type the letter A there"
      ],
      answer: 1,
      explain: "Awesome! Client 000 stays spotless as SAP's golden template for creating new rooms and upgrading safely."
    }
  },
  {
    id: 4,
    slug: "landscape-dev-qas-prd",
    icon: "🛤️",
    color: "#f97316",
    bg: "#fff4eb",
    level: "Core Blueprint",
    title: "Landscape: DEV → QAS → PRD",
    subtitle: "Always taste your lemonade before selling it!",
    summary: "See why smart companies use 3 separate kitchens so mistakes NEVER hurt real customers.",
    kidStory: `Imagine you invent a crazy <strong>Pickle & Banana Lemonade</strong>! 🥒🍌<br><br>
      Would you sell it to 100 thirsty neighbors right away without tasting it first? NO WAY! What if they say <em>'BLECH!'</em>?!<br><br>
      So smart kids use <strong>3 tables</strong>:<br>
      1️⃣ <strong>DEV (Try-It Table):</strong> Mix flavors, spill a little, have fun!<br>
      2️⃣ <strong>QAS (Taste-Test Table):</strong> Let your brother & sister try it and check if it's yummy!<br>
      3️⃣ <strong>PRD (Real Lemonade Stand):</strong> Only sell the yummy winning recipe to real neighbors!`,
    workExplanation: `A standard SAP <strong>System Landscape</strong> isolates work across 3 separate systems, each with a unique 3-letter <strong>SID</strong> (System ID, e.g., <code>DEV</code>, <code>QAS</code>, <code>PRD</code>) and 2-digit <strong>Instance Number</strong> (e.g., <code>00</code>):<br><br>
      • <strong>DEV (Development):</strong> Building, ABAP coding, and customizing.<br>
      • <strong>QAS (Quality Assurance):</strong> Mirrors PRD for UAT & bug hunting.<br>
      • <strong>PRD (Production):</strong> Locked tight — changes arrive ONLY via approved transports!<br>
      Some landscapes add <strong>SBX</strong> (Sandbox) for experiments and <strong>PRE-PRD</strong> for rehearsals.`,
    diagram: [
      { emoji: "🧪", title: "DEV", sub: "Mix & build freely", code: "Try-It", color: "#3b82f6" },
      { emoji: "😋", title: "QAS", sub: "Taste-test & catch bugs!", code: "Test It", color: "#f59e0b" },
      { emoji: "🏪", title: "PRD", sub: "Real customers & real coins", code: "Live!", color: "#16a34a" }
    ],
    points: [
      { icon: "🛡️", title: "Keeps Customers Happy", text: "Spilling lemonade at the Try-It table never ruins the real stand!" },
      { icon: "🏷️", title: "SID = Short Nickname", text: "Every building wears a 3-letter name tag: DEV, QAS, or PRD." },
      { icon: "🔢", title: "Instance Number", text: "A 2-digit doorbell number (like 00 or 01) so computers find the right door." },
      { icon: "➡️", title: "One-Way Road", text: "Always go forward: DEV → QAS → PRD. Never backwards!" }
    ],
    tcodes: [
      { code: "STMS", desc: "Traffic control tower that sends boxes down the DEV → QAS → PRD road." },
      { code: "SM51", desc: "Shows the building's name tag (SID) and address." },
      { code: "RZ10", desc: "Shows the building's rulebook and doorbell number." }
    ],
    memoryTrick: "<strong>D</strong>raw it (DEV) → <strong>Q</strong>uestion/Check it (QAS) → <strong>P</strong>ut it on display (PRD)!",
    realExample: "🍪 <strong>Baking Example:</strong> When Mom tries a new chocolate cupcake recipe for your birthday party, she bakes <strong>2 test cupcakes</strong> first (DEV), asks you to taste one for yummy sweetness (QAS), and ONLY then bakes 30 cupcakes for the real party (PRD)!",
    labHint: "tms",
    quiz: {
      q: "You want to test a silly new idea that might break something. Which building do you use FIRST?",
      options: [
        "PRD (the real live stand with customers!)",
        "DEV (the safe try-it kitchen!)",
        "Both at the exact same time",
        "Don't test — just close your eyes!"
      ],
      answer: 1,
      explain: "Yes! Always try new ideas in DEV first, test them in QAS, and protect PRD!"
    }
  },
  {
    id: 5,
    slug: "work-processes-robots",
    icon: "🤖",
    color: "#ec4899",
    bg: "#fff0f6",
    level: "Inside the Engine",
    title: "Work Processes: Worker Robots",
    subtitle: "Meet the 6 cute helper robots with different jobs!",
    summary: "Meet DIA, BTC, UPD, UP2, ENQ & SPO — the team of little robots running inside SAP!",
    kidStory: `Open the door to SAP's Kitchen and meet the friendly boss called the <strong>Dispatcher</strong> sitting at a bell desk! 🔔<br><br>
      Whenever a job arrives, the Dispatcher rings the bell and gives it to the right <strong>helper robot</strong>:<br>
      • <strong>DIA (Fast Waiter):</strong> Answers you RIGHT NOW when you tap a button!<br>
      • <strong>BTC (Sleepy Owl):</strong> Does giant slow chores at night while you sleep.<br>
      • <strong>UPD &amp; UP2 (Box Movers):</strong> Carries saved stuff carefully into the fridge.<br>
      • <strong>ENQ (Guard Robot):</strong> Holds a 'Do Not Touch' sign so two kids don't grab the same toy!<br>
      • <strong>SPO (Printer Robot):</strong> Prints out drawings and receipts!`,
    workExplanation: `Each ABAP Application Server runs one <strong>Dispatcher</strong> plus specialized <strong>Work Processes (WPs)</strong>:<br>
      • <strong>DIA (Dialog):</strong> Fast interactive user clicks (short timeout).<br>
      • <strong>BTC (Background):</strong> Long-running scheduled jobs.<br>
      • <strong>UPD / UP2 (Update):</strong> Asynchronous DB writes — V1 (critical) and V2 (secondary).<br>
      • <strong>ENQ (Enqueue):</strong> Manages the Lock Table in shared memory (inside ASCS).<br>
      • <strong>SPO (Spool):</strong> Formats and routes print jobs to printers.<br>
      Nearby live the <strong>Message Server</strong> (load balancer) and <strong>Gateway</strong> (RFC connector).`,
    diagram: [
      { emoji: "🔔", title: "Dispatcher", sub: "Gives jobs to free robots", code: "Bell Boss", color: "#6366f1" },
      { emoji: "🏃", title: "DIA", sub: "Fast screen taps", code: "Waiter", color: "#3b82f6" },
      { emoji: "🦉", title: "BTC", sub: "Big night chores", code: "Night Owl", color: "#8b5cf6" },
      { emoji: "🔐", title: "ENQ", sub: "No double-edits!", code: "Guard", color: "#ef4444" },
      { emoji: "🖨️", title: "SPO", sub: "Prints pages", code: "Printer", color: "#0d9488" },
      { emoji: "🧱", title: "UPD/UP2", sub: "Puts boxes in fridge", code: "Mover", color: "#f59e0b" }
    ],
    points: [
      { icon: "⏳", title: "All Robots Busy?", text: "New jobs wait in line! That's why your screen sometimes shows a spinning circle." },
      { icon: "😊", title: "Waiting = Happy!", text: "In SM50, 'Waiting' means the robot is rested and ready to help!" },
      { icon: "🖍️", title: "Why Guard ENQ?", text: "So you and your friend don't scribble over the exact same coloring page at once!" },
      { icon: "🌍", title: "SM50 vs SM66", text: "SM50 checks ONE kitchen. SM66 checks ALL kitchens across the whole town!" }
    ],
    tcodes: [
      { code: "SM50", desc: "Peek at the helper robots in THIS room." },
      { code: "SM66", desc: "Peek at ALL helper robots in EVERY building!" },
      { code: "SM12", desc: "See which toys the Guard Robot (ENQ) is holding locks on." },
      { code: "SM13", desc: "Check if a Box Mover (UPD) accidentally dropped a box." }
    ],
    memoryTrick: "<strong>SM50</strong> = Just <strong>1</strong> room. <strong>SM66</strong> = Highway <strong>66</strong> to see ALL rooms across town!",
    realExample: "🖍️ <strong>Coloring Book Example:</strong> Imagine 10 kids sharing <strong>2 red crayons (DIA robots)</strong>. If 2 kids are coloring, the 3rd kid waits nicely in line (Dispatcher queue!). As soon as one finishes, the next kid gets the crayon!",
    labHint: "sm50",
    quiz: {
      q: "Which helper robot stops two kids from editing the exact same page at the exact same time?",
      options: [
        "SPO (Printer Robot)",
        "ENQ (Guard Robot)",
        "Dancing Robot",
        "Nap Robot"
      ],
      answer: 1,
      explain: "Nailed it! ENQ puts a lock sign on it so only one person changes it at a time."
    }
  },
  {
    id: 6,
    slug: "start-stop-profiles",
    icon: "🔌",
    color: "#16a34a",
    bg: "#ecfdf3",
    level: "Inside the Engine",
    title: "Power Switches & Rulebooks",
    subtitle: "How to wake SAP up (and tuck it into bed!)",
    summary: "Learn the simple wake-up order, bedtime order, and the rulebook that tells SAP how to behave.",
    kidStory: `How do you get dressed in the morning? You put on <strong>socks FIRST</strong>, then your <strong>shoes</strong>! 🧦👟<br><br>
      SAP wakes up in the exact same smart order:<br>
      1️⃣ Open the <strong>Giant Fridge (Database)</strong> first.<br>
      2️⃣ Wake up the <strong>Bell Boss &amp; Guard (ASCS)</strong>.<br>
      3️⃣ Wake up the <strong>Main Kitchen (PAS)</strong>.<br>
      4️⃣ Wake up any <strong>Extra Helper Kitchens (AAS)</strong>.<br><br>
      And at bedtime? Do it <strong>BACKWARDS</strong> — take off shoes (stop kitchens), then socks (sleep the fridge)!`,
    workExplanation: `<strong>Start Order:</strong> Database → ASCS (Message + Enqueue) → PAS (Primary App Server) → AAS (Additional App Servers).<br>
      <strong>Stop Order:</strong> AAS → PAS → ASCS → Database.<br><br>
      Managed using <code>sapcontrol</code> (via <code>sapstartsrv</code>) or legacy <code>startsap</code>/<code>stopsap</code> as the OS user <code>&lt;sid&gt;adm</code>. System settings (memory, WP counts, password length) live in <strong>Profiles</strong> edited in <code>RZ10</code> and checked live in <code>RZ11</code>.`,
    diagram: [
      { emoji: "🗄️", title: "1. Fridge", sub: "Opens first!", code: "Database", color: "#16a34a" },
      { emoji: "🔔", title: "2. Bell & Guard", sub: "Wakes second", code: "ASCS", color: "#8b5cf6" },
      { emoji: "🏭", title: "3. Main Kitchen", sub: "Wakes third", code: "PAS", color: "#3b82f6" },
      { emoji: "➕", title: "4. Extra Kitchens", sub: "Join last!", code: "AAS", color: "#f59e0b" }
    ],
    points: [
      { icon: "📘", title: "Rulebook (Profiles)", text: "A list of rules like 'How many robots wake up?' or 'How long should passwords be?'" },
      { icon: "⚡", title: "Instant vs Restart", text: "Some rules change right away! Others need SAP to take a quick nap and wake back up." },
      { icon: "👤", title: "Magic Key User", text: "On the computer itself, Basis signs in as a special boss user (like devadm)." },
      { icon: "🩺", title: "Quick Smile Check", text: "Right after waking SAP up, run SICK to make sure everything feels great!" }
    ],
    tcodes: [
      { code: "RZ10", desc: "Open the big rulebook to change SAP's settings." },
      { code: "RZ11", desc: "Look up what ONE rule means right away!" },
      { code: "SM51", desc: "Check that every kitchen turned bright green!" },
      { code: "SICK", desc: "Ask SAP: 'Did you wake up happy?'" }
    ],
    memoryTrick: "<strong>Socks then Shoes!</strong> Wake up: <strong>Fridge → Kitchen</strong>. Bedtime: <strong>Kitchen → Fridge</strong>!",
    realExample: "🛏️ <strong>Toy Room Example:</strong> Before turning off the bedroom light, you put toys away first (stop kitchens), check nobody is still playing (users log out), and <em>then</em> flip the big wall switch off (stop the Database)!",
    quiz: {
      q: "You are waking up SAP from total sleep. What MUST wake up FIRST?",
      options: [
        "The extra helper kitchens (AAS)",
        "The Giant Fridge (Database)",
        "The paper printer",
        "The wall clock"
      ],
      answer: 1,
      explain: "Awesome! The Database wakes up first so all the kitchens have their fridge ready!"
    }
  },
  {
    id: 7,
    slug: "users-security-roles",
    icon: "🔐",
    color: "#e11d48",
    bg: "#fff1f2",
    level: "People & Safety",
    title: "Users, Keycards & SU53 Detective",
    subtitle: "Give every friend the exact right key — not the master key!",
    summary: "Learn name badges (SU01), keycards (PFCG), and the cute detective who finds missing keys (SU53)!",
    kidStory: `Would you give your baby brother the key to Dad's car and the cookie jar lock? NO WAY! He might eat all the cookies! 🍪<br><br>
      In SAP, every person gets:<br>
      1️⃣ <strong>A Name Badge (SU01):</strong> Your name + secret password!<br>
      2️⃣ <strong>A Keycard (PFCG):</strong> Lists only the doors for your job. Cashiers open the cash box. Chefs open the oven!<br><br>
      If a friend pushes a door and it says <em>'LOCKED!'</em>, call <strong>Detective SU53</strong>! He holds up a magnifying glass and points right at the <em>missing key name!</em> 🕵️`,
    workExplanation: `SAP Security enforces <strong>Least Privilege</strong>:<br>
      • <strong>SU01 / SU10:</strong> Create, edit, lock, unlock users, reset passwords, and assign roles (single or mass).<br>
      • <strong>PFCG:</strong> Build Roles holding T-code menus and <strong>Authorization Objects</strong> (fields like Company Code, Plant, Activity <code>01</code>=Create, <code>02</code>=Change, <code>03</code>=Display).<br>
      • <strong>SU53:</strong> Shows the user's most recent failed authorization check.<br>
      • <strong>ST01 / STAUTHTRACE:</strong> Live trace for complex checks.`,
    diagram: [
      { emoji: "🪪", title: "Name Badge", sub: "Who are you?", code: "SU01", color: "#3b82f6" },
      { emoji: "💳", title: "Keycard", sub: "Which doors open?", code: "PFCG", color: "#8b5cf6" },
      { emoji: "🔢", title: "Action Rule", sub: "Make / Edit / Look", code: "01 / 02 / 03", color: "#f59e0b" },
      { emoji: "🕵️", title: "Detective", sub: "Finds missing key!", code: "SU53", color: "#ef4444" }
    ],
    points: [
      { icon: "🔢", title: "Magic Numbers 1-2-3", text: "01 = Make new, 02 = Change it, 03 = Just Look (no touching!)." },
      { icon: "🚫", title: "No Skeleton Key!", text: "SAP_ALL opens EVERY door in the castle — never give it to normal helpers!" },
      { icon: "🔒", title: "Oops, Wrong Password!", text: "Type the wrong password too many times and your badge locks — Basis unlocks it in SU01!" },
      { icon: "🤝", title: "Two-Person Rule", text: "The kid who asks for ice cream shouldn't also be the kid who signs 'YES!' to themselves." }
    ],
    tcodes: [
      { code: "SU01", desc: "Name badge desk: make users, reset passwords, unlock badges!" },
      { code: "SU10", desc: "Update lots of name badges all at once." },
      { code: "PFCG", desc: "Keycard maker: choose which doors each badge can open." },
      { code: "SU53", desc: "Detective screen: shows which exact key was missing!" },
      { code: "SUIM", desc: "Big list book: 'Show me who has the cookie jar key!'" }
    ],
    memoryTrick: "Remember <strong>01-02-03</strong>: <strong>1</strong> = Make one, <strong>2</strong> = Tweak one, <strong>3</strong> = Just See one!",
    realExample: "🏫 <strong>School Hall Pass Example:</strong> A student gets a pass to go to the <strong>Library</strong> (03 = Read books!). If they try to open the <strong>Principal's Candy Drawer</strong>, the door stays locked! <strong>Detective SU53</strong> says: 'Nope — you only have the Library pass!'",
    labHint: "security",
    quiz: {
      q: "Your friend cries: 'The door won't open! SAP says NO ACCESS!' Who do you call FIRST?",
      options: [
        "Detective SU53",
        "The printer SP01",
        "The alarm clock SM36",
        "Throw away the computer"
      ],
      answer: 0,
      explain: "Detective SU53 to the rescue! He instantly tells you which key is missing."
    }
  },
  {
    id: 8,
    slug: "transports-stms",
    icon: "🚚",
    color: "#2563eb",
    bg: "#eff6ff",
    level: "Moving Changes",
    title: "Transport Trucks (STMS)",
    subtitle: "Pack changes in gift boxes & drive them safely!",
    summary: "Learn how gift boxes (Transport Requests) carry new toys from DEV → QAS → PRD!",
    kidStory: `You built a shiny new Lego robot in your <strong>Play Room (DEV)</strong>! Now how do we move it safely to the <strong>Test Table (QAS)</strong> and then the <strong>Big Display Shelf (PRD)</strong>? 🚚<br><br>
      We put it inside a labeled cardboard box called a <strong>Transport Request (TR)</strong>!<br><br>
      1️⃣ Tape the box shut (<strong>Release</strong> it in SE09/SE10).<br>
      2️⃣ Put it on the <strong>Delivery Truck (STMS)</strong> and drive it to QAS!<br>
      3️⃣ Open the box and look at the sticker color:<br>
      &nbsp;&nbsp;&nbsp;🟢 <strong>0</strong> = Perfect! • 🟡 <strong>4</strong> = Check tiny warning • 🔴 <strong>8 or 12</strong> = Uh oh, fix it!<br>
      4️⃣ Once everyone cheers, send that <em>same box</em> to PRD!`,
    workExplanation: `The <strong>Transport Management System (STMS)</strong> moves Workbench (cross-client) and Customizing (client-specific) changes as a <strong>Cofile</strong> (<code>K*.SID</code>) and <strong>Datafile</strong> (<code>R*.SID</code>) inside <code>/usr/sap/trans</code>.<br><br>
      <strong>Return Codes (RC):</strong> <code>0</code> = Success, <code>4</code> = Warning (inspect log), <code>8</code> = Error (fix with developer), <code>12</code> = Fatal/System error (Basis investigates).`,
    diagram: [
      { emoji: "📦", title: "1. Pack Box", sub: "Put new toy in DEV box", code: "DEVK900123", color: "#3b82f6" },
      { emoji: "📼", title: "2. Tape Shut", sub: "Release for pickup", code: "SE09 / SE10", color: "#8b5cf6" },
      { emoji: "🧪", title: "3. Open in QAS", sub: "Check sticker: 0/4/8/12", code: "STMS", color: "#f59e0b" },
      { emoji: "🎉", title: "4. Open in PRD", sub: "Real shop enjoys it!", code: "Green RC=0!", color: "#16a34a" }
    ],
    points: [
      { icon: "🧱", title: "Bottom Brick First!", text: "If Box 2 sits on top of Box 1, always send Box 1 first!" },
      { icon: "🚦", title: "Easy Color Codes", text: "0 = Happy Green! 4 = Careful Yellow! 8 = Broken Toy Red! 12 = Big Red Stop!" },
      { icon: "🏠", title: "Shared Garage", text: "All delivery trucks pick up boxes from the same garage folder." },
      { icon: "👀", title: "Always Read Notes", text: "If you see a red 8, read the sticky note inside to see what went wrong!" }
    ],
    tcodes: [
      { code: "STMS", desc: "Delivery truck tower: drive boxes into QAS & PRD." },
      { code: "SE09", desc: "Pack & tape shut code/building boxes." },
      { code: "SE10", desc: "Pack & tape shut ALL kinds of gift boxes." },
      { code: "STMS_IMPORT", desc: "Jump straight to the truck unloading driveway!" }
    ],
    memoryTrick: "<strong>0</strong> = Oh yeah! • <strong>4</strong> = Just check once more • <strong>8</strong> = Oops, wait! • <strong>12</strong> = Call the grown-up Basis helper!",
    realExample: "📦 <strong>Moving House Example:</strong> Instead of carrying 50 loose Lego pieces in your hands and dropping them on the sidewalk, you pack them in a <strong>taped box with a label</strong>, put it in the moving truck, and unpack it safely at the new house. <strong>That's a Transport Request!</strong>",
    labHint: "tms",
    quiz: {
      q: "You unpacked a transport box and saw a big red Return Code 8 (RC=8). What should you do?",
      options: [
        "Hide the box under the rug and pretend it worked",
        "Read the error note right away and ask the builder to fix it!",
        "Break the delivery truck",
        "Turn off all the lights"
      ],
      answer: 1,
      explain: "Super smart! RC=8 means something inside the box failed — read the log and fix it safely!"
    }
  },
  {
    id: 9,
    slug: "background-jobs",
    icon: "⏰",
    color: "#7c3aed",
    bg: "#f5f0ff",
    level: "Daily Operations",
    title: "Background Jobs: Night Robots",
    subtitle: "Set an alarm clock so chores happen while you sleep!",
    summary: "Learn how SM36 sets the alarm and SM37 checks if the night robots finished their chores!",
    kidStory: `Do you want to wake up at <strong>2:00 AM</strong> just to sweep the kitchen floor and sort 1,000 stickers? NO WAY! You want to sleep! 😴<br><br>
      So we set an <strong>Alarm Clock Chore</strong> in <code>SM36</code>!<br>
      It tells our sleepy <strong>Owl Robot (BTC)</strong>: <em>'At 2:00 AM, please sweep the floor, neatly throw away old trash, and leave a gold star note!'</em><br><br>
      At breakfast, we open <code>SM37</code> to check the chore chart: <strong>Finished ✅</strong> or <strong>Cancelled ❌</strong>?`,
    workExplanation: `Background jobs execute asynchronously on <strong>BTC Work Processes</strong>.<br>
      <strong>Lifecycle:</strong> <code>Scheduled</code> (no start time) → <code>Released</code> (start condition set) → <code>Ready</code> (waiting for free BTC WP) → <code>Active</code> (running) → <code>Finished</code> or <code>Cancelled</code>.<br>
      Mandatory housekeeping jobs (e.g., <code>SAP_REORG_JOBS</code>, <code>SAP_REORG_SPOOL</code>) keep SAP tables clean.`,
    diagram: [
      { emoji: "📝", title: "Scheduled", sub: "Written down — no alarm yet!", code: "Sleeping", color: "#94a3b8" },
      { emoji: "⏰", title: "Released", sub: "Alarm clock turned ON!", code: "Ready!", color: "#3b82f6" },
      { emoji: "🏃", title: "Active", sub: "Owl robot working hard!", code: "Running", color: "#f59e0b" },
      { emoji: "✅", title: "Finished!", sub: "Gold star on the chart!", code: "SM37", color: "#16a34a" }
    ],
    points: [
      { icon: "🧹", title: "Trash-Day Jobs", text: "Special night jobs delete old trash papers so the computer stays super fast!" },
      { icon: "🎒", title: "Packed Lunchbox", text: "A 'Variant' remembers what to type so the robot doesn't ask questions at 2 AM." },
      { icon: "🚨", title: "Red X = Check It!", text: "If a job says 'Cancelled', read its diary note to see why the robot tripped." },
      { icon: "🤖", title: "Robot Name Tag", text: "Night chores use a special robot badge, not a human who might be on vacation!" }
    ],
    tcodes: [
      { code: "SM36", desc: "Alarm clock maker: set up a brand-new night chore!" },
      { code: "SM37", desc: "Chore chart: see which chores finished, waited, or tripped!" },
      { code: "SM35", desc: "Watches helper scripts that auto-type forms." }
    ],
    memoryTrick: "<strong>SM36</strong> = <strong>S</strong>et it! • <strong>SM37</strong> = <strong>S</strong>ee it! (36 comes first because you set the alarm before checking it!)",
    realExample: "🤖 <strong>Roomba Vacuum Example:</strong> Instead of pushing a heavy broom yourself, you tell your <strong>robot vacuum</strong>: 'Clean the living room every night at 2 AM while I'm asleep!' When you wake up, the floor is sparkling clean — <strong>that's a Background Job!</strong>",
    labHint: "jobs",
    quiz: {
      q: "You wrote down a chore in SM36, but forgot to turn ON its alarm clock (no start time). What happens?",
      options: [
        "It runs 100 times in a row",
        "It stays 'Scheduled' and sleeps forever until you Release it!",
        "It explodes the printer",
        "It calls your grandma"
      ],
      answer: 1,
      explain: "Bingo! A 'Scheduled' job sleeps until you set a start time and turn it into 'Released'!"
    }
  },
  {
    id: 10,
    slug: "printing-and-spool",
    icon: "🖨️",
    color: "#0d9488",
    bg: "#ecfdf8",
    level: "Daily Operations",
    title: "Printing & Spool Mailroom",
    subtitle: "How papers wait nicely in line to print!",
    summary: "See how the Spool mailroom tray stops printers from getting confused!",
    kidStory: `What happens if 20 kids all run up to ONE tiny classroom printer shouting <em>'PRINT MY DRAWING NOW!!'</em>? Paper jam city! 💥<br><br>
      So SAP uses a smart <strong>Inbox Basket</strong> (called the <strong>Spool</strong>, stored inside a magic cupboard called <strong>TemSe</strong>):<br>
      1️⃣ Every kid drops their drawing neatly into the basket.<br>
      2️⃣ The <strong>Printer Robot (SPO)</strong> grabs one drawing at a time and sends it to the right printer set up in <code>SPAD</code>!<br>
      3️⃣ If a drawing gets stuck, Basis checks the basket in <code>SP01</code>!`,
    workExplanation: `SAP Spool decouples document creation from physical printing:<br>
      • <strong>Spool Request:</strong> Holds formatted print data in <strong>TemSe</strong> (Temporary Sequential objects).<br>
      • <strong>Output Request:</strong> Sends a Spool Request to an <strong>Output Device</strong> defined in <code>SPAD</code>.<br>
      • <strong>SP01 / SP02:</strong> Admin / personal views to monitor, reprint, or clean up spools.`,
    diagram: [
      { emoji: "🖍️", title: "Drawing Ready", sub: "Kid hits 'Print!'", code: "Report", color: "#3b82f6" },
      { emoji: "📥", title: "Inbox Basket", sub: "Waits calmly in line", code: "Spool/TemSe", color: "#8b5cf6" },
      { emoji: "🤖", title: "Printer Robot", sub: "Sends 1 page at a time", code: "SPO Bot", color: "#f59e0b" },
      { emoji: "🖨️", title: "Real Printer", sub: "Paper slides out!", code: "SPAD / SP01", color: "#16a34a" }
    ],
    points: [
      { icon: "🏷️", title: "Cute Short Names", text: "Every printer gets a tiny 4-letter nickname like WH01 or LOCL." },
      { icon: "🗑️", title: "Empty Old Papers!", text: "Old printed notes fill up the basket — sweep them out regularly!" },
      { icon: "🗣️", title: "Printer Language", text: "Device Type teaches SAP how to speak to each brand of printer." },
      { icon: "🔌", title: "Simple First Check", text: "Most 'It didn't print!' cries just mean: out of paper, jammed, or unplugged!" }
    ],
    tcodes: [
      { code: "SPAD", desc: "Printer setup desk: add a brand-new printer!" },
      { code: "SP01", desc: "Big mailroom board: check & re-print anyone's page." },
      { code: "SP02", desc: "Your own mailbox: see just YOUR print pages." },
      { code: "SP12", desc: "Check & tidy up the TemSe storage basket." }
    ],
    memoryTrick: "<strong>SPAD</strong> = <strong>S</strong>et up <strong>P</strong>rinters <strong>A</strong>nd <strong>D</strong>evices! <strong>SP01</strong> = Mailroom Desk #1!",
    realExample: "🖨️ <strong>Classroom Art Printer Example:</strong> Instead of throwing 20 drawings at the printer all at once, the teacher puts all 20 neatly in a <strong>wire inbox tray</strong> on the desk and feeds them in one by one. <strong>That wire inbox tray is the SAP Spool!</strong>",
    quiz: {
      q: "You just bought a brand-new shiny label printer! Which T-code adds it into SAP?",
      options: ["SPAD", "SU01", "SM12", "STMS"],
      answer: 0,
      explain: "Perfect! SPAD is where Basis adds and sets up all printers (Output Devices)."
    }
  },
  {
    id: 11,
    slug: "monitoring-health-checks",
    icon: "🩺",
    color: "#ef4444",
    bg: "#fef2f2",
    level: "Detective Skills",
    title: "Doctor's Checkup & Logs",
    subtitle: "Check if SAP has a tummy ache BEFORE anyone cries!",
    summary: "Meet your doctor tools: ST22 (Ouch Diary), SM21 (Diary), SM12 (Lost Locks), AL08 (Guest Book) & ST06 (Thermometer)!",
    kidStory: `Every morning before opening the shop, a caring Basis Hero plays <strong>Doctor</strong>! 🩺<br><br>
      • <strong>ST22 (Ouch Diary):</strong> Did any program trip and get a boo-boo?<br>
      • <strong>SM21 (Security Camera):</strong> Did anything silly happen last night?<br>
      • <strong>SM12 (Lost Locks Box):</strong> Did someone go home while still locking a toy?<br>
      • <strong>AL08 (Guest Book):</strong> How many friends are inside right now?<br>
      • <strong>ST06 (Thermometer):</strong> Is the computer hot &amp; sweaty or cool &amp; comfy?`,
    workExplanation: `Proactive monitoring stops outages before users notice:<br>
      • <strong>ST22:</strong> ABAP Runtime Errors (short dumps like <code>TIME_OUT</code>).<br>
      • <strong>SM21:</strong> System Log (OS/DB/network/dispatcher events).<br>
      • <strong>SM12:</strong> Enqueue lock entries (never delete an active user's lock!).<br>
      • <strong>SM13:</strong> Failed V1/V2 DB updates.<br>
      • <strong>SM04 / AL08:</strong> Active users (local vs global).<br>
      • <strong>ST02</strong> (buffers), <strong>ST03N</strong> (response time), <strong>ST06</strong> (CPU/RAM/Disk), <strong>ST04</strong> (DB stats).`,
    diagram: [
      { emoji: "🤕", title: "ST22", sub: "Ouch / Crash Diary", code: "Dumps", color: "#ef4444" },
      { emoji: "📜", title: "SM21", sub: "Night Camera Log", code: "Events", color: "#f59e0b" },
      { emoji: "🔒", title: "SM12", sub: "Forgotten Locks", code: "Locks", color: "#8b5cf6" },
      { emoji: "🌡️", title: "ST06", sub: "Too hot or comfy?", code: "CPU/RAM", color: "#0d9488" },
      { emoji: "👥", title: "AL08", sub: "Who's inside?", code: "Users", color: "#3b82f6" }
    ],
    points: [
      { icon: "⚡", title: "Super Speedy Goal", text: "Under 1 second per click means SAP feels zippy and happy!" },
      { icon: "⚠️", title: "Be Gentle with Locks!", text: "Never rip away a lock if your friend is still using that page!" },
      { icon: "🔎", title: "Read the Top Clue", text: "The first few lines of ST22 tell you what tripped in plain words." },
      { icon: "🌍", title: "One Room vs All", text: "SM04 counts guests in THIS room. AL08 counts guests in ALL rooms!" }
    ],
    tcodes: [
      { code: "ST22", desc: "Ouch Diary — read why a program bumped its knee!" },
      { code: "SM21", desc: "Big diary of everything weird that happened." },
      { code: "SM12", desc: "Peek at forgotten locks & clear very old stuck ones safely." },
      { code: "SM13", desc: "See if any saved boxes failed to reach the fridge." },
      { code: "AL08", desc: "Guest book showing everyone logged in right now!" },
      { code: "ST03N", desc: "Stopwatch checking how fast buttons respond!" },
      { code: "ST06", desc: "Thermometer showing computer brain (CPU) & memory health!" }
    ],
    memoryTrick: "<strong>S-T</strong> tools = <strong>ST</strong>ethoscope! Doctors use a stethoscope to listen for health — Basis uses <strong>ST02, ST03N, ST06, ST22</strong>!",
    realExample: "🤒 <strong>Morning Checkup Example:</strong> Just like Mom checks your forehead before school ('Are you feeling warm? Got any scrapes?'), Basis checks <strong>ST06</strong> (fever), <strong>ST22</strong> (scrapes/boo-boos), and <strong>SM21</strong> (bad dreams overnight) every single morning!",
    labHint: "doctor",
    quiz: {
      q: "A program bumped its knee and crashed with a big error page! Which 'Ouch Diary' T-code do you open?",
      options: ["ST22", "SPAD", "SCC4", "SU10"],
      answer: 0,
      explain: "You got it! ST22 keeps every crash report so you can solve the mystery fast."
    }
  },
  {
    id: 12,
    slug: "database-and-hana",
    icon: "🗄️",
    color: "#059669",
    bg: "#ecfdf5",
    level: "Data & Backups",
    title: "The Recipe Vault & SAP HANA",
    subtitle: "Why extra photo copies save the day — and HANA's superpower!",
    summary: "Understand backups, full-fridge alerts, and why SAP HANA is like a lightning-fast memory desk!",
    kidStory: `What if you drew the best superhero comic book ever — and accidentally spilled grape juice all over it?! 😢 If you made a <strong>spare photocopy</strong> every night, you'd smile and say <em>'No worries! I have a backup!'</em><br><br>
      Now compare two ways of finding your favorite comic:<br>
      • <strong>Old Database:</strong> Keeps comics locked in a basement box. Walking down the stairs is slow!<br>
      • <strong>SAP HANA:</strong> Spreads ALL comics neatly on a gigantic <strong>super-fast table (RAM)</strong> right in front of you! Find any page in a SNAP! ⚡`,
    workExplanation: `The Database layer guarantees <strong>ACID</strong> durability:<br>
      • <strong>Classic Tools:</strong> <code>DB02</code> (space/growth), <code>DB12</code> (backup logs), <code>DB13</code> (DBA Planning Calendar), <code>ST04</code> (performance).<br>
      • <strong>SAP HANA:</strong> An <strong>in-memory, column-store</strong> database powering <strong>S/4HANA</strong> with compression, <strong>Delta Merge</strong>, periodic <strong>Savepoints</strong>, and <strong>Log Backups</strong>.<br>
      • Always run <strong>restore drills</strong> to verify backups work!`,
    diagram: [
      { emoji: "📦", title: "Old DB", sub: "Walks down to slow basement", code: "Hard Disk", color: "#64748b" },
      { emoji: "⚡", title: "SAP HANA", sub: "Everything on fast top desk!", code: "In-Memory RAM", color: "#059669" },
      { emoji: "📸", title: "Nightly Copy", sub: "Spare copy every night!", code: "DB12 / DB13", color: "#3b82f6" },
      { emoji: "⏪", title: "Rewind Time", sub: "Bring back lost stuff!", code: "Recovery", color: "#f59e0b" }
    ],
    points: [
      { icon: "🧺", title: "Watch Free Space!", text: "If a toy box gets 100% stuffed, you can't fit one more marble — SAP pauses!" },
      { icon: "⏪", title: "Magic Rewind Button", text: "Backups + logs let you rewind SAP back to just before an oopsie happened!" },
      { icon: "🗜️", title: "Neat Folding", text: "HANA squishes repeated words so huge piles fit into tiny neat folders." },
      { icon: "🧪", title: "Practice Opening It!", text: "Every few months, test opening your spare backup to be sure it isn't torn." }
    ],
    tcodes: [
      { code: "DB02", desc: "Check how full the giant fridge/vault is right now!" },
      { code: "DB12", desc: "Check if last night's spare photo copy worked!" },
      { code: "DB13", desc: "Calendar to plan nightly spare photo copies!" },
      { code: "DBACOCKPIT", desc: "Super dashboard for checking SAP HANA health!" }
    ],
    memoryTrick: "<strong>HANA</strong> = <strong>H</strong>igh-speed <strong>A</strong>ll-on-the-desk <strong>N</strong>eat <strong>A</strong>lbum!",
    realExample: "📖 <strong>Desk vs Basement Example:</strong> If your schoolbooks are locked in the basement (old disk DB), answering homework takes forever! If they're open right on your desk in front of you (<strong>SAP HANA RAM</strong>), you point to the answer in 1 second!",
    quiz: {
      q: "Why is SAP HANA so much faster than an older traditional database?",
      options: [
        "It uses brighter stickers",
        "It keeps data right in super-fast RAM memory with neat column sorting!",
        "It throws away half your toys",
        "It only works on Sundays"
      ],
      answer: 1,
      explain: "Woohoo! Keeping data in fast RAM memory makes HANA zoom like a rocket!"
    }
  },
  {
    id: 13,
    slug: "patches-kernel-upgrades",
    icon: "🧩",
    color: "#d97706",
    bg: "#fffbeb",
    level: "Keeping Fresh",
    title: "Patches, Notes & Kernel Upgrades",
    subtitle: "Band-Aid stickers, Lego packs & stronger engines!",
    summary: "Tell apart SNOTE, SPAM, SAINT & Kernel upgrades in 5 seconds — using toy analogies!",
    kidStory: `Even your favorite tablet game gets updates to fix funny glitches and add cool new hats! 🎮 SAP gets 4 simple kinds of updates:<br><br>
      • <strong>SAP Note (SNOTE):</strong> ONE tiny <strong>Band-Aid sticker</strong> for one little scratch!<br>
      • <strong>Support Package (SPAM):</strong> A <strong>BIG Box of 100 Band-Aids</strong> all at once!<br>
      • <strong>Add-On (SAINT):</strong> Snapping a cool new <strong>Lego Tower Pack</strong> onto your castle!<br>
      • <strong>Kernel Upgrade:</strong> Putting a <strong>brand-new stronger race-car engine</strong> inside so everything zooms smoother!`,
    workExplanation: `SAP maintenance flows <strong>DEV → QAS → PRD</strong>:<br>
      • <strong>SNOTE:</strong> Applies single ABAP code correction notes.<br>
      • <strong>SPAM:</strong> Imports Support Package collections (hundreds of fixes).<br>
      • <strong>SAINT:</strong> Installs new Add-on components.<br>
      • <strong>Kernel Upgrade:</strong> Replaces OS executables (<code>disp+work</code>, <code>tp</code>, <code>R3trans</code>) under <code>/sapmnt/&lt;SID&gt;/exe</code>.<br>
      • <strong>SUM:</strong> Software Update Manager for major SPS/EHP/S/4HANA upgrades.`,
    diagram: [
      { emoji: "🩹", title: "1 Sticker", sub: "Fixes 1 tiny bug", code: "SNOTE", color: "#3b82f6" },
      { emoji: "🎁", title: "Big Box", sub: "100+ fixes together", code: "SPAM", color: "#8b5cf6" },
      { emoji: "🧱", title: "Lego Pack", sub: "Adds new cool feature", code: "SAINT", color: "#f59e0b" },
      { emoji: "🚀", title: "New Engine", sub: "Faster & safer power!", code: "Kernel / SUM", color: "#16a34a" }
    ],
    points: [
      { icon: "🤝", title: "Are They Friends?", text: "Check SAP's friend chart (PAM) first to make sure the new update fits your computer!" },
      { icon: "🔙", title: "Keep the Old One!", text: "Save the old engine in a spare box first — just in case you want to switch back!" },
      { icon: "🛡️", title: "Stop Sneaky Bugs", text: "Check monthly safety stickers to keep the castle locked tight from bad guys." },
      { icon: "🧪", title: "Play-Test First!", text: "After a big update, always let friends play-test QAS before touching PRD!" }
    ],
    tcodes: [
      { code: "SNOTE", desc: "Stick on 1 tiny Band-Aid fix from SAP." },
      { code: "SPAM", desc: "Pour on a whole big box of fixes at once!" },
      { code: "SAINT", desc: "Snap on a shiny new extra toy pack!" },
      { code: "SM51", desc: "Check which engine version (Kernel) is running!" }
    ],
    memoryTrick: "<strong>S</strong>ingle fix = <strong>SNOTE</strong> • <strong>S</strong>tack of fixes = <strong>SPAM</strong> • <strong>S</strong>nap-on Lego = <strong>SAINT</strong>!",
    realExample: "🚲 <strong>Bicycle Tune-Up Example:</strong> Patching <strong>1 tiny hole</strong> in your tire = <strong>SNOTE</strong>. Fixing <strong>the brakes, bell, and chain</strong> all on Saturday = <strong>SPAM</strong>. Clipping a cool <strong>new basket</strong> on front = <strong>SAINT</strong>. Swapping in a <strong>turbo electric motor</strong> = <strong>Kernel Upgrade</strong>!",
    quiz: {
      q: "Which tool is just like putting ONE tiny Band-Aid sticker on one tiny bug?",
      options: ["SNOTE", "SPAD", "SM12", "SU01"],
      answer: 0,
      explain: "Yes! SNOTE adds one single bug-fix note neatly and safely."
    }
  },
  {
    id: 14,
    slug: "rfc-refresh-cloud",
    icon: "🌐",
    color: "#4f46e5",
    bg: "#eef2ff",
    level: "Master Level",
    title: "Walkie-Talkies, Refreshes & Cloud",
    subtitle: "Letting castles talk, fresh copies & sky-castles!",
    summary: "Finish your adventure with RFC walkie-talkies (SM59), System Refresh, Licenses & Cloud SAP!",
    kidStory: `What if our Cookie Castle needs to call the <strong>Milk Farm</strong> down the road? We give them a magic pair of <strong>Walkie-Talkies</strong> called an <strong>RFC (SM59)</strong>! <em>'Over and out, need 10 jugs of milk!'</em> 📞<br><br>
      Sometimes our test room (QAS) gets messy with old silly tests, so Basis does a <strong>System Refresh</strong>: wipes the messy chalkboard clean and copies a fresh look from PRD — <strong>making sure to turn off emails so test notes don't go to real customers!</strong><br><br>
      And today, lots of companies rent a shiny <strong>Sky-Castle in the Cloud</strong> where SAP helps run the servers! ☁️`,
    workExplanation: `Enterprise landscapes link many systems:<br>
      • <strong>RFC (SM59):</strong> Type <code>3</code> (ABAP-to-ABAP), Type <code>G/H</code> (HTTP/REST), Type <code>T</code> (TCP/IP).<br>
      • <strong>System Copy / Refresh:</strong> Refresh QAS from PRD backup; then ALWAYS run post-steps (disable <code>SCOT</code> emails, update printers, run <code>BDLS</code>, fix RFCs!).<br>
      • <strong>SLICENSE:</strong> Monitor license expiry so the system never stops.<br>
      • <strong>Cloud / RISE with SAP / BTP:</strong> SAP manages cloud infra while Basis leads security, transports, BTP & governance.`,
    diagram: [
      { emoji: "📞", title: "Walkie-Talkie", sub: "Two castles chat safely!", code: "RFC (SM59)", color: "#3b82f6" },
      { emoji: "🧽", title: "Fresh Copy", sub: "Clean QAS + turn off mail!", code: "Refresh", color: "#f59e0b" },
      { emoji: "🎟️", title: "Golden Ticket", sub: "Keep SAP unlocked!", code: "SLICENSE", color: "#16a34a" },
      { emoji: "☁️", title: "Sky Castle", sub: "Modern Cloud SAP!", code: "RISE / BTP", color: "#8b5cf6" }
    ],
    points: [
      { icon: "🤫", title: "Don't Text Real Friends!", text: "After copying PRD to QAS, turn OFF emails right away so pretend orders never email real people!" },
      { icon: "🎟️", title: "Check Ticket Date!", text: "Just like a movie ticket, SAP's license needs renewing before it expires!" },
      { icon: "🌉", title: "Safe Helper Bridge", text: "SAP Router is a guarded bridge letting SAP experts visit only when invited." },
      { icon: "👑", title: "YOU DID IT!!", text: "You finished ALL 14 chapters! Go try the fun mini-games in the Labs tab!" }
    ],
    tcodes: [
      { code: "SM59", desc: "Walkie-talkie phone book to call other SAP buildings!" },
      { code: "SLICENSE", desc: "Check that your SAP golden ticket hasn't expired!" },
      { code: "SCOT", desc: "Email mailbox — pause it in QAS after a fresh copy!" },
      { code: "BDLS", desc: "Update the house address stickers after a fresh copy!" }
    ],
    memoryTrick: "<strong>SM59</strong> = Dial channel <strong>5-9</strong> on your walkie-talkie to say hi to the next castle!",
    realExample: "📞 <strong>Two Treehouses Example:</strong> You and your best friend build two treehouses and tie a <strong>tin-can string phone</strong> between them so you can pass messages — that string phone is an <strong>RFC (SM59)</strong>! And when your friend copies your treehouse poster list, you make sure they change the name to <em>'Test Treehouse'</em> so mail goes to the right house — <strong>that's a System Refresh!</strong>",
    quiz: {
      q: "After copying real PRD data into the QAS test room, what should Basis turn OFF right away?",
      options: [
        "Real emails & links to real customers so pretend tests stay pretend!",
        "The screen colors",
        "The spacebar on every keyboard",
        "The alphabet"
      ],
      answer: 0,
      explain: "100% superstar move! Pausing SCOT emails, real printers, and live links keeps tests safely inside the test room!"
    }
  }
];

const TCODES = [
  { code: "SICK", cat: "Health", short: "Ask SAP: 'Are you feeling healthy?'", work: "Installation Check — verifies basic consistency & health." },
  { code: "SM50", cat: "Engine", short: "Peek at helper robots in THIS room", work: "Local Work Process overview (DIA, BTC, UPD, ENQ, SPO)." },
  { code: "SM66", cat: "Engine", short: "Peek at helper robots in ALL rooms", work: "Global Work Process overview across all active instances." },
  { code: "SM51", cat: "Engine", short: "See all awake SAP buildings", work: "Active Application Servers list & Kernel release info." },
  { code: "SM04", cat: "Health", short: "Guest book for THIS room", work: "Users logged on to the local application server." },
  { code: "AL08", cat: "Health", short: "Guest book for ALL rooms", work: "Global list of active logged-on users across the system." },
  { code: "SM21", cat: "Health", short: "Night camera diary of events", work: "System Log for OS, DB, network, and runtime events." },
  { code: "ST22", cat: "Health", short: "Ouch Diary (program boo-boos)", work: "ABAP Dump Analysis for runtime errors." },
  { code: "SM12", cat: "Engine", short: "Check forgotten toy locks", work: "Display and manage Enqueue Lock Entries." },
  { code: "SM13", cat: "Engine", short: "Catch dropped fridge boxes", work: "Update Request administration (V1/V2 failures)." },
  { code: "ST02", cat: "Health", short: "Check kitchen counter space", work: "Tune summary — SAP memory buffers & hit ratios." },
  { code: "ST03N", cat: "Health", short: "Stopwatch for click speed", work: "Workload Monitor — response times & system load." },
  { code: "ST04", cat: "Database", short: "Fridge speed check", work: "Database Performance Monitor." },
  { code: "ST06", cat: "Health", short: "Computer fever thermometer", work: "OS Monitor — CPU, RAM, disk I/O & swap." },
  { code: "SU01", cat: "Security", short: "Name badge & password desk", work: "User Maintenance — create, lock, unlock, assign roles." },
  { code: "SU10", cat: "Security", short: "Edit lots of badges at once", work: "Mass User Maintenance." },
  { code: "PFCG", cat: "Security", short: "Keycard maker factory", work: "Profile Generator — create/edit security roles." },
  { code: "SU53", cat: "Security", short: "Detective: which key is missing?", work: "Evaluate last failed authorization check." },
  { code: "SUIM", cat: "Security", short: "List book of who has which key", work: "User Information System for audit & access reports." },
  { code: "STMS", cat: "Transport", short: "Delivery truck tower", work: "Transport Management System (queues & imports)." },
  { code: "SE09", cat: "Transport", short: "Pack & tape code boxes", work: "Transport Organizer for Workbench requests." },
  { code: "SE10", cat: "Transport", short: "Pack & tape ALL gift boxes", work: "Transport Organizer for Workbench & Customizing." },
  { code: "SCC4", cat: "Clients", short: "List of bedrooms & locks", work: "Client Administration & changeability settings." },
  { code: "SCCL", cat: "Clients", short: "Copy a room in the same house", work: "Local Client Copy within the same SID." },
  { code: "SCC9", cat: "Clients", short: "Copy a room from far away", work: "Remote Client Copy via RFC." },
  { code: "SCC1", cat: "Clients", short: "Move 1 box between local rooms", work: "Client Copy by Transport Request." },
  { code: "SCC3", cat: "Clients", short: "Watch the copy progress bar", work: "Client Copy Log viewer." },
  { code: "SM36", cat: "Jobs", short: "Set a robot alarm-clock chore", work: "Define & schedule Background Jobs." },
  { code: "SM37", cat: "Jobs", short: "Check chore chart gold stars!", work: "Simple Job Selection — monitor & analyze job logs." },
  { code: "SPAD", cat: "Printing", short: "Add a brand-new printer", work: "Spool Administration (Output Devices & Device Types)." },
  { code: "SP01", cat: "Printing", short: "Big mailroom print basket", work: "Output Controller — manage all spool/output requests." },
  { code: "DB02", cat: "Database", short: "How full is the giant fridge?", work: "Tables & Indexes Monitor / Free Space." },
  { code: "DB12", cat: "Database", short: "Did last night's copy work?", work: "DBA Backup Logs overview." },
  { code: "DB13", cat: "Database", short: "Calendar for spare photo copies", work: "DBA Planning Calendar." },
  { code: "RZ10", cat: "Engine", short: "Open the big rulebook", work: "Maintain Instance & Default Profile parameters." },
  { code: "RZ11", cat: "Engine", short: "Check one rule really fast", work: "Profile Parameter Maintenance & dynamic switches." },
  { code: "SNOTE", cat: "Patches", short: "Put on 1 tiny Band-Aid sticker", work: "SAP Note Assistant for single corrections." },
  { code: "SPAM", cat: "Patches", short: "Put on a big box of Band-Aids", work: "Support Package Manager." },
  { code: "SAINT", cat: "Patches", short: "Snap on a new Lego pack", work: "SAP Add-On Installation Tool." },
  { code: "SM59", cat: "Connect", short: "Walkie-talkie phone book", work: "RFC Connections configuration & testing." },
  { code: "SCOT", cat: "Connect", short: "SAP email mailbox", work: "SAPconnect Administration (SMTP/email queues)." },
  { code: "SLICENSE", cat: "Connect", short: "Check golden ticket expiry", work: "SAP License Administration." },
  { code: "SM02", cat: "Health", short: "Send a sticky note to everyone", work: "System Messages to inform logged-in users." }
];

const GLOSSARY = [
  { term: "ERP", simple: "One giant shared notebook so the whole toy shop always sees the exact same numbers!" },
  { term: "SAP Basis", simple: "The awesome caretaker hero who keeps lights on, doors safe, backups saved, and everything fast!" },
  { term: "SAP GUI", simple: "The older computer screen remote people use to click buttons inside SAP." },
  { term: "Fiori", simple: "The shiny modern screen app that looks nice on phones and tablets!" },
  { term: "T-Code", simple: "A tiny secret magic word (like SU01) that teleports you straight into one room!" },
  { term: "Client", simple: "A separate bedroom inside one SAP house (000 = shiny model room, 100/200/300 = real rooms)." },
  { term: "SID", simple: "A 3-letter name tag stuck on the outside of an SAP building — like DEV, QAS, or PRD." },
  { term: "Instance", simple: "One group of helper robots sharing a power switch and a 2-digit doorbell number." },
  { term: "ASCS", simple: "The little guardhouse holding the Bell Boss and the Lock Guard Robot!" },
  { term: "Dispatcher", simple: "The friendly bell-desk boss who gives incoming jobs to the next free robot." },
  { term: "Work Process (WP)", simple: "One cute helper robot with a special hat (DIA, BTC, UPD, UP2, ENQ, or SPO)." },
  { term: "Enqueue / Lock", simple: "A 'Do Not Grab!' sign so two kids don't color over the exact same page at once!" },
  { term: "Landscape", simple: "The 3-step lemonade stand safety path: DEV (mix) → QAS (taste) → PRD (sell!)." },
  { term: "Transport Request (TR)", simple: "A taped-up cardboard gift box carrying new toys from DEV to QAS to PRD." },
  { term: "Workbench Request", simple: "A gift box for big building-wide changes that affect EVERY bedroom." },
  { term: "Customizing Request", simple: "A gift box for decorating just ONE bedroom's settings." },
  { term: "Role (PFCG)", simple: "A keycard listing only the doors a helper is allowed to unlock." },
  { term: "Auth Object", simple: "One tiny lock rule inside a keycard (like: you may look at cookies, NOT eat them!)." },
  { term: "SAP_ALL", simple: "The super-dangerous master key that opens EVERYTHING — never hand it out in the real shop!" },
  { term: "Background Job", simple: "A Roomba-style alarm-clock chore that runs while you sleep!" },
  { term: "Variant", simple: "A pre-filled sticky note telling the night robot what choices to pick." },
  { term: "Spool / TemSe", simple: "The neat wire inbox basket holding drawings before they print one by one." },
  { term: "Short Dump (ST22)", simple: "An 'Ouch!' diary page SAP writes whenever a program trips and falls." },
  { term: "Buffer", simple: "Keeping your favorite snacks on the kitchen counter so you grab them super fast!" },
  { term: "Kernel", simple: "The strong engine under the hood that lets SAP run on the computer." },
  { term: "SAP HANA", simple: "Keeping ALL schoolbooks right on top of your desk (RAM) instead of locked in the basement!" },
  { term: "RFC", simple: "A tin-can string phone / walkie-talkie letting two castles talk to each other!" },
  { term: "System Refresh", simple: "Wiping the messy test room clean and making a fresh copy of the real room — with emails paused!" }
];

const DAILY_ROUTINE = [
  {
    emoji: "🌅",
    time: "8:00 AM",
    title: "Morning Wake-Up Sweep",
    story: "Just like checking if the hamster is happy and the lights work before breakfast — peek around SAP!",
    checks: [
      "<code>SM51</code> — Are all SAP buildings awake and green?",
      "<code>SM66</code> — Are any little robots tired or stuck?",
      "<code>ST22</code> — Any new 'Ouch!' boo-boos overnight?",
      "<code>SM21</code> — Anything funny on last night's camera diary?",
      "<code>SM37</code> — Did all the Roomba night chores get gold stars?",
      "<code>DB12 / DB02</code> — Did last night's spare photo copy work? Is the fridge too full?",
      "<code>SM12 / SM13</code> — Any forgotten toy locks or dropped boxes?",
      "<code>ST06 / ST03N</code> — Is the computer cool and zippy?"
    ]
  },
  {
    emoji: "☀️",
    time: "11:00 AM",
    title: "Friendly Helper Hour",
    story: "Help your friends unlock badges, find missing keys, and rescue jammed drawings!",
    checks: [
      "<code>SU01</code> — Unlock badges & hand out name tags to new friends.",
      "<code>SU53</code> — Call the Detective to find missing keys!",
      "<code>SP01 / SPAD</code> — Fix stuck drawings or plug in a new printer.",
      "<code>SM36 / SM37</code> — Help set up new alarm-clock chores."
    ]
  },
  {
    emoji: "🚚",
    time: "3:00 PM",
    title: "Gift Box Truck Hour",
    story: "Drive approved gift boxes safely from the Try-It room to the Test room (or Real Shop!).",
    checks: [
      "<code>STMS</code> — Unload approved boxes and check the color sticker!",
      "🟢 <code>0</code> Yay! • 🟡 <code>4</code> Check note • 🔴 <code>8/12</code> Stop &amp; fix!",
      "<code>SM59</code> — Test walkie-talkies so castles stay connected!"
    ]
  },
  {
    emoji: "🌙",
    time: "5:30 PM",
    title: "Tuck-In & Bedtime Prep",
    story: "Set tonight's cleaning robots and spare photo copies — then go play outside!",
    checks: [
      "Check tonight's chores are turned ON (<strong>Released</strong>) in <code>SM37</code> / <code>DB13</code>.",
      "Need to turn off lights later? Leave a nice sticky note with <code>SM02</code>.",
      "Write down cool tricks you learned today!"
    ]
  }
];

const BUDDY_TIPS = [
  "No hard words allowed! If you understand pizza, Legos, and alarm clocks, you already understand SAP Basis! 🍕",
  "Try flipping 'Kid Mode / Work Mode' at the top — Kid Mode gives easy stories, Work Mode shows real job words!",
  "Think of a T-Code like a elevator button: press SU01 and ZOOM — you're at the Name Badge desk! ✨",
  "Golden lemonade rule: Mix in DEV, Taste in QAS, Sell in PRD! 🍋",
  "When a door stays locked, just smile and ask Detective SU53 which key is missing! 🕵️",
  "SM50 checks ONE kitchen. SM66 is Highway 66 — it checks ALL kitchens in town!",
  "Never hand out the master skeleton key (SAP_ALL) in the real shop!",
  "Remember colors: 0 = Happy Green! 4 = Check Yellow! 8 = Oops Red! 12 = Big Stop!"
];
