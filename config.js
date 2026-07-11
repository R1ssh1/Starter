// Kettle & Co. — starter-tier demo config
// Every client-specific value lives here. Nothing in index.html, styles.css,
// or script.js should hardcode content — it should all read from this file.
// To reskin for a new client: copy this file, replace every value, done.

const CAFE_CONFIG = {
  name: "Kettle & Co.",
  tagline: "Small-batch coffee, made unhurried.",

  accentColor: "#C1872E", // swap this per client to match their actual brand color

  hero: {
    heading: "Kettle & Co.",
    subheading: "Small-batch coffee, made unhurried.",
    image: "assets/hero.jpg",
    imageAlt: "Warm interior of Kettle & Co. cafe with morning light"
  },

  about: {
    heading: "Our story",
    body: "Kettle & Co. started as a single counter and six kinds of beans. Years on, the counter's a little longer, but the coffee's still roasted the same way — slow, and paid attention to.",
    image: "assets/about.jpg",
    imageAlt: "Barista preparing coffee behind the counter at Kettle & Co."
  },

  menu: {
    categories: [
      {
        name: "Coffee",
        items: [
          { name: "Filter coffee", price: "₹120", description: "Single-origin pour-over, bright and clean." },
          { name: "Flat white", price: "₹160", description: "Double ristretto with velvety microfoam." },
          { name: "Cold brew", price: "₹150", description: "Slow-steeped 18 hours, served over ice." },
          { name: "Pour over", price: "₹180", description: "Hand-poured to order — ask your barista." }
        ]
      },
      {
        name: "Food",
        items: [
          { name: "Butter croissant", price: "₹110", description: "Crispy, flaky layers baked fresh each morning." },
          { name: "Avocado toast", price: "₹220", description: "Smashed avocado, chilli flakes, lime on sourdough." },
          { name: "Banana bread", price: "₹130", description: "Warm slice with honey drizzle and walnuts." },
          { name: "Grilled sandwich", price: "₹190", description: "Mozzarella, tomato, pesto on ciabatta." }
        ]
      },
      {
        name: "Specials",
        items: [
          { name: "Seasonal latte", price: "₹170", description: "Rotating flavours — ask what's brewing today." },
          { name: "Chef's toast of the day", price: "₹240", description: "Market-fresh toppings on thick-cut toast." }
        ]
      }
    ]
  },

  gallery: [
    { image: "assets/gallery-1.jpg", alt: "Latte art on a flat white" },
    { image: "assets/gallery-2.jpg", alt: "Cafe seating area near the window" },
    { image: "assets/gallery-3.jpg", alt: "Fresh pastries on the counter" },
    { image: "assets/gallery-4.jpg", alt: "Coffee beans being weighed before grinding" }
  ],

  visit: {
    address: "12 Church Road, Virar West, Maharashtra",
    hours: "Mon–Sun, 8:00 AM – 9:00 PM",
    mapEmbedSrc: "https://maps.google.com/maps?q=12+Church+Road+Virar+West+Maharashtra&output=embed",
    whatsappNumber: "91XXXXXXXXXX", // digits only, no + or spaces
    email: "hello@kettleandco.example"
  },

  footer: {
    builtByName: "Your Name",
    builtByUrl: "https://yourwebsite.example"
  }
};
