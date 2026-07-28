export type ServicePage = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  symptoms: string[];
  work: string[];
  faqs: Array<{ question: string; answer: string }>;
};

export const servicePages: ServicePage[] = [
  {
    slug: "ac-repair-delhi",
    name: "AC Repair in Delhi",
    shortName: "AC Repair",
    title: "AC Repair Service in Delhi",
    description:
      "Doorstep AC repair in Delhi for split and window units. Book diagnosis for low cooling, water leakage, unusual noise, airflow issues, and routine AC service.",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Technician servicing an air conditioner in Delhi",
    symptoms: [
      "AC is running but not cooling",
      "Water is leaking from the indoor unit",
      "Weak airflow or unusual noise",
      "AC switches off or trips the power",
      "Split or window AC needs seasonal service",
    ],
    work: [
      "Cooling and airflow diagnosis",
      "Filter, coil, and drain-line checks",
      "Electrical and thermostat inspection",
      "Gas-pressure assessment when required",
      "Final cooling and leakage test",
    ],
    faqs: [
      {
        question: "Can I request same-day AC repair in Delhi?",
        answer:
          "Same-day slots may be available depending on your Delhi locality and technician availability. Call or WhatsApp to confirm the earliest visit.",
      },
      {
        question: "Do you service both split and window AC units?",
        answer:
          "Yes, booking is available for common split and window AC faults. Share the brand, model, and symptoms so the visit can be prepared properly.",
      },
      {
        question: "Will the repair estimate be explained first?",
        answer:
          "The technician inspects the AC and explains the likely work before proceeding. Any parts requirement is discussed separately.",
      },
    ],
  },
  {
    slug: "fridge-repair-delhi",
    name: "Fridge Repair in Delhi",
    shortName: "Fridge Repair",
    title: "Fridge Repair Service in Delhi",
    description:
      "Book doorstep refrigerator repair in Delhi for low cooling, water leakage, excess frost, compressor noise, thermostat faults, and door-seal problems.",
    image:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Refrigerator ready for doorstep repair in Delhi",
    symptoms: [
      "Fridge or freezer is not cooling properly",
      "Water is collecting inside or underneath",
      "Excess frost is building up",
      "Compressor or fan is making unusual noise",
      "Door gasket is loose or damaged",
    ],
    work: [
      "Cooling-performance diagnosis",
      "Thermostat, fan, and sensor checks",
      "Drainage and water-leak inspection",
      "Door-seal and airflow assessment",
      "Final temperature and noise check",
    ],
    faqs: [
      {
        question: "Which refrigerator types can I book for repair?",
        answer:
          "You can request service for common single-door, double-door, and frost-free refrigerator issues. Confirm the brand and model on WhatsApp.",
      },
      {
        question: "What should I do if my fridge suddenly stops cooling?",
        answer:
          "Keep the door closed as much as possible, move perishable food if needed, and book a diagnosis. Avoid repeatedly switching the appliance on and off.",
      },
      {
        question: "Are replacement parts included in the visit?",
        answer:
          "Parts are not assumed in advance. If a part is needed, its availability and cost should be confirmed after inspection.",
      },
    ],
  },
  {
    slug: "washing-machine-repair-delhi",
    name: "Washing Machine Repair in Delhi",
    shortName: "Washing Machine Repair",
    title: "Washing Machine Repair in Delhi",
    description:
      "Doorstep washing machine repair in Delhi for drainage faults, drum noise, vibration, spin problems, inlet issues, and common top-load or front-load errors.",
    image:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Washing machine repair service for a Delhi home",
    symptoms: [
      "Machine is not starting, spinning, or draining",
      "Drum is noisy or vibrating heavily",
      "Water is not filling or is leaking",
      "Door or lid is not locking",
      "Display shows an error code",
    ],
    work: [
      "Top-load and front-load fault diagnosis",
      "Drainage, inlet, and pump checks",
      "Drum, belt, and vibration inspection",
      "Door-lock and control assessment",
      "Wash, spin, and leakage test",
    ],
    faqs: [
      {
        question: "Do you repair top-load and front-load washing machines?",
        answer:
          "Yes, requests can be made for top-load, front-load, and semi-automatic machines. Share the machine type and error code, if visible.",
      },
      {
        question: "Why is my washing machine shaking during spin?",
        answer:
          "Uneven loading, leveling, suspension, drum, or bearing issues can cause vibration. An inspection is the safest way to identify the cause.",
      },
      {
        question: "Can I book washing machine repair anywhere in Delhi?",
        answer:
          "Utkarsh Services is based in Burari and accepts Delhi bookings subject to locality and slot availability. Confirm your PIN code on WhatsApp.",
      },
    ],
  },
  {
    slug: "geyser-repair-delhi",
    name: "Geyser Repair in Delhi",
    shortName: "Geyser Repair",
    title: "Geyser Repair Service in Delhi",
    description:
      "Book geyser repair in Delhi for no heating, slow heating, leakage, thermostat faults, wiring concerns, and installation or safety checks.",
    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Geyser and water-heater repair service in Delhi",
    symptoms: [
      "Water is not heating or heats slowly",
      "Geyser is leaking",
      "Power indicator is not working",
      "MCB trips when the geyser is used",
      "Temperature is inconsistent or too high",
    ],
    work: [
      "Heating-element and thermostat checks",
      "Wiring and power-supply inspection",
      "Tank, valve, and leakage assessment",
      "Mounting and connection safety check",
      "Final heating and shut-off test",
    ],
    faqs: [
      {
        question: "Can you inspect both storage and instant geysers?",
        answer:
          "You can request diagnosis for common storage and instant geyser faults. Share the capacity, brand, and issue while booking.",
      },
      {
        question: "Is it safe to use a leaking geyser?",
        answer:
          "Stop using the appliance and switch off its power supply if it can be done safely. Water and electrical faults should be inspected promptly.",
      },
      {
        question: "Do you provide geyser installation checks in Delhi?",
        answer:
          "Installation and safety-check requests can be discussed when booking. Final availability depends on the appliance and Delhi locality.",
      },
    ],
  },
  {
    slug: "microwave-repair-delhi",
    name: "Microwave Repair in Delhi",
    shortName: "Microwave Repair",
    title: "Microwave Repair Service in Delhi",
    description:
      "Book microwave repair in Delhi for heating failure, sparking, turntable problems, display faults, unusual noise, and door-switch issues.",
    image:
      "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Microwave repair and performance check in Delhi",
    symptoms: [
      "Microwave runs but does not heat",
      "Sparking or burning smell appears",
      "Turntable is not rotating",
      "Display or buttons are not responding",
      "Door does not close or latch correctly",
    ],
    work: [
      "Heating-performance diagnosis",
      "Door-switch and latch inspection",
      "Turntable and motor checks",
      "Control-panel and display assessment",
      "Final operation and safety test",
    ],
    faqs: [
      {
        question: "Should I use a microwave that is sparking?",
        answer:
          "Stop using it until the cause is checked. Remove any obvious metal object only after the appliance is off, and arrange an inspection if sparking continues.",
      },
      {
        question: "Can microwave heating faults be diagnosed at home?",
        answer:
          "Many common faults can be assessed during a doorstep visit. The technician will advise if workshop-level work is required.",
      },
      {
        question: "How do I book microwave repair in Delhi?",
        answer:
          "Call or send the model, symptoms, locality, and preferred time on WhatsApp. Availability is confirmed before the visit.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
