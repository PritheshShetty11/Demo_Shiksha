import { Lesson, Language } from "../types";

export const PREDEFINED_LESSONS: Record<Language, Lesson[]> = {
  English: [
    // BEGINNER
    {
      id: "env-beg-2",
      title: "Recycling Basics",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Beginner",
      description: "Learn why we separate our trash and how materials get a second life.",
      content: `
### The Power of Reuse
Recycling is the process of collecting and processing materials that would otherwise be thrown away as trash and turning them into new products.

**1. Why Recycle?**
Recycling reduces the amount of waste sent to landfills and incinerators. It also conserves natural resources such as timber, water, and minerals.

**2. The Big Three**
Commonly recycled materials include **Paper**, **Plastic**, and **Metal**. Each has a specific bin and process to be cleaned and melted down.
      `,
      quiz: {
        question: "Which of these materials is most commonly recycled to save trees?",
        options: ["Plastic", "Glass", "Paper", "Steel"],
        correctAnswer: "Paper",
        explanation: "Recycling paper reduces the need for harvesting fresh timber from forests."
      }
    },
    {
      id: "env-beg-3",
      title: "Clean Air Matters",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Beginner",
      description: "Understanding what makes our air dirty and how we can keep it fresh.",
      content: `
### Breathing Easy
Air pollution happens when gases, dust particles, and smoke enter the atmosphere in a way that makes it harmful to humans, animals, and plants.

**Sources of Pollution**
Smoke from factories and exhaust from cars are the biggest contributors. Even natural things like volcanoes and wildfires can make air dirty.

**Trees are Cleaners**
Plants and trees act like natural sponges for air. They take in 'dirty' carbon dioxide and release fresh oxygen for us to breathe.
      `,
      quiz: {
        question: "How do trees naturally help solve air pollution?",
        options: ["They block the wind", "They absorb carbon dioxide", "They create shade", "They attract rain"],
        correctAnswer: "They absorb carbon dioxide",
        explanation: "Trees take in CO2 during photosynthesis, helping to clean the atmosphere."
      }
    },
    {
      id: "bio-beg-2",
      title: "The Human Digestive System",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Beginner",
      description: "Follow the journey of your food from the first bite to energy.",
      content: `
### The Journey of Food
Your body is like a machine that needs fuel. Digestion is the way your body breaks down food into the nutrients it needs to work.

**1. Starting in the Mouth**
Digestion starts before you even swallow! Saliva and your teeth break food into smaller, mushy bits.

**2. The Stomach & Intestines**
The stomach uses acid to churn food. Then, your small intestine absorbs most of the nutrients like a sponge, sending energy to your blood.
      `,
      quiz: {
        question: "Where does the process of digestion actually begin?",
        options: ["Stomach", "Intestines", "Mouth", "Esophagus"],
        correctAnswer: "Mouth",
        explanation: "Mechanical digestion starts with chewing and chemical digestion begins with saliva."
      }
    },
    {
      id: "bio-beg-3",
      title: "Animal Families",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Beginner",
      description: "Classifying animals into Mammals, Birds, Reptiles, and more.",
      content: `
### Grouping the Wild
Scientists group animals based on shared traits. This makes it easier to study the millions of species on Earth.

**Mammals** are warm-blooded, have hair or fur, and usually give birth to live young. **Birds** have feathers and lay eggs. **Reptiles** have scales and are cold-blooded.

**Insects** are the largest group, with six legs and hard outer shells called exoskeletons.
      `,
      quiz: {
        question: "Which trait is characteristic of most mammals?",
        options: ["Having scales", "Laying eggs in water", "Having fur or hair", "Living only in the sea"],
        correctAnswer: "Having fur or hair",
        explanation: "Fur or hair is a primary defining feature of the class Mammalia."
      }
    },
    {
      id: "env-int-1",
      title: "Climate Change Explained",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "Understanding the Greenhouse Effect and why the planet is warming.",
      content: `
### Global Warming and the Greenhouse Effect
The Earth's climate is changing faster than ever before. This is primarily due to human activities that release 'greenhouse gases'.

**The Blanket Effect**
Gases like Carbon Dioxide act like a blanket around the Earth, trapping heat from the sun. Without this, Earth would be too cold, but too much gas makes it too hot.

**Consequences**
Rising temperatures lead to melting polar ice, rising sea levels, and more extreme weather patterns like droughts and hurricanes.
      `,
      quiz: {
        question: "What is the primary gas blamed for the enhanced Greenhouse Effect?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
        correctAnswer: "Carbon Dioxide",
        explanation: "CO2 is the most significant greenhouse gas emitted by human activity like burning fossil fuels."
      }
    },
    {
      id: "env-int-2",
      title: "Ecosystems and Food Webs",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "How energy flows from the sun through plants and animals.",
      content: `
### The Delicate Balance
An ecosystem is a community of living organisms interacting with their non-living environment (like air, water, and soil).

**Energy Flow**
Energy starts with the **Producers** (plants). **Primary Consumers** (herbivores) eat the plants, and **Secondary Consumers** (carnivores) eat the herbivores.

**The Food Web**
In nature, it's rarely a simple chain. Most animals eat many things, creating a complex web. If one species disappears, the whole web can collapse.
      `,
      quiz: {
        question: "In a food web, what do we call organisms that make their own food?",
        options: ["Decomposers", "Consumers", "Producers", "Predators"],
        correctAnswer: "Producers",
        explanation: "Plants are producers because they produce energy from sunlight."
      }
    },
    {
      id: "env-int-3",
      title: "Renewable Energy",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "Solar, Wind, and Hydro power—energy sources that never run out.",
      content: `
### Powering the Future
Traditional energy comes from fossil fuels like coal and oil, which release pollution and eventually run out. Renewable energy comes from natural sources that are constantly replenished.

**Solar and Wind**
Solar panels capture sunlight directly, while wind turbines use the kinetic energy of moving air to spin generators. Both are clean and getting cheaper every year.

**Hydropower**
Using the force of rushing water in rivers or dams is one of the oldest and most reliable ways to create electricity.
      `,
      quiz: {
        question: "What is a major advantage of solar energy over coal energy?",
        options: ["It works at night", "It is cheaper to transport", "It doesn't produce smoke or CO2", "It takes up less space"],
        correctAnswer: "It doesn't produce smoke or CO2",
        explanation: "Solar is a 'clean' energy source that doesn't emit greenhouse gases during operation."
      }
    },
    {
      id: "bio-int-1",
      title: "The Heart and Circulation",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "The engine of your body: how blood delivers oxygen to every cell.",
      content: `
### The Double Loop
The human heart is a powerful muscle that acts as a pump. It works in a 'Double Loop' system.

**The Pulmonary Loop**
The right side of the heart pumps blood to the lungs to get oxygen and drop off carbon dioxide.

**The Systemic Loop**
The left side of the heart pumps that fresh, oxygen-rich blood out to the entire body, from your brain to your toes. Valves ensure blood only flows in one direction.
      `,
      quiz: {
        question: "Where does blood go immediately after picking up oxygen in the lungs?",
        options: ["The Brain", "The Liver", "The Left side of the Heart", "The Right side of the Heart"],
        correctAnswer: "The Left side of the Heart",
        explanation: "Freshly oxygenated blood returns to the left atrium before being pumped to the body."
      }
    },
    {
      id: "bio-int-2",
      title: "Cells: The Units of Life",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "Looking inside the microscopic building blocks of all living things.",
      content: `
### Microscopic Cities
Every living thing is made of cells. Some organisms are just one cell, while humans have trillions.

**The Nucleus**
Think of the nucleus as the 'Control Center' or the brain of the cell. It holds the DNA instructions.

**Mitochondria**
These are the 'Powerhouses' of the cell. They turn nutrients from your food into energy that the cell can use to stay alive and grow.
      `,
      quiz: {
        question: "Which organelle is known as the 'powerhouse' of the cell?",
        options: ["Nucleus", "Mitochondria", "Cell Membrane", "Ribosome"],
        correctAnswer: "Mitochondria",
        explanation: "Mitochondria are responsible for ATP production, the cell's energy currency."
      }
    },
    {
      id: "bio-int-3",
      title: "Germ Theory & Health",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "How tiny microorganisms cause disease and how our immune system fights back.",
      content: `
### Invisible Enemies
Before the 1800s, people didn't know that tiny germs caused disease. Scientists like Louis Pasteur changed everything.

**Bacteria vs. Viruses**
**Bacteria** are living single-celled organisms. Many are helpful, but some cause infections. **Viruses** are even smaller and need to 'hijack' your cells to reproduce.

**Immunity**
Your white blood cells are like a security force. They recognize foreign invaders and create antibodies to destroy them.
      `,
      quiz: {
        question: "What did the discovery of Germ Theory lead to in medicine?",
        options: ["Better telescopes", "Hand-washing and sterilization", "More surgery", "Using leeches"],
        correctAnswer: "Hand-washing and sterilization",
        explanation: "Understanding that microbes cause disease led to vastly improved hygiene in hospitals."
      }
    },
    {
      id: "env-adv-1",
      title: "Ocean Acidification",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Advanced",
      description: "The chemical changes in our seas due to excess Carbon Dioxide.",
      content: `
### The Other CO2 Problem
While most focus on atmospheric warming, the oceans are absorbing about 30% of human-released CO2, leading to a change in water chemistry.

**Decreasing pH**
When CO2 dissolves in seawater, it forms carbonic acid. This lowers the pH of the water, making it more acidic.

**Impact on Shellfish**
Acidic water makes it harder for corals and shellfish (like oysters and mussels) to build their calcium carbonate shells. This threatens the entire marine food chain.
      `,
      quiz: {
        question: "How does absorbing extra CO2 change the chemistry of ocean water?",
        options: ["It makes it saltier", "It increases the pH", "It decreases the pH (more acidic)", "It makes it clearer"],
        correctAnswer: "It decreases the pH (more acidic)",
        explanation: "Increased CO2 reacts with water to form acid, lowering the pH."
      }
    },
    {
      id: "env-adv-2",
      title: "The Nitrogen Cycle",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Advanced",
      description: "Complexity of how nitrogen moves through the air, soil, and life.",
      content: `
### The Essential Nutrient
Nitrogen makes up 78% of the air, but plants and animals can't use it directly from the atmosphere. It must be 'fixed'.

**Nitrogen Fixation**
Special bacteria in the soil or in the roots of legumes 'fix' nitrogen into forms like nitrates that plants can absorb.

**Eutrophication**
Human use of synthetic fertilizers adds too much nitrogen to the system. When it washes into lakes, it causes 'algal blooms' that suck all the oxygen out of the water, killing fish.
      `,
      quiz: {
        question: "Why is lightning important to the Nitrogen Cycle?",
        options: ["It scares pests away", "It provides high energy to fix nitrogen in the air", "It warms the soil", "It helps with photosynthesis"],
        correctAnswer: "It provides high energy to fix nitrogen in the air",
        explanation: "The energy from lightning can break nitrogen molecules and allow them to combine with oxygen."
      }
    },
    {
      id: "env-adv-3",
      title: "Biodiversity Loss",
      subject: "Environment",
      subjectId: "env",
      difficulty: "Advanced",
      description: "The current mass extinction event and the role of habitat fragmentation.",
      content: `
### The Sixth Extinction
Scientists believe we are in the middle of a sixth mass extinction event, driven largely by human activity rather than natural disasters.

**Habitat Fragmentation**
Building roads and cities breaks large forests into tiny 'islands'. Small populations are more vulnerable to disease and inbreeding, leading to local extinctions.

**Invasive Species**
Humans moving plants and animals to new regions can devastate local species that have no natural defenses against the newcomers.
      `,
      quiz: {
        question: "What is habitat fragmentation?",
        options: ["Planting new forests", "Breaking large habitats into small, isolated pieces", "The process of a habitat becoming a desert", "Protecting an area from humans"],
        correctAnswer: "Breaking large habitats into small, isolated pieces",
        explanation: "Breaking habitats into pieces makes it harder for species to find food, mates, and migrate."
      }
    },
    {
      id: "bio-adv-2",
      title: "Neuroscience: The Synapse",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "How neurons communicate through electricity and chemical signals.",
      content: `
### The Spark of Thought
Your brain has roughly 86 billion neurons. They don't touch each other; instead, they communicate across tiny gaps called synapses.

**Action Potentials**
A neuron sends an electrical signal down its axon. When it reaches the end, it triggers the release of chemicals called **Neurotransmitters** (like Dopamine or Serotonin).

**Plasticity**
Your brain is not fixed. Every time you learn a new skill, the synapses between specific neurons grow stronger or new ones form. This is called Neuroplasticity.
      `,
      quiz: {
        question: "What are the chemical messengers that cross the synapse called?",
        options: ["Hormones", "Neurotransmitters", "Enzymes", "Antibodies"],
        correctAnswer: "Neurotransmitters",
        explanation: "Neurotransmitters specifically bridge the gap between neurons to pass signals."
      }
    },
    {
      id: "bio-adv-3",
      title: "Immunology and Vaccines",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "Advanced defense mechanisms and how we teach our bodies to fight.",
      content: `
### The Adaptive Immune System
While 'Innate' immunity is your first line of defense, the 'Adaptive' system is your specialized elite force.

**B and T Cells**
Memory B cells 'remember' specific pathogens. If they return years later, the body can produce massive amounts of antibodies instantly before you even feel sick.

**How Vaccines Work**
Vaccines introduce a harmless part of a germ (or the instructions to make one) to 'train' your immune system. It's like giving your soldiers a wanted poster so they are ready when the real criminal arrives.
      `,
      quiz: {
        question: "What is the primary role of 'Memory' cells in the immune system?",
        options: ["To store energy", "To remember how to fight a specific germ", "To carry oxygen", "To digest old cells"],
        correctAnswer: "To remember how to fight a specific germ",
        explanation: "Memory cells allow for a rapid and specific response upon re-exposure to a pathogen."
      }
    },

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
      id: "math-beg-2",
      title: "Geometry Shapes",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Beginner",
      description: "Identifying 2D shapes like circles, triangles, and squares.",
      content: `
### Polygons and Beyond
Geometry is the study of shapes and the space they occupy.

**Triangles** have 3 sides and 3 angles. **Quadrilaterals** (like squares and rectangles) have 4 sides. 

**Circles** are unique because they don't have corners or straight sides; every point on the edge is the same distance from the center.
      `,
      quiz: {
        question: "How many sides does a pentagon have?",
        options: ["4", "5", "6", "8"],
        correctAnswer: "5",
        explanation: "Penta- is the prefix for five."
      }
    },
    {
      id: "math-beg-3",
      title: "Time & Clocks",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Beginner",
      description: "Learning to read analog clocks and calculate elapsed time.",
      content: `
### Hands of Time
Clocks measure time in hours, minutes, and seconds.

**Analog Clocks** use two or three hands. The short hand shows the hour, while the long hand shows the minutes. 

Each number on the clock represents 5 minutes when the minute hand points to it. A whole hour has 60 minutes.
      `,
      quiz: {
        question: "If the minute hand is pointing directly at '3', how many minutes past the hour is it?",
        options: ["3 minutes", "15 minutes", "30 minutes", "45 minutes"],
        correctAnswer: "15 minutes",
        explanation: "Each number (1-12) represents 5 minutes (3 * 5 = 15)."
      }
    },
    {
      id: "physics-beg-1",
      title: "Magnets and Flux",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "What makes magnets stick to your fridge?",
      content: `
### The invisible pull
Magnetism is a force that can pull some metal objects toward them.

**1. Poles**
Every magnet has a North Pole and a South Pole. Like poles (North and North) push each other away (repel). Opposite poles (North and South) pull together (attract).

**2. Magnetic Field**
There is an invisible area around every magnet where its force works. This is called the magnetic field.
      `,
      quiz: {
        question: "What happens when you bring the North pole of one magnet close to the North pole of another?",
        options: ["They stick together", "They explode", "They push each other away (repel)", "They turn into wood"],
        correctAnswer: "They push each other away (repel)",
        explanation: "Like poles repel each other in magnetism."
      }
    },
    {
      id: "physics-beg-2",
      title: "Light & Rainbows",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "How light travels and where the colors of a rainbow come from.",
      content: `
### White Light: A Secret Mix
Light travels in straight lines until it hits something.

**1. Refraction**
When light passes from air into water or glass, it slows down and bends. This is why a straw in a glass of water looks broken.

**2. The Spectrum**
White light is actually a mix of all colors (Red, Orange, Yellow, Green, Blue, Indigo, Violet). A prism or raindrops can split white light into these colors, creating a rainbow.
      `,
      quiz: {
        question: "What is it called when light bends as it passes through a different material?",
        options: ["Reflection", "Refraction", "Absorption", "Transmission"],
        correctAnswer: "Refraction",
        explanation: "Refraction is the bending of light as it changes speed in a new medium."
      }
    },
    {
      id: "physics-beg-3",
      title: "Sound Waves",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "How vibrations travel through the air to your ears.",
      content: `
### Shaking Air
Sound is created by vibrations. When an object vibrates, it bumps into the air molecules around it, creating waves.

**1. Travel**
Sound needs a medium (like air, water, or solid) to travel. It cannot travel in space because there is no air.

**2. Pitch**
Fast vibrations create high-pitched sounds (like a whistle). Slow vibrations create low-pitched sounds (like a drum).
      `,
      quiz: {
        question: "Why can't sound travel in outer space?",
        options: ["It is too cold", "There is no air for the vibrations to travel through", "The sun is too loud", "Gravity pulls sound down"],
        correctAnswer: "There is no air for the vibrations to travel through",
        explanation: "Sound is a mechanical wave that requires a physical medium to propagate."
      }
    },
    {
      id: "math-int-1",
      title: "Algebra Basics",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "Solving for the unknown variable 'x'.",
      content: `
### Balance the Scale
Algebra is like a puzzle where one number is hidden. We use letters, like **x**, to represent that hidden number.

**The Golden Rule**
Whatever you do to one side of the equals sign (=), you MUST do to the other side to keep the equation balanced.

**Example**
In **x + 5 = 12**, we want to get x alone. By subtracting 5 from both sides, we find that **x = 7**.
      `,
      quiz: {
        question: "In the equation 2x = 10, what is the value of x?",
        options: ["2", "5", "8", "20"],
        correctAnswer: "5",
        explanation: "Dividing both sides by 2 gives x = 5."
      }
    },
    {
      id: "math-int-2",
      title: "Probability & Luck",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "Calculating the chance of an event happening.",
      content: `
### Predicting the Odds
Probability is the branch of math that studies how likely an event is to occur. It is always a number between 0 (impossible) and 1 (certain).

**1. Simple Probability**
If you flip a coin, there are 2 possible outcomes. The probability of getting 'Heads' is **1 out of 2**, or 50%.

**2. Expressing Odds**
We can write probability as a fraction, a decimal (0.5), or a percentage.
      `,
      quiz: {
        question: "If you roll a standard 6-sided die, what is the probability of rolling a '4'?",
        options: ["1/2", "1/4", "1/6", "4/6"],
        correctAnswer: "1/6",
        explanation: "There is 1 favorable outcome (rolling a 4) out of 6 total possible outcomes."
      }
    },
    {
      id: "math-int-3",
      title: "Ratios and Proportions",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "Comparing two quantities and scaling them up or down.",
      content: `
### Comparisons in Math
A ratio tells us how much of one thing there is compared to another.

**1. Notation**
If a bag has 3 apples and 2 oranges, the ratio of apples to oranges is **3:2**.

**2. Scaling**
If you want to double a recipe that has 1 cup of sugar for every 2 cups of flour (1:2), you would use 2 cups of sugar for 4 cups of flour to keep the proportion the same.
      `,
      quiz: {
        question: "If the ratio of boys to girls in a class is 2:3, and there are 12 boys, how many girls are there?",
        options: ["8", "12", "15", "18"],
        correctAnswer: "18",
        explanation: "The scaling factor is 6 (12/2). So, 3 * 6 = 18."
      }
    },
    {
      id: "physics-int-3",
      title: "Simple Machines",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "Levers, Pulleys, and Inclined Planes: working smarter, not harder.",
      content: `
### Mechanical Advantage
Simple machines help us do work more easily by changing the direction or magnitude of a force.

**1. The Lever**
A see-saw is a lever. By using a long arm, you can lift a heavy weight on the other side with very little force.

**2. The Pulley**
A wheel and rope system. It can make lifting heavy objects feel much lighter or allow you to pull down to lift something up.
      `,
      quiz: {
        question: "Which simple machine uses a sloped surface to help move heavy objects up or down?",
        options: ["Lever", "Pulley", "Inclined Plane", "Wedge"],
        correctAnswer: "Inclined Plane",
        explanation: "An inclined plane (like a ramp) allows you to move a load with less force over a longer distance."
      }
    },
    {
      id: "math-adv-2",
      title: "Linear Algebra",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Advanced",
      description: "Vectors, Matrices, and the math behind computer graphics and AI.",
      content: `
### The Math of multidimensional data
Linear Algebra is central to almost all areas of mathematics and modern computing.

**1. Vectors**
A vector is like an arrow in space. It has both a **magnitude** (length) and a **direction**.

**2. Matrices**
A matrix is a grid of numbers. In computer graphics, matrices are used to calculate how 3D objects rotate, move, and shrink in video games.
      `,
      quiz: {
        question: "In computer science, what are matrices primarily used for in graphics?",
        options: ["Writing text", "Saving files", "Transforming (rotating/scaling) 3D objects", "Generating sound"],
        correctAnswer: "Transforming (rotating/scaling) 3D objects",
        explanation: "Matrix multiplication is the standard mathematical tool for spatial transformations in 3D rendering."
      }
    },
    {
      id: "math-adv-3",
      title: "Statistics & Data",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Advanced",
      description: "Finding patterns in large datasets and understanding normal distributions.",
      content: `
### Making Sense of Chaos
Statistics is the science of collecting, analyzing, and interpreting data.

**1. Mean, Median, Mode**
These are measures of the 'center' of your data. The mean is the average, the median is the middle value, and the mode is the most common.

**2. Standard Deviation**
This measures how 'spread out' the data is. A low standard deviation means most data points are close to the average.
      `,
      quiz: {
        question: "What does a high 'Standard Deviation' tell you about a dataset?",
        options: ["Most values are identical", "The data is very spread out and unpredictable", "The average is zero", "The data is all positive"],
        correctAnswer: "The data is very spread out and unpredictable",
        explanation: "Standard deviation quantifies the amount of variation or dispersion in a set of values."
      }
    },
    {
      id: "physics-adv-2",
      title: "Quantum Mechanics",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "The strange behavior of atoms where things can be in two places at once.",
      content: `
### The Microscopic Frontier
At the level of atoms, the rules of physics change. This is the realm of Quantum Mechanics.

**1. Wave-Particle Duality**
Light and electrons act like both waves and particles depending on how we look at them.

**2. Superposition**
In the quantum world, a particle can exist in many 'states' at once until it is measured. This is often illustrated by the 'Schrödinger's Cat' thought experiment.
      `,
      quiz: {
        question: "What is 'Superposition' in Quantum Physics?",
        options: ["Being very heavy", "A particle being in multiple states/positions simultaneously until observed", "Floating in air", "Moving faster than light"],
        correctAnswer: "A particle being in multiple states/positions simultaneously until observed",
        explanation: "Superposition is the ability of a quantum system to be in multiple states at the same time."
      }
    },
    {
      id: "physics-adv-3",
      title: "Thermodynamics",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "Laws of heat, work, and entropy in the universe.",
      content: `
### Heat and Energy
Thermodynamics is the study of how heat moves and transforms into other types of energy.

**1. Conservation of Energy**
Energy cannot be created or destroyed, only transformed. This is the First Law.

**2. Entropy**
The Second Law states that the universe naturally moves toward disorder. This is why a cup of hot coffee always eventually cools down to room temperature.
      `,
      quiz: {
        question: "Which law of thermodynamics states that energy cannot be created or destroyed?",
        options: ["Zeroth Law", "First Law", "Second Law", "Third Law"],
        correctAnswer: "First Law",
        explanation: "The First Law is the principle of conservation of energy."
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
      id: "math-1",
      title: "The Magic of Fractions",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Beginner",
      description: "Learning to divide wholes into equal portions and understand ratios.",
      content: `
### Slicing the Whole: Fractions

A fraction represents a part of a whole. Imagine a circular pizza sliced into 4 equal pieces. If you eat 1 piece, you have eaten **1/4** of the pizza.

**The Parts of a Fraction**
*   **Numerator (Top):** Tells us how many parts we have.
*   **Denominator (Bottom):** Tells us how many equal parts the whole is divided into.

**Common Pitfalls**
One tricky thing about fractions is that a larger denominator actually means a *smaller* piece. For example, 1/10 is much smaller than 1/2 because the whole is being divided into many more tiny slivers.
      `,
      quiz: {
        question: "If you have two identical candy bars and you divide the first into 3 pieces and the second into 8 pieces, which bar has larger pieces?",
        options: ["The first bar (divided into 3)", "The second bar (divided into 8)", "Both have the same sized pieces", "It depends on the flavor"],
        correctAnswer: "The first bar (divided into 3)",
        explanation: "Checks understanding of the relationship between the denominator and the size of the parts."
      }
    },

    // INTERMEDIATE
    {
      id: "3",
      title: "Gravity & Mass",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "Understanding the invisible force that governs the movement of planets and falling apples.",
      content: `
### The Invisible Grip of Gravity

Gravity is a force that pulls objects with mass toward one another. Its strength depends on **Mass** (more mass = stronger pull) and **Distance** (further away = weaker pull).

**Gravity vs. Weight**
Mass is the amount of 'stuff' you are made of. Weight is a measurement of the gravitational pull on your mass. On the Moon, you weigh less because the Moon has less mass than Earth.

**Einstein's Perspective**
Einstein later explained gravity as a 'curvature' in space-time. Imagine a heavy ball on a trampoline; it creates a dip that objects roll toward.
      `,
      quiz: {
        question: "A bowling ball and a feather are dropped in a vacuum (where there is no air). What happens?",
        options: ["The bowling ball falls much faster", "The feather falls faster", "They fall at the exact same speed", "They float and never fall"],
        correctAnswer: "They fall at the exact same speed",
        explanation: "Addresses the common misconception that heavier objects fall faster."
      }
    },
    {
      id: "hist-beg-1",
      title: "Early Explorers",
      subject: "History",
      subjectId: "history",
      difficulty: "Beginner",
      description: "How people discovered new lands before GPS and airplanes.",
      content: `
### Crossing the Horizon
Long ago, people explored the world using only the stars and simple tools like the compass.

**1. The Vikings**
They were master sailors from Scandinavia who reached North America hundreds of years before Columbus.

**2. The Age of Discovery**
In the 1400s and 1500s, explorers like Vasco da Gama and Magellan sailed across vast oceans to find new trade routes for spices and silk.
      `,
      quiz: {
        question: "How did early sailors find their way across the ocean at night?",
        options: ["Using street lights", "Watching the stars", "Following fish", "Using a radio"],
        correctAnswer: "Watching the stars",
        explanation: "Navigators used celestial navigation (stars like the North Star) to guide their ships."
      }
    },
    {
      id: "hist-beg-2",
      title: "Invention of Writing",
      subject: "History",
      subjectId: "history",
      difficulty: "Beginner",
      description: "Moving from spoken stories to recorded history.",
      content: `
### Tokens and Tablets
Before writing, people had to remember everything. Writing allowed civilizations to keep track of taxes, laws, and stories.

**1. Cuneiform**
The Sumerians in Mesopotamia used wedge-shaped marks on clay tablets.

**2. Hieroglyphics**
Ancient Egyptians used beautiful pictures to represent sounds and ideas. This was more like a secret code that only trained scribes could read.
      `,
      quiz: {
        question: "Which ancient civilization used Hieroglyphics (picture writing)?",
        options: ["Romans", "Vikings", "Egyptians", "Aztecs"],
        correctAnswer: "Egyptians",
        explanation: "Ancient Egypt is famous for its hieroglyphic script found on tomb walls and papyrus."
      }
    },
    {
      id: "hist-beg-3",
      title: "The Great Walls",
      subject: "History",
      subjectId: "history",
      difficulty: "Beginner",
      description: "Why ancient empires built massive walls like the Great Wall of China.",
      content: `
### Stone Barriers
Many ancient civilizations built giant walls to protect themselves from invaders and to control trade.

**The Great Wall of China**
It is the longest wall in the world, stretching for thousands of kilometers. It wasn't built all at once, but over many centuries and different dynasties.

**Functions of a Wall**
Besides defense, walls helped emperors tax goods coming into their lands and monitor who was entering or leaving the empire.
      `,
      quiz: {
        question: "What was the main purpose of the Great Wall of China?",
        options: ["As a highway for cars", "To stop floods", "To protect against invasions from the north", "To hold back the ocean"],
        correctAnswer: "To protect against invasions from the north",
        explanation: "The wall was primarily a defensive fortification against nomadic tribes."
      }
    },
    {
      id: "hist-int-2",
      title: "The Silk Road",
      subject: "History",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "The ancient trade network that connected East and West.",
      content: `
### A Global Bridge
The Silk Road was not a single road, but a network of land and sea trade routes connecting China and the Mediterranean.

**1. Goods Traded**
China traded silk, tea, and porcelain for horses, glassware, and gold from the West.

**2. Impact of Ideas**
More than just goods, the Silk Road carried religions (like Buddhism), technologies (like paper-making), and unfortunately, also diseases (like the Black Death).
      `,
      quiz: {
        question: "Which invention traveled from China to Europe via the Silk Road?",
        options: ["The Steam Engine", "Paper-making", "Telephone", "Light bulb"],
        correctAnswer: "Paper-making",
        explanation: "Technologies like paper, gunpowder, and the compass originated in the East and spread westward."
      }
    },
    {
      id: "hist-int-3",
      title: "Industrial Revolution",
      subject: "History",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "The shift from hand tools to steam-powered machines.",
      content: `
### The Power of Steam
Starting in the late 1700s, the way humans lived changed forever. We moved from farms into cities to work in factories.

**1. Steam Engines**
James Watt's improved steam engine allowed machines to work without human or animal muscles.

**2. Mass Production**
Instead of one person making one shoe by hand, factories could make thousands of shoes in a day. This made goods cheaper but also created new problems like child labor and pollution.
      `,
      quiz: {
        question: "What was the main source of power for early Industrial Revolution factories?",
        options: ["Solar energy", "Steam engines powered by coal", "Nuclear power", "Electricity"],
        correctAnswer: "Steam engines powered by coal",
        explanation: "Coal-fired steam engines were the primary driver of industrialization."
      }
    },
    {
      id: "hist-adv-1",
      title: "The World Wars",
      subject: "History",
      subjectId: "history",
      difficulty: "Advanced",
      description: "Analyzing the causes and global impacts of WWI and WWII.",
      content: `
### Total War
The 20th century was defined by two massive global conflicts that redrew the maps of every continent.

**1. World War I (1914–1918)**
Triggered by complex alliances and the assassination of Archduke Franz Ferdinand, it introduced tanks, planes, and chemical warfare.

**2. World War II (1939–1945)**
The most destructive war in history, it led to the rise of the United Nations, the start of the Cold War, and the horrific events of the Holocaust.
      `,
      quiz: {
        question: "Which international organization was formed after WWII to prevent future global wars?",
        options: ["League of Nations", "Red Cross", "United Nations", "NATO"],
        correctAnswer: "United Nations",
        explanation: "The UN was founded in 1945 to maintain international peace and security."
      }
    },
    {
      id: "hist-adv-2",
      title: "The Space Race",
      subject: "History",
      subjectId: "history",
      difficulty: "Advanced",
      description: "Cold War competition between the USA and USSR for dominance in space.",
      content: `
### To the Moon
After WWII, the two superpowers (USA and USSR) competed to show their technological and ideological superiority through space exploration.

**1. Sputnik & Gagarin**
The USSR took an early lead by launching the first satellite (Sputnik) and putting the first human (Yuri Gagarin) into orbit.

**2. Apollo 11**
In 1969, the USA achieved the ultimate goal of the race by landing Neil Armstrong and Buzz Aldrin on the Moon, a feat of engineering that symbolized the era.
      `,
      quiz: {
        question: "Who was the first human to orbit the Earth?",
        options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "John Glenn"],
        correctAnswer: "Yuri Gagarin",
        explanation: "Soviet cosmonaut Yuri Gagarin became the first human in space in April 1961."
      }
    },
    {
      id: "hist-adv-3",
      title: "The Digital Revolution",
      subject: "History",
      subjectId: "history",
      difficulty: "Advanced",
      description: "The transition from mechanical tech to the Internet age.",
      content: `
### The Silicon Age
Starting in the late 20th century, computers transformed every aspect of human life—from how we communicate to how we spend money.

**1. The Internet**
Created originally as a military research project (ARPANET), it became a global public network in the 1990s, leading to the information explosion.

**2. Globalization**
Digital technology allowed businesses to operate globally in real-time, drastically changing the world economy and individual lifestyles.
      `,
      quiz: {
        question: "What was the original name for the project that eventually became the Internet?",
        options: ["WorldWideWeb", "ARPANET", "Ethernet", "Google"],
        correctAnswer: "ARPANET",
        explanation: "ARPANET was the first wide-area packet-switching network with distributed control."
      }
    },

    {
      id: "hist-int-1",
      title: "Ancient Civilizations",
      subject: "History",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "Exploring the rise of the first cities in Mesopotamia and Egypt.",
      content: `
### The Cradle of Humanity: Early Cities
Civilization began 5,000 years ago in regions with fertile soil and abundant water.

**Mesopotamia**
Located between the Tigris and Euphrates, they invented the wheel and the first writing system (Cuneiform).

**Ancient Egypt**
Thrived along the Nile, which provided rich soil through annual flooding. This stability allowed for pyramid construction and advanced medicine.
      `,
      quiz: {
        question: "Why was 'surplus' (extra) food essential for a village to become a civilization?",
        options: ["So people could have big parties", "So people could stop farming and learn other skills", "To attract more animals", "To trade for more water"],
        correctAnswer: "So people could stop farming and learn other skills",
        explanation: "Tests the understanding of social specialization."
      }
    },
    {
      id: "physics-2",
      title: "States of Matter",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "How atoms and molecules behave in solids, liquids, and gases.",
      content: `
### Solids, Liquids, and Gases

Matter exists in different states based on how much energy its particles have and how they are arranged.

**1. Solids**
Particles are packed tightly together and vibrate in place. They have a definite shape and volume.

**2. Liquids**
Particles are close but can flow past each other. They take the shape of their container but have a fixed volume.

**3. Gases**
Particles have high energy and move randomly. They expand to fill any available space.
      `,
      quiz: {
        question: "When you boil water, what happens to the energy and arrangement of its molecules?",
        options: ["Energy decreases and they slow down", "Energy increases and they move faster/randomly", "Molecules disappear", "Molecules turn into tiny solids"],
        correctAnswer: "Energy increases and they move faster/randomly",
        explanation: "Checks understanding of phase changes and molecular kinetics."
      }
    },


    // ADVANCED
    {
      id: "bio-adv",
      title: "Genetics & DNA",
      subject: "Biology",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "Decoding the blueprint of life and how traits are passed down.",
      content: `
### DNA: The Software of Life

Deoxyribonucleic acid (DNA) is a molecule that contains the biological instructions that make each species unique. It is shaped like a double helix (a twisted ladder).

**The Genetic Code**
DNA is composed of four chemical bases: Adenine (A), Guanine (G), Cytosine (C), and Thymine (T). The order of these bases determines the information available for building and maintaining an organism.

**Inheritance**
Genes are segments of DNA. You inherit half of your DNA from each parent. Mutations, or changes in the DNA sequence, are the primary source of genetic variation in populations.
      `,
      quiz: {
        question: "How do mutations contribute to the process of evolution over thousands of years?",
        options: ["They always cause the species to go extinct", "They provide new genetic variation for natural selection", "They stop reproduction entirely", "They have no effect at all"],
        correctAnswer: "They provide new genetic variation for natural selection",
        explanation: "Links genetics to the broader concept of biological evolution."
      }
    },
    {
      id: "phys-adv",
      title: "Theory of Relativity",
      subject: "Physics",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "Einstein's revolution in how we understand time, space, and gravity.",
      content: `
### Relative Reality: Space and Time

Albert Einstein's Theory of Special Relativity (1905) and General Relativity (1915) fundamentally changed our understanding of the universe.

**Special Relativity**
The speed of light is constant for all observers. This leads to 'Time Dilation'—as an object approaches the speed of light, time actually slows down for it relative to others.

**General Relativity**
Gravity is not a force but a curvature of space-time caused by mass and energy. Massive objects like stars warp the space around them, much like a bowling ball on a sheet.
      `,
      quiz: {
        question: "Explain why a clock on a fast-moving spaceship would show a different time than a clock remaining on Earth.",
        options: ["The battery on the spaceship dies faster", "Extreme speed causes time itself to slow down (Time Dilation)", "The spaceship clock is broken", "Earth's gravity is pulling the Earth clock faster"],
        correctAnswer: "Extreme speed causes time itself to slow down (Time Dilation)",
        explanation: "Tests understanding of the non-intuitive nature of time dilation."
      }
    },
    {
      id: "math-adv",
      title: "Introduction to Calculus",
      subject: "Mathematics",
      subjectId: "math",
      difficulty: "Advanced",
      description: "Exploring the mathematics of change and motion.",
      content: `
### Calculus: Tracking Constant Change

Calculus is the mathematical study of continuous change. While algebra deals with static equations, calculus allows us to model dynamics.

**1. The Derivative**
The derivative measures the instantaneous rate of change. On a graph, it represents the slope of the curve at any specific point.

**2. The Integral**
The integral calculates the total accumulated quantity. Geometrically, it is the area under a curve. These two concepts are linked by the Fundamental Theorem of Calculus.
      `,
      quiz: {
        question: "If you have a function representing the position of a car over time, what does the 'first derivative' represent?",
        options: ["The distance travelled", "The color of the car", "The velocity (speed) of the car", "The weight of the car"],
        correctAnswer: "The velocity (speed) of the car",
        explanation: "Relates mathematical derivatives to physical motion."
      }
    }
  ],
  Hindi: [
    {
      id: "1",
      title: "जल चक्र",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Beginner",
      description: "जानें कि हमारे ग्रह पर पानी सूरज और हवा के माध्यम से कैसे घूमता है।",
      content: `
### पानी की यात्रा: जल चक्र

जल चक्र पृथ्वी पर पानी की निरंतर गति है। यह सूरज की गर्मी से शुरू होता है और बारिश के साथ समाप्त होकर फिर से शुरू होता है।

**1. वाष्पीकरण (Evaporation)**
सूरज समुद्र और झीलों के पानी को गर्म करता है, जिससे वह गैस (भाप) बन जाता है।

**2. संघनन (Condensation)**
जब भाप ऊपर जाती है, तो वह ठंडी होकर बादलों का रूप ले लेती है।

**3. वर्षा (Precipitation)**
जब बादल भारी हो जाते हैं, तो पानी बारिश या बर्फ के रूप में वापस जमीन पर गिरता है।
      `,
      quiz: {
        question: "धूप वाली दोपहर के बाद फुटपाथ पर जमा पानी कहाँ गायब हो जाता है?",
        options: ["मिट्टी में सोख लिया जाता है", "वाष्पीकरण द्वारा गैस बन जाता है", "पक्षियों द्वारा पी लिया जाता है", "बर्फ बन जाता है"],
        correctAnswer: "वाष्पीकरण द्वारा गैस बन जाता है",
        explanation: "मौलिक भौतिक परिवर्तन की समझ।"
      }
    },
    {
      id: "2",
      title: "प्रकाश संश्लेषण",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Beginner",
      description: "पौधे सूरज की रोशनी को भोजन और ऑक्सीजन में कैसे बदलते हैं।",
      content: `
### पौधों की जादुई शक्ति

प्रकाश संश्लेषण वह प्रक्रिया है जिससे पौधे अपना भोजन खुद बनाते हैं। उनके पास 'क्लोरोफिल' नामक एक हरा पदार्थ होता है जो सूरज की ऊर्जा को पकड़ता है।

**जरूरी चीजें**
*   **सूरज की रोशनी:** ऊर्जा के लिए।
*   **पानी:** मिट्टी से।
*   **कार्बन डाइऑक्साइड:** हवा से।

**परिणाम**
पौधे ग्लूकोज (चीनी) बनाते हैं जो उनका भोजन है, और हमारे लिए ऑक्सीजन छोड़ते हैं।
      `,
      quiz: {
        question: "अगर हम एक पौधे को अंधेरे कमरे में रखें तो क्या होगा?",
        options: ["वह तेजी से बढ़ेगा", "उसे कुछ नहीं होगा", "वह भोजन नहीं बना पाएगा और मर जाएगा", "वह मिट्टी खाना शुरू कर देगा"],
        correctAnswer: "वह भोजन नहीं बना पाएगा और मर जाएगा",
        explanation: "ऊर्जा स्रोतों की भूमिका।"
      }
    },
    {
      id: "math-1",
      title: "भिन्नों का जादू",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Beginner",
      description: "पूरी वस्तु को बराबर हिस्सों में बाँटना सीखें।",
      content: `
### भिन्न (Fractions) क्या हैं?

भिन्न का मतलब है एक पूरी चीज का हिस्सा। सोचिए एक पिज्जा 4 टुकड़ों में कटा है। 1 टुकड़ा खाने का मतलब है आपने **1/4** हिस्सा खाया।

**ऊपर और नीचे की संख्या**
*   **अंश (Numerator):** कितने हिस्से हमारे पास हैं।
*   **हर (Denominator):** कुल कितने बराबर हिस्से किए गए हैं।
      `,
      quiz: {
        question: "1/2 और 1/8 में से कौन सा टुकड़ा बड़ा होगा?",
        options: ["1/2", "1/8", "दोनों बराबर होंगे", "पता नहीं"],
        correctAnswer: "1/2",
        explanation: "हर (Denominator) के प्रभाव की समझ।"
      }
    },
    {
      id: "env-beg-2",
      title: "पुनर्चक्रण (Recycling)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Beginner",
      description: "सीखें कि हम अपने कचरे को क्यों अलग करते हैं और उसे नया जीवन कैसे मिलता है।",
      content: `
### कचरे से कंचन: पुनर्चक्रण
पुनर्चक्रण वह प्रक्रिया है जिसमें बेकार चीजों को नए उत्पादों में बदला जाता है।

**1. क्यों करें?**
यह कचरे के ढेर को कम करता है और हमारे प्राकृतिक संसाधनों (जैसे पेड़ और पानी) को बचाता है।

**2. मुख्य चीजें**
**कागज**, **प्लास्टिक**, और **धातु** को गलाकर फिर से इस्तेमाल किया जा सकता है।
      `,
      quiz: {
        question: "पेड़ों को बचाने के लिए सबसे ज्यादा क्या पुनर्चक्रित किया जाता है?",
        options: ["प्लास्टिक", "कांच", "कागज", "लोहा"],
        correctAnswer: "कागज",
        explanation: "कागज के पुनर्चक्रण से नए पेड़ काटने की जरूरत कम होती है।"
      }
    },
    {
      id: "env-beg-3",
      title: "साफ हवा",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Beginner",
      description: "समझें कि हवा गंदी क्यों होती है और हम इसे साफ कैसे रख सकते हैं।",
      content: `
### ताजी हवा के मजे
कारखानों का धुआं और गाड़ियों का प्रदूषण हमारी हवा को जहरीला बना देता है।

**पेड़ हमारे मित्र**
पेड़ हवा से कार्बन डाइऑक्साइड सोखते हैं और हमें ताजी ऑक्सीजन देते हैं। जितना ज्यादा पेड़ होंगे, उतनी ही हवा साफ होगी।
      `,
      quiz: {
        question: "हवा को साफ रखने में सबसे ज्यादा मदद कौन करता है?",
        options: ["पंखे", "पेड़-पौधे", "पहाड़", "नदियां"],
        correctAnswer: "पेड़-पौधे",
        explanation: "पेड़ प्राकृतिक रूप से हवा के फिल्टर का काम करते हैं।"
      }
    },
    {
      id: "bio-beg-2",
      title: "पाचन तंत्र",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Beginner",
      description: "सीखें कि आपके द्वारा खाया गया भोजन ऊर्जा में कैसे बदलता है।",
      content: `
### भोजन का सफर
हमारा शरीर एक मशीन है और खाना इसका ईंधन। पाचन क्रिया खाने को जरूरी पोषक तत्वों में तोड़ती है।

**मुँह से शुरुआत**
पाचन मुँह में चबाने और लार (Saliva) से शुरू होता है। इसके बाद खाना पेट में जाता है जहाँ एसिड उसे और गलाता है।
      `,
      quiz: {
        question: "पाचन की प्रक्रिया शरीर के किस अंग से शुरू होती है?",
        options: ["पेट", "आंत", "मुँह", "गला"],
        correctAnswer: "मुँह",
        explanation: "चबाने के साथ ही पाचन प्रक्रिया शुरू हो जाती है।"
      }
    },
    {
      id: "bio-beg-3",
      title: "जानवरों के परिवार",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Beginner",
      description: "स्तनधारी, पक्षी और सरीसृप के बीच का अंतर जानें।",
      content: `
### जीवन के विविध रूप
वैज्ञानिक जानवरों को उनकी आदतों के आधार पर बांटते हैं।

**स्तनधारी (Mammals):** इनके शरीर पर बाल होते हैं और ये अपने बच्चों को दूध पिलाते हैं। **पक्षी:** इनके पंख होते हैं और ये अंडे देते हैं। **सरीसृप (Reptiles):** इनके शरीर पर स्केल होते हैं और ये रेंगते हैं।
      `,
      quiz: {
        question: "स्तनधारी जानवरों की मुख्य पहचान क्या है?",
        options: ["पंख होना", "शरीर पर बाल या फर होना", "पानी में अंडे देना", "बिना पैर के चलना"],
        correctAnswer: "शरीर पर बाल या फर होना",
        explanation: "बाल और दूध पिलाना स्तनधारियों की विशेषता है।"
      }
    },
    {
      id: "math-beg-2",
      title: "ज्यामितीय आकृतियाँ",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Beginner",
      description: "समान्य आकृतियों जैसे गोला, त्रिकोण और वर्ग की पहचान।",
      content: `
### आकारों की दुनिया
**त्रिकोण (Triangle):** इसकी 3 भुजाएं और 3 कोण होते हैं। **वर्ग (Square):** इसकी 4 बराबर भुजाएं होती हैं। **वृत्त (Circle):** यह पूरी तरह गोल होता है और इसमें कोई कोना नहीं होता।
      `,
      quiz: {
        question: "एक वर्ग (Square) में कितनी भुजाएं होती हैं?",
        options: ["3", "4", "5", "6"],
        correctAnswer: "4",
        explanation: "वर्ग की चार बराबर भुजाएं होती हैं।"
      }
    },
    {
      id: "math-beg-3",
      title: "समय की पहचान",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Beginner",
      description: "घड़ी देखना और समय की गणना करना सीखें।",
      content: `
### घड़ी की सुइयाँ
घड़ी में दो मुख्य सुइयाँ होती हैं। छोटी सुई घंटों को और बड़ी सुई मिनटों को बताती है। एक घंटे में 60 मिनट होते हैं और एक दिन में 24 घंटे।
      `,
      quiz: {
        question: "अगर मिनट वाली सुई '6' पर है, तो कितने मिनट हुए हैं?",
        options: ["6 मिनट", "30 मिनट", "15 मिनट", "45 मिनट"],
        correctAnswer: "30 मिनट",
        explanation: "प्रत्येक नंबर 5 मिनट को दर्शाता है (6 * 5 = 30)।"
      }
    },
    {
      id: "physics-beg-1",
      title: "चुंबक का जादू",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "चुंबक लोहे को अपनी ओर क्यों खींचता है?",
      content: `
### अदृश्य खिंचाव
चुंबक में दो ध्रुव होते हैं: उत्तरी और दक्षिणी। समान ध्रुव एक-दूसरे को दूर ढकेलते हैं और विपरीत ध्रुव एक-दूसरे को अपनी ओर खींचते हैं।
      `,
      quiz: {
        question: "अगर दो चुंबकों के उत्तरी ध्रुवों को पास लाया जाए तो क्या होगा?",
        options: ["वे चिपक जाएंगे", "वे एक-दूसरे को दूर ढकेलेंगे", "वे टूट जाएंगे", "वे सोने में बदल जाएंगे"],
        correctAnswer: "वे एक-दूसरे को दूर ढकेलेंगे",
        explanation: "समान ध्रुव हमेशा प्रतिकर्षण (Repel) करते हैं।"
      }
    },
    {
      id: "physics-beg-2",
      title: "प्रकाश और इंद्रधनुष",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "इंद्रधनुष के सात रंगों का रहस्य।",
      content: `
### रंगों का खेल
सफेद रोशनी वास्तव में सात रंगों का मिश्रण है। जब सूरज की रोशनी बारिश की बूंदों से गुजरती है, तो वह टूटकर इंद्रधनुष बनाती है।
      `,
      quiz: {
        question: "सफेद रोशनी कितने रंगों से मिलकर बनी है?",
        options: ["3", "5", "7", "10"],
        correctAnswer: "7",
        explanation: "इंद्रधनुष के सात रंग सफेद प्रकाश में छिपे होते हैं।"
      }
    },
    {
      id: "physics-beg-3",
      title: "ध्वनि (Sound)",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "आवाज कैसे यात्रा करती है?",
      content: `
### कंपन और लहरें
ध्वनि कंपनों से बनती है। यह हवा, पानी या ठोस चीजों के माध्यम से यात्रा करती है। अंतरिक्ष में हवा नहीं होती, इसलिए वहाँ आवाज सुनाई नहीं देती।
      `,
      quiz: {
        question: "अंतरिक्ष में हमें आवाज क्यों नहीं सुनाई देती?",
        options: ["वहाँ बहुत शोर है", "वहाँ हवा नहीं है", "वहाँ रोशनी नहीं है", "वहाँ ठंड बहुत है"],
        correctAnswer: "वहाँ हवा नहीं है",
        explanation: "ध्वनि को यात्रा करने के लिए किसी माध्यम (जैसे हवा) की जरूरत होती है।"
      }
    },
    {
      id: "hist-beg-1",
      title: "महान खोजकर्ता",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Beginner",
      description: "बिना मैप और विमान के दुनिया की खोज कैसे हुई?",
      content: `
### सितारों के सहारे सफर
पुराने समय में लोग तारों और कंपास की मदद से समुद्र पार करते थे। वास्को डी गामा जैसे लोग मसालों की तलाश में भारत पहुँचे।
      `,
      quiz: {
        question: "पुराने समय में नाविक रात में रास्ता कैसे ढूंढते थे?",
        options: ["बत्तियों से", "तारों की मदद से", "मछलियों के पीछे जाकर", "रे디오 से"],
        correctAnswer: "तारों की मदद से",
        explanation: "ध्रुव तारा (North Star) दिशा पहचानने का मुख्य जरिया था।"
      }
    },
    {
      id: "hist-beg-2",
      title: "लेखन कला का जन्म",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Beginner",
      description: "मिट्टी की तख्तियों से कागज तक का सफर।",
      content: `
### लिपि की कहानी
लिखने की शुरुआत मेसोपोटामिया और मिस्र में हुई। मिस्र के लोग चित्रों के जरिए अपनी बात लिखते थे जिसे 'हायरोलीफ़िक्स' कहते हैं।
      `,
      quiz: {
        question: "प्राचीन मिस्र के लोग किस प्रकार की लिपि का उपयोग करते थे?",
        options: ["देवनागरी", "चित्रलिपि (Hieroglyphics)", "रोमन", "अंग्रेजी"],
        correctAnswer: "चित्रलिपि (Hieroglyphics)",
        explanation: "वे चित्रों और प्रतीकों का उपयोग करते थे।"
      }
    },
    {
      id: "hist-beg-3",
      title: "विशाल दीवारें",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Beginner",
      description: "चीन की महान दीवार क्यों बनाई गई थी?",
      content: `
### सुरक्षा के घेरे
चीन की दीवार दुनिया की सबसे लंबी दीवार है। इसे हमलावरों से बचने और व्यापार पर नियंत्रण रखने के लिए बनाया गया था।
      `,
      quiz: {
        question: "चीन की दीवार बनाने का मुख्य उद्देश्य क्या था?",
        options: ["सैर-सपाटा", "सड़क बनाना", "विदेशी आक्रमणों से सुरक्षा", "खेती करना"],
        correctAnswer: "विदेशी आक्रमणों से सुरक्षा",
        explanation: "यह दीवार उत्तरी कबीलों के हमलों से सुरक्षा के लिए बनाई गई थी।"
      }
    },
    {
      id: "bio-adv",
      title: "जेनेटिक्स और डीएनए",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "जीवन का ब्लूप्रिंट और हम अपने माता-पिता जैसे क्यों दिखते हैं।",
      content: `
### डीएनए (DNA): जीवन का सॉफ्टवेयर

डीएनए वह अणु है जिसमें हमारे शरीर के निर्माण के सभी निर्देश छिपे होते हैं। यह एक घुमावदार सीढी की तरह दिखता है।

**माता-पिता से विरासत**
हमें अपना आधा डीएनए माता और आधा पिता से मिलता है। इसे विरासत (Inheritance) कहते हैं।

**उत्परिवर्तन (Mutation)**
कभी-कभी डीएनए में बदलाव हो जाता है, जिससे नई प्रजातियां विकसित हो सकती हैं।
      `,
      quiz: {
        question: "क्या डीएनए की वजह से ही भाई-बहन एक जैसे दिखते हैं?",
        options: ["हाँ, क्योंकि उन्हें माता-पिता से समान डीएनए मिलता है", "नहीं, यह सिर्फ संयोग है", "सिर्फ जुड़वा बच्चों के साथ ऐसा होता है", "नहीं, व्यवहार की वजह से"],
        correctAnswer: "हाँ, क्योंकि उन्हें माता-पिता से समान डीएनए मिलता है",
        explanation: "आनुवांशिकी की बुनियादी समझ।"
      }
    },
    {
      id: "phys-adv",
      title: "सापेक्षता का सिद्धांत",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "आइंस्टीन का महान आविष्कार जिसने समय और अंतरिक्ष को देखने का नजरिया बदल दिया।",
      content: `
### सापेक्षता (Relativity): समय और स्थान

अल्बर्ट आइंस्टीन ने बताया कि समय और अंतरिक्ष एक दूसरे से जुड़े हुए हैं।

**समय का धीमा होना**
जब कोई चीज प्रकाश की गति के पास पहुँचती है, तो उसके लिए समय धीमा हो जाता है। इसे 'टाइम डिलेशन' कहते हैं।

**गुरुत्वाकर्षण का नया रूप**
गुरुत्वाकर्षण एक खिंचाव नहीं है, बल्कि अंतरिक्ष की चादर में एक मोड़ है जो भारी चीजों (जैसे तारों) की वजह से आता है।
      `,
      quiz: {
        question: "अगर कोई अंतरिक्ष यात्री प्रकाश की गति से यात्रा करे, तो वापस आने पर वह अपनी आयु के बारे में क्या महसूस करेगा?",
        options: ["वह बूढ़ा हो जाएगा", "उसकी उम्र पृथ्वी के लोगों से कम बढ़ेगी", "समय स्थिर रहेगा", "उसकी उम्र ज्यादा हो जाएगी"],
        correctAnswer: "उसकी उम्र पृथ्वी के लोगों से कम बढ़ेगी",
        explanation: "समय के सापेक्ष होने की समझ।"
      }
    },
    {
      id: "env-int-1",
      title: "जलवायु परिवर्तन (Climate Change)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "ग्रीनहाउस प्रभाव और पृथ्वी के बढ़ते तापमान को समझें।",
      content: `
### बढ़ता तापमान: एक बड़ी चुनौती
जलवायु परिवर्तन का मुख्य कारण 'ग्रीनहाउस गैसों' (जैसे CO2) की बढ़ती मात्रा है। ये गैसें सूरज की गर्मी को सोख लेती हैं और पृथ्वी को गर्म कर देती हैं।

**ग्लोबल वार्मिंग के प्रभाव**
बर्फ का पिघलना, समुद्र का जलस्तर बढ़ना और मौसम का बिगड़ना। हम सौर ऊर्जा और कम प्रदूषण वाले साधनों को अपनाकर इसे रोक सकते हैं।
      `,
      quiz: {
        question: "ग्लोबल वार्मिंग के लिए सबसे अधिक जिम्मेदार गैस कौन सी है?",
        options: ["ऑक्सीजन", "नाइट्रोजन", "कार्बन डाइऑक्साइड", "हीलियम"],
        correctAnswer: "कार्बन डाइऑक्साइड",
        explanation: "कार्बन डाइऑक्साइड गर्मी को पृथ्वी के वातावरण में कैद कर लेती है।"
      }
    },
    {
      id: "env-int-2",
      title: "पारिस्थितिकी तंत्र (Ecosystems)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "सीखें कि कैसे हर प्राणी एक दूसरे पर निर्भर है।",
      content: `
### प्रकृति का संतुलन
एक पारिस्थितिकी तंत्र एक ऐसा क्षेत्र है जहाँ पौधे, जानवर और अन्य जीव, मौसम और भूगोल के साथ मिलकर जीवन की एक श्रृंखला बनाते हैं।

**खाद्य श्रृंखला (Food Chain)**
सूरज -> पौधे -> शाकाहारी (जैसे हिरण) -> मांसाहारी (जैसे शेर)। अगर इस श्रृंखला का एक भी हिस्सा खत्म होता है, तो पूरा तंत्र बिगड़ जाता है।
      `,
      quiz: {
        question: "खाद्य श्रृंखला में ऊर्जा का मुख्य स्रोत क्या है?",
        options: ["पौधे", "सूरज", "मिट्टी", "पानी"],
        correctAnswer: "सूरज",
        explanation: "सभी ऊर्जा अंततः सूरज से ही आती है।"
      }
    },
    {
      id: "env-int-3",
      title: "अक्षय ऊर्जा (Renewable Energy)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "सूरज, हवा और पानी से बिजली बनाना।",
      content: `
### कभी न खत्म होने वाली ऊर्जा
कोयला और तेल सीमित हैं, लेकिन धूप और हवा हमेशा रहेंगी।

**प्रमुख स्रोत:** सौर ऊर्जा, पवन ऊर्जा और जल ऊर्जा।
      `,
      quiz: {
        question: "अक्षय ऊर्जा का क्या मतलब है?",
        options: ["जो खत्म हो जाए", "जो कभी खत्म न हो", "महंगी ऊर्जा", "गंदी ऊर्जा"],
        correctAnswer: "जो कभी खत्म न हो",
        explanation: "ये ऊर्जा स्रोत प्रकृति द्वारा पुनर्जीवित होते रहते हैं।"
      }
    },
    {
      id: "bio-int-1",
      title: "मानव हृदय और रक्त",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "सीखें कि हृदय शरीर में रक्त कैसे पंप करता है।",
      content: `
### शरीर का इंजन
हृदय एक शक्तिशाली मांसपेशी है जो पंप की तरह काम करती है। यह पूरे शरीर में ऑक्सीजन युक्त रक्त भेजने का काम करता है।
      `,
      quiz: {
        question: "हृदय का मुख्य कार्य क्या है?",
        options: ["खाना पचाना", "रक्त पंप करना", "सांस लेना", "सोचना"],
        correctAnswer: "रक्त पंप करना",
        explanation: "हृदय निरंतर धड़कता है ताकि रक्त का प्रवाह बना रहे।"
      }
    },
    {
      id: "bio-int-2",
      title: "कोशिका: जीवन की इकाई",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "सभी जीवित चीजों के सूक्ष्म निर्माण खंड।",
      content: `
### सूक्ष्म शहर
हर जीवित चीज कोशिकाओं से बनी होती है। 'न्यूक्लियस' कोशिका का नियंत्रण केंद्र होता है और 'माइटोकॉन्ड्रिया' ऊर्जा घर।
      `,
      quiz: {
        question: "कोशिका का 'ऊर्जा घर' (Powerhouse) किसे कहते हैं?",
        options: ["न्यूक्लियस", "माइटोकॉन्ड्रिया", "झिल्ली", "पानी"],
        correctAnswer: "माइटोकॉन्ड्रिया",
        explanation: "यह कोशिका के लिए ऊर्जा बनाता है।"
      }
    },
    {
      id: "bio-int-3",
      title: "कीटाणु और स्वास्थ्य",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "बीमारियां कैसे फैलती हैं और हम खुद को कैसे बचा सकते हैं।",
      content: `
### अदृश्य दुश्मन
बैक्टीरिया और वायरस बहुत छोटे होते हैं। हाथ धोना और टीकाकरण (Vaccine) हमें इनसे बचाने के सबसे अच्छे तरीके हैं।
      `,
      quiz: {
        question: "बीमारियों से बचने का सबसे आसान तरीका क्या है?",
        options: ["बाहर खेलना", "हाथ धोना", "देर तक सोना", "टीवी देखना"],
        correctAnswer: "हाथ धोना",
        explanation: "साफ-सफाई से कीटाणु नहीं फैलते।"
      }
    },
    {
      id: "math-int-1",
      title: "बीजगणित (Algebra) का परिचय",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "अज्ञात संख्याओं 'x' को खोजना।",
      content: `
### तराजू का संतुलन
बीजगणित में हम संख्याओं की जगह अक्षरों (जैसे x) का उपयोग करते हैं। बराबर (=) के दोनों तरफ संतुलन बनाए रखना नियम है।
      `,
      quiz: {
        question: "यदि x + 5 = 12, तो x क्या है?",
        options: ["5", "7", "12", "17"],
        correctAnswer: "7",
        explanation: "12 में से 5 घटाने पर 7 मिलता है।"
      }
    },
    {
      id: "math-int-2",
      title: "प्रायिकता (Probability)",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "किसी घटना के होने की संभावना का अनुमान।",
      content: `
### किस्मत का गणित
सिक्का उछालने पर हेड आने की संभावना 50% होती है। इसे 0 से 1 के बीच मापा जाता है।
      `,
      quiz: {
        question: "एक पासे (Die) को फेंकने पर 6 आने की संभावना क्या है?",
        options: ["1/2", "1/4", "1/6", "1"],
        correctAnswer: "1/6",
        explanation: "पासे में 6 कुल संभावित परिणाम होते हैं।"
      }
    },
    {
      id: "math-int-3",
      title: "अनुपात (Ratio)",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "दो चीजों की तुलना करना।",
      content: `
### मात्राओं की तुलना
अनुपात हमें बताता है कि एक चीज दूसरी के मुकाबले कितनी है। जैसे 1 कप दूध के लिए 2 cup पानी (1:2)।
      `,
      quiz: {
        question: "यदि लड़कों और लड़कियों का अनुपात 2:3 है और 10 लड़के हैं, तो लड़कियाँ कितनी हैं?",
        options: ["10", "15", "20", "30"],
        correctAnswer: "15",
        explanation: "अनुपात 2x:3x के अनुसार, 2x=10 तो x=5, इसलिए 3x=15।"
      }
    },
    {
      id: "physics-int-1",
      title: "ऊर्जा के रूप",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "गतिज और स्थितिज ऊर्जा के बारे में जानें।",
      content: `
### काम करने की क्षमता
ऊर्जा कई रूपों में होती है। चलती हुई कार में 'गतिज ऊर्जा' (Kinetic Energy) होती है और ऊपर रखे पत्थर में 'स्थितिज ऊर्जा' (Potential Energy)।
      `,
      quiz: {
        question: "बहते हुए पानी में कौन सी ऊर्जा होती है?",
        options: ["स्थितिज", "गतिज", "चुंबकीय", "कोई नहीं"],
        correctAnswer: "गतिज",
        explanation: "गतिशील वस्तुओं में गतिज ऊर्जा होती है।"
      }
    },
    {
      id: "physics-int-2",
      title: "प्रकाश का परावर्तन",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "दर्पण और प्रकाश कैसे काम करते हैं।",
      content: `
### आईने की जादुई दुनिया
जब प्रकाश किसी चमकदार सतह से टकराकर वापस लौटता है, तो उसे परावर्तन (Reflection) कहते हैं। इसी वजह से हम अपना चेहरा आईने में देख पाते हैं।
      `,
      quiz: {
        question: "हम अंधेरे कमरे में चीजें क्यों नहीं देख पाते?",
        options: ["हवा नहीं है", "प्रकाश का परावर्तन नहीं हो रहा", "आंखें बंद हैं", "दीवारें काली हैं"],
        correctAnswer: "प्रकाश का परावर्तन नहीं हो रहा",
        explanation: "चीजों को देखने के लिए प्रकाश का उन पर टकराकर हमारी आँखों तक आना जरूरी है।"
      }
    },
    {
      id: "physics-int-3",
      title: "सरल मशीनें",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "मेहनत कम करने के तरीके।",
      content: `
### आसान काम
लिवर, पुली और ढलान सरल मशीनें हैं। ये हमें कम बल लगाकर भारी वजन उठाने में मदद करती हैं।
      `,
      quiz: {
        question: "कैंची (Scissors) किस प्रकार की सरल मशीन है?",
        options: ["पुली", "लिवर", "ढलान", "पहिया"],
        correctAnswer: "लिवर",
        explanation: "कैंची एक प्रकार का लिवर है जो काटने के लिए बल को बढ़ाता है।"
      }
    },
    {
      id: "hist-int-1",
      title: "औद्योगिक क्रांति",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "जब मशीनों ने दुनिया बदल दी।",
      content: `
### फैक्ट्रियों का जन्म
18वीं शताब्दी में हाथ से काम करने के बजाय मशीनों का उपयोग शुरू हुआ। स्टीम इंजन ने परिवहन और उत्पादन में क्रांति ला दी।
      `,
      quiz: {
        question: "औद्योगिक क्रांति में किस मशीन का सबसे बड़ा हाथ था?",
        options: ["कंप्यूटर", "स्टीम इंजन", "ट्रैक्टर", "हवाई जहाज"],
        correctAnswer: "स्टीम इंजन",
        explanation: "जेम्स वाट के स्टीम इंजन ने फैक्ट्रियों और ट्रेनों को संभव बनाया।"
      }
    },
    {
      id: "hist-int-2",
      title: "सिल्ಕ್ रोड (Silk Road)",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "चीन से यूरोप तक का प्राचीन व्यापार मार्ग।",
      content: `
### दुनिया को जोड़ने वाला रास्ता
सिल्क रोड केवल रेशम के लिए नहीं, बल्कि विचारों, धर्मों और तकनीक के आदान-प्रदान का भी माध्यम था।
      `,
      quiz: {
        question: "सिल्क रोड किस देश से शुरू हुआ था?",
        options: ["भारत", "चीन", "अमेरिका", "अरब"],
        correctAnswer: "चीन",
        explanation: "यह मुख्य रूप से चीनी रेशम के व्यापार के लिए प्रसिद्ध था।"
      }
    },
    {
      id: "hist-int-3",
      title: "लोकतंत्र का उदय",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "राजाओं के शासन से जनता के शासन तक।",
      content: `
### हमारा शासन
लोकतंत्र का मतलब है 'जनता का, जनता द्वारा और जनता के लिए शासन'। इसकी जड़ें प्राचीन ग्रीस (यूनान) में मिलती हैं। फ्रांसीसी क्रांति ने इसे पूरी दुनिया में फैलाया।
      `,
      quiz: {
        question: "लोकतंत्र की शुरुआत किस प्राचीन देश से मानी जाती है?",
        options: ["मिस्र", "ग्रीस (यूनान)", "चीन", "भारत"],
        correctAnswer: "ग्रीस (यूनान)",
        explanation: "एथेंस में सबसे पहले लोकतांत्रिक सिद्धांतों का प्रयोग हुआ था।"
      }
    },
    {
      id: "env-int-2",
      title: "पारिस्थितिकी तंत्र (Ecosystems)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "सीखें कि कैसे हर प्राणी एक दूसरे पर निर्भर है।",
      content: `
### प्रकृति का संतुलन
एक पारिस्थितिकी तंत्र एक ऐसा क्षेत्र है जहाँ पौधे, जानवर और अन्य जीव, मौसम और भूगोल के साथ मिलकर जीवन की एक श्रृंखला बनाते हैं।

**खाद्य श्रृंखला (Food Chain)**
सूरज -> पौधे -> शाकाहारी (जैसे हिरण) -> मांसाहारी (जैसे शेर)। अगर इस श्रृंखला का एक भी हिस्सा खत्म होता है, तो पूरा तंत्र बिगड़ जाता है।
      `,
      quiz: {
        question: "खाद्य श्रृंखला में ऊर्जा का मुख्य स्रोत क्या है?",
        options: ["पौधे", "सूरज", "मिट्टी", "पानी"],
        correctAnswer: "सूरज",
        explanation: "सभी ऊर्जा अंततः सूरज से ही आती है।"
      }
    },
    {
      id: "env-int-3",
      title: "अक्षय ऊर्जा (Renewable Energy)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "सूरज, हवा और पानी से बिजली बनाना।",
      content: `
### कभी न खत्म होने वाली ऊर्जा
कोयला और तेल सीमित हैं, लेकिन धूप और हवा हमेशा रहेंगी।

**प्रमुख स्रोत**
सौर ऊर्जा, पवन ऊर्जा और जल विद्युत (Hydropower)। ये पर्यावरण के लिए सुरक्षित हैं क्योंकि इनसे प्रदूषण नहीं होता।
      `,
      quiz: {
        question: "इनमें से कौन सा ऊर्जा का अक्षय (न खत्म होने वाला) स्रोत है?",
        options: ["कोयला", "पेट्रोल", "सौर ऊर्जा", "प्राकृतिक गैस"],
        correctAnswer: "सौर ऊर्जा",
        explanation: "सूर्य की ऊर्जा कभी खत्म नहीं होगी, इसलिए इसे अक्षय ऊर्जा कहते हैं।"
      }
    },
    {
      id: "math-adv",
      title: "कलन (Calculus) की शुरुआत",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Advanced",
      description: "परिवर्तन और गति को मापने का गणित।",
      content: `
### कलन (Calculus): बदलाव का गणित

कैलकुलस वह गणित है जो लगातार होने वाले बदलावों को मापता है।

**डिफरेंशिएशन (Differentiation)**
यह बताता है कि किसी खास पल में कितनी तेजी से बदलाव हो रहा है (जैसे कार की तत्काल गति)।

**इंटीग्रेशन (Integration)**
यह छोटे-छोटे हिस्सों को जोड़कर कुल मात्रा बताता है (जैसे वक्र के नीचे का क्षेत्रफल)।
      `,
      quiz: {
        question: "दूरी और समय के ग्राफ में कैलकुलस का क्या उपयोग है?",
        options: ["रंग भरने के लिए", "ढलान (गति) और क्षेत्र (दूरी) निकालने के लिए", "सिर्फ चित्र बनाने के लिए", "जोड़ने के लिए"],
        correctAnswer: "ढलान (गति) और क्षेत्र (दूरी) निकालने के लिए",
        explanation: "गणित और भौतिक दुनिया का संबंध।"
      }
    },
    {
      id: "env-adv-1",
      title: "महासागर अम्लीकरण (Ocean Acidification)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Advanced",
      description: "सीखें कि कैसे बढ़ता CO2 हमारे समुद्रों को बदल रहा है।",
      content: `
### समुद्र का बदलता रसायन
जब समुद्र के पानी में ज्यादा कार्बन डाइऑक्साइड (CO2) घुलती है, तो वह अधिक अम्लीय (Acidic) हो जाता है।

**प्रभाव**
यह मूंगा (Coral) और शंख वाले जीवों के लिए खतरनाक है क्योंकि उनके कैल्सियम कवच गलने लगते हैं। इससे समुद्री खाद्य श्रृंखला नष्ट हो सकती है।
      `,
      quiz: {
        question: "समुद्र का पानी अधिक अम्लीय क्यों हो रहा है?",
        options: ["नमक बढ़ने से", "ज्यादा CO2 सोखने से", "मछलियों की संख्या बढ़ने से", "बर्फ पिघलने से"],
        correctAnswer: "ज्यादा CO2 सोखने से",
        explanation: "CO2 पानी के साथ मिलकर कार्बोनिक एसिड बनाती है।"
      }
    },
    {
      id: "env-adv-2",
      title: "नाइट्रोजन चक्र (Nitrogen Cycle)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Advanced",
      description: "हवा से मिट्टी और पौधों तक नाइट्रोजन का सफर।",
      content: `
### जीवन के लिए जरूरी तत्व
हवा में 78% नाइट्रोजन है, लेकिन इसे पौधे सीधे नहीं ले सकते। बैक्टीरिया इसे 'फिक्स' करके मिट्टी में मिलाते हैं। यह चक्र कृषि और जीवन के लिए बहुत महत्वपूर्ण है।
      `,
      quiz: {
        question: "हवा की नाइट्रोजन को मिट्टी में बदलने का काम कौन करता है?",
        options: ["सूरज", "बारिश", "विशेष बैक्टीरिया", "इंसान"],
        correctAnswer: "विशेष बैक्टीरिया",
        explanation: "नाइट्रोजन फिक्सिंग बैक्टीरिया इसे पौधों के काम आने योग्य बनाते हैं।"
      }
    },
    {
      id: "env-adv-3",
      title: "जैव विविधता का संकट",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Advanced",
      description: "प्रजातियों का लुप्त होना और इसे रोकने के उपाय।",
      content: `
### विविधता ही जीवन है
जैव विविधता (Biodiversity) का मतलब है पृथ्वी पर जीवन की विविधता। इंसानी गतिविधियों के कारण प्रजातियां सामान्य से 1000 गुना तेजी से लुप्त हो रही हैं। हमें उनके आवासों को बचाना होगा।
      `,
      quiz: {
        question: "जैव विविधता क्यों महत्वपूर्ण है?",
        options: ["देखने में अच्छा लगता है", "प्रकृति को संतुलित रखने के लिए", "सिर्फ पर्यटन के लिए", "हवा गर्म करने के लिए"],
        correctAnswer: "प्रकृति को संतुलित रखने के लिए",
        explanation: "हर जीव का पारिस्थितिकी तंत्र में एक खास काम होता है।"
      }
    },
    {
      id: "bio-adv-2",
      title: "तंत्रिका विज्ञान: सिनैप्स",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "दिमाग की कोशिकाएं एक दूसरे को संदेश कैसे भेजती हैं?",
      content: `
### मस्तिष्क का नेटवर्क
हमारा दिमाग अरबों न्यूरॉन्स से बना है। 'सिनैप्स' वह जगह है जहाँ दो न्यूरॉन्स मिलते हैं और रसायनों (Neurotransmitters) के जरिए सूचना भेजते हैं।
      `,
      quiz: {
        question: "दो न्यूरॉन्स के बीच के संपर्क बिंदु को क्या कहते हैं?",
        options: ["नली", "सिनैप्स (Synapse)", "हड्डी", "खून"],
        correctAnswer: "सिनैप्स (Synapse)",
        explanation: "यहीं से विद्युत संकेत रासायनिक संकेतों में बदलकर अगली कोशिका तक पहुँचते हैं।"
      }
    },
    {
      id: "bio-adv-3",
      title: "प्रतिरक्षा विज्ञान और टीके",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "हमारा शरीर संक्रमणों को कैसे याद रखता है?",
      content: `
### शरीर की सेना
प्रतिरक्षा प्रणाली (Immune System) में 'मेमोरी सेल्स' होते हैं जो पुराने शत्रुओं को पहचान लेते हैं। वैक्सीन इसी सिद्धांत पर काम करती है कि शरीर को पहले ही एक नकली हमला दिखाकर असली हमले के लिए तैयार किया जाए।
      `,
      quiz: {
        question: "बीमारी के बाद शरीर में 'प्रतिरक्षा' (Immunity) कैसे पैदा होती है?",
        options: ["ज्यादा खाना खाने से", "मेमोरी सेल्स द्वारा रोगजनक को याद रखने से", "सिर्फ दवाइयों से", "सोने से"],
        correctAnswer: "मेमोरी सेल्स द्वारा रोगजनक को याद रखने से",
        explanation: "यही कारण है कि हमें कुछ बीमारियाँ जीवन में दोबारा नहीं होतीं।"
      }
    },
    {
      id: "math-adv-2",
      title: "रैखिक बीजगणित (Linear Algebra)",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Advanced",
      description: "मैट्रिक्स और वेक्टर का अध्ययन—जो आधुनिक कंप्यूटर की जान है।",
      content: `
### आलेखों और मैट्रिक्स का विज्ञान
लीनियर अलजेब्रा Vectors और Matrices का अध्ययन है। गूगल सर्च इंजन से लेकर 3D वीडियो गेम तक, सब इसी गणित पर आधारित हैं। यह बड़े डेटा को संभालने का मुख्य तरीका है।
      `,
      quiz: {
        question: "आजकल की AI (आर्टिफिशियल इंटेलिजेंस) किस गणित पर सबसे ज्यादा आधारित है?",
        options: ["साधारण जोड़-घटा", "रैखिक बीजगणित (Linear Algebra)", "ज्यामिति", "पहाड़े"],
        correctAnswer: "रैखिक बीजगणित (Linear Algebra)",
        explanation: "AI में डेटा को प्रोसेस करने के लिए मैट्रिक्स का भरपूर उपयोग होता है।"
      }
    },
    {
      id: "math-adv-3",
      title: "सांख्यिकी और डेटा का महत्व",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Advanced",
      description: "डेटा से सही निष्कर्ष निकालना और भविष्यवाणियाँ करना।",
      content: `
### नंबरों की कहानी
सांख्यिकी (Statistics) सूचनाओं को इकट्ठा करने और समझने का विज्ञान है। इसमें 'औसत' (Mean) और 'विचलन' (Standard Deviation) जैसे टूल्स का उपयोग होता है ताकि हम सच और इत्तेफाक के बीच का अंतर समझ सकें।
      `,
      quiz: {
        question: "किसी डेटा समूह में सबसे अधिक बार आने वाली संख्या को क्या कहते हैं?",
        options: ["माध्य (Mean)", "माध्यिका (Median)", "बहुलक (Mode)", "प्रसार"],
        correctAnswer: "बहुलक (Mode)",
        explanation: "मोड वह मान है जो सबसे ज्यादा आवृत्ति दिखाता है।"
      }
    },
    {
      id: "physics-adv-2",
      title: "क्वांटम मैकेनिक्स",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "परमाणुओं के स्तर पर पदार्थ का अजीब व्यवहार।",
      content: `
### सूक्ष्म जगत के नियम
क्वांटम भौतिकी में कण एक ही समय में कई जगहों पर हो सकते हैं (Superposition)। यह सिद्धांत हमारे कंप्यूटर चिप्स और लेजर के काम करने के लिए अनिवार्य है।
      `,
      quiz: {
        question: "क्वांटम वर्ल्ड में एक कण की स्थिति के बारे में क्या सच है?",
        options: ["वे हमेशा स्थिर रहते हैं", "वे एक ही समय में कई अवस्थाओं में हो सकते हैं", "वे इंसानों की तरह बात करते हैं", "वहाँ कोई नियम नहीं होता"],
        correctAnswer: "वे एक ही समय में कई अवस्थाओं में हो सकते हैं",
        explanation: "इसे सुपरपोजिशन कहते हैं।"
      }
    },
    {
      id: "physics-adv-3",
      title: "ऊष्मागतिकी (Thermodynamics)",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "ऊर्जा, ऊष्मा और एन्ट्रापी के नियम।",
      content: `
### ऊर्जा के कानून
**प्रथम नियम:** ऊर्जा न तो बनाई जा सकती है और न ही नष्ट की जा सकती है, बस बदली जा सकती है। **द्वितीय नियम:** ब्रह्मांड में अव्यवस्था (Entropy) हमेशा बढ़ती रहती है। इसी वजह से समय सिर्फ आगे की ओर चलता है।
      `,
      quiz: {
        question: "ऊष्मागतिकी का दूसरा नियम क्या बताता है?",
        options: ["ऊर्जा खत्म हो रही है", "ब्रह्मांड में अव्यवस्था (Entropy) बढ़ रही है", "सब कुछ ठंडा हो रहा है", "सूरज बड़ा हो रहा है"],
        correctAnswer: "ब्रह्मांड में अव्यवस्था (Entropy) बढ़ रही है",
        explanation: "एन्ट्रापी समय की दिशा तय करती है।"
      }
    },
    {
      id: "hist-adv-1",
      title: "विश्व युद्धों का प्रभाव",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Advanced",
      description: "प्रथम और द्वितीय विश्व युद्ध ने दुनिया को कैसे बदला।",
      content: `
### महाशक्ति का उदय
20वीं सदी के दो युद्धों ने पुरानी साम्राज्यों को खत्म किया और दो नई महाशक्तियों (USA और USSR) को जन्म दिया। इसके बाद संयुक्त राष्ट्र (UN) की स्थापना हुई ताकि भविष्य में ऐसे विनाश को रोका जा सके।
      `,
      quiz: {
        question: "दूसरे विश्व युद्ध के बाद शांति बनाए रखने के लिए कौन सा संगठन बना?",
        options: ["लीग ऑफ नेशंस", "संयुक्त राष्ट्र (United Nations)", "रेड क्रॉस", "नाटो (NATO)"],
        correctAnswer: "संयुक्त राष्ट्र (United Nations)",
        explanation: "1945 में शांति स्थापना के लिए UN का गठन हुआ।"
      }
    },
    {
      id: "hist-adv-2",
      title: "अंतरिक्ष की होड़ (Space Race)",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Advanced",
      description: "शीत युद्ध के दौरान चाँद पर पहुँचने की प्रतियोगिता।",
      content: `
### आसमान फतह करने का सपना
1950 और 60 के दशक में अमेरिका और सोवियत संघ के बीच अंतरिक्ष में जाने की होड़ मची थी। रूस ने पहला इंसान (यूरी गागरिन) भेजा, और अमेरिका ने पहली बार चाँद पर कदम रखा।
      `,
      quiz: {
        question: "चाँद पर कदम रखने वाला पहला इंसान कौन था?",
        options: ["नील आर्मस्ट्रांग", "यूरी गागरिन", "बज़ एल्ड्रिन", "राकेश शर्मा"],
        correctAnswer: "नील आर्मस्ट्रांग",
        explanation: "1969 में अपोलो 11 मिशन के जरिए वे चाँद पर पहुँचे।"
      }
    },
    {
      id: "hist-adv-3",
      title: "डिजिटल क्रांति",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Advanced",
      description: "कंप्यूटर और इंटरनेट का इतिहास।",
      content: `
### सूचना का युग
20वीं सदी के अंत में इंटरनेट के आने से दुनिया सिमट गई। इसने सूचना के प्रसार को इतना आसान बना दिया कि आज हर व्यक्ति के पास पूरी दुनिया की जानकारी उपलब्ध है।
      `,
      quiz: {
        question: "इंटरनेट के व्यापक प्रसार ने समाज पर क्या प्रभाव डाला?",
        options: ["जानकारी की कमी हो गई", "सूचना साझा करना बेहद आसान हो गया", "लोग पढ़ना भूल गए", "सब कुछ महंगा हो गया"],
        correctAnswer: "सूचना साझा करना बेहद आसान हो गया",
        explanation: "इंटरनेट ने वैश्विक संचार और शिक्षा में क्रांति ला दी।"
      }
    },
    {
      id: "bio-int-1",
      title: "रक्त परिसंचरण (Blood Circulation)",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "हमारा दिल पूरे शरीर में खून कैसे पंप करता है?",
      content: `
### शरीर का पंप
हृदय एक मांसपेशी है जो बिना रुके काम करती है। यह ऑक्सीजन युक्त रक्त को धमनियों (Arteries) के जरिए अंगों तक पहुँचाता है और नसों (Veins) के जरिए गंदा रक्त वापस लाता है।
      `,
      quiz: {
        question: "शरीर के सभी अंगों तक ऑक्सीजन कौन पहुँचाता है?",
        options: ["हवा", "हड्डियां", "रक्त (Blood)", "खाना"],
        correctAnswer: "रक्त (Blood)",
        explanation: "लाल रक्त कोशिकाएं ऑक्सीजन ले जाने का काम करती हैं।"
      }
    },
    {
      id: "bio-int-2",
      title: "कोशिका: जीवन की इकाई",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "सीखें कि हर जीवित प्राणी छोटी-छोटी कोशिकाओं से बना है।",
      content: `
### सूक्ष्म बिल्डिंग ब्लॉक्स
जैसे घर ईंटों से बनता है, वैसे ही हर जीव कोशिकाओं से बना है।

**अंग और कार्य**
कोशिका के बीच में एक **केंद्रक (Nucleus)** होता है जो कोशिका का 'दिमाग' है। पौधे की कोशिका में एक सख्त **कोशिका भित्ति (Cell Wall)** होती है जो उसे मजबूती देती है।
      `,
      quiz: {
        question: "कोशिका के नियंत्रण केंद्र (Controller) को क्या कहते हैं?",
        options: ["दीवार", "केंद्रक (Nucleus)", "पानी", "हवा"],
        correctAnswer: "केंद्रक (Nucleus)",
        explanation: "न्यूक्लियस कोशिका की सभी गतिविधियों को नियंत्रित करता है।"
      }
    },
    {
      id: "bio-int-3",
      title: "कीटाणु और स्वास्थ्य",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "बैक्टीरिया और वायरस हमें बीमार कैसे करते हैं?",
      content: `
### अदृश्य शत्रु
बीमारियाँ अक्सर सूक्ष्मजीवों के कारण होती हैं।

**1. बैक्टीरिया:** ये जीवित कोशिकाएं हैं। कुछ अच्छे होते हैं (जैसे दही में), कुछ बुरे। **2. वायरस:** ये बहुत छोटे होते हैं और शरीर के अंदर जाकर अपनी संख्या बढ़ाते हैं। वैक्सीन इनसे लड़ने में मदद करती है।
      `,
      quiz: {
        question: "वैक्सीन का मुख्य काम क्या है?",
        options: ["ऊर्जा देना", "शरीर को बीमारियों से लड़ने के लिए तैयार करना", "खाना पचाना", "नींद लाना"],
        correctAnswer: "शरीर को बीमारियों से लड़ने के लिए तैयार करना",
        explanation: "वैक्सीन हमारी प्रतिरक्षा प्रणाली (Immune System) को मजबूत करती है।"
      }
    },
    {
      id: "math-int-1",
      title: "बीजगणित (Algebra)",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "अज्ञात संख्याओं को खोजना (x और y)।",
      content: `
### पहेलियों का गणित
बीजगणित में हम अक्षरों (जैसे x) का उपयोग उन संख्याओं के लिए करते हैं जिन्हें हमें खोज़ना है।

**उदाहरण**
अगर "x + 5 = 10", तो x क्या है? यहाँ x का मान 5 है। यह विज्ञान और इंजीनियरिंग में बहुत काम आता है।
      `,
      quiz: {
        question: "यदि 2x = 10, तो x का मान क्या होगा?",
        options: ["2", "5", "8", "12"],
        correctAnswer: "5",
        explanation: "10 को 2 से भाग देने पर 5 आता है।"
      }
    },
    {
      id: "math-int-2",
      title: "प्रायिकता (Probability)",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "किसी घटना के होने की संभावना मापना।",
      content: `
### किस्मत का गणित
प्रायिकता हमें बताती है कि कोई चीज़ होने के कितने चांस हैं।

**सिक्का उछालना**
जब आप सिक्का उछालते हैं, तो 'हेड' आने की संभावना 1/2 या 50% होती है। इसे शून्य (असंभव) से एक (निश्चित) के बीच मापा जाता है।
      `,
      quiz: {
        question: "पासा (Die) फेंकने पर '6' आने की प्रायिकता क्या है?",
        options: ["1/2", "1/4", "1/6", "1/10"],
        correctAnswer: "1/6",
        explanation: "पासे में कुल 6 साइड होते हैं।"
      }
    },
    {
      id: "math-int-3",
      title: "अनुपात और समानुपात",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "दो मात्राओं की तुलना करना और उन्हें सही माप में मिलाना।",
      content: `
### सही मिश्रण
अनुपात (Ratio) हमें बताता है कि एक चीज़ दूसरी की तुलना में कितनी है।

**उदाहरण**
नींबू पानी बनाने के लिए 1 गिलास रस में 2 गिलास पानी चाहिए। अनुपात हुआ 1:2। अगर रस दुगुना करें, तो पानी भी दुगुना करना होगा। यह समानुपात है।
      `,
      quiz: {
        question: "अगर एक कार 2 घंटे में 100 किमी चलती है, तो उसी गति से 4 घंटे में कितनी चलेगी?",
        options: ["100 किमी", "150 किमी", "200 किमी", "400 किमी"],
        correctAnswer: "200 किमी",
        explanation: "समय दुगुना होने पर दूरी भी दुगुनी हो जाएगी।"
      }
    },
    {
      id: "physics-int-3",
      title: "सरल मशीनें",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "लीवर, पुली और पहिया काम को आसान कैसे बनाते हैं।",
      content: `
### काम आसान करने के तरीके
मशीनें ऊर्जा नहीं बनातीं, वे बल की दिशा बदलती हैं या उसे बढ़ाती हैं।

**पुली (Pulley):** कुएं से पानी निकालने के लिए रस्सी को पुली पर घुमाना आसान होता है क्योंकि हम नीचे की ओर खींचकर वजन ऊपर उठा सकते हैं।
      `,
      quiz: {
        question: "पुली का उपयोग करने से क्या फायदा होता है?",
        options: ["वजन कम हो जाता है", "बल लगाना आसान हो जाता है", "चीजें चमकने लगती हैं", "कुछ नहीं होता"],
        correctAnswer: "बल लगाना आसान हो जाता है",
        explanation: "पुली बल लगाने की दिशा को सुविधाजनक बनाती है।"
      }
    },
    {
      id: "hist-int-2",
      title: "रेशम मार्ग (Silk Road)",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "प्राचीन व्यापार मार्ग जो पूर्व और पश्चिम को जोड़ता था।",
      content: `
### दुनिया को जोड़ने वाला रास्ता
सिल्क रोड वह रास्ता था जिससे चीन का रेशम रोम तक पहुँचता था।

**विचारों का आदान-प्रदान**
मसालों और कपड़ों के साथ-साथ धर्म (बौद्ध धर्म) और तकनीक (कागज बनाना) भी इस रास्ते से एक देश से दूसरे देश पहुँचे।
      `,
      quiz: {
        question: "सिल्क रोड मुख्य रूप से किन दो जगहों को जोड़ता था?",
        options: ["अमेरिका और यूरोप", "चीन और रोम (मध्य सागर)", "भारत और श्रीलंका", "अफ्रीका और ऑस्ट्रेलिया"],
        correctAnswer: "चीन और रोम (मध्य सागर)",
        explanation: "यही वह मुख्य व्यापार मार्ग था जिसने प्राचीन दुनिया को जोड़ा।"
      }
    },
    {
      id: "hist-int-3",
      title: "औद्योगिक क्रांति",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "हाथ से काम करने की जगह मशीनों का आना।",
      content: `
### मशीनों का युग
1700 के अंत में इंग्लैंड से शुरू हुई इस क्रांति ने दुनिया बदल दी।

**भाप का इंजन**
जेम्स वाट के भाप इंजन ने रेलगाड़ियों और कारखानों को शक्ति दी। लोग गांवों से शहरों में नौकरी के लिए आने लगे, जिससे आधुनिक शहरों का जन्म हुआ।
      `,
      quiz: {
        question: "औद्योगिक क्रांति की शुरुआत किस आविष्कार से हुई?",
        options: ["इंटरनेट", "भाप का इंजन", "हवाई जहाज", "मोबाइल फोन"],
        correctAnswer: "भाप का इंजन",
        explanation: "भाप की शक्ति ने पहली बार बड़े पैमाने पर उत्पादन संभव बनाया।"
      }
    },
    {
      id: "3",
      title: "गुरुत्वाकर्षण (Gravity)",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "वह अदृश्य बल जो सेबों को नीचे गिराता है और ग्रहों को घुमाता है।",
      content: `
### गुरुत्वाकर्षण की ताकत

गुरुत्वाकर्षण वह बल है जो चीजों को अपनी ओर खींचता है। यह द्रव्यमान (Mass) और दूरी (Distance) पर निर्भर करता है।

**वजन बनाम द्रव्यमान**
द्रव्यमान वह है जिससे आप बने हैं। वजन वह खिंचाव है जो पृथ्वी आपके द्रव्यमान पर लगाती है। चाँद पर आपका वजन कम होगा क्योंकि चाँद का खिंचाव कम है।
      `,
      quiz: {
        question: "अगर चाँद पर एक हथौड़ा और पंख साथ गिराए जाएँ, तो क्या होगा?",
        options: ["हथौड़ा पहले गिरेगा", "पंख पहले गिरेगा", "दोनों एक साथ गिरेंगे", "वे कभी नहीं गिरेंगे"],
        correctAnswer: "दोनों एक साथ गिरेंगे",
        explanation: "वैक्यूम में गुरुत्वाकर्षण की समझ।"
      }
    },
    {
      id: "hist-1",
      title: "प्राचीन सभ्यताएं",
      subject: "इतिहास",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "नदियों के किनारे बसे मानवता के पहले शहरों की कहानी।",
      content: `
### सभ्यता की शुरुआत

आज से 5,000 साल पहले लोग नदियों के पास शहरों में बसने लगे। उपजाऊ मिट्टी के कारण खेती आसान थी।

**मिस्र (Egypt)**
नील नदी के किनारे मिस्र की सभ्यता फली-फूली। उन्होंने पिरामिड बनाए और चिकित्सा में तरक्की की।

**मेसोपोटामिया**
यहाँ पहिए और लेखन कला (Cuneiform) का आविष्कार हुआ।
      `,
      quiz: {
        question: "पहले के लोग बड़ी नदियों के किनारे ही क्यों बसते थे?",
        options: ["नहाने के लिए", "खेती, पानी और व्यापार की सुविधा के लिए", "मछली पकड़ने के लिए", "सिर्फ सुंदरता के लिए"],
        correctAnswer: "खेती, पानी और व्यापार की सुविधा के लिए",
        explanation: "भौगोलिक स्थिति का विकास पर प्रभाव।"
      }
    },
    {
      id: "physics-2",
      title: "पदार्थ की अवस्थाएं",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "ठोस, तरल और गैस के व्यवहार को समझें।",
      content: `
### ठोस, तरल और गैस

पदार्थ तीन मुख्य रूपों में होता है जो अणुओं की ऊर्जा पर निर्भर करते हैं।

**1. ठोस (Solid):** अणु मजबूती से बंधे होते हैं और हिल नहीं सकते।
**2. तरल (Liquid):** अणु थोड़ा बह सकते हैं, इसलिए वे बर्तन का आकार ले लेते हैं।
**3. गैस (Gas):** अणु बहुत तेज भागते हैं और पूरी जगह घेर लेते हैं।
      `,
      quiz: {
        question: "बर्फ के पिघलने पर अणुओं के साथ क्या होगा?",
        options: ["वे गायब हो जाएंगे", "उन्हें ऊर्जा मिलेगी और वे बहने लगेंगे", "वे और सख्त हो जाएंगे", "वे बड़े हो जाएंगे"],
        correctAnswer: "उन्हें ऊर्जा मिलेगी और वे बहने लगेंगे",
        explanation: "अवस्था परिवर्तन की वैज्ञानिक समझ।"
      }
    },
    {
      id: "bio-adv",
      title: "जेनेटिक्स और डीएनए",
      subject: "जीव विज्ञान",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "जीवन का ब्लूप्रिंट और हम अपने माता-पिता जैसे क्यों दिखते हैं।",
      content: `
### डीएनए (DNA): जीवन का सॉफ्टवेयर

डीएनए वह अणु है जिसमें हमारे शरीर के निर्माण के सभी निर्देश छिपे होते हैं। यह एक घुमावदार सीढ़ी की तरह दिखता है।

**माता-पिता से विरासत**
हमें अपना आधा डीएनए माता और आधा पिता से मिलता है। इसे विरासत (Inheritance) कहते हैं।

**उत्परिवर्तन (Mutation)**
कभी-कभी डीएनए में बदलाव हो जाता है, जिससे नई प्रजातियां विकसित हो सकती हैं।
      `,
      quiz: {
        question: "क्या डीएनए की वजह से ही भाई-बहन एक जैसे दिखते हैं?",
        options: ["हाँ, क्योंकि उन्हें माता-पिता से समान डीएनए मिलता है", "नहीं, यह सिर्फ संयोग है", "सिर्फ जुड़वा बच्चों के साथ ऐसा होता है", "नहीं, व्यवहार की वजह से"],
        correctAnswer: "हाँ, क्योंकि उन्हें माता-पिता से समान डीएनए मिलता है",
        explanation: "आनुवांशिकी की बुनियादी समझ।"
      }
    },
    {
      id: "phys-adv",
      title: "सापेक्षता का सिद्धांत",
      subject: "भौतिक विज्ञान",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "आइंस्टीन का महान आविष्कार जिसने समय और अंतरिक्ष को देखने का नजरिया बदल दिया।",
      content: `
### सापेक्षता (Relativity): समय और स्थान

अल्बर्ट आइंस्टीन ने बताया कि समय और अंतरिक्ष एक दूसरे से जुड़े हुए हैं।

**समय का धीमा होना**
जब कोई चीज प्रकाश की गति के पास पहुँचती है, तो उसके लिए समय धीमा हो जाता है। इसे 'टाइम डिलेशन' कहते हैं।

**गुरुत्वाकर्षण का नया रूप**
गुरुत्वाकर्षण एक खिंचाव नहीं है, बल्कि अंतरिक्ष की चादर में एक मोड़ है जो भारी चीजों (जैसे तारों) की वजह से आता है।
      `,
      quiz: {
        question: "अगर कोई अंतरिक्ष यात्री प्रकाश की गति से यात्रा करे, तो वापस आने पर वह अपनी आयु के बारे में क्या महसूस करेगा?",
        options: ["वह बूढ़ा हो जाएगा", "उसकी उम्र पृथ्वी के लोगों से कम बढ़ेगी", "समय स्थिर रहेगा", "उसकी उम्र ज्यादा हो जाएगी"],
        correctAnswer: "उसकी उम्र पृथ्वी के लोगों से कम बढ़ेगी",
        explanation: "समय के सापेक्ष होने की समझ।"
      }
    },
    {
      id: "math-adv",
      title: "कलन (Calculus) की शुरुआत",
      subject: "गणित",
      subjectId: "math",
      difficulty: "Advanced",
      description: "परिवर्तन और गति को मापने का गणित।",
      content: `
### कलन (Calculus): बदलाव का गणित

कैलकुलस वह गणित है जो लगातार होने वाले बदलावों को मापता है।

**डिफरेंशिएशन (Differentiation)**
यह बताता है कि किसी खास पल में कितनी तेजी से बदलाव हो रहा है (जैसे कार की तत्काल गति)।

**इंटीग्रेशन (Integration)**
यह छोटे-छोटे हिस्सों को जोड़कर कुल मात्रा बताता है (जैसे वक्र के नीचे का क्षेत्रफल)।
      `,
      quiz: {
        question: "दूरी और समय के ग्राफ में कैलकुलस का क्या उपयोग है?",
        options: ["रंग भरने के लिए", "ढलान (गति) और क्षेत्र (दूरी) निकालने के लिए", "सिर्फ चित्र बनाने के लिए", "जोड़ने के लिए"],
        correctAnswer: "ढलान (गति) और क्षेत्र (दूरी) निकालने के लिए",
        explanation: "गणित और भौतिक दुनिया का संबंध।"
      }
    }
  ],
  Kannada: [
    {
      id: "1",
      title: "ಜಲ ಚಕ್ರ",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Beginner",
      description: "ನಮ್ಮ ಭೂಮಿಯ ಮೇಲೆ ನೀರು ಹೇಗೆ ಚಲಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಬಾಷ್ಪೀಕರಣ ಮತ್ತು ಮಳೆಯ ಮೂಲಕ ತಿಳಿಯಿರಿ.",
      content: `
### ನೀರಿನ ಪ್ರಯಾಣ: ಜಲ ಚಕ್ರ

ನಮ್ಮ ಭೂಮಿಯ ಮೇಲಿನ ನೀರು ಒಂದೇ ಕಡೆ ಇರುವುದಿಲ್ಲ, ಅದು ಸತತವಾಗಿ ಚಲಿಸುತ್ತಿರುತ್ತದೆ. ಇದಕ್ಕೆ ಸೂರ್ಯನೇ ಕಾರಣ.

**1. ಬಾಷ್ಪೀಕರಣ (Evaporation)**
ಸೂರ್ಯನ ಶಾಖದಿಂದ ನದಿ, ಕೆರೆಗಳ ನೀರು ಆವಿಯಾಗಿ ಮೇಲೆ ಹೋಗುತ್ತದೆ.

**2. ಸಾಂದ್ರೀಕರಣ (Condensation)**
ಆವಿಯಾದ ನೀರು ಮೇಲೆ ಹೋಗಿ ತಂಪಾಗಿ ಮೋಡಗಳಾಗುತ್ತವೆ.

**3. ಮಳೆ (Precipitation)**
ಮೋಡಗಳು ಭಾರವಾದಾಗ ಅವು ಮಳೆಯ ರೂಪದಲ್ಲಿ ಮತ್ತೆ ಕೆಳಗೆ ಬೀಳುತ್ತವೆ.
      `,
      quiz: {
        question: "ಬಿಸಿಲಿನಲ್ಲಿ ಬಟ್ಟೆಗಳು ಒಣಗಲು ಕಾರಣವೇನು?",
        options: ["ಗಾಳಿಯು ನೀರನ್ನು ಕುಡಿಯುತ್ತದೆ", "ನೀರು ಆವಿಯಾಗಿ (ಬಾಷ್ಪೀಕರಣ) ಗಾಳಿಯಲ್ಲಿ ಸೇರುತ್ತದೆ", "ಬಟ್ಟೆ ನೀರನ್ನು ತಾನಾಗಿಯೇ ನುಂಗುತ್ತದೆ", "ನೀರು ಮಂಜುಗಡ್ಡೆಯಾಗುತ್ತದೆ"],
        correctAnswer: "ನೀರು ಆವಿಯಾಗಿ (ಬಾಷ್ಪೀಕರಣ) ಗಾಳಿಯಲ್ಲಿ ಸೇರುತ್ತದೆ",
        explanation: "ದೈನಂದಿನ ಜೀವನದಲ್ಲಿ ವಿಜ್ಞಾನದ ಅನ್ವಯ."
      }
    },
    {
        id: "2",
        title: "ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ",
        subject: "ಜೀವ ವಿಜ್ಞಾನ",
        subjectId: "biology",
        difficulty: "Beginner",
        description: "ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಆಹಾರ ತಯಾರಿಸುವ ರೀತಿ.",
        content: `
### ಸಸ್ಯಗಳ ರಹಸ್ಯ

ಸಸ್ಯಗಳು ತಮ್ಮ ಆಹಾರವನ್ನು ತಾವೇ ತಯಾರಿಸಿಕೊಳ್ಳುತ್ತವೆ. ಇದಕ್ಕೆ **ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ** ಎಂದು ಹೆಸರು.

**ಏನೇನು ಬೇಕು?**
*   **ಸೂರ್ಯನ ಬೆಳಕು:** ಶಕ್ತಿಗಾಗಿ.
*   **ನೀರು:** ಬೇರುಗಳ ಮೂಲಕ.
*   **ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್:** ಗಾಳಿಯಿಂದ.

**ಏನು ಸಿಗುತ್ತದೆ?**
ಸಸ್ಯಗಳು ಗ್ಲೂಕೋಸ್ ತಯಾರಿಸಿ ನಮಗೆ ಆಮ್ಲಜನಕವನ್ನು (Oxygen) ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ.
        `,
        quiz: {
          question: "ಗಿಡಗಳಿಗೆ ಸೂರ್ಯನ ಬೆಳಕು ಇಲ್ಲದಿದ್ದರೆ ಏನಾಗುತ್ತದೆ?",
          options: ["ಅವು ರಾತ್ರಿಯಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ", "ಅವು ಆಹಾರ ತಯಾರಿಸಲು ಸಾಧ್ಯವಾಗದೆ ಒಣಗಿ ಸಾಯುತ್ತವೆ", "ಅವುಗಳಿಗೆ ಏನೂ ಆಗುವುದಿಲ್ಲ", "ಅವು ಮಣ್ಣಿನಿಂದ ಶಕ್ತಿ ಪಡೆದುಕೊಳ್ಳುತ್ತವೆ"],
          correctAnswer: "ಅವು ಆಹಾರ ತಯಾರಿಸಲು ಸಾಧ್ಯವಾಗದೆ ಒಣಗಿ ಸಾಯುತ್ತವೆ",
          explanation: "ಆಹಾರ ಸರಪಳಿಯ ಆಧಾರದ ತಿಳುವಳಿಕೆ."
        }
    },
    {
        id: "math-1",
        title: "ಭಿನ್ನರಾಶಿಗಳ ಮಾಂತ್ರಿಕತೆ",
        subject: "ಗಣಿತ",
        subjectId: "math",
        difficulty: "Beginner",
        description: "ಭಾಗಗಳನ್ನು ಮಾಡುವುದು ಮತ್ತು ಹಂಚುವುದನ್ನು ಕಲಿಯಿರಿ.",
        content: `
### ಭಿನ್ನರಾಶಿ (Fractions)

ಒಂದು ಪೂರ್ಣ ವಸ್ತುವನ್ನು ಸಮಾನ ಭಾಗಗಳಾಗಿ ಮಾಡುವುದನ್ನು ಭಿನ್ನರಾಶಿ ಎನ್ನುತ್ತಾರೆ. ಉದಾಹರಣೆಗೆ, ಒಂದು ಕೇಕ್ ಅನ್ನು 2 ಭಾಗ ಮಾಡಿದರೆ, ಪ್ರತಿ ಭಾಗ **1/2** ಆಗುತ್ತದೆ.

**ಅಂಶ ಮತ್ತು ಛೇದ**
*   **ಅಂಶ (Numerator):** ಮೇಲೆ ಇರುವ ಸಂಖ್ಯೆ - ನಮಗೆ ಎಷ್ಟು ಸಿಕ್ಕಿದೆ ಎಂದು ಹೇಳುತ್ತದೆ.
*   **ಛೇದ (Denominator):** ಕೆಳಗೆ ಇರುವ ಸಂಖ್ಯೆ - ಒಟ್ಟು ಎಷ್ಟು ಭಾಗ ಮಾಡಲಾಗಿದೆ ಎಂದು ಹೇಳುತ್ತದೆ.
        `,
        quiz: {
          question: "ನೀವು ಒಂದು ಚಾಕೊಲೇಟ್ ಅನ್ನು 4 ಭಾಗ ಮಾಡಿ 1 ಭಾಗ ತಿಂದರೆ, ಎಷ್ಟು ಭಾಗ ತಿಂದಂತೆ?",
          options: ["1/2", "1/4", "3/4", "ಒಂದು ಪೂರ್ತಿ"],
          correctAnswer: "1/4",
          explanation: "ಪ್ರಾಥಮಿಕ ಗಣಿತದ ತಿಳುವಳಿಕೆ."
        }
    },
    {
      id: "env-beg-2",
      title: "ಮರುಬಳಕೆ (Recycling)",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Beginner",
      description: "ತ್ಯಾಜ್ಯವನ್ನು ಹೇಗೆ ಪ್ರತ್ಯೇಕಿಸಬೇಕು ಮತ್ತು ಅದು ಹೇಗೆ ಹೊಸ ರೂಪ ಪಡೆಯುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ.",
      content: `
### ಕಸದಿಂದ ರಸ: ಮರುಬಳಕೆ
ಬಳಸಿದ ವಸ್ತುಗಳನ್ನು ಮತ್ತೆ ಹೊಸ ವಸ್ತುಗಳನ್ನಾಗಿ ಮಾಡುವ ಪ್ರಕ್ರಿಯೆಯೇ ಮರುಬಳಕೆ.

**1. ಏಕೆ ಮರುಬಳಕೆ ಮಾಡಬೇಕು?**
ಇದು ಪರಿಸರದ ಮಾಲಿನ್ಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ ಮತ್ತು ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.

**2. ಪ್ರಮುಖ ವಸ್ತುಗಳು**
**ಕಾಗದ**, **ಪ್ಲಾಸ್ಟಿಕ್**, ಮತ್ತು **ಲೋಹಗಳನ್ನು** ಕರಗಿಸಿ ಹೊಸ ವಸ್ತುಗಳನ್ನು ತಯಾರಿಸಬಹುದು.
      `,
      quiz: {
        question: "ಮರಗಳನ್ನು ಉಳಿಸಲು ಯಾವ ವಸ್ತುವನ್ನು ಮರುಬಳಕೆ ಮಾಡುವುದು ಉತ್ತಮ?",
        options: ["ಪ್ಲಾಸ್ಟಿಕ್", "ಗಾಜು", "ಕಾಗದ", "ಕಬ್ಬಿಣ"],
        correctAnswer: "ಕಾಗದ",
        explanation: "ಕಾಗದವನ್ನು ಮರುಬಳಕೆ ಮಾಡುವುದರಿಂದ ಹೊಸ ಮರಗಳನ್ನು ಕತ್ತರಿಸುವುದು ತಪ್ಪುತ್ತದೆ."
      }
    },
    {
      id: "env-beg-3",
      title: "ಶುದ್ಧ ಗಾಳಿ",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Beginner",
      description: "ಗಾಳಿ ಹೇಗೆ ಕಲುಷಿತವಾಗುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ಹೇಗೆ ಕಾಪಾಡಬೇಕು?",
      content: `
### ಉಸಿರಾಟಕ್ಕೆ ತಾಜಾ ಗಾಳಿ
ವಾಹನಗಳ ಹೊಗೆ ಮತ್ತು ಕಾರ್ಖಾನೆಗಳ ಕಲ್ಮಶವು ಗಾಳಿಯನ್ನು ಹಾಳುಮಾಡುತ್ತಿದೆ.

**ಮರಗಳು ನಮ್ಮ ಉಸಿರು**
ಮರಗಳು ಗಾಳಿಯಲ್ಲಿರುವ ಕೆಟ್ಟ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಅನ್ನು ತೆಗೆದುಕೊಂಡು ನಮಗೆ ಬೇಕಾದ ಒಳ್ಳೆಯ ಆಮ್ಲಜನಕವನ್ನು ನೀಡುತ್ತವೆ.
      `,
      quiz: {
        question: "ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ಗಾಳಿಯನ್ನು ಶುದ್ಧವಾಗಿಡಲು ಏನು ಮಾಡಬೇಕು?",
        options: ["ಗಾಳಿಪಟ ಹಾರಿಸಬೇಕು", "ಹೆಚ್ಚು ಮರಗಳನ್ನು ಬೆಳೆಸಬೇಕು", "ಬೆಳಕು ಹಾಕಬೇಕು", "ನೀರು ಸುರಿಯಬೇಕು"],
        correctAnswer: "ಹೆಚ್ಚು ಮರಗಳನ್ನು ಬೆಳೆಸಬೇಕು",
        explanation: "ಗಿಡಮರಗಳು ಗಾಳಿಯನ್ನು ನೈಸರ್ಗಿಕವಾಗಿ ಶುದ್ಧೀಕರಿಸುತ್ತವೆ."
      }
    },
    {
      id: "bio-beg-2",
      title: "ಜೀರ್ಣಾಂಗ ವ್ಯೂಹ",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Beginner",
      description: "ನಾವು ತಿಂದ ಆಹಾರ ಹೇಗೆ ಶಕ್ತಿಯಾಗಿ ಬದಲಾಗುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ.",
      content: `
### ಆಹಾರದ ಪಯಣ
ನಮ್ಮ ದೇಹವು ಒಂದು ಯಂತ್ರವಿದ್ದಂತೆ. ಆಹಾರವು ಅದಕ್ಕೆ ಬೇಕಾದ ಇಂಧನ. ಜೀರ್ಣಕ್ರಿಯೆಯು ಆಹಾರವನ್ನು ದೇಹಕ್ಕೆ ಬೇಕಾದ ಶಕ್ತಿಯಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.

**ಬಾಯಿಯಿಂದ ಆರಂಭ**
ಆಹಾರವನ್ನು ಅಗಿಯುವಾಗಲೇ ಜೀರ್ಣಕ್ರಿಯೆ ಶುರುವಾಗುತ್ತದೆ. ನಂತರ ಅದು ಹೊಟ್ಟೆಗೆ ಹೋಗಿ ಅಲ್ಲಿನ ಆಮ್ಲಗಳ ಸಹಾಯದಿಂದ ಕರಗುತ್ತದೆ.
      `,
      quiz: {
        question: "ಜೀರ್ಣಕ್ರಿಯೆಯು ದೇಹದ ಯಾವ ಭಾಗದಿಂದ ಅರಂಭವಾಗುತ್ತದೆ?",
        options: ["ಹೊಟ್ಟೆ", "ಬಯಿ", "ಕಣ್ಣು", "ಕಾಲು"],
        correctAnswer: "ಬಯಿ",
        explanation: "ಆಹಾರವನ್ನು ಅಗಿಯುವಾಗಲೇ ಲಾಲಾರಸದೊಂದಿಗೆ ಜೀರ್ಣಕ್ರಿಯೆ ಆರಂಭವಾಗುತ್ತದೆ."
      }
    },
    {
      id: "bio-beg-3",
      title: "ಪ್ರಾಣಿ ಸಂಕುಲ",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Beginner",
      description: "ಸಸ್ತನಿಗಳು, ಪಕ್ಷಿಗಳು ಮತ್ತು ಸರೀಸೃಪಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ ತಿಳಿಯಿರಿ.",
      content: `
### ಪ್ರಾಣಿಗಳ ವರ್ಗೀಕರಣ
ಪ್ರಾಣಿಗಳನ್ನು ಅವುಗಳ ಗುಣಲಕ್ಷಣಗಳ ಆಧಾರದ ಮೇಲೆ ಗುಂಪು ಮಾಡಲಾಗುತ್ತದೆ.

**ಸಸ್ತನಿಗಳು:** ಮರಿ ಹಾಕಿ ಹಾಲುಣಿಸುವ ಪ್ರಾಣಿಗಳು (ಉದಾಹರಣೆಗೆ ಹಸು, ಮನುಷ್ಯ). **ಪಕ್ಷಿಗಳು:** ಹಾರಬಲ್ಲ ಮತ್ತು ಮೊಟ್ಟೆ ಇಡುವ ಪ್ರಾಣಿಗಳು. **ಸರೀಸೃಪಗಳು:** ಹಲ್ಲಿಯಂತೆ ನೆಲದ ಮೇಲೆ ಹರಿಯುವ ಪ್ರಾಣಿಗಳು.
      `,
      quiz: {
        question: "ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ಸಸ್ತನಿ ಪ್ರಾಣಿಯ ಲಕ್ಷಣವಾಗಿದೆ?",
        options: ["ಹಕ್ಕಿಯಂತೆ ಹಾರುವುದು", "ಮೊಟ್ಟೆ ಇಡುವುದು", "ಮರಿ ಹಾಕಿ ಹಾಲುಣಿಸುವುದು", "ನೀರಿನಲ್ಲಿ ಮಾತ್ರ ವಾಸಿಸುವುದು"],
        correctAnswer: "ಮರಿ ಹಾಕಿ ಹಾಲುಣಿಸುವುದು",
        explanation: "ಮರಿಗಳಿಗೆ ಜನ್ಮ ನೀಡಿ ಪೋಷಿಸುವುದು ಸಸ್ತನಿಗಳ ಮುಖ್ಯ ಲಕ್ಷಣ."
      }
    },
    {
      id: "math-beg-2",
      title: "ಜ್ಯಾಮಿತೀಯ ಆಕಾರಗಳು",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Beginner",
      description: "ವೃತ್ತ, ತ್ರಿಕೋನ ಮತ್ತು ಚೌಕಗಳನ್ನು ಗುರುತಿಸುವುದು.",
      content: `
### ಆಕಾರಗಳ ಲೋಕ
**ತ್ರಿಕೋನ:** ಮೂರು ಬದಿ ಮತ್ತು ಮೂರು ಮೂಲಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ. **ಚೌಕ:** ನಾಲ್ಕು ಸಮನಾದ ಬದಿಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ. **ವೃತ್ತ:** ಪೂರ್ತಿ ದುಂಡಾಗಿರುತ್ತದೆ.
      `,
      quiz: {
        question: "ತ್ರಿಕೋನಕ್ಕೆ ಎಷ್ಟು ಬದಿಗಳಿರುತ್ತವೆ?",
        options: ["2", "3", "4", "5"],
        correctAnswer: "3",
        explanation: "ತ್ರಿಕೋನ ಅಂದರೆ ಮೂರು ಕೋನ ಮತ್ತು ಮೂರು ಬದಿಗಳುಳ್ಳ ಆಕೃತಿ."
      }
    },
    {
      id: "math-beg-3",
      title: "ಸಮಯ ಮತ್ತು ಗಡಿಯಾರ",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Beginner",
      description: "ಗಡಿಯಾರ ನೋಡುವುದನ್ನು ಮತ್ತು ಕಾಲವನ್ನು ಅಳೆಯುವುದನ್ನು ಕಲಿಯಿರಿ.",
      content: `
### ಗಡಿಯಾರದ ಮುಳ್ಳುಗಳು
ಗಡಿಯಾರದಲ್ಲಿ ಚಿಕ್ಕ ಮುಳ್ಳು ಗಂಟೆಯನ್ನು ಮತ್ತು ದೊಡ್ಡ ಮುಳ್ಳು ನಿಮಿಷವನ್ನು ತೋರಿಸುತ್ತದೆ. ಒಂದು ಗಂಟೆಗೆ 60 ನಿಮಿಷಗಳಿರುತ್ತವೆ. ಒಂದು ದಿನಕ್ಕೆ 24 ಗಂಟೆಗಳು.
      `,
      quiz: {
        question: "ನಿಮಿಷದ ಮುಳ್ಳು '3'ರ ಮೇಲೆ ಇದ್ದರೆ ಎಷ್ಟು ನಿಮಿಷ ಎಂದರ್ಥ?",
        options: ["3 ನಿಮಿಷ", "15 ನಿಮಿಷ", "30 ನಿಮಿಷ", "45 ನಿಮಿಷ"],
        correctAnswer: "15 ನಿಮಿಷ",
        explanation: "ಪ್ರತಿ ಸಂಖ್ಯೆಯು 5 ನಿಮಿಷಗಳನ್ನು ಪ್ರತಿನಿಧಿಸುತ್ತದೆ (3 * 5 = 15)."
      }
    },
    {
      id: "physics-beg-1",
      title: "ಕಾಂತಶಕ್ತಿಯ ಮಹಿಮೆ",
      subject: "ಭೌತ ವಿಜ್ಞಾನ",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "ಕಾಂತವು (Magnet) ಕಬ್ಬಿಣವನ್ನು ಏಕೆ ಎಳೆಯುತ್ತದೆ?",
      content: `
### ಸೆಳೆಯುವ ಶಕ್ತಿ
ಕಾಂತದಲ್ಲಿ ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಎಂಬ ಎರಡು ದ್ರುವಗಳಿರುತ್ತವೆ. ವಿರುದ್ಧ ದ್ರುವಗಳು ಪರಸ್ಪರ ಎಳೆಯುತ್ತವೆ, ಆದರೆ ಸಮಾನ ದ್ರುವಗಳು ಪರಸ್ಪರ ದೂರ ತಳ್ಳುತ್ತವೆ.
      `,
      quiz: {
        question: "ಕಾಂತದ ಒಂದೇ ರೀತಿಯ ದ್ರುವಗಳನ್ನು (ಉದಾ: ಉತ್ತರ ಮತ್ತು ಉತ್ತರ) ಹತ್ತಿರ ತಂದರೆ ಏನಾಗುತ್ತದೆ?",
        options: ["ಅವು ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ", "ಅವು ಪರಸ್ಪರ ದೂರ ತಳ್ಳುತ್ತವೆ", "ಏನೂ ಆಗುವುದಿಲ್ಲ", "ಅವು ಒಡೆಯುತ್ತವೆ"],
        correctAnswer: "ಅವು ಪರಸ್ಪರ ದೂರ ತಳ್ಳುತ್ತವೆ",
        explanation: "ಸಮಾನ ದ್ರುವಗಳು ಯಾವಾಗಲೂ ವಿಕರ್ಷಿಸುತ್ತವೆ (Repel)."
      }
    },
    {
      id: "physics-beg-2",
      title: "ಬೆಳಕು ಮತ್ತು ಕಾಮನಬಿಲ್ಲು",
      subject: "ಭೌತ ವಿಜ್ಞಾನ",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "ಮಳೆಯಲ್ಲಿ ಕಾಮನಬಿಲ್ಲು ಹೇಗೆ ಮೂಡುತ್ತದೆ?",
      content: `
### ಬಣ್ಣಗಳ ಲೋಕ
ಸೂರ್ಯನ ಬಿಳಿ ಬೆಳಕಿನಲ್ಲಿ ಏಳು ಬಣ್ಣಗಳಿರುತ್ತವೆ. ಮಳೆ ಹನಿಗಳ ಮೂಲಕ ಬೆಳಕು ಹಾದುಹೋದಾಗ ಅದು ಏಳು ಬಣ್ಣಗಳಾಗಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ.
      `,
      quiz: {
        question: "ಕಾಮನಬಿಲ್ಲು (Rainbow) ನಲ್ಲಿ ಒಟ್ಟು ಎಷ್ಟು ಬಣ್ಣಗಳಿರುತ್ತವೆ?",
        options: ["5", "6", "7", "8"],
        correctAnswer: "7",
        explanation: "ಕಾಮನಬಿಲ್ಲಿನಲ್ಲಿ ಕೆಂಪು, ಹಳದಿ, ಹಸಿರು ಸೇರಿದಂತೆ ಏಳು ಬಣ್ಣಗಳಿರುತ್ತವೆ."
      }
    },
    {
      id: "physics-beg-3",
      title: "ಶಬ್ದದ ಅಲೆಗಳು",
      subject: "ಭೌತ ವಿಜ್ಞಾನ",
      subjectId: "physics",
      difficulty: "Beginner",
      description: "ಮಾತು ನಮ್ಮ ಕಿವಿಗೆ ಹೇಗೆ ಕೇಳಿಸುತ್ತದೆ?",
      content: `
### ಕಂಪನ ಮತ್ತು ಧ್ವನಿ
ಶಬ್ದವು ಕಂಪನಗಳ (Vibrations) ಮೂಲಕ ಉಂಟಾಗುತ್ತದೆ. ಶಬ್ದವು ಗಾಳಿ, ನೀರು ಅಥವಾ ಘನ ವಸ್ತುಗಳ ಮೂಲಕ ಚಲಿಸುತ್ತದೆ. ಬಾಹ್ಯಾಕಾಶದಲ್ಲಿ ಗಾಳಿ ಇಲ್ಲದ ಕಾರಣ ಅಲ್ಲಿ ಶಬ್ದ ಕೇಳಿಸುವುದಿಲ್ಲ.
      `,
      quiz: {
        question: "ಎಲ್ಲಿ ಶಬ್ದವು ಚಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ?",
        options: ["ನೀರಿನ ಒಳಗೆ", "ಗಾಳಿಯಲ್ಲಿ", "ಬಾಹ್ಯಾಕಾಶದಲ್ಲಿ (ಶೂನ್ಯ ಪ್ರದೇಶ)", "ಮನೆಯ ಒಳಗೆ"],
        correctAnswer: "ಬಾಹ್ಯಾಕಾಶದಲ್ಲಿ (ಶೂನ್ಯ ಪ್ರದೇಶ)",
        explanation: "ಶಬ್ದಕ್ಕೆ ಚಲಿಸಲು ಮಾಧ್ಯಮ ಅನಿವಾರ್ಯ."
      }
    },
    {
      id: "hist-beg-1",
      title: "ಮಹಾನ್ ಅನ್ವೇಷಕರು",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Beginner",
      description: "ಹಳೆಯ ಕಾಲದಲ್ಲಿ ಹೊಸ ದೇಶಗಳನ್ನು ಹೇಗೆ ಕಂಡುಹಿಡಿದರು?",
      content: `
### ದಿಕ್ಸೂಚಿಯ ಸಹಾಯ
ಹಳೆಯ ಕಾಲದಲ್ಲಿ ಹಡಗಿನಲ್ಲಿ ಪ್ರಯಾಣಿಸುವಾಗ ನಕ್ಷತ್ರಗಳ ಸಹಾಯದಿಂದ ದಿಕ್ಕನ್ನು ಗುರುತಿಸುತ್ತಿದ್ದರು. ವಾಸ್ಕೋ ಡ ಗಾಮ ಅಂತಹವರು ಈ ರೀತಿ ಹೊಸ ದಾರಿಗಳನ್ನು ಹುಡುಕಿದರು.
      `,
      quiz: {
        question: "ಹಳೆಯ ಕಾಲದ ನಾವಿಕರು ದಾರಿ ತಿಳಿಯಲು ಯಾವುದನ್ನು ಬಳಸುತ್ತಿದ್ದರು?",
        options: ["ಫೋನ್ ಮ್ಯಾಪ್", "ನಕ್ಷತ್ರಗಳ ಸ್ಥಾನ", "ಮಣ್ಣಿನ ವಾಸನೆ", "ತಮ್ಮ ನೆರಳು"],
        correctAnswer: "ನಕ್ಷತ್ರಗಳ ಸ್ಥಾನ",
        explanation: "ನಕ್ಷತ್ರಗಳ ಸ್ಥಾನವು ನಿಖರವಾದ ದಿಕ್ಕನ್ನು ತೋರಿಸುತ್ತಿತ್ತು."
      }
    },
    {
      id: "hist-beg-2",
      title: "ಬರವಣಿಗೆಯ ಉಗಮ",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Beginner",
      description: "ಚಿತ್ರದ ಮೂಲಕ ಕಥೆ ಹೇಳುವ ಬರವಣಿಗೆಯ ಹಂತ ತಿಳಿಯಿರಿ.",
      content: `
### ಅಕ್ಷರಗಳ ಕಥೆ
ಆರಂಭದಲ್ಲಿ ಜನರು ಅಕ್ಷರಗಳ ಬದಲಾಗಿ ಚಿತ್ರಗಳನ್ನು ಬಿಡಿಸುತ್ತಿದ್ದರು. ಈಜಿಪ್ಟ್ ನ ಜನರು ಈ ರೀತಿ 'ಹೈರೋಗ್ಲಿಫಿಕ್ಸ್' ಎಂಬ ಚಿತ್ರ ಬರವಣಿಗೆಯನ್ನು ಬಳಸುತ್ತಿದ್ದರು.
      `,
      quiz: {
        question: "ಚಿತ್ರಗಳ ಮೂಲಕ ಬರೆಯುವ ಪದ್ಧತಿ ಯಾವ ನಾಗರಿಕತೆಯಲ್ಲಿ ಫೇಮಸ್ ಆಗಿತ್ತು?",
        options: ["ಈಜಿಪ್ಟ್", "ಮೆಸೊಪಟ್ಯಾಮಿಯ", "ಗ್ರೀಸ್", "ರೋಮ್"],
        correctAnswer: "ಈಜಿಪ್ಟ್",
        explanation: "ಈಜಿಪ್ಟಿನವರ ಹೈರೋಗ್ಲಿಫಿಕ್ಸ್ ಜಗತ್ತಿನ ಹಳೆಯ ಬರವಣಿಗೆಯಲ್ಲೊಂದು."
      }
    },
    {
      id: "hist-beg-3",
      title: "ದೊಡ್ಡ ಗೋಡೆಗಳು",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Beginner",
      description: "ಚೀನಾದ ಮಹಾನ್ ಗೋಡೆಯನ್ನು ಏಕೆ ಕಟ್ಟಿದರು?",
      content: `
### ರಕ್ಷಣಾ ವ್ಯವಸ್ಥೆ
ಶತ್ರುಗಳ ಆಕ್ರಮಣದಿಂದ ರಕ್ಷಿಸಿಕೊಳ್ಳಲು ಜನರು ದೊಡ್ಡ ಗೋಡೆಗಳನ್ನು ಕಟ್ಟುತ್ತಿದ್ದರು. ಚೀನಾದ ಮಹಾನ್ ಗೋಡೆ ಕೂಡ ಇದೇ ಉದ್ದೇಶಕ್ಕೆ ಕಟ್ಟಲ್ಪಟ್ಟಿತು.
      `,
      quiz: {
        question: "ಚೀನಾ ಗೋಡೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?",
        options: ["ನಡೆದಾಡಲು ದಾರಿ", "ಶತ್ರುಗಳಿಂದ ರಕ್ಷಣೆ", "ಸುಂದರವಾಗಿ ಕಾಣಲು", "ಮಳೆಯಿಂದ ಬಚಾವಾಗಲು"],
        correctAnswer: "ಶತ್ರುಗಳಿಂದ ರಕ್ಷಣೆ",
        explanation: "ರಾಜ್ಯದ ಗಡಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಲು ಇದನ್ನು ಕಟ್ಟಲಾಯಿತು."
      }
    },

    {
        id: "3",
        title: "ಗುರುತ್ವಾಕರ್ಷಣೆ",
        subject: "ಭೌತ ವಿಜ್ಞಾನ",
        subjectId: "physics",
        difficulty: "Intermediate",
        description: "ಪ್ರತಿ ವಸ್ತುವನ್ನು ಭೂಮಿಯತ್ತ ಎಳೆಯುವ ಅದೃಶ್ಯ ಶಕ್ತಿಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
        content: `
### ಭೂಮಿಯ ಸೆಳೆತ

ಯಾವುದೇ ವಸ್ತುವನ್ನು ಆಕಾಶಕ್ಕೆ ಎಸೆದರೂ ಅದು ಕೆಳಗೆ ಬರುತ್ತದೆ. ಇದಕ್ಕೆ **ಗುರುತ್ವಾಕರ್ಷಣೆ** ಎಂದು ಹೆಸರು.

**ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ತೂಕ**
ನಮ್ಮ ದೇಹದಲ್ಲಿರುವ ಒಟ್ಟು ವಸ್ತುವಿನ ಪ್ರಮಾಣವೇ ದ್ರವ್ಯರಾಶಿ. ಭೂಮಿ ನಮ್ಮ ಮೇಲೆ ಹಾಕುವ ಸೆಳೆತವೇ ತೂಕ. ಚಂದ್ರನ ಮೇಲೆ ನಮ್ಮ ತೂಕ ಕಡಿಮೆ ಇರುತ್ತದೆ ಏಕೆಂದರೆ ಚಂದ್ರನ ಸೆಳೆತ ಕಡಿಮೆ.
        `,
        quiz: {
          question: "ಚಂದ್ರನ ಮೇಲೆ ನಮ್ಮ ತೂಕ ಏಕೆ ಕಡಿಮೆಯಾಗಿರುತ್ತದೆ?",
          options: ["ನಮಗೆ ಹಸಿವಾದಾಗ ತೂಕ ಇಳಿಯುತ್ತದೆ", "ಚಂದ್ರನ ಗುರುತ್ವಾಕರ್ಷಣೆಯ ಬಲ ಭೂಮಿಗಿಂತ ಕಡಿಮೆ", "ಚಂದ್ರನಲ್ಲಿ ಗಾಳಿ ಇಲ್ಲ", "ಯಾವುದೂ ಅಲ್ಲ"],
          correctAnswer: "ಚಂದ್ರನ ಗುರುತ್ವಾಕರ್ಷಣೆಯ ಬಲ ಭೂಮಿಗಿಂತ ಕಡಿಮೆ",
          explanation: "ಹೋಲಿಕೆಯ ತಿಳುವಳಿಕೆ."
        }
    },
    {
        id: "hist-1",
        title: "ಪ್ರಾಚೀನ ನಾಗರಿಕತೆಗಳು",
        subject: "ಇತಿಹಾಸ",
        subjectId: "history",
        difficulty: "Intermediate",
        description: "ಹಳೆಯ ಮಹಾನ್ ನಗರಗಳು ಹೇಗೆ ಹುಟ್ಟಿಕೊಂಡವು ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.",
        content: `
### ಹಳೆಯ ಕಾಲದ ನಗರಗಳು

ಸುಮಾರು 5,000 ವರ್ಷಗಳ ಹಿಂದೆ ನದಿಗಳ ದಡದಲ್ಲಿ ಜನರು ನಗರಗಳನ್ನು ಕಟ್ಟಿದರು.

**ಈಜಿಪ್ಟ್ ನಾಗರಿಕತೆ**
ನೈಲ್ ನದಿಯ ದಡದಲ್ಲಿ ಬೆಳೆದ ಇವರು ದೊಡ್ಡ ಪಿರಮಿಡ್‌ಗಳನ್ನು ಕಟ್ಟಿದರು ಮತ್ತು ವೈದ್ಯಕೀಯ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸಾಧನೆ ಮಾಡಿದರು.

**ಮೆಸೊಪಟ್ಯಾಮಿಯ**
ಇವರು ಚಕ್ರವನ್ನು ಕಂಡುಹಿಡಿದರು ಮತ್ತು ಬರವಣಿಗೆಯನ್ನು ಮೊದಲ ಬಾರಿಗೆ ಶುರು ಮಾಡಿದರು.
        `,
        quiz: {
          question: "ಪ್ರಾಚೀನ ಜನರು ನದಿಗಳ ಹತ್ತಿರವೇ ಏಕೆ ವಾಸಿಸುತ್ತಿದ್ದರು?",
          options: ["ಈಜಲು ಕಲಿಯಲು", "ನದಿಗಳಿಂದ ಕೃಷಿ, ನೀರು ಮತ್ತು ಸಾರಿಗೆ ಅನುಕೂಲವಿತ್ತು", "ನದಿಯ ಶಬ್ದ ಕೇಳಲು", "ಮೀನು ಸಾಕಲು"],
          correctAnswer: "ನದಿಗಳಿಂದ ಕೃಷಿ, ನೀರು ಮತ್ತು ಸಾರಿಗೆ ಅನುಕೂಲವಿತ್ತು",
          explanation: "ಐತಿಹಾಸಿಕ ಪ್ರಜ್ಞೆಯ ತಿಳುವಳಿಕೆ."
        }
    },
    {
        id: "physics-2",
        title: "ವಸ್ತುವಿನ ಸ್ಥಿತಿಗಳು",
        subject: "ಭೌತ ವಿಜ್ಞಾನ",
        subjectId: "physics",
        difficulty: "Intermediate",
        description: "ಘನ, ದ್ರವ ಮತ್ತು ಅನಿಲಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ.",
        content: `
### ಘನ, ದ್ರವ ಮತ್ತು ಅನಿಲ

ಲೋಕದಲ್ಲಿರುವ ವಸ್ತುಗಳು ಮೂರು ರೂಪದಲ್ಲಿರುತ್ತವೆ.

**1. ಘನ (Solid):** ಕಲ್ಲು, ಕಟ್ಟಿಗೆಯಂತೆ ಗಟ್ಟಿಯಾಗಿರುವವು.
**2. ದ್ರವ (Liquid):** ನೀರು, ಎಣ್ಣೆಯಂತೆ ಹರಿಯುವಂತವು.
**3. ಅನಿಲ (Gas):** ಗಾಳಿಯಂತೆ ಕಣ್ಣಿಗೆ ಕಾಣದೆ ಹರಡುವಂತವು.
        `,
        quiz: {
          question: "ನೀರನ್ನು ಕುದಿಸಿದಾಗ ಅದು ಏನಾಗುತ್ತದೆ?",
          options: ["ಮಂಜುಗಡ್ಡೆಯಾಗುತ್ತದೆ", "ಅನಿಲದ ರೂಪಕ್ಕೆ (ಆವಿ) ಬದಲಾಗುತ್ತದೆ", "ನೀರೇ ಆಗಿರುತ್ತದೆ", "ಕಣ್ಮರೆಯಾಗುತ್ತದೆ"],
          correctAnswer: "ಅನಿಲದ ರೂಪಕ್ಕೆ (ಆವಿ) ಬದಲಾಗುತ್ತದೆ",
          explanation: "ಸ್ಥಿತಿ ಬದಲಾವಣೆಯ ತಿಳುವಳಿಕೆ."
        }
    },
    {
        id: "bio-adv",
        title: "ಜೀನ್ ಮತ್ತು ಡಿಎನ್ಎ",
        subject: "ಜೀವ ವಿಜ್ಞಾನ",
        subjectId: "biology",
        difficulty: "Advanced",
        description: "ಜೀವಕೋಶದ ಒಳಗೆ ಅಡಗಿರುವ ಜೀವನದ ನಕ್ಷೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
        content: `
### ಡಿಎನ್ಎ (DNA): ಜೀವನದ ಎಂಜಿನ್

ಡಿಎನ್ಎ ಎಂಬುದು ನಮ್ಮ ದೇಹದ ಪ್ರತಿಯೊಂದು ಅಂಶವನ್ನು ನಿರ್ಧರಿಸುವ ಒಂದು ಅಣು. ಇದು ಒಂದು ಸುರುಳಿಯಾಕಾರದ ಏಣಿಯಂತೆ ಇರುತ್ತದೆ.

**ಅನುವಂಶೀಯತೆ**
ನಮ್ಮ ಕಣ್ಣಿನ ಬಣ್ಣ, ಎತ್ತರ ಇವೆಲ್ಲವೂ ತಂದೆ-ತಾಯಿಯಿಂದ ಬಂದ ಡಿಎನ್ಎ ಇಂದ ನಿರ್ಧಾರವಾಗುತ್ತದೆ.
        `,
        quiz: {
          question: "ಮಕ್ಕಳು ತಮ್ಮ ತಂದೆ-ತಾಯಿಯಂತೆ ಕಾಣಲು ಕಾರಣವೇನು?",
          options: ["ಜೊತೆಯಲ್ಲಿ ವಾಸಿಸುವುದರಿಂದ", "ಡಿಎನ್ಎ (DNA) ಲಕ್ಷಣಗಳು ವರ್ಗಾವಣೆಯಾಗುವುದರಿಂದ", "ಒಂದೇ ರೀತಿಯ ಆಹಾರ ತಿನ್ನುವುದರಿಂದ", "ಯಾವುದೂ ಅಲ್ಲ"],
          correctAnswer: "ಡಿಎನ್ಎ (DNA) ಲಕ್ಷಣಗಳು ವರ್ಗಾವಣೆಯಾಗುವುದರಿಂದ",
          explanation: "ಜೈವಿಕ ತತ್ವಗಳ ತಿಳುವಳಿಕೆ."
        }
    },
    {
        id: "phys-adv",
        title: "ಸಾಪೇಕ್ಷತಾ ಸಿದ್ಧಾಂತ",
        subject: "ಭೌತ ವಿಜ್ಞಾನ",
        subjectId: "physics",
        difficulty: "Advanced",
        description: "ಐನ್ ಸ್ಟೈನ್ ಅವರ ಕಾಲ ಮತ್ತು ಬಾಹ್ಯಾಕಾಶದ ಬಗ್ಗೆ ಕ್ರಾಂತಿಕಾರಿ ಮಾಹಿತಿ.",
        content: `
### ಸಾಪೇಕ್ಷತೆ (Relativity)

ಕಾಲ ಮತ್ತು ಬಾಹ್ಯಾಕಾಶ ಪರಸ್ಪರ ಸಂಬಂಧ ಹೊಂದಿವೆ ಎಂದು ಐನ್ ಸ್ಟೈನ್ ಹೇಳಿದರು.

**ಕಾಲ ವಿಕಸನ (Time Dilation)**
ಯಾವುದೇ ವಸ್ತುವು ಬೆಳಕಿನ ವೇಗದಲ್ಲಿ ಚಲಿಸಿದರೆ, ಅದಕ್ಕೆ ಕಾಲವು ನಿಧಾನವಾಗಿ ಸಾಗುತ್ತದೆ.

**ಬಾಹ್ಯಾಕಾಶದ ಬಾಗುವಿಕೆ**
ಗುರುತ್ವಾಕರ್ಷಣೆ ಎಂಬುದು ಕೇವಲ ಸೆಳೆತವಲ್ಲ, ಅದು ಬಾಹ್ಯಾಕಾಶದ ಹಾಳೆಯಲ್ಲಿ ಉಂಟಾದ ಒಂದು ಬಾಗುವಿಕೆ.
        `,
        quiz: {
          question: "ಬೆಳಕಿನ ವೇಗದಲ್ಲಿ ಪ್ರಯಾಣಿಸಿದರೆ ಏನಾಗುತ್ತದೆ?",
          options: ["ನಮಗೆ ಬೇಸರವಾಗುತ್ತದೆ", "ಸಮಯವು ನಮಗೆ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಸಾಗುತ್ತದೆ", "ಸಮಯ ವೇಗವಾಗುತ್ತದೆ", "ನಾವು ಮಾಯವಾಗುತ್ತೇವೆ"],
          correctAnswer: "ಸಮಯವು ನಮಗೆ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಸಾಗುತ್ತದೆ",
          explanation: "ಅತ್ಯಾಧುನಿಕ ಭೌತಶಾಸ್ತ್ರದ ಪರಿಕಲ್ಪನೆ."
        }
    },
    {
      id: "env-int-1",
      title: "ಹವಾಮಾನ ಬದಲಾವಣೆ",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "ಭೂಮಿಯು ಏಕೆ ಬಿಸಿಯಾಗುತ್ತಿದೆ ಮತ್ತು ಅದನ್ನು ತಡೆಯುವುದು ಹೇಗೆ?",
      content: `
### ಗ್ಲೋಬಲ್ ವಾರ್ಮಿಂಗ್
ಹಸಿರುಮನೆ ಅನಿಲಗಳ (Greenhouse gases) ಹೆಚ್ಚಳದಿಂದ ಭೂಮಿಯ ತಾಪಮಾನ ಏರುತ್ತಿದೆ. ಇದರಿಂದ ಮಂಜುಗಡ್ಡೆಗಳು ಕರಗಿ ಸಮುದ್ರ ಮಟ್ಟ ಏರುತ್ತಿದೆ.

**ಪರಿಹಾರಗಳು**
ನಾವು ಪರಿಸರ ಸ್ನೇಹಿ ಶಕ್ತಿಯನ್ನು ಬಳಸಿ ಮತ್ತು ಹೆಚ್ಚು ಕಾಡುಗಳನ್ನು ಬೆಳೆಸಿ ಹವಾಮಾನ ಬದಲಾವಣೆಯನ್ನು ನಿಯಂತ್ರಿಸಬಹುದು.
      `,
      quiz: {
        question: "ಹವಾಮಾನ ಬದಲಾವಣೆಗೆ ಮುಖ್ಯ ಕಾರಣವಾದ ಅನಿಲ ಯಾವುದು?",
        options: ["ಆಮ್ಲಜನಕ", "ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್", "ನೈಟ್ರೋಜನ್", "ಹೀಲಿಯಂ"],
        correctAnswer: "ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್",
        explanation: "CO2 ಅನಿಲವು ಸೂರ್ಯನ ಶಾಖವನ್ನು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವ ಮೂಲಕ ಭೂಮಿಯನ್ನು ಬಿಸಿ ಮಾಡುತ್ತದೆ."
      }
    },
    {
      id: "env-int-2",
      title: "ಪರಿಸರ ವ್ಯವಸ್ಥೆ (Ecosystem)",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "ಜೀವಿಗಳು ಪರಸ್ಪರ ಹೇಗೆ ಅವಲಂಬಿತವಾಗಿವೆ?",
      content: `
### ಪ್ರಕೃತಿಯ ಸಮತೋಲನ
ಒಂದು ಪರಿಸರ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಸಸ್ಯಗಳು, ಪ್ರಾಣಿಗಳು ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ಪರಸ್ಪರ ಮತ್ತು ಮಣ್ಣು, ನೀರು, ಗಾಳಿಯೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸುತ್ತವೆ.

**ಆಹಾರ ಸರಪಳಿ**
ಸೂರ್ಯ -> ಸಸ್ಯಗಳು -> ಜಿಂಕೆ -> ಹುಲಿ. ಈ ಸರಪಳಿಯ ಒಂದು ಭಾಗಕ್ಕೆ ತೊಂದರೆಯಾದರೂ ಇಡೀ ವ್ಯವಸ್ಥೆ ತೊಂದರೆಗೆ ಒಳಗಾಗುತ್ತದೆ.
      `,
      quiz: {
        question: "ಆಹಾರ ಸರಪಳಿಯಲ್ಲಿ ಶಕ್ತಿಯ ಮೂಲ ಯಾವುದು?",
        options: ["ಮಣ್ಣು", "ಸೂರ್ಯ", "ನೀರು", "ಗಾಳಿ"],
        correctAnswer: "ಸೂರ್ಯ",
        explanation: "ಸಸ್ಯಗಳು ಸೂರ್ಯನಿಂದ ಶಕ್ತಿ ಪಡೆದು ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ."
      }
    },
    {
      id: "env-int-3",
      title: "ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "ಸೂರ್ಯ, ಗಾಳಿ ಮತ್ತು ನೀರಿನಿಂದ ಶಕ್ತಿ ಪಡೆಯುವುದು ಹೇಗೆ?",
      content: `
### ಶುದ್ಧ ಇಂಧನ
ಒಮ್ಮೆ ಬಳಸಿ ಮುಗಿಯುವ ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಪೆಟ್ರೋಲಿಯಂಗೆ ಬದಲಾಗಿ, ಸದಾ ಲಭ್ಯವಿರುವ ಸೌರಶಕ್ತಿ ಮತ್ತು ಪವನಶಕ್ತಿಯನ್ನು ಬಳಸುವುದೇ ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ.

ಇದು ಪರಿಸರಕ್ಕೆ ಯಾವುದೇ ಹಾನಿ ಮಾಡುವುದಿಲ್ಲ ಮತ್ತು ಎಂದಿಗೂ ಮುಗಿಯುವುದಿಲ್ಲ.
      `,
      quiz: {
        question: "ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಮೂಲವಾಗಿದೆ?",
        options: ["ಕಲ್ಲಿದ್ದಲು", "ಪೆಟ್ರೋಲ್", "ಸೌರಶಕ್ತಿ (Solar)", "ಡೀಸೆಲ್"],
        correctAnswer: "ಸೌರಶಕ್ತಿ (Solar)",
        explanation: "ಸೂರ್ಯನ ಬೆಳಕು ಎಂದಿಗೂ ಬತ್ತದ ಶಕ್ತಿ ಮೂಲವಾಗಿದೆ."
      }
    },
    {
      id: "bio-int-1",
      title: "ಹೃದಯ ಮತ್ತು ರಕ್ತ ಪರಿಚಲನೆ",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "ದೇಹದ ಎಂಜಿನ್ ಹೃದಯ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?",
      content: `
### ಪಂಪ್ ಮಾಡುವ ಯಂತ್ರ
ಹೃದಯವು ಒಂದು ಸ್ನಾಯುವಿನ ಅಂಗವಾಗಿದ್ದು, ಇದು ರಕ್ತವನ್ನು ದೇಹದಾದ್ಯಂತ ಪಂಪ್ ಮಾಡುತ್ತದೆ. ಇದು ಆಮ್ಲಜನಕವನ್ನು ಎಲ್ಲ ಜೀವಕೋಶಗಳಿಗೆ ತಲುಪಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.
      `,
      quiz: {
        question: "ದೇಹದಾದ್ಯಂತ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುವ ಅಂಗ ಯಾವುದು?",
        options: ["ಶ್ವಾಸಕೋಶ", "ಹೃದಯ", "ಯಕೃತ್ತು", "ಕಣ್ಣು"],
        correctAnswer: "ಹೃದಯ",
        explanation: "ಹೃದಯವು ನಿರಂತರವಾಗಿ ಬಡಿಯುವ ಮೂಲಕ ರಕ್ತದ ಪ್ರವಾಹವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳುತ್ತದೆ."
      }
    },
    {
      id: "bio-int-2",
      title: "ಜೀವಕೋಶ: ಬದುಕಿನ ಇಟ್ಟಿಗೆ",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "ಜೀವಿಯ ಅತ್ಯಂತ ಚಿಕ್ಕ ಭಾಗವಾದ ಜೀವಕೋಶದ ಒಳನೋಟ.",
      content: `
### ಸಣ್ಣ ಜಗತ್ತು
ಎಲ್ಲ ಜೀವಿಗಳು ಜೀವಕೋಶಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿವೆ. ಜೀವಕೋಶದ ಒಳಗೆ 'ನ್ಯೂಕ್ಲಿಯಸ್' ಎಂಬ ನಿಯಂತ್ರಣ ಕೇಂದ್ರವಿರುತ್ತದೆ. ಮೈಟೋಕಾಂಡ್ರಿಯ ಎಂಬುದು ಶಕ್ತಿಯನ್ನು ನೀಡುವ ಪವರ್ ಹೌಸ್.
      `,
      quiz: {
        question: "ಜೀವಕೋಶದ 'ಪವರ್ ಹೌಸ್' ಎಂದು ಯಾವುದನ್ನು ಕರೆಯುತ್ತಾರೆ?",
        options: ["ನ್ಯೂಕ್ಲಿಯಸ್", "ಮೈಟೋಕಾಂಡ್ರಿಯ", "ಜೀವಕೋಶದ ಮೇಲೆ", "ನೀರು"],
        correctAnswer: "ಮೈಟೋಕಾಂಡ್ರಿಯ",
        explanation: "ಮೈಟೋಕಾಂಡ್ರಿಯವು ಜೀವಕೋಶದ ಕೆಲಸಕ್ಕೆ ಬೇಕಾದ ಶಕ್ತಿಯನ್ನು ತಯಾರಿಸುತ್ತದೆ."
      }
    },
    {
      id: "bio-int-3",
      title: "ರೋಗಾಣುಗಳು ಮತ್ತು ಆರೋಗ್ಯ",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Intermediate",
      description: "ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ವೈರಸ್ ಗಳಿಂದ ರಕ್ಷಿಸಿಕೊಳ್ಳುವುದು ಹೇಗೆ?",
      content: `
### ಅಗೋಚರ ವೈರಿಗಳು
ಕಣ್ಣಿಗೆ ಕಾಣದ ಸಣ್ಣ ಕ್ರಿಮಿಗಳು ನಮಗೆ ರೋಗ ತರುತ್ತವೆ. ನೈರ್ಮಲ್ಯ ಕಾಪಾಡುವುದು ಮತ್ತು ಲಸಿಕೆ (Vaccine) ಪಡೆಯುವುದು ರೋಗ ತಡೆಗಟ್ಟಲು ಮುಖ್ಯ ಮಾರ್ಗಗಳು.
      `,
      quiz: {
        question: "ರೋಗಗಳ ವಿರುದ್ಧ ಹೋರಾಡಲು ದೇಹವನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು ಯಾವುದು?",
        options: ["ಔಷಧಿ", "ಲಸಿಕೆ (Vaccine)", "ವಿಟಮಿನ್", "ನೀರು"],
        correctAnswer: "ಲಸಿಕೆ (Vaccine)",
        explanation: "ಲಸಿಕೆಯು ನಮ್ಮ ದೇಹದ ರೋಗನಿರೋಧಕ ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ."
      }
    },
    {
      id: "math-int-1",
      title: "ಬೀಜಗಣಿತದ ಮೂಲಗಳು (Algebra)",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "ಗೊತ್ತಿಲ್ಲದ ಸಂಖ್ಯೆಗಳನ್ನು ಹುಡುಕುವ ಗಣಿತ.",
      content: `
### x ಮತ್ತು y ಲೋಕ
ಗಣಿತದಲ್ಲಿ ಸಂಖ್ಯೆಗಳ ಬದಲು ಅಕ್ಷರಗಳನ್ನು ಬಳಸಿ ಲೆಕ್ಕ ಮಾಡುವುದೇ ಬೀಜಗಣಿತ. ಉದಾ: x + 2 = 10 ಆಗಿದ್ದರೆ, x ಎಂಬುದು 8 ಆಗಿರುತ್ತದೆ.
      `,
      quiz: {
        question: "2x = 12 ಆಗಿದ್ದರೆ, x ನ ಬೆಲೆ ಎಷ್ಟು?",
        options: ["2", "6", "10", "14"],
        correctAnswer: "6",
        explanation: "12 ಅನ್ನು 2 ರಿಂದ ಭಾಗಿಸಿದರೆ 6 ಸಿಗುತ್ತದೆ."
      }
    },
    {
      id: "math-int-2",
      title: "ಸಂಭವನೀಯತೆ (Probability)",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "ಒಂದು ಘಟನೆ ಸಂಭವಿಸುವ ಸಾಧ್ಯತೆಯನ್ನು ಅಳೆಯುವುದು.",
      content: `
### ಸಾಧ್ಯತೆಯ ಲೆಕ್ಕ
ನಾಣ್ಯವನ್ನು ಚಿಮ್ಮಿದಾಗ ಹೆಡ್ ಬೀಳುವ ಸಾಧ್ಯತೆ 1/2 ಅಥವಾ 50%. ಇದನ್ನು ಸೊನ್ನೆಯಿಂದ ಒಂದರ ನಡುವೆ ಅಳೆಯಲಾಗುತ್ತದೆ.
      `,
      quiz: {
        question: "ಆರು ಮುಖಗಳ ದಾಳವನ್ನು (Die) ಎಸೆದಾಗ 4 ಬೀಳುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು?",
        options: ["1/2", "1/4", "1/6", "1/3"],
        correctAnswer: "1/6",
        explanation: "ದಾಳದಲ್ಲಿ ಒಟ್ಟು ಆರು ಮುಖಗಳಿರುತ್ತವೆ."
      }
    },
    {
      id: "math-int-3",
      title: "ಅನುಪಾತ ಮತ್ತು ಸಮಾನಾನುಪಾತ",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Intermediate",
      description: "ಎರಡು ವಸ್ತುಗಳ ಪ್ರಮಾಣವನ್ನು ಹೋಲಿಕೆ ಮಾಡುವುದು.",
      content: `
### ಸರಿಯಾದ ಪ್ರಮಾಣ
ಉದಾಹರಣೆಗೆ ಒಂದು ಕಪ್ ಅಕ್ಕಿಗೆ ಎರಡು ಕಪ್ ನೀರು ಬೇಕು ಎಂದರೆ ಅನುಪಾತ 1:2. ಎರಡು ಕಪ್ ಅಕ್ಕಿಗೆ ನಾಲ್ಕು ಕಪ್ ನೀರು ಹಾಕಬೇಕು, ಇದು ಸಮಾನಾನುಪಾತ.
      `,
      quiz: {
        question: "ಒಬ್ಬ ಮನುಷ್ಯ 2 ದಿನಕ್ಕೆ 4 ಲೀಟರ್ ನೀರು ಕುಡಿದರೆ, 4 ದಿನಕ್ಕೆ ಎಷ್ಟು ಬೇಕು?",
        options: ["4 ಲೀಟರ್", "6 ಲೀಟರ್", "8 ಲೀಟರ್", "10 ಲೀಟರ್"],
        correctAnswer: "8 ಲೀಟರ್",
        explanation: "ದಿನಗಳು ದುಪ್ಪಟ್ಟಾಗುವುದರಿಂದ ನೀರಿನ ಪ್ರಮಾಣವೂ ದುಪ್ಪಟ್ಟಾಗುತ್ತದೆ."
      }
    },
    {
      id: "physics-int-3",
      title: "ಸರಳ ಯಂತ್ರಗಳು",
      subject: "ಭೌತ ವಿಜ್ಞಾನ",
      subjectId: "physics",
      difficulty: "Intermediate",
      description: "ಕಡಿಮೆ ಶಕ್ತಿಯಲ್ಲಿ ಹೆಚ್ಚು ಕೆಲಸ ಮಾಡುವುದು ಹೇಗೆ?",
      content: `
### ಸುಲಭ ಕೆಲಸ
ನಮ್ಮ ಶ್ರಮವನ್ನು ಕಡಿಮೆ ಮಾಡುವ ಸಾಧನಗಳೇ ಸರಳ ಯಂತ್ರಗಳು. ಉದಾ: ಹಗ್ಗ ಮತ್ತು ರಾಟೆ (Pulley), ಸನ್ನೆಗೋಲು (Lever). ಇವು ಕಿಲೋಗಟ್ಟಲೆ ಭಾರವನ್ನು ಸುಲಭವಾಗಿ ಎತ್ತಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.
      `,
      quiz: {
        question: "ಬಾಲಿ (Pulley) ಯನ್ನು ಹೆಚ್ಚಾಗಿ ಎಲ್ಲಿ ಬಳಸುತ್ತಾರೆ?",
        options: ["ಕುಡಿಯಲು", "ಬಾಳೆಹಣ್ಣು ತಿನ್ನಲು", "ಬಾವಿಯಿಂದ ನೀರು ಎತ್ತಲು", "ಓಡಲು"],
        correctAnswer: "ಬಾವಿಯಿಂದ ನೀರು ಎತ್ತಲು",
        explanation: "ರಾಟೆಯು ಭಾರವನ್ನು ಎತ್ತಲು ಶ್ರಮವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ."
      }
    },
    {
      id: "hist-int-2",
      title: "ರೇಷ್ಮೆ ಹಾದಿ (Silk Road)",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "ಪೂರ್ವ ಮತ್ತು ಪಶ್ಚಿಮವನ್ನು ಜೋಡಿಸಿದ ವ್ಯಾಪಾರ ಮಾರ್ಗದ ಕಥೆ.",
      content: `
### ಲೋಕ ವ್ಯಾಪಾರ
ರೇಷ್ಮೆ ಹಾದಿಯು ಚೀನಾದಿಂದ ರೋಮ್ ವರೆಗೆ ಹಬ್ಬಿತ್ತು. ಬರೀ ರೇಷ್ಮೆ ಮಾತ್ರವಲ್ಲದೆ, ಕಾಗದ ಮತ್ತು ಮದ್ದುಗುಂಡು ಕೂಡ ಈ ದಾರಿಯ ಮೂಲಕ ಜಗತ್ತಿಗೆ ಪರಿಚಯವಾಯಿತು.
      `,
      quiz: {
        question: "ರೇಷ್ಮೆ ಹಾದಿಯು ಯಾವ ದೇಶದಿಂದ ಆರಂಭವಾಯಿತು?",
        options: ["ಭಾರತ", "ಅಮೆರಿಕ", "ಚೀನಾ", "ಇಂಗ್ಲೆಂಡ್"],
        correctAnswer: "ಚೀನಾ",
        explanation: "ಚೀನಾದ ರೇಷ್ಮೆಗಾಗಿ ಈ ವ್ಯಾಪಾರ ಮಾರ್ಗವು ಪ್ರಸಿದ್ಧವಾಗಿತ್ತು."
      }
    },
    {
      id: "hist-int-3",
      title: "ಕೈಗಾರಿಕಾ ಕ್ರಾಂತಿ",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Intermediate",
      description: "ಮನುಷ್ಯ ಕೈಯಿಂದ ಮಾಡ್ತಿದ್ದ ಕೆಲಸ ಯಂತ್ರಗಳ ಪಾಲಾದ ಹಂತ.",
      content: `
### ಯಂತ್ರಗಳ ಯುಗ
18ನೇ ಶತಮಾನದಲ್ಲಿ ಇಂಗ್ಲೆಂಡ್ ನಲ್ಲಿ ಶುರುವಾದ ಈ ಕ್ರಾಂತಿಯು ಹಬೆ ಇಂಜಿನ್ (Steam Engine) ನ ಮೂಲಕ ರೈಲು ಮತ್ತು ದೊಡ್ಡ ಕಾರ್ಖಾನೆಗಳಿಗೆ ಜೀವ ನೀಡಿತು. ಇದು ಮನುಷ್ಯನ ಜೀವನಶೈಲಿಯನ್ನೇ ಬದಲಿಸಿತು.
      `,
      quiz: {
        question: "ಹಬೆ ಇಂಜಿನ್ ಕಂಡುಹಿಡಿದವರು ಯಾರು?",
        options: ["ಜೇಮ್ಸ್ ವ್ಯಾಟ್", "ನ್ಯೂಟನ್", "ಐನ್ ಸ್ಟೈನ್", "ಎಡಿಸನ್"],
        correctAnswer: "ಜೇಮ್ಸ್ ವ್ಯಾಟ್",
        explanation: "ಜೇಮ್ಸ್ ವ್ಯಾಟ್ ಅವರ ಹಬೆ ಇಂಜಿನ್ ಕೈಗಾರಿಕಾ ಕ್ರಾಂತಿಯ ಪ್ರಮುಖ ಮೈಲಿಗಲ್ಲು."
      }
    },
    {
      id: "env-adv-1",
      title: "ಮಹಾಸಾಗರದ ಆಮ್ಲೀಕರಣ",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Advanced",
      description: "ಹೆಚ್ಚುತ್ತಿರುವ CO2 ನಮ್ಮ ಸಮುದ್ರಗಳನ್ನು ಹೇಗೆ ಅಮೂಲಾಗ್ರವಾಗಿ ಬದಲಿಸುತ್ತಿದೆ?",
      content: `
### ಸದ್ದಿಲ್ಲದ ಅಪಾಯ
ಸಮುದ್ರದ ನೀರು ಹವೆಯಿಂದ ಹೆಚ್ಚು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಅನ್ನು ಹೀರಿಕೊಂಡಾಗ, ನೀರಿನ ಪಿಎಚ್ (pH) ಮಟ್ಟ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಇದು ಹವಳದ ದಿಬ್ಬಗಳು (Coral Reefs) ಮತ್ತು ಶಂಖದಂತಹ ಜೀವಿಗಳಿಗೆ ಮಾರಕವಾಗಿದೆ.
      `,
      quiz: {
        question: "ಸಮುದ್ರದ ನೀರು ಹೆಚ್ಚು ಆಮ್ಲೀಯವಾಗಲು ಕಾರಣವೇನು?",
        options: ["ಉಪ್ಪು ಹೆಚ್ಚಾಗುವುದು", "ಅತಿಯಾದ ಮೀನುಗಾರಿಕೆ", "CO2 ಹೀರಿಕೊಳ್ಳುವಿಕೆ", "ಬಿಸಿಲು"],
        correctAnswer: "CO2 ಹೀರಿಕೊಳ್ಳುವಿಕೆ",
        explanation: "ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ನೀರಿನೊಂದಿಗೆ ವರ್ತಿಸಿದಾಗ ಕಾರ್ಬೊನಿಕ್ ಆಮ್ಲ ಉಂಟಾಗುತ್ತದೆ."
      }
    },
    {
      id: "env-adv-2",
      title: "ನೈಟ್ರೋಜನ್ ಚಕ್ರ",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Advanced",
      description: "ಸಸ್ಯಗಳ ಬೆಳವಣಿಗೆಗೆ ನೈಟ್ರೋಜನ್ ಹೇಗೆ ಲಭ್ಯವಾಗುತ್ತದೆ?",
      content: `
### ಉಸಿರಾಡುವ ಗಾಳಿಯಿಂದ ಮಣ್ಣಿನವರೆಗೆ
ಗಾಳಿಯಲ್ಲಿ 78% ನೈಟ್ರೋಜನ್ ಇದ್ದರೂ ಸಸ್ಯಗಳು ಅದನ್ನು ನೇರವಾಗಿ ಪಡೆಯಲಾರವು. ಮಣ್ಣಿನಲ್ಲಿರುವ ವಿಶಿಷ್ಟ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ಗಾಳಿಯ ನೈಟ್ರೋಜನ್ ಅನ್ನು ಸ್ಥಿರೀಕರಿಸಿ (Fixation) ಸಸ್ಯಗಳಿಗೆ ನೀಡುತ್ತವೆ.
      `,
      quiz: {
        question: "ಗಾಳಿಯ ನೈಟ್ರೋಜನ್ ಅನ್ನು ಮಣ್ಣಿಗೆ ಸೇರಿಸುವವರು ಯಾರು?",
        options: ["ಪ್ರಾಣಿಗಳು", "ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು", "ಮಳೆ", "ಮನುಷ್ಯರು"],
        correctAnswer: "ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು",
        explanation: "ನೈಟ್ರೋಜನ್ ಫಿಕ್ಸಿಂಗ್ ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳು ಈ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸುತ್ತವೆ."
      }
    },
    {
      id: "env-adv-3",
      title: "ಜೈವಿಕ ವೈವಿಧ್ಯತೆಯ ಸಂರಕ್ಷಣೆ",
      subject: "ಪರಿಸರ",
      subjectId: "env",
      difficulty: "Advanced",
      description: "ಅಳಿವಿನ ಅಂಚಿನಲ್ಲಿರುವ ಜೀವಿಗಳನ್ನು ಉಳಿಸುವುದು ಏಕೆ ಮುಖ್ಯ?",
      content: `
### ಪ್ರಕೃತಿಯ ಕೊಂಡಿ
ಪ್ರತಿಯೊಂದು ಜೀವಿಯೂ ಪ್ರಕೃತಿಯಲ್ಲಿ ಒಂದು ಪಾತ್ರವನ್ನು ಹೊಂದಿದೆ. ಒಂದು ಪ್ರಳಯದ ಹಂತದಲ್ಲಿ ಜೀವವೈವಿಧ್ಯತೆಯನ್ನು ಕಳೆದುಕೊಂಡರೆ, ಮನುಷ್ಯನ ಬದುಕು ಕೂಡ ಕಷ್ಟವಾಗುತ್ತದೆ. ವಾಸಸ್ಥಳದ ನಾಶ ಮತ್ತು ಬೇಟೆಯಾಡುವುದನ್ನು ತಡೆಯುವುದು ಇಂದಿನ ಅಗತ್ಯ.
      `,
      quiz: {
        question: "ಜೈವಿಕ ವೈವಿಧ್ಯತೆ (Biodiversity) ಯನ್ನು ಕಾಪಾಡುವುದು ಏಕೆ ಅವಶ್ಯಕ?",
        options: ["ನೋಡಲು ಚೆನ್ನಾಗಿರುತ್ತದೆ", "ಪ್ರಕೃತಿಯ ಸಮತೋಲನಕ್ಕಾಗಿ", "ಪ್ರಾಣಿಗಳು ನಮಗೆ ಹೆದರುತ್ತವೆ", "ಏನೂ ವ್ಯತ್ಯಾಸವಾಗಲ್ಲ"],
        correctAnswer: "ಪ್ರಕೃತಿಯ ಸಮತೋಲನಕ್ಕಾಗಿ",
        explanation: "ಎಲ್ಲ ಜೀವಿಗಳು ಇದ್ದರೆ ಮಾತ್ರ ಪ್ರಕೃತಿಯ ಸಮತೋಲನ ಕಾಪಾಡಲು ಸಾಧ್ಯ."
      }
    },
    {
      id: "bio-adv-2",
      title: "ನರವಿಜ್ಞಾನ: ಸಂವೇದನೆ ಮತ್ತು ಸಂದೇಶ",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "ನಮ್ಮ ಮೆದುಳು ಹೇಗೆ ವಿಚಾರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ?",
      content: `
### ನ್ಯೂರಾನ್ ಗಳ ನೆಟ್ವರ್ಕ್
ನಮ್ಮ ಮೆದುಳು ಶತಕೋಟಿ ನ್ಯೂರಾನ್ ಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ. 'ಸಿನಾಪ್ಸ್' ಎಂಬ ಕಿರಿದಾದ ಜಾಗದ ಮೂಲಕ ರಾಸಾಯನಿಕ ಸಂಕೇತಗಳನ್ನು (Neurotransmitters) ಬಳಸಿ ಮೆದುಳು ದೇಹಕ್ಕೆ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತದೆ.
      `,
      quiz: {
        question: "ನರಕೋಶಗಳ ನಡುವಿನ ಸಂದೇಶವಾಹಕಗಳನ್ನು ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?",
        options: ["ರಕ್ತ", "ನ್ಯೂರೋ ಟ್ರಾನ್ಸ್ ಮಿಟರ್", "ಸ್ನಾಯು", "ಹಾರ್ಮೋನ್"],
        correctAnswer: "ನ್ಯೂರೋ ಟ್ರಾನ್ಸ್ ಮಿಟರ್",
        explanation: "ಇವು ರಾಸಾಯನಿಕ ಸಂಕೇತಗಳ ಮೂಲಕ ನರಕೋಶಗಳ ನಡುವೆ ಸಂಪರ್ಕ ಕಲ್ಪಿಸುತ್ತವೆ."
      }
    },
    {
      id: "bio-adv-3",
      title: "ರೋಗನಿರೋಧಕ ಶಾಸ್ತ್ರ",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "ನಮ್ಮ ದೇಹವು ರೋಗಗಳ ವಿರುದ್ಧ ಹೇಗೆ ಹೋರಾಡುತ್ತದೆ?",
      content: `
### ರಕ್ಷಣಾ ವ್ಯವಸ್ಥೆ
ನಮ್ಮ ದೇಹದ ಬಿಳಿ ರಕ್ತ ಕಣಗಳು ರೋಗಾಣುಗಳ ವಿರುದ್ಧ ಸೈನ್ಯದಂತೆ ಹೋರಾಡುತ್ತವೆ. ಮೆಮೊರಿ ಜೀವಕೋಶಗಳು ಒಮ್ಮೆ ಬಂದ ರೋಗವನ್ನು ನೆನಪಿಟ್ಟುಕೊಂಡು ಮುಂದೆ ಅದು ಬರದಂತೆ ತಡೆಯುತ್ತವೆ.
      `,
      quiz: {
        question: "ದೇಹದ 'ಮೆಮೊರಿ ಜೀವಕೋಶಗಳು' ಯಾವ ಕೆಲಸ ಮಾಡುತ್ತವೆ?",
        options: ["ಊಟ ನೆನಪಿಡುತ್ತವೆ", "ರೋಗಾಣುಗಳನ್ನು ಗುರುತಿಸಿ ನೆನಪಿಡುತ್ತವೆ", "ಬಣ್ಣ ಗುರುತಿಸುತ್ತವೆ", "ಹೆಚ್ಚು ಓದಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ"],
        correctAnswer: "ರೋಗಾಣುಗಳನ್ನು ಗುರುತಿಸಿ ನೆನಪಿಡುತ್ತವೆ",
        explanation: "ಇವುಗಳ ಕಾರಣದಿಂದ ನಮಗೆ ಕೆಲವು ರೋಗಗಳು ಎರಡನೇ ಬಾರಿ ಬರುವುದಿಲ್ಲ."
      }
    },
    {
      id: "math-adv-2",
      title: "ರೇಖೀಯ ಬೀಜಗಣಿತ (Linear Algebra)",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Advanced",
      description: "ಮ್ಯಾಟ್ರಿಕ್ಸ್ ಮತ್ತು ವೆಕ್ಟರ್ ಗಳ ಬಳಕೆ ತಿಳಿಯಿರಿ.",
      content: `
### ಕಂಪ್ಯೂಟರ್ ನ ಹಿಂದಿನ ಗಣಿತ
ನಮ್ಮ ಇಂದಿನ 3D ಗೇಮ್ ಗಳು ಮತ್ತು ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ (AI) ಯ ಹಿಂದೆ ಲೀನಿಯರ್ ಆಲ್ಜಿಬ್ರಾ ಇದೆ. ಮ್ಯಾಟ್ರಿಕ್ಸ್ ಲೆಕ್ಕಾಚಾರಗಳು ದೊಡ್ಡ ಡೇಟಾವನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.
      `,
      quiz: {
        question: "ಆಧುನಿಕ ಎಐ (AI) ತಂತ್ರಜ್ಞಾನದಲ್ಲಿ ಯಾವ ರೀತಿಯ ಗಣಿತ ಹೆಚ್ಚು ಬಳಕೆಯಾಗುತ್ತದೆ?",
        options: ["ಸಾಮಾನ್ಯ ಕೂಡಿಸುವುದು", "ಲೀನಿಯರ್ ಆಲ್ಜಿಬ್ರಾ", "ಜಿಯೊಮೆಟ್ರಿ", "ಪರಧಿ ಲೆಕ್ಕ ಮಾಡುವುದು"],
        correctAnswer: "ಲೀನಿಯರ್ ಆಲ್ಜಿಬ್ರಾ",
        explanation: "ಡೇಟಾ ಪ್ರೊಸೆಸಿಂಗ್ ನಲ್ಲಿ ಲೀನಿಯರ್ ಆಲ್ಜಿಬ್ರಾ ಬಹಳ ಮುಖ್ಯ."
      }
    },
    {
      id: "math-adv-3",
      title: "ಸಾಂಖ್ಯಿಕ ಶಾಸ್ತ್ರ (Statistics)",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Advanced",
      description: "ಮಾಹಿತಿಯಲ್ಲಿರುವ ಪ್ಯಾಟರ್ನ್ ಗಳನ್ನು ಹುಡುಕುವುದು.",
      content: `
### ಅಂಕಿ-ಅಂಶಗಳ ಮಾತು
ಸರಾಸರಿ (Mean), ಮಧ್ಯಮಕ (Median) ಮತ್ತು ಬಹುಲಕ (Mode) ಗಳ ಮೂಲಕ ನಾವು ಡೇಟಾದ ಒಳನೋಟವನ್ನು ಪಡೆಯಬಹುದು. ವೈದ್ಯಕೀಯ ಸಂಶೋಧನೆಯಿಂದ ಹಿಡಿದು ಕ್ರಿಕೆಟ್ ಸ್ಕೋರ್ ವರೆಗೆ ಎಲ್ಲೆಡೆ ಇದರ ಬಳಕೆ ಇದೆ.
      `,
      quiz: {
        question: "ಒಂದು ಗುಂಪಿನ ಡೇಟಾದಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಬಾರಿ ಬರುವ ಸಂಖ್ಯೆಗೆ ಏನನ್ನುತ್ತಾರೆ?",
        options: ["ಮೀನ್", "ಮೀಡಿಯನ್", "ಮೋಡ್ (Mode)", "ರೇಂಜ್"],
        correctAnswer: "ಮೋಡ್ (Mode)",
        explanation: "ಬಾಹುಲಕ ಅಥವಾ ಮೋಡ್ ಅಂದರೆ ಅತಿ ಹೆಚ್ಚು ಬಾರಿ ಪುನರಾವರ್ತನೆಯಾಗುವ ಸಂಖ್ಯೆ."
      }
    },
    {
      id: "physics-adv-2",
      title: "ಕ್ವಾಂಟಮ್ ಭೌತಶಾಸ್ತ್ರ",
      subject: "ಭೌತ ವಿಜ್ಞಾನ",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "ಪರಮಾಣು ಮಟ್ಟದಲ್ಲಿ ಜಗತ್ತಿನ ವಿಚಿತ್ರ ನಡವಳಿಕೆ.",
      content: `
### ಸಣ್ಣ ಕಣಗಳ ಅತೀಂದ್ರಿಯ ಲೋಕ
ಕ್ವಾಂಟಮ್ ಜಗತ್ತಿನಲ್ಲಿ ಒಂದು ಕಣವು ಏಕಕಾಲದಲ್ಲಿ ಎರಡು ಕಡೆ ಇರಬಹುದು! ಇದನ್ನು 'ಸೂಪರ್ ಪೊಸಿಷನ್' ಎನ್ನಲಾಗುತ್ತದೆ. ಇದು ಇಂದಿನ ಸೂಪರ್ ಕಂಪ್ಯೂಟರ್ ಗಳ ನಿರ್ಮಾಣಕ್ಕೆ ದಾರಿಯಾಗಿದೆ.
      `,
      quiz: {
        question: "ಕ್ವಾಂಟಮ್ ಜಗತ್ತಿನ ವಿಚಿತ್ರ ಗುಣಲಕ್ಷಣ ಯಾವುದು?",
        options: ["ವಸ್ತುಗಳು ತೇಲುತ್ತವೆ", "ಒಂದೇ ಕಣ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಡೆ ಇರಬಹುದು", "ಕಾಲ ಫ್ರೀಜ್ ಆಗುತ್ತದೆ", "ಯಾವುದೂ ಅಲ್ಲ"],
        correctAnswer: "ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಡೆ ಇರಬಹುದು",
        explanation: "ಇದನ್ನೇ ಕ್ವಾಂಟಮ್ ಸೂಪರ್ ಪೊಸಿಷನ್ ಎನ್ನಲಾಗುತ್ತದೆ."
      }
    },
    {
      id: "physics-adv-3",
      title: "ಉಷ್ಣಗತಿಶಾಸ್ತ್ರ (Thermodynamics)",
      subject: "ಭೌತ ವಿಜ್ಞಾನ",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "ಶಾಖ ಮತ್ತು ಶಕ್ತಿಯ ನಿಯಮಗಳು.",
      content: `
### ಶಕ್ತಿಯ ಸಂರಕ್ಷಣೆ
ಶಕ್ತಿಯನ್ನು ಸೃಷ್ಟಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ, ಅದನ್ನು ಒಂದು ರೂಪದಿಂದ ಮನ್ನೊಂದು ರೂಪಕ್ಕೆ ಬದಲಿಸಬಹುದು ಮಾತ್ರ. ವಿಶ್ವದ ಒಟ್ಟು ಎಂಟ್ರೋಪಿ (Entropy) ಸದಾ ಹೆಚ್ಚುತ್ತಿರುತ್ತದೆ.
      `,
      quiz: {
        question: "ಥರ್ಮೋಡೈನಾಮಿಕ್ಸ್ ನ ಮೊದಲ ನಿಯಮ ಏನು ಹೇಳುತ್ತದೆ?",
        options: ["ಶಕ್ತಿ ನಾಶವಾಗುತ್ತದೆ", "ಶಕ್ತಿಯನ್ನು ಸೃಷ್ಟಿಸಬಹುದು", "ಶಕ್ತಿಯನ್ನು ಸೃಷ್ಟಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ", "ಬೆಳಕು ವೇಗವಾಗಿರುತ್ತದೆ"],
        correctAnswer: "ಶಕ್ತಿಯನ್ನು ಸೃಷ್ಟಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ",
        explanation: "ಇದು ಶಕ್ತಿಯ ಸಂರಕ್ಷಣಾ ನಿಯಮವಾಗಿದೆ."
      }
    },
    {
      id: "hist-adv-1",
      title: "ಜಾಗತಿಕ ಯುದ್ಧಗಳ ಪರಿಣಾಮ",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Advanced",
      description: "ವಿಶ್ವಯುದ್ಧಗಳು ಜಗತ್ತನ್ನು ಹೇಗೆ ಬದಲಿಸಿದವು?",
      content: `
### ಯುದ್ಧೋತ್ತರ ಜಗತ್ತು
ಎರಡೂ ಮಹಾಯುದ್ಧಗಳ ನಂತರ ಜಗತ್ತು ಅಮೆರಿಕ ಮತ್ತು ರಷ್ಯಾ ಎಂಬ ಎರಡು ಬಣಗಳಾಗಿ ವಿಭಜನೆಯಾಯಿತು. ಶಾಂತಿಯನ್ನು ಕಾಪಾಡಲು ವಿಶ್ವಸಂಸ್ಥೆ (UN) ಸ್ಥಾಪನೆಯಾಯಿತು. ಈ ಕಾಲಘಟ್ಟವು ವಿಜ್ಞಾನ ಮತ್ತು ತಂತ್ರಜ್ಞಾನದ ವೇಗದ ಬೆಳವಣಿಗೆಗೂ ಕಾರಣವಾಯಿತು.
      `,
      quiz: {
        question: "ಎರಡನೇ ಮಹಾಯುದ್ಧದ ನಂತರ ಶಾಂತಿಗಾಗಿ ಸ್ಥಾಪನೆಯಾದ ಸಂಸ್ಥೆ ಯಾವುದು?",
        options: ["ಲೀಗ್ ಆಫ್ ನೇಷನ್ಸ್", "ವಿಶ್ವಸಂಸ್ಥೆ (United Nations)", "ನಾಟೋ", "ಯುನೆಸ್ಕೋ"],
        correctAnswer: "ವಿಶ್ವಸಂಸ್ಥೆ (United Nations)",
        explanation: "ಜಗತ್ತಿನಲ್ಲಿ ಮತ್ತೊಂದು ಯುದ್ಧವಾಗದಂತೆ ತಡೆಯಲು 1945 ರಲ್ಲಿ ಇದು ಸ್ಥಾಪನೆಯಾಯಿತು."
      }
    },
    {
      id: "hist-adv-2",
      title: "ಬಾಹ್ಯಾಕಾಶ ಸ್ಪರ್ಧೆ (Space Race)",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Advanced",
      description: "ಚಂದ್ರನ ಮೇಲೆ ಕಾಲಿಡಲು ನಡೆದ ರಷ್ಯಾ ಮತ್ತು ಅಮೆರಿಕದ ಪೈಪೋಟಿ.",
      content: `
### ನಕ್ಷತ್ರಗಳ ಕಡೆಗೆ ಪಯಣ
ಶೀತಲ ಯುದ್ಧದ ಕಾಲದಲ್ಲಿ ಯಾರು ಮೊದಲು ಚಂದ್ರನ ಮೇಲೆ ಹೋಗುತ್ತಾರೆ ಎಂಬ ಸ್ಪರ್ಧೆ ನಡೆಯಿತು. ಅಂತಿಮವಾಗಿ 1969 ರಲ್ಲಿ ಅಮೆರಿಕದ ನೀಲ್ ಆರ್ಮ್ ಸ್ಟ್ರಾಂಗ್ ಮೊದಲಿಗರಾಗಿ ಚಂದ್ರನ ಮೇಲೆ ಕಾಲಿಟ್ಟರು.
      `,
      quiz: {
        question: "ಚಂದ್ರನ ಮೇಲೆ ಕಾಲಿಟ್ಟ ಮೊದಲ ಮಾನವ ಯಾರು?",
        options: ["ರಾಕೇಶ್ ಶರ್ಮ", "ನೀಲ್ ಆರ್ಮ್ ಸ್ಟ್ರಾಂಗ್", "ಯೂರಿ ಗಗಾರಿನ್", "ಬಜ್ ಅಲ್ಡ್ರಿನ್"],
        correctAnswer: "ನೀಲ್ ಆರ್ಮ್ ಸ್ಟ್ರಾಂಗ್",
        explanation: "ಅಮೆರಿಕದ ಅಪೊಲೋ 11 ಮಿಷನ್ ಮೂಲಕ ಇವರು ಈ ಸಾಧನೆ ಮಾಡಿದರು."
      }
    },
    {
      id: "hist-adv-3",
      title: "ಡಿಜಿಟಲ್ ಕ್ರಾಂತಿ",
      subject: "ಇತಿಹಾಸ",
      subjectId: "history",
      difficulty: "Advanced",
      description: "ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್ ಯುಗದ ಪ್ರಭಾವ.",
      content: `
### ಮಾಹಿತಿ ಯುಗ
20ನೇ ಶತಮಾನದ ಕೊನೆಯಲ್ಲಿ ಉಂಟಾದ ಈ ಕ್ರಾಂತಿಯು ಮನುಷ್ಯನ ಸಂವಹನ ವ್ಯವಸ್ಥೆಯನ್ನೇ ಬದಲಿಸಿತು. ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಜಗತ್ತು ಒಂದು ಸಣ್ಣ ಹಳ್ಳಿಯಂತಾಗಿದೆ.
      `,
      quiz: {
        question: "ಡಿಜಿಟಲ್ ಕ್ರಾಂತಿಯ ಮುಖ್ಯ ಸಾಧನ ಯಾವುದು?",
        options: ["ಸೈಕಲ್", "ಟಿವಿ", "ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್", "ಛತ್ರಿ"],
        correctAnswer: "ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್",
        explanation: "ಇವು ಜಾಗತಿಕ ಮಾಹಿತಿ ವಿನಿಮಯವನ್ನು ಸುಲಭಗೊಳಿಸಿವೆ."
      }
    },
    {
      id: "bio-adv",
      title: "ಆನುವಂಶಿಕ ಶಾಸ್ತ್ರ ಮತ್ತು DNA",
      subject: "ಜೀವ ವಿಜ್ಞಾನ",
      subjectId: "biology",
      difficulty: "Advanced",
      description: "ಜೀವನದ ಬ್ಲೂಪ್ರಿಂಟ್ ಮತ್ತು ನಾವು ನಮ್ಮ ಹೆತ್ತವರಂತೆ ಏಕೆ ಕಾಣುತ್ತೇವೆ?",
      content: `
### ಜೀವನದ ಸಾಫ್ಟ್ ವೇರ್
DNA ಎಂಬುದು ಒಂದು ಅಣುವಾಗಿದ್ದು, ಇದರಲ್ಲಿ ನಮ್ಮ ದೇಹದ ಬೆಳವಣಿಗೆಯ ಎಲ್ಲಾ ಸೂಚನೆಗಳಿರುತ್ತವೆ. ಇದು ತಿರುಚಿದ ಏಣಿಯಂತೆ (Double Helix) ಕಾಣುತ್ತದೆ. ಇದು ನಾಲ್ಕು ರಾಸಾಯನಿಕಗಳ (A, T, G, C) ಸಂಕೇತಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ.
      `,
      quiz: {
        question: "DNA ಯ ರಚನೆ ಹೇಗಿರುತ್ತದೆ?",
        options: ["ಗೋಲಾಕಾರ", "ಸರಳ ರೇಖೆ", "ಡಬಲ್ ಹೆಲಿಕ್ಸ್ (Double Helix)", "ಚೌಕಾಕಾರ"],
        correctAnswer: "ಡಬಲ್ ಹೆಲಿಕ್ಸ್ (Double Helix)",
        explanation: "DNA ಎರಡು ಎಳೆಗಳಿಂದ ಕೂಡಿದ ತಿರುಚಿದ ರಚನೆಯಾಗಿದೆ."
      }
    },
    {
      id: "math-adv",
      title: "ಕಲನಶಾಸ್ತ್ರ (Calculus) ಪೀಠಿಕೆ",
      subject: "ಗಣಿತ",
      subjectId: "math",
      difficulty: "Advanced",
      description: "ಬದಲಾವಣೆ ಮತ್ತು ಚಲನೆಯನ್ನು ಅಳೆಯುವ ಗಣಿತ.",
      content: `
### ಕ್ಯಾಲ್ಕುಲಸ್: ಬದಲಾವಣೆಯ ಗಣಿತ
ಕ್ಯಾಲ್ಕುಲಸ್ ಎಂಬುದು ನಿರಂತರವಾಗಿ ಬದಲಾಗುವ ವಿಷಯಗಳನ್ನು ಅಳೆಯುವ ಗಣಿತವಾಗಿದೆ. **ಡಿಫರೆನ್ಷಿಯೇಶನ್** ಒಂದು ಕ್ಷಣದ ವೇಗವನ್ನು ತಿಳಿಸಿದರೆ, **ಇಂಟಿಗ್ರೇಶನ್** ಒಟ್ಟು ಮೊತ್ತವನ್ನು ತಿಳಿಸುತ್ತದೆ.
      `,
      quiz: {
        question: "ಒಂದು ನಿರ್ದಿಷ್ಟ ಕ್ಷಣದ ಬದಲಾವಣೆಯ ದರವನ್ನು ಕಂಡುಹಿಡಿಯಲು ಏನನ್ನು ಬಳಸುತ್ತಾರೆ?",
        options: ["ಕೇವಲ ಕೂಡಿಸುವುದು", "ಡಿಫರೆನ್ಷಿಯೇಶನ್ (Differentiation)", "ಜಿಯೊಮೆಟ್ರಿ", "ಭಾಗಾಕಾರ"],
        correctAnswer: "ಡಿಫರೆನ್ಷಿಯೇಶನ್ (Differentiation)",
        explanation: "ಇದು ಒಂದು ಬಿಂದುವಿನಲ್ಲಿ ಬದಲಾವಣೆಯ ದರವನ್ನು ತಿಳಿಸುತ್ತದೆ."
      }
    },
    {
      id: "phys-adv",
      title: "ಸಾಪೇಕ್ಷತಾ ಸಿದ್ಧಾಂತ (Relativity)",
      subject: "ಭೌತ ವಿಜ್ಞಾನ",
      subjectId: "physics",
      difficulty: "Advanced",
      description: "ಐನ್ ಸ್ಟೈನ್ ಅವರ ಸಮಯ ಮತ್ತು ಬಾಹ್ಯಾಕಾಶದ ತಿಳುವಳಿಕೆ.",
      content: `
### ಸಮಯದ ಹಿಗ್ಗುವಿಕೆ
ಐನ್ ಸ್ಟೈನ್ ಅವರು ಸಮಯ ಮತ್ತು ಬಾಹ್ಯಾಕಾಶ ಪರಸ್ಪರ ಸಂಬಂಧ ಹೊಂದಿವೆ ಎಂದು ತಿಳಿಸಿದರು. ಭಾರವಾದ ವಸ್ತುಗಳು ಬಾಹ್ಯಾಕಾಶವನ್ನು ಬಗ್ಗಿಸುತ್ತವೆ, ಇದನ್ನು ನಾವು ಗುರುತ್ವಾಕರ್ಷಣೆ ಎನ್ನುತ್ತೇವೆ. ವೇಗವಾಗಿ ಚಲಿಸಿದಾಗ ಸಮಯ ನಿಧಾನವಾಗುತ್ತದೆ.
      `,
      quiz: {
        question: "ಸಾಪೇಕ್ಷತಾ ಸಿದ್ಧಾಂತವನ್ನು ನೀಡಿದವರು ಯಾರು?",
        options: ["ನ್ಯೂಟನ್", "ಐನ್ ಸ್ಟೈನ್", "ಗ್ಯಾಲಿಲಿಯೋ", "ಹಾಕಿಂಗ್"],
        correctAnswer: "ಐನ್ ಸ್ಟೈನ್",
        explanation: "ಅಲ್ಬರ್ಟ್ ಐನ್ ಸ್ಟೈನ್ ಆಧುನಿಕ ಭೌತಶಾಸ್ತ್ರದ ಪಿತಾಮಹರಲ್ಲಿ ಒಬ್ಬರು."
      }
    }
  ]
};
