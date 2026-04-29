/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum MisunderstandingType {
  CONCEPTUAL = "Conceptual Gap", // Not understanding the underlying principle
  VOCABULARY = "Vocabulary Barrier", // Not knowing specific terms used
  LOGICAL = "Logical Error", // Correct parts but faulty reasoning chain
  APPLICATION = "Application Gap", // Knows theory but can't apply to this context
  CALCULATION = "Technical/Calculation Error", // Small execution error, not a core concept gap
  NONE = "None"
}

export type Language = "English" | "Hindi" | "Kannada";

export const SUPPORTED_LANGUAGES: { label: string; value: Language }[] = [
  { label: "English", value: "English" },
  { label: "हिन्दी", value: "Hindi" },
  { label: "ಕನ್ನಡ", value: "Kannada" },
];

export interface Lesson {
  id: string;
  title: string;
  description: string;
  subject: string;
  subjectId: string; // Used for consistent filtering
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  content: string;
  quiz: {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  };
  puzzle?: {
    type: "scramble" | "match";
    question: string;
    answer: string;
    hint: string;
  };
}

export interface AssessmentResult {
  studentResponse: string;
  detectedGap: MisunderstandingType;
  gapLabel: string;
  explanation: string;
  steps: string[]; // Step-by-step breakdown of the correction
  visualPrompt: string;
  peerPrompt: string;
}

export const SUBJECT_CATEGORIES = [
  { id: 'math', name: 'Mathematics', icon: 'Calculator', color: 'bg-blue-500' },
  { id: 'biology', name: 'Biology', icon: 'Leaf', color: 'bg-green-500' },
  { id: 'physics', name: 'Physics', icon: 'Atom', color: 'bg-purple-500' },
  { id: 'history', name: 'History', icon: 'History', color: 'bg-amber-500' },
  { id: 'env', name: 'Environment', icon: 'CloudRain', color: 'bg-emerald-500' }
];

