import type { ProductImageLibrary } from "@/lib/product-images";
import type { ProductSEOPageData } from "@/lib/seo-page-types";

// Keep each reviewed image and its description together, independent of Blob list order.
const reviewedImages = {
  hero: {
    src: "https://gzsev9bufcsq0twb.public.blob.vercel-storage.com/admin-images/1782134600318-peek-rod-1-0UJzW7RMBl7XOlyKOm3tEO6TgwGzrU.webp",
    alt: "Cream-coloured and black rods arranged beside rectangular sheets"
  },
  overview: {
    src: "https://gzsev9bufcsq0twb.public.blob.vercel-storage.com/admin-images/1782134620767-peek-rod-4-k00hKpOtEZscx8edQpKhFPEfg8N8Tf.webp",
    alt: "Cream-coloured round rods in several diameters resting on a rectangular plate"
  },
  machining: {
    src: "https://gzsev9bufcsq0twb.public.blob.vercel-storage.com/admin-images/1782134507708-peek-cnc%E5%9B%BE1-Pyau8a8ctGrTZGK56cMHYPmmNUcZkK.webp",
    alt: "Cream-coloured rectangular component with holes, recesses and raised features"
  }
} as const;

export function createPeekRodSEOPageData(
  _images: ProductImageLibrary
): ProductSEOPageData {
  return {
  productName: "PEEK Rod",
  slug: "/products/peek-rod",
  eyebrow: "PEEK rod material supply",
  heroTitle: "PEEK Rod Supplier",
  introduction: "Apex PolyWorks supplies PEEK rods to businesses, factories and individual buyers. Send your required grade, diameter, length, quantity and delivery location for a quotation. Available specifications, stock and supply terms are reviewed for each request. If you also need cutting or CNC machining, include those requirements for a separate feasibility review.",
  heroHighlights: [
    "PEEK rod material supply",
    "Grade and dimension requirements",
    "Quantity and delivery review",
    "Optional cutting and machining enquiries"
  ],
  heroImage: {
    ...reviewedImages.hero,
    width: 1200,
    height: 900
  },
  overview: {
    whatIs: "PEEK rod is a solid round stock form of polyether ether ketone, an engineering thermoplastic. The appropriate grade depends on the intended use and operating conditions. Identify your required material and dimensions, and include any performance or documentation requirements when requesting a quote.",
    selectionReasons: [
      "Material: Specify the grade, brand or manufacturer designation and colour, if required. If the grade is undecided, describe the application.",
      "Dimensions: Provide the diameter and length, with units and quantity for each size. Include any required dimensional tolerances.",
      "Delivery: State the delivery location and requested delivery date.",
      "Documents: List any material documentation or traceability requirements.",
      "Additional processing: Describe cutting or CNC machining requirements separately. A drawing is not required for a standard rod enquiry with clearly stated specifications; provide one where needed to define processing details."
    ],
    image: {
      ...reviewedImages.overview,
      width: 1200,
      height: 900
    }
  },
  supplyOptions: [
    {
      title: "PEEK Rod Material",
      description: "Specify the grade, diameter, length and quantity for each size. Ask about available options if your preferred specification is not available."
    },
    {
      title: "Cut-Length Requirements",
      description: "For cut lengths, include the required length, piece count and tolerance. Cutting feasibility and the available scope depend on the specific request."
    },
    {
      title: "CNC Machining Requirements",
      description: "For finished parts, include the geometry, quantity and tolerances, with a drawing or CAD file where needed. Available machining options are reviewed separately from material supply."
    }
  ],
  properties: [
    {
      title: "High Temperature Performance",
      description: "PEEK is used in elevated-temperature applications. Compare the selected grade’s temperature limits with the operating temperature, exposure duration and mechanical load."
    },
    {
      title: "Chemical Resistance",
      description: "PEEK offers chemical resistance, but compatibility depends on the chemical and service conditions. Check the actual medium, concentration, temperature and exposure duration against grade-specific data."
    },
    {
      title: "Wear Resistance",
      description: "Selected PEEK grades are used for sliding and wear components. Review grade-specific data against the load, speed, mating surface and lubrication conditions."
    },
    {
      title: "Dimensional Stability",
      description: "Dimensional behaviour depends on the grade, geometry and operating conditions. Define the required tolerances and review material and processing requirements against them."
    },
    {
      title: "Electrical Insulation",
      description: "Electrical behaviour varies by grade. Check the exact material data rather than assuming that unfilled and filled grades provide the same insulation properties."
    }
  ],
  applications: [
    {
      title: "Semiconductor Equipment",
      description: "For semiconductor equipment enquiries, specify the grade, process environment and any cleanliness or contamination requirements."
    },
    {
      title: "Medical Equipment",
      description: "For medical equipment enquiries, identify the intended use and required material documentation. Medical or implant suitability is not established by a general PEEK description."
    },
    {
      title: "Automation Systems",
      description: "For automation components such as guides or spacers, describe the loads, movement and operating environment."
    },
    {
      title: "Electrical Components",
      description: "For electrical components, state the required electrical properties and operating conditions when specifying the grade."
    },
    {
      title: "Precision Machinery",
      description: "For machinery components, provide the material specification, geometry and tolerances, and distinguish rod supply from finished-part requirements."
    }
  ],
  machiningCapability: {
    description: "If your enquiry includes processing, describe the work separately from the rod material. Feasibility, scope and any inspection requirements depend on the specific project.",
    capabilities: [
      "Identify whether you need cut blanks or finished parts.",
      "Provide dimensions, quantity and required tolerances.",
      "Add a drawing or CAD file where needed to define the work.",
      "List any inspection records or other deliverables you require."
    ],
    image: {
      ...reviewedImages.machining,
      width: 1200,
      height: 900
    },
    href: "/services/cnc-plastic-machining"
  },
  relatedLinks: [
    {
      title: "PEEK material information",
      description: "Review general PEEK material information and grade-selection considerations.",
      href: "/materials/peek"
    },
    {
      title: "Compare plastic rod materials",
      description: "Explore other plastic rod materials for your requirements.",
      href: "/products/plastic-rods"
    },
    {
      title: "Cutting enquiry information",
      description: "Review information for preparing a cutting enquiry. PEEK rod cutting options depend on the specific request.",
      href: "/services/cut-to-size-plastic"
    }
  ],
  faqs: [
    {
      question: "What information do I need for a PEEK rod quote?",
      answer: "Provide the grade, if known, diameter, length, units, quantity for each size and delivery location. Include any required tolerances, documents and requested delivery date."
    },
    {
      question: "Do I need to upload a drawing?",
      answer: "Not for a standard rod material enquiry with clearly stated specifications. For cutting or CNC machining, provide a drawing where needed to explain the geometry, dimensions or tolerances."
    },
    {
      question: "Which grades, colours and sizes can I order?",
      answer: "Send your preferred specification so available options can be checked. Stock and availability vary by request; product descriptions and images are not a current inventory list."
    },
    {
      question: "Can I request cut lengths or CNC-machined parts?",
      answer: "Include the work you need in your enquiry. Whether it can be offered depends on the material, dimensions, tolerances and quantity. The quotation will define any agreed processing scope."
    },
    {
      question: "What are the minimum order and sample options?",
      answer: "State the quantity you need and whether you would like a sample. Minimum order requirements, sample availability and any charges depend on the requested material and size."
    },
    {
      question: "What are the lead time and delivery options?",
      answer: "Include your delivery location and requested date. Available delivery options and lead time depend on material availability, order quantity and any agreed processing, and are provided with the quotation."
    },
    {
      question: "Can you provide material documents?",
      answer: "Tell us which documents or traceability details you need. We will review what is available for the quoted material. Before ordering, check that the agreed documents cover the relevant grade, manufacturer or batch."
    }
  ],
  quoteCta: {
    title: "Request a PEEK Rod Quote",
    description: "Send your grade, diameter, length, quantity and delivery location. Include any documentation requirements and describe additional processing separately. Attach a drawing only where needed to explain your request.",
    primaryLabel: "Request PEEK Rod Quote",
    primaryHref: "/request-a-quote?material=PEEK%20Rod",
    secondaryLabel: "Send Material Requirements",
    secondaryHref: "/request-a-quote?material=PEEK%20Rod"
  },
  sectionCopy: {
    overviewReasonsTitle: "What to Include in Your PEEK Rod Enquiry",
    supplyOptionsTitle: "Material Supply and Additional Requirements",
    supplyOptionsDescription: "Start with the rod material you need, then identify any additional processing. The quotation should specify the available material, agreed scope and applicable supply terms.",
    applicationsEyebrow: "Application considerations",
    applicationsDescription: "These examples identify information to include when discussing an application. They are not evidence of completed projects or approval for a particular use.",
    machiningEyebrow: "Optional processing requirements",
    machiningTitle: "Describe Your Cutting or CNC Machining Requirements",
    machiningLinkLabel: "Review CNC machining enquiry information",
    relatedEyebrow: "Related material information",
    relatedTitle: "Continue Your Material Review",
    faqTitle: "PEEK Rod Purchasing Questions",
    faqDescription: "Practical information for businesses, factories and individual buyers preparing a material enquiry."
  }
};
}
