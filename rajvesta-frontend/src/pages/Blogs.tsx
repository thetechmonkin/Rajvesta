import { Link } from 'react-router-dom';
import '../styles/Blogs.css';

/* ── Destination section data ──────────────────────────────────────
   Each entry: { id, label, title, heroImg, intro, experiences,
                 hotels, when, img2?, img3? }
────────────────────────────────────────────────────────────────── */
const destinations = [
  {
    id: 'rajasthan',
    label: 'Luxury Travel in India',
    title: 'Rajasthan',
    heroImg: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1400&q=80',
    intro: `A land where grandeur is not introduced—it already exists. Rajasthan stands at the forefront of luxury travel in India, where palaces, forts, and desert landscapes create an atmosphere that feels both powerful and timeless. From the pink-toned avenues of Jaipur to the lakes of Udaipur and the blue cityscape of Jodhpur, every destination carries a distinct identity shaped by centuries of royal heritage.\n\nThis is not a place you move through quickly. It unfolds slowly, through intricate architecture, layered culture, and an unmistakable sense of presence that stays with you. There is a rhythm to Rajasthan that feels deliberate. Mornings begin within quiet courtyards, afternoons drift through historic spaces, and evenings settle into candlelit settings beneath open skies. It is a destination where luxury is not added—it is inherited, refined, and experienced with depth.`,
    experiences: `A private sunrise hot air balloon over Jaipur offers a rare stillness, where the city reveals itself gradually beneath soft morning light. In Udaipur, drifting across Lake Pichola on a private boat creates a perspective that feels calm and uninterrupted, with palaces reflected gently against the water.\n\nMove into the Thar Desert, where secluded camps are set far from familiar routes, creating complete silence beneath vast, uninterrupted skies. In Jodhpur, curated walks through the old city reveal hidden viewpoints and architectural details often missed. And in Jawai, leopard safaris unfold at their own pace—defined by patience, observation, and rare encounters that feel entirely unscripted.`,
    hotels: `Rajasthan's hotels are not separate from the destination—they are an extension of it. Taj Lake Palace in Udaipur sits on the waters of Lake Pichola, offering an arrival that feels both grand and intimate, reached only by boat. Rambagh Palace in Jaipur reflects royal living at its finest, with expansive gardens and refined interiors. Umaid Bhawan Palace in Jodhpur stands as one of the world's largest private residences. For a more remote experience, the luxury camps of Jawai offer private tented suites set within open wilderness.`,
    when: 'October to March, when the weather is cooler and the landscapes feel more inviting. Festivals and cultural events often take place during this period, adding depth and vibrancy without overwhelming the pace of travel.',
    imgA: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1524230572899-a752b3835840?w=700&q=80',
  },
  {
    id: 'kerala',
    label: 'Luxury Travel in India',
    title: 'Kerala',
    heroImg: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1400&q=80',
    intro: `Kerala offers a completely different expression of luxury—one that is slower, softer, and deeply restorative. Known for its backwaters, hill stations, and coastline, it is a destination that invites you to move at a different pace. From the moment you arrive, there is a noticeable shift in rhythm. The air feels calmer, the landscapes more fluid, and the overall experience more grounded.\n\nThis is not a destination built on intensity. It is built on balance. Days unfold gently, guided by water, greenery, and quiet transitions between spaces. Kerala does not demand attention—it earns it gradually, through atmosphere, detail, and a sense of calm that builds over time.`,
    experiences: `A private houseboat journey through the backwaters offers one of Kerala's most defining experiences. Moving slowly through canals and lagoons, you witness life unfolding naturally along the water's edge, where everything feels unhurried and connected. It is less about reaching a destination, and more about being present within the journey.\n\nIn Munnar, tea estates stretch endlessly across rolling hills, best explored through guided walks and curated estate visits. Along the coastline, private beach experiences allow for complete relaxation. Ayurvedic wellness retreats form a central part of Kerala's identity, offering structured programs designed to restore both body and mind.`,
    hotels: `Kumarakom Lake Resort combines traditional architecture with serene waterfront views, creating a space that feels both authentic and refined. CGH Earth properties focus on sustainability and local character, offering immersive experiences without excess. In the hills, boutique retreats in Munnar provide privacy, expansive views, and a sense of complete escape. Along the backwaters, private villas elevate the experience further—combining exclusivity with comfort in a way that feels effortless.`,
    when: 'October to March, when the climate is pleasant and well-suited for both backwater journeys and hill station exploration. The air feels lighter, the greenery remains vibrant, and the overall environment becomes more comfortable for movement.',
    imgA: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700&q=80',
  },
  {
    id: 'goa',
    label: 'Luxury Travel in India',
    title: 'Goa',
    heroImg: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1400&q=80',
    intro: `Goa exists in two forms—the one most people see, and the one that reveals itself slowly, with far greater depth and refinement. Beyond its familiar energy lies a more private, curated version of the destination, where luxury is defined not by scale, but by access and atmosphere. It is a place where coastal life blends seamlessly with exclusivity.\n\nThere is a natural ease to Goa that makes it distinct. Days move between sea, space, and stillness, while evenings transition into curated settings that feel both relaxed and intentional. It is not about doing more—it is about experiencing better.`,
    experiences: `Private villas offer complete seclusion, where time is entirely your own and every detail is controlled. Hidden beach explorations reveal quieter stretches of coastline, far removed from the usual flow, creating a sense of discovery. Out on the water, sunset yacht charters provide a calm and open perspective.\n\nDining becomes an experience in itself, with curated setups that focus on atmosphere, detail, and location. Beyond the coast, heritage walks and cultural explorations bring a deeper understanding of Goa's layered identity, offering a balance between relaxation and discovery.`,
    hotels: `Ahilya by the Sea offers a quiet, refined experience where design and service feel deeply personal. Taj Exotica expands into a more expansive coastal retreat, combining structured luxury with open landscapes. Private villas across North and South Goa provide a different level of exclusivity, where stays are tailored entirely around you.`,
    when: 'November to February, when the weather is clear, comfortable, and ideal for coastal travel. The sea feels calmer, the skies remain open, and the overall experience becomes more refined.',
    imgA: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=700&q=80',
  },
  {
    id: 'himachal',
    label: 'Luxury Travel in India',
    title: 'Himachal Pradesh',
    heroImg: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=1400&q=80',
    intro: `Defined by altitude, space, and stillness, Himachal Pradesh offers a form of luxury that is rooted in distance—from noise, from urgency, and from everything unnecessary. It is a destination where the landscape becomes the experience itself, unfolding through pine forests, mountain valleys, and open skies that feel endless. From Shimla's colonial charm to the deeper, quieter regions beyond Manali, the journey gradually shifts into something more personal.\n\nThere is a natural calm that settles in here. Days feel longer, air feels clearer, and time moves at a pace that allows you to observe rather than rush. Himachal does not overwhelm—it creates space, and within that space, the experience deepens.`,
    experiences: `Private mountain retreats allow for complete immersion, where the surroundings define each moment rather than interrupt it. Guided walks through forest trails and hillside villages reveal a slower rhythm of life, offering a perspective that feels grounded and authentic.\n\nIn destinations like Shimla, heritage experiences blend colonial architecture with curated exploration. Further into the region, luxury becomes more minimal and intentional—remote stays, panoramic views, and uninterrupted silence. Whether it is watching the sun move across the mountains or simply sitting within the stillness, the experience here is defined by presence.`,
    hotels: `The Oberoi Cecil in Shimla offers colonial elegance combined with refined service, creating an atmosphere that feels both historic and comfortable. Luxury lodges in Manali and surrounding regions provide expansive views, privacy, and personalized experiences. High-end mountain retreats focus on blending design with nature, offering spaces that feel integrated rather than imposed.`,
    when: 'March to June, when the weather is pleasant and ideal for exploring the hills and valleys. October also offers a quieter window, where the air becomes crisp and the atmosphere more reflective.',
    imgA: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80',
  },
  {
    id: 'uttarakhand',
    label: 'Luxury Travel in India',
    title: 'Uttarakhand',
    heroImg: 'https://images.unsplash.com/photo-1579033461380-adb47c3eb938?w=1400&q=80',
    intro: `Uttarakhand carries a presence that feels both grounded and expansive. Known for its spiritual depth and Himalayan landscapes, it offers a journey that moves beyond the physical into something more internal. From the riverbanks of Rishikesh to the quiet elevation of mountain retreats, the experience here is shaped by stillness, clarity, and intention.\n\nIt is a destination where luxury is not defined by scale, but by how it makes you feel. Calm replaces noise, space replaces urgency, and the overall rhythm becomes slower, more deliberate, and more meaningful.`,
    experiences: `Private wellness retreats in Rishikesh provide a structured yet flexible environment for restoration, combining traditional practices with carefully designed settings. Guided Himalayan walks take you through landscapes that feel untouched, where each step becomes part of the experience itself.\n\nRiverfront stays introduce a different dimension, where the continuous flow of water creates a sense of grounding. Spiritual experiences, when approached privately and with intention, offer depth without intrusion—allowing for moments that feel personal and lasting.`,
    hotels: `Ananda in the Himalayas stands as one of the region's most recognized retreats, combining wellness programs with serene surroundings. Boutique lodges and mountain retreats offer privacy, expansive views, and an atmosphere that feels deeply calm. Riverside properties provide a more grounded experience, where design remains understated and nature takes precedence.`,
    when: 'March to June, as well as September to November. During these periods, the weather remains clear and comfortable, making it ideal for both mountain and wellness experiences.',
    imgA: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=700&q=80',
  },
  {
    id: 'up',
    label: 'Luxury Travel in India',
    title: 'Uttar Pradesh',
    heroImg: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1400&q=80',
    intro: `Uttar Pradesh holds some of India's most defining experiences—places that are recognized globally, yet reveal themselves differently when approached with intention. From the Taj Mahal in Agra to the spiritual depth of Varanasi, this is a destination that carries both cultural weight and emotional impact.\n\nIt is not simply about visiting landmarks. It is about experiencing them in a way that feels personal, quiet, and uninterrupted—transforming something familiar into something far more meaningful.`,
    experiences: `A private sunrise visit to the Taj Mahal offers a completely different perspective, where the monument is experienced in stillness before the crowds arrive. In Varanasi, private boat rides along the Ganges at dawn or dusk reveal a rhythm that feels both ancient and continuous.\n\nCurated walks through historic streets, guided by those who understand its layers, offer depth beyond the surface. Spiritual experiences, when approached privately, create moments that feel reflective rather than overwhelming.`,
    hotels: `The Oberoi Amarvilas in Agra offers uninterrupted views of the Taj Mahal, creating a sense of proximity that feels rare. Taj properties across the region combine heritage with refined service, offering spaces that feel both elegant and grounded. Boutique heritage stays and carefully selected properties ensure that each experience remains consistent, private, and well-structured.`,
    when: 'October to March, when the weather is cooler and ideal for exploring its cities and landmarks. Mornings feel softer, and evenings carry a comfortable stillness.',
    imgA: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=700&q=80',
  },
  {
    id: 'mp',
    label: 'Luxury Travel in India',
    title: 'Madhya Pradesh',
    heroImg: 'https://images.unsplash.com/photo-1474366521946-c3d4b507abf2?w=1400&q=80',
    intro: `Madhya Pradesh offers a different kind of luxury—one that is rooted in wilderness, space, and quiet observation. Known for its national parks and wildlife reserves, it is a destination where nature takes precedence, and every experience feels unscripted.\n\nHere, the rhythm is slower, guided by the movement of the forest rather than a fixed schedule. It is a place where luxury is defined by access, patience, and the ability to experience something rare.`,
    experiences: `Private safaris in parks like Bandhavgarh and Kanha offer close encounters with wildlife in a setting that feels both controlled and natural. These experiences are not rushed—they unfold gradually, allowing for deeper observation and connection.\n\nBeyond wildlife, curated village visits and guided explorations offer a broader understanding of the region. Evenings within the forest carry a stillness that feels complete, where every moment becomes part of the experience.`,
    hotels: `Properties like Taj Safaris offer private suites, guided experiences, and a seamless connection to the surrounding wilderness. High-end jungle lodges focus on comfort, privacy, and immersion—creating spaces where the environment remains central to the stay.`,
    when: 'October to April, when the weather is comfortable and wildlife sightings are more frequent. The forests remain accessible, and the overall experience becomes more dynamic.',
    imgA: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1474366521946-c3d4b507abf2?w=700&q=80',
  },
  {
    id: 'karnataka',
    label: 'Luxury Travel in India',
    title: 'Karnataka',
    heroImg: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?w=1400&q=80',
    intro: `Karnataka offers a quieter, more refined expression of luxury—one that reveals itself gradually through landscape, culture, and depth. From the coffee estates of Coorg to the historic ruins of Hampi and the urban sophistication of Bengaluru, the state carries a balance that feels both grounded and expansive.\n\nThere is a natural ease to Karnataka. It allows movement between nature, history, and modernity without disruption. The experience feels composed, where every element—whether architectural or natural—sits in quiet harmony.`,
    experiences: `In Coorg, private stays within coffee estates create a rhythm that is slow and sensory, where mornings begin with mist-covered hills and evenings settle into complete stillness. In Hampi, guided explorations through ancient ruins reveal a landscape that feels both historic and surreal.\n\nAlong the coast, refined retreats offer a softer pace, where the sea becomes part of the daily rhythm. Wildlife experiences in Nagarhole and Kabini unfold naturally, where safaris are less about urgency and more about observation.`,
    hotels: `Evolve Back resorts in Coorg and Hampi combine strong design with cultural depth, creating spaces that feel connected to their surroundings. The Serai properties offer a more contemporary interpretation, blending comfort with expansive views. In Kabini, luxury lodges provide a close connection to wildlife, where private decks and open landscapes create a seamless transition.`,
    when: 'October to March, when the weather remains pleasant across both hill and coastal regions. The air feels lighter, and the landscapes are at their most vibrant.',
    imgA: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=700&q=80',
  },
  {
    id: 'tamilnadu',
    label: 'Luxury Travel in India',
    title: 'Tamil Nadu',
    heroImg: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1400&q=80',
    intro: `Tamil Nadu carries a sense of depth that is immediately felt but gradually understood. Known for its temple architecture, cultural heritage, and coastal landscapes, it offers a journey that feels rooted in tradition while remaining refined in its expression.\n\nIt is a destination where detail matters. Every structure, every space, every moment carries intention. Tamil Nadu does not seek attention—it holds it, through its quiet strength and cultural richness.`,
    experiences: `Private temple visits, guided by those who understand their history and significance, offer a deeper perspective beyond the visible. In Chettinad, heritage walks through restored mansions reveal craftsmanship and design that feel both intricate and expansive.\n\nAlong the coastline, refined stays offer calm and continuity. In the Nilgiris, mountain retreats provide a cooler, more reflective environment, where tea estates and forest landscapes shape the experience.`,
    hotels: `Taj properties in Chennai and beyond provide structured comfort with refined service. CGH Earth's heritage properties in Chettinad focus on authenticity, offering stays that feel immersive yet controlled. Boutique retreats in the Nilgiris provide privacy, panoramic views, and a sense of escape.`,
    when: 'November to March, when the weather is more comfortable for both coastal and inland travel. The heat softens, and the overall experience becomes more fluid.',
    imgA: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=700&q=80',
  },
  {
    id: 'maharashtra',
    label: 'Luxury Travel in India',
    title: 'Maharashtra',
    heroImg: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=1400&q=80',
    intro: `Maharashtra offers a dynamic blend of urban sophistication and coastal calm, creating a luxury experience that feels both diverse and controlled. From the fast-paced elegance of Mumbai to the quieter stretches of the Konkan coast and the vineyards of Nashik, the state moves between intensity and stillness with ease.\n\nIt is a destination that adapts to the traveller. Whether you seek energy or escape, Maharashtra provides both—without losing its sense of structure and refinement.`,
    experiences: `Mumbai offers curated city experiences that go beyond the obvious—private dining, heritage walks, and exclusive access to cultural spaces that reveal its layered identity. Moving beyond the city, the Konkan coastline introduces a slower rhythm, where private beach stays and coastal retreats create space for relaxation.\n\nIn Nashik, vineyard experiences provide a refined escape, where tastings, estate walks, and curated stays offer a different perspective. Hill stations like Lonavala and Mahabaleshwar offer quick transitions into cooler, quieter environments.`,
    hotels: `The Taj Mahal Palace in Mumbai stands as a symbol of heritage and sophistication, offering an experience that feels both historic and contemporary. The Oberoi Mumbai provides a more modern expression of luxury, defined by precision and service. Along the coast, boutique villas and private stays offer exclusivity and calm.`,
    when: 'October to March, when the weather is more comfortable for both city exploration and coastal travel. The state\'s diversity can be explored with ease and clarity.',
    imgA: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800&q=80',
    imgB: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=700&q=80',
  },
];