export const SAMPLE_LESSONS: Lesson[] = [
  {
    id: "1",
    title: "The Water Cycle",
    subject: "Environment",
    subjectId: "env",
    difficulty: "Beginner",
    description: "Learn how water moves around our planet through evaporation, condensation, and precipitation.",
    content: `
### Understanding the Journey of Water

The water cycle, also known as the hydrological cycle, is the continuous movement of water on, above, and below the surface of the Earth. Water is always changing states between liquid, vapor, and ice, and these processes happen in the blink of an eye and over millions of years.

**1. Evaporation & Transpiration**
The sun is the engine of the water cycle. It heats water in oceans and lakes, causing it to turn into an invisible gas called water vapor. Plants also contribute through a process called transpiration, where they release water from their leaves into the atmosphere.

**2. Condensation**
As water vapor rises, it cools down. High in the sky, these tiny gas molecules clump together around dust particles to form clouds. This change from gas back into liquid is called condensation.

**3. Precipitation**
When cloud droplets become too heavy, they fall back to Earth as rain, snow, or hail. This is precipitation. Some of this water flows into rivers (runoff), while some soaks into the ground to become groundwater, starting the cycle all over again.
    `,
    quiz: {
      question: "Imagine a puddle on the sidewalk disappears after a sunny afternoon. Explain exactly where that water went and the process it used to get there.",
      options: ["The water soaked into the solid concrete", "The water turned into gas through evaporation", "The water was drunk by birds", "The water turned into ice"],
      correctAnswer: "The water turned into gas through evaporation",
      explanation: "Students should identify that heat energy drives the change from liquid to gas."
    }
  },
  {
    id: "2",
    title: "Basic Photosynthesis",
    subject: "Biology",
    subjectId: "biology",
    difficulty: "Beginner",
    description: "How plants transform sunlight into energy and the air we breathe.",
    content: `
### The Solar Power of Plants

Photosynthesis is one of the most important biological processes on Earth. It is the method by which green plants and some other organisms use sunlight to synthesize nutrients from carbon dioxide and water.

**The Ingredients**
To make food, a plant needs three key ingredients:
*   **Sunlight:** The energy source.
*   **Water:** Absorbed through the roots from the soil.
*   **Carbon Dioxide:** Taken from the air through tiny holes in leaves called stomata.

**The Factory: Chlorophyll**
Inside plant cells are small structures called chloroplasts. These contain a green pigment called chlorophyll, which traps the energy from sunlight. This energy is used to break apart the water and carbon dioxide molecules.

**The Result: Glucose and Oxygen**
The plant rearranges these atoms to create **Glucose**, a type of sugar that acts as food for the plant to grow. As a byproduct, the plant releases **Oxygen** back into the air—the very oxygen that humans and animals need to breathe.
    `,
    quiz: {
      question: "If a scientist creates a 'sealed' glass box with a plant inside but removes all the carbon dioxide from the air, what will happen to the plant's food production?",
      options: ["It will increase because there is more space", "It will stay the same", "It will stop completely", "The plant will start eating soil instead"],
      correctAnswer: "It will stop completely",
      explanation: "Tests understanding of the chemical inputs required for plant growth."
    }
  },
  {
    id: "3",
    title: "Gravity & Mass",
    subject: "Physics",
    subjectId: "physics",
    difficulty: "Intermediate",
    description: "Understanding the invisible force that governs the movement of planets and falling apples.",
    content: `
### The Invisible Grip of Gravity

Gravity is a fundamental force of nature that pulls objects with mass toward one another. While we often think of it as just 'what makes things fall,' it is actually what keeps our feet on the ground and the Earth in orbit around the Sun.

**Mass and Attraction**
Every single object in the universe that has mass also has a gravitational pull. However, the strength of that pull depends on two things:
1.  **Mass:** The more mass an object has (like the Earth), the stronger its pull.
2.  **Distance:** The further you are from an object, the weaker its gravitational grip becomes.

**Gravity vs. Weight**
It is important to distinguish between mass and weight. Your **mass** is the amount of 'stuff' you are made of, and it never changes. Your **weight** is a measurement of the gravitational pull on your mass. On the Moon, you would weigh much less because the Moon has less mass than Earth and therefore a weaker gravitational pull.

**Einstein's Perspective**
While Isaac Newton described gravity as a force, Albert Einstein later explained it as a 'curvature' in the fabric of space and time. Imagine placing a heavy bowling ball on a trampoline; it creates a dip that objects (like marbles) roll toward. That is how massive stars and planets affect the space around them.
    `,
    quiz: {
      question: "A heavy bowling ball and a light tennis ball are dropped from the same height in a tube with no air (vacuum). What happens?",
      options: ["The bowling ball falls much faster", "The tennis ball falls faster", "They fall at the exact same speed", "They float and never fall"],
      correctAnswer: "They fall at the exact same speed",
      explanation: "Addresses the common misconception that heavier objects fall faster."
    }
  },
  {
    id: "math-1",
    title: "The Magic of Fractions",
    subject: "Mathematics",
    subjectId: "math",
    difficulty: "Beginner",
    description: "Learning to divide wholes into equal portions and understand ratios.",
    content: `
### Slicing the Whole: Fractions

A fraction represents a part of a whole. It is a way of expressing a quantity that is not a complete integer. We use fractions every day, from following recipes to sharing snacks with friends.

**The Parts of a Fraction**
A fraction has two main numbers separated by a line:
*   **Numerator (Top):** Tells us how many parts we have.
*   **Denominator (Bottom):** Tells us how many equal parts the whole is divided into.

**Visualizing Fractions**
Imagine a circular pizza sliced into 4 equal pieces. If you eat 1 piece, you have eaten **1/4** of the pizza. If you eat 2 pieces, you have eaten **2/4**, which is the same as **1/2** of the pizza. This process of showing different fractions represent the same amount is called finding **Equivalent Fractions**.

**Common Pitfalls**
One tricky thing about fractions is that a larger denominator actually means a *smaller* piece. For example, 1/10 is much smaller than 1/2 because the whole is being divided into many more tiny slivers.
    `,
    quiz: {
      question: "If you divide the first candy bar into 3 equal pieces and the second into 8 equal pieces, which bar has the larger individual pieces?",
      options: ["The first bar (divided into 3)", "The second bar (divided into 8)", "Both have the same sized pieces", "It depends on the flavor"],
      correctAnswer: "The first bar (divided into 3)",
      explanation: "Checks understanding of the relationship between the denominator and the size of the parts."
    }
  },
  {
    id: "hist-1",
    title: "Ancient Civilizations",
    subject: "History",
    subjectId: "history",
    difficulty: "Intermediate",
    description: "Exploring the rise of the first cities in Mesopotamia and Egypt.",
    content: `
### The Cradle of Humanity: Early Cities

About 5,000 to 6,000 years ago, humans began to stop wandering and started building permanent settlements. These developed into the world's first great civilizations, primarily in regions with fertile soil and abundant water.

**Mesopotamia: The Land Between Rivers**
Located between the Tigris and Euphrates rivers (modern-day Iraq), Mesopotamia saw the invention of the wheel, the first writing system (Cuneiform), and the first written laws (Code of Hammurabi). The rivers provided the water needed for large-scale farming, which allowed populations to grow.

**Ancient Egypt: The Gift of the Nile**
In North Africa, the Egyptian civilization thrived along the Nile River. The Nile's predictable yearly flooding left behind rich, black soil that was perfect for crops. This stability allowed the Egyptians to build massive pyramids, develop advanced medicine, and create a complex system of hieroglyphs.

**Common Features**
Most early civilizations shared certain traits:
1.  **Specialization:** Because farming was efficient, not everyone had to be a farmer. People became builders, priests, or scribes.
2.  **Government:** Large cities needed organization and leadership to manage resources.
3.  **Trade:** Civilizations traded resources they had for things they needed from distant lands.
    `,
    quiz: {
      question: "Why was 'surplus' food essential for a village to become a civilization?",
      options: ["So people could have big parties", "So people could stop farming and learn other skills", "To attract more animals", "To trade for more water"],
      correctAnswer: "So people could stop farming and learn other skills",
      explanation: "Tests the understanding of social specialization and resource management."
    }
  },
  {
    id: "bio-2",
    title: "The Human Heart",
    subject: "Biology",
    subjectId: "biology",
    difficulty: "Beginner",
    description: "Discover the amazing engine inside your chest that keeps you alive.",
    content: `
### Your Body's Engine: The Heart

Your heart is a powerful muscle located slightly to the left of the center of your chest. It is about the size of your clenched fist, and its only job is to pump blood through a vast network of vessels in your body.

**How it Works**
The heart is divided into four chambers: the left and right atria (top) and the left and right ventricles (bottom). It works like a double pump:
1.  One side receives blood that has lost its oxygen and pumps it to the **lungs** to get more.
2.  The other side receives the fresh, oxygen-rich blood from the lungs and pumps it out to the **rest of your body**.

**The Role of Blood**
Blood is like a delivery truck. It carries oxygen from your lungs and nutrients from your food to every cell in your body. It also picks up waste products, like carbon dioxide, so your body can get rid of them.

**Why the Pulse?**
Every 'thump' you feel when you touch your wrist or neck is a heartbeat. When you are active, your muscles need more oxygen to work hard, so your heart beats faster to deliver the 'supplies' more quickly. This is why exercise is good for your heart health!
    `,
    quiz: {
      question: "If a drop of blood just finished picking up oxygen in the lungs, where does it go next?",
      options: ["Directly to the legs", "To the stomach for digestion", "Back to the heart to be pumped to the body", "Out of the body through the nose"],
      correctAnswer: "Back to the heart to be pumped to the body",
      explanation: "Verifies comprehension of the circulatory loop and the purpose of blood."
    }
  }
];