/* ── Smaller destination cards ─────────────────────────────────── */
const moreDestinations = [
  { id: 'westbengal',  title: 'West Bengal',          img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=700&q=80', desc: 'Colonial Kolkata, Darjeeling tea estates, and the mystical Sundarbans.' },
  { id: 'gujarat',     title: 'Gujarat',               img: 'https://images.unsplash.com/photo-1609862186400-0f1b69344b2a?w=700&q=80', desc: 'The endless Rann of Kutch, Gir\'s Asiatic lions, and Ahmedabad\'s heritage quarters.' },
  { id: 'sikkim',      title: 'Sikkim',                img: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=700&q=80', desc: 'Himalayan purity, monastery silences, and panoramic views that reset the mind.' },
  { id: 'assam',       title: 'Assam',                 img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=700&q=80', desc: 'Tea estate mornings, Brahmaputra river journeys, and Kaziranga wildlife.' },
  { id: 'arunachal',   title: 'Arunachal Pradesh',     img: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=700&q=80', desc: 'Remote Himalayan valleys, ancient monasteries, and undisturbed mountain silence.' },
  { id: 'meghalaya',   title: 'Meghalaya',             img: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=700&q=80', desc: 'Living root bridges, waterfall landscapes, and mist-covered hill retreats.' },
  { id: 'nagaland',    title: 'Nagaland',              img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700&q=80', desc: 'Deep cultural traditions, tribal heritage, and a landscape that feels entirely its own.' },
  { id: 'manipur',     title: 'Manipur',               img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80', desc: 'Loktak Lake\'s floating islands and quiet cultural depth in the northeast.' },
  { id: 'jk',          title: 'Jammu & Kashmir',       img: 'https://images.unsplash.com/photo-1574180045827-681f8a1a9622?w=700&q=80', desc: 'Dal Lake\'s floating gardens, Gulmarg\'s snow-covered slopes, and Pahalgam\'s pastoral highland calm.' },
  { id: 'ladakh',      title: 'Ladakh',                img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80', desc: 'Buddhist monasteries on ancient ridges, Pangong\'s impossible blue, and high-altitude silence.' },
  { id: 'delhi',       title: 'Delhi',                 img: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=700&q=80', desc: 'Mughal grandeur, curated cultural quarters, and an urban luxury that moves across centuries.' },
  { id: 'punjab',      title: 'Punjab',                img: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=700&q=80', desc: 'The Golden Temple\'s luminous calm, Wagah\'s ceremonial spirit, and a warmth that defines the land.' },
  { id: 'odisha',      title: 'Odisha',                img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=700&q=80', desc: 'Konark\'s sun-carved stone, Puri\'s sacred shores, and Chilika Lake\'s vast bird-filled expanse.' },
  { id: 'andhra',      title: 'Andhra Pradesh',        img: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=700&q=80', desc: 'Tirupati\'s sacred peaks, Araku Valley\'s tribal landscapes, and a coastline shaped by ancient temples.' },
  { id: 'telangana',   title: 'Telangana',             img: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=700&q=80', desc: 'Hyderabad\'s layered grandeur, Charminar\'s ancient quarters, and a cuisine that lingers long after.' },
  { id: 'bihar',       title: 'Bihar',                 img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=700&q=80', desc: 'Bodh Gaya\'s enlightened silence, Nalanda\'s ancient halls, and Vaishali\'s sacred stillness.' },
  { id: 'andaman',     title: 'Andaman & Nicobar',     img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=700&q=80', desc: 'Untouched coral reefs, emerald bays, and an island serenity far from the world\'s reach.' },
  { id: 'lakshadweep', title: 'Lakshadweep',           img: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=700&q=80', desc: 'India\'s coral archipelago — turquoise lagoons, white sands, and a quietness that feels absolute.' },
  { id: 'tripura',     title: 'Tripura',               img: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=700&q=80', desc: 'Heritage palaces, tribal weaving traditions, and a northeast landscape that remains largely undiscovered.' },
  { id: 'mizoram',     title: 'Mizoram',               img: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=700&q=80', desc: 'Rolling green hills, a deeply music-loving culture, and one of India\'s most quietly compelling regions.' },
  { id: 'chhattisgarh',title: 'Chhattisgarh',          img: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=700&q=80', desc: 'Tribal art traditions, dramatic waterfalls, and forest wildlife reserves in India\'s hidden heartland.' },
  { id: 'jharkhand',   title: 'Jharkhand',             img: 'https://images.unsplash.com/photo-1474366521946-c3d4b507abf2?w=700&q=80', desc: 'Waterfalls cascading through forest gorges, tribal cultural heritage, and Betla\'s wilderness.' },
  { id: 'haryana',     title: 'Haryana',               img: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=700&q=80', desc: 'Kurukshetra\'s mythic plains, Sultanpur\'s migratory birds, and a heritage corridor into old Delhi.' },
  { id: 'puducherry',  title: 'Puducherry',            img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=700&q=80', desc: 'French colonial boulevards, Auroville\'s meditative calm, and a coastline that carries a quiet grace.' },
];

const Blogs = () => {
  return (
    <div className="blog-page">

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="blog-hero">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80"
          alt="Himalayan luxury travel"
          className="blog-hero-img"
        />
        <div className="blog-hero-overlay" />
        <div className="blog-hero-content">
          <span className="blog-hero-eyebrow">The Rajvesta Guide</span>
          <h1 className="blog-hero-title">Our Ultimate Guide to<br />Luxury Travel in India</h1>
          <p className="blog-hero-subtitle">
            This is luxury travel, Rajvesta style.
          </p>
        </div>
      </section>

      {/* ── META BAR ──────────────────────────────────────── */}
      <div className="blog-meta-bar">
        <span className="blog-meta-tag">Luxury Travel</span>
        <span className="blog-meta-tag">India</span>
        <span className="blog-meta-tag">Curated Journeys</span>
        <span className="blog-meta-date">March 2026</span>
        <span className="blog-meta-read">25 min read</span>
      </div>

      {/* ── WHAT IS LUXURY TRAVEL ─────────────────────────── */}
      <article className="blog-article">
        <h2 className="blog-section-heading">What is Luxury Travel?</h2>
        <span className="blog-section-rule" />
        <p className="blog-lead">
          Luxury travel is deeply individual. It means something entirely different to each of us.
        </p>
        <p className="blog-body-text">
          The title of this guide places us in a familiar position, right from the very beginning. Because writing about luxury travel inevitably leads to one question—what exactly is luxury travel? And no matter how much time we spend trying to define it with precision, it remains something far too layered, far too personal, to be confined into a single explanation.
        </p>
        <p className="blog-body-text">
          For some, it may be walking through quiet Himalayan landscapes, surrounded by nothing but stillness and space. For others, it may be drifting slowly through Kerala's backwaters on a private houseboat, where every moment feels softened and unhurried. It is, quite simply, whatever moves you.
        </p>
        <p className="blog-body-text">
          This is where we begin—with our own understanding. Not rigid, not fixed, but shaped entirely around you. You tell us what you want from the world, and we create a way for you to experience it. To see it, to feel it, to taste it, to hear it—all those sensorial layers that transform travel into something far more meaningful.
        </p>
        <p className="blog-body-text">
          Will your journey awaken curiosity? Will it leave you fulfilled? Will it give you a sense of achievement? Will it challenge you? Or will it simply offer you space to pause and breathe? You tell us, and together, we bring it to life.
        </p>
        <p className="blog-body-text">
          One of our travellers once described the experience as having every detail understood before it was even spoken. We rather liked that. Because ultimately, this is what we do—transform ideas into moments, and moments into memories.
        </p>
      </article>

      {/* ── FULL-WIDTH IMAGE ───────────────────────────────── */}
      <div className="blog-full-img-block">
        <img
          src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=80"
          alt="Sacred India — Varanasi ghats at dawn"
        />
        <p className="blog-img-caption">VARANASI — WHERE THE GANGES MEETS ETERNITY</p>
      </div>

      {/* ── HOW TO TRAVEL IN LUXURY ───────────────────────── */}
      <article className="blog-article">
        <h2 className="blog-section-heading">How to Travel in Luxury</h2>
        <span className="blog-section-rule" />
        <p className="blog-body-text">
          As we've said, there is no single answer. But over time, we've come to understand what it truly means to travel well. Not more, but better. Not louder, but deeper.
        </p>
        <p className="blog-body-text">
          For many of our travellers, luxury is about stepping away from the expected and moving beyond the surface of a place. It is about going further, looking deeper, and experiencing destinations in ways that most never do. That might be a private sunrise at the Taj Mahal before the world arrives, a secluded desert experience beneath Rajasthan's endless skies, a guided journey through remote Himalayan villages, or a carefully curated wildlife safari where nature reveals itself slowly and intimately.
        </p>
        <p className="blog-body-text">
          Or it might be something entirely different—because nothing is fixed, and everything is shaped around you.
        </p>
      </article>

      {/* ── PULL QUOTE ────────────────────────────────────── */}
      <div className="blog-pull-quote-wrap">
        <p className="blog-pull-quote">
          "The highest form of travel is not the reaching of a place —
          it is the <span>transformation that happens along the way.</span>"
        </p>
      </div>

      {/* ── WHERE TO GO IN INDIA ──────────────────────────── */}
      <article className="blog-article">
        <h2 className="blog-section-heading">Where to Go in India</h2>
        <span className="blog-section-rule" />
        <p className="blog-body-text">
          This guide will take you across India—not simply as a list of destinations, but as a collection of experiences. Through places that define the country, and those that remain quietly extraordinary. From iconic landmarks to hidden retreats, from cultural depth to natural beauty, from refined stays to moments that cannot be replicated.
        </p>
        <p className="blog-body-text">
          A small warning before you continue—by the time you reach the end of this page, you may feel something shift. A sense of restlessness, a pull towards something new. The urge to pack, to leave, to explore. We know that feeling well. It is the reason we do what we do.
        </p>
      </article>

      {/* ── THREE-IMAGE STRIP ─────────────────────────────── */}
      <div className="blog-img-strip">
        <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80" alt="Himalayan valley" />
        <img src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80" alt="Rajasthan golden desert" />
        <img src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=600&q=80" alt="Ladakh monasteries" />
      </div>

      {/* ── UNIQUE LUXURY EXPERIENCES ─────────────────────── */}
      <article className="blog-article">
        <h2 className="blog-section-heading">Unique Luxury Travel Experiences</h2>
        <span className="blog-section-rule" />
        <p className="blog-body-text">
          When it comes to experiencing India in a way that feels entirely your own, this is where things begin to shift. Because luxury travel is not only about where you go—it is about how you experience it.
        </p>
        <p className="blog-body-text">
          It is about access, perspective, and the ability to step into moments that feel rare, personal, and entirely yours. Whether it is private access to iconic locations, curated cultural encounters, immersive journeys into remote landscapes, or experiences designed from the ground up around your preferences, everything is created with intention.
        </p>
        <p className="blog-body-text">
          And if there is something you imagine that you do not see here, we would rather hear it from you—and create it for you.
        </p>
      </article>

      {/* ── TIPS GRID ─────────────────────────────────────── */}
      <div className="blog-tips-section">
        <div className="blog-tips-header">
          <h2>How to Plan a Luxury Journey</h2>
          <p>Six principles that separate a great trip from an extraordinary one.</p>
        </div>
        <div className="blog-tips-grid">
          {[
            { n: '01', t: 'Begin with intention', b: 'Before destinations or dates, ask: what do I want to feel? The itinerary follows from the answer—never the other way around.' },
            { n: '02', t: 'Resist the urge to over-fill', b: 'Depth over breadth—two places experienced fully are worth more than ten rushed visits. A luxury itinerary is defined by what it omits as much as what it includes.' },
            { n: '03', t: 'Choose advisors, not agents', b: 'The difference between a travel agent and a travel advisor is the difference between a booking and a relationship. The latter knows you, curates for you, and protects you.' },
            { n: '04', t: 'Invest in arrival experiences', b: 'The first hours in a new place set the emotional tone for everything that follows. Private transfers, welcome rituals, and thoughtful welcomes make all the difference.' },
            { n: '05', t: 'Build in unstructured time', b: 'The most memorable moments often happen off-script. Leave room for the unplanned—a conversation, a path taken on a whim, a meal discovered without a reservation.' },
            { n: '06', t: 'Seek authentic access', b: 'The truest luxury is access that money alone cannot purchase—to private collections, local knowledge, cultural ceremonies, and experiences reserved for the genuinely curious.' },
          ].map(tip => (
            <div className="blog-tip-card" key={tip.n}>
              <p className="blog-tip-number">{tip.n}</p>
              <h4 className="blog-tip-title">{tip.t}</h4>
              <p className="blog-tip-text">{tip.b}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── PER-DESTINATION SECTIONS ──────────────────────── */}
      <div className="blog-dest-sections">
        <div className="blog-dest-sections-header">
          <span className="blog-hero-eyebrow" style={{ color: '#C07946', display: 'block', textAlign: 'center', marginBottom: '12px' }}>Luxury Travel Across India</span>
          <h2 className="blog-dest-sections-title">Explore by Destination</h2>
          <p className="blog-dest-sections-sub">Ten of India's finest luxury regions — experienced with intention.</p>
        </div>

        {destinations.map((dest, idx) => (
          <div key={dest.id} className="blog-dest-entry">
            {/* Destination Hero */}
            <div className="blog-dest-hero">
              <img src={dest.heroImg} alt={dest.title} className="blog-dest-hero-img" />
              <div className="blog-dest-hero-overlay" />
              <div className="blog-dest-hero-content">
                <span className="blog-dest-hero-label">{dest.label}</span>
                <h2 className="blog-dest-hero-title">Luxury Travel in {dest.title}</h2>
              </div>
            </div>

            {/* Intro */}
            <article className="blog-article">
              {dest.intro.split('\n\n').map((p, i) => (
                <p className="blog-body-text" key={i}>{p}</p>
              ))}
            </article>

            {/* Split: alternating image side */}
            <div className={`blog-split${idx % 2 === 1 ? ' reverse' : ''}`}>
              <div className="blog-split-img">
                <img src={dest.imgA} alt={`${dest.title} luxury experience`} />
              </div>
              <div className="blog-split-text">
                <span className="blog-split-eyebrow">The Best Luxury Experiences</span>
                <h3 className="blog-split-title">in {dest.title}</h3>
                <span className="blog-split-rule" />
                {dest.experiences.split('\n\n').map((p, i) => (
                  <p className="blog-split-body" key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* Hotels + When */}
            <div className="blog-dest-meta-row">
              <div className="blog-dest-meta-card">
                <h4 className="blog-dest-meta-title">The Best Luxury Hotels in {dest.title}</h4>
                <span className="blog-section-rule" />
                <p className="blog-body-text">{dest.hotels}</p>
              </div>
              <div className="blog-dest-meta-card blog-dest-when-card">
                <h4 className="blog-dest-meta-title">When to Visit {dest.title}</h4>
                <span className="blog-section-rule" />
                <p className="blog-dest-when-badge">Best time</p>
                <p className="blog-body-text">{dest.when}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── MORE DESTINATIONS GRID ────────────────────────── */}
      <div className="blog-more-dest-section">
        <div className="blog-tips-header">
          <h2>More Indian Destinations</h2>
          <p>Each one a world of its own — each journey shaped entirely around you.</p>        </div>
        <div className="blog-more-dest-grid">
          {moreDestinations.map(d => (
            <div className="blog-more-dest-card" key={d.id}>
              <div className="blog-more-dest-img-wrap">
                <img src={d.img} alt={d.title} />
              </div>
              <div className="blog-more-dest-text">
                <h4 className="blog-more-dest-title">{d.title}</h4>
                <p className="blog-more-dest-desc">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── HIGHLIGHT CTA ─────────────────────────────────── */}
      <div className="blog-highlight-box">
        <h3>Ready to Design Your Journey?</h3>
        <p>
          Every great journey begins with a single conversation. Tell us who you are,
          what calls to you — and we'll craft something extraordinary.
        </p>
        <Link to="/" className="blog-highlight-btn">Speak to an Advisor</Link>
      </div>

      {/* ── THE RAJVESTA PERSPECTIVE ──────────────────────── */}
      <article className="blog-article" style={{ paddingBottom: '80px' }}>
        <h2 className="blog-section-heading">The Rajvesta Perspective</h2>
        <span className="blog-section-rule" />
        <p className="blog-lead">
          So this is our guide to luxury travel in India. A way of seeing the country not just as a destination,
          but as an experience that unfolds layer by layer.
        </p>
        <p className="blog-body-text">
          Where every journey is shaped differently, every moment carries meaning, and no two travellers experience it the same way. If there is a journey on your mind—whether it is something clearly defined or just a feeling you cannot yet describe—we are here to shape it with you.
        </p>
        <h3 className="blog-section-heading" style={{ fontSize: '1.4rem', marginTop: '40px' }}>Ready to plan?</h3>
        <span className="blog-section-rule" />
        <p className="blog-body-text">
          Every traveller is different, and so every journey we create is different. Tailored, personal, and entirely yours. If you know where you would like to go, what you would like to experience, or simply how you would like to feel when you travel—or even if you do not—we are here to help you begin.
        </p>
        <p className="blog-body-text" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.3rem', fontStyle: 'italic', color: '#B8860B' }}>
          Let's begin.
        </p>
        <div style={{ marginTop: '32px' }}>
          <Link to="/" className="blog-highlight-btn" style={{ background: '#1a1a1a', color: '#faf9f7', padding: '14px 40px', display: 'inline-block' }}>
            Start Your Journey
          </Link>
        </div>
      </article>

    </div>
  );
};

export default Blogs;
