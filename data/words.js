const dictionaryWords = [
  {
    "term": "active ragdolls",
    "category": "Game feel",
    "definition": "Characters that use simulated muscles to hold a pose, stumble and regain their balance.",
    "source": "poteto"
  },
  {
    "term": "AI director",
    "category": "Systems",
    "definition": "A system that watches how the player is doing and decides when to raise the tension or give them a rest.",
    "source": "poteto"
  },
  {
    "term": "air strafing",
    "category": "Game feel",
    "definition": "Steering sideways in midair to change the path of a jump.",
    "source": "poteto"
  },
  {
    "term": "audio ducking",
    "category": "Audio",
    "definition": "Lowering one sound to make room for another, as when music dips under dialogue.",
    "source": "poteto"
  },
  {
    "term": "audio prioritization",
    "category": "Audio",
    "definition": "Choosing which sounds the player most needs to hear when many compete at once.",
    "source": "poteto"
  },
  {
    "term": "bullet magnetism",
    "category": "Game feel",
    "definition": "A form of aim assistance in games that nudges a near miss toward its target.",
    "source": "poteto"
  },
  {
    "term": "coyote time",
    "category": "Game feel",
    "definition": "A brief moment after walking off a ledge when the game still lets you jump.",
    "source": "poteto"
  },
  {
    "term": "deadlock freedom",
    "category": "Concurrency",
    "definition": "A guarantee that tasks cannot get stuck forever waiting on one another.",
    "source": "poteto"
  },
  {
    "term": "diegetic UI",
    "category": "Interface",
    "definition": "An interface that exists inside the fictional world, like a health gauge on a character’s suit.",
    "source": "poteto"
  },
  {
    "term": "drift forgiveness",
    "category": "Game feel",
    "definition": "Leeway that lets a player recover from a slide even if the timing or steering is slightly off.",
    "source": "poteto"
  },
  {
    "term": "economy sink",
    "category": "Economy",
    "definition": "A way to take currency or items out of circulation, such as a repair fee.",
    "source": "poteto"
  },
  {
    "term": "encumbrance",
    "category": "Systems",
    "definition": "A limit or penalty based on what a character carries. A heavy pack might slow a run to a walk.",
    "source": "poteto"
  },
  {
    "term": "favor the shooter",
    "category": "Netcode",
    "definition": "A rule for resolving network delays that gives priority to what the firing player saw on screen.",
    "source": "poteto"
  },
  {
    "term": "graceful degradation",
    "category": "Software",
    "definition": "Keeping the essentials working when part of a system fails.",
    "source": "poteto"
  },
  {
    "term": "hit confirmation",
    "category": "Feedback",
    "definition": "A sound, marker or other cue that tells the player a hit landed.",
    "source": "poteto"
  },
  {
    "term": "hitstop",
    "category": "Game feel",
    "definition": "A split-second pause at the moment of contact that makes an impact feel heavier.",
    "source": "poteto"
  },
  {
    "term": "impact frame",
    "category": "Game feel",
    "definition": "A striking, often stylized image shown for an instant at the peak of an impact.",
    "source": "poteto"
  },
  {
    "term": "information scent",
    "category": "Interface",
    "definition": "The clues in a label or link that help you predict what you’ll find if you follow it.",
    "source": "poteto"
  },
  {
    "term": "input buffering",
    "category": "Game feel",
    "definition": "Saving a slightly early button press so the action happens as soon as the game allows it.",
    "source": "poteto"
  },
  {
    "term": "invisible tutorial",
    "category": "Level design",
    "definition": "A scene that teaches a skill through play. A small gap over safe ground invites a first jump.",
    "source": "poteto"
  },
  {
    "term": "linearizability",
    "category": "Concurrency",
    "definition": "Each operation appears to take effect at one instant between its start and finish, on a single shared copy of the data.",
    "source": "poteto"
  },
  {
    "term": "liveness",
    "category": "Concurrency",
    "definition": "A guarantee that something desired eventually happens, such as a request getting a response.",
    "source": "poteto"
  },
  {
    "term": "loot gradient",
    "category": "Economy",
    "definition": "A pattern of increasingly valuable rewards that draws players toward harder or riskier areas.",
    "source": "poteto"
  },
  {
    "term": "momentum preservation",
    "category": "Game feel",
    "definition": "Carrying speed from one move into the next, as when a slide flows into a jump.",
    "source": "poteto"
  },
  {
    "term": "oneshot protection",
    "category": "Systems",
    "definition": "A rule that lets a character survive an otherwise fatal single hit, often when at full health.",
    "source": "poteto"
  },
  {
    "term": "optimistic UI",
    "category": "Interface",
    "definition": "Showing the result of an action immediately and undoing it if the server says it failed.",
    "source": "poteto"
  },
  {
    "term": "perceived latency",
    "category": "Interface",
    "definition": "How long a wait feels to the person experiencing it, whatever the clock says.",
    "source": "poteto"
  },
  {
    "term": "pity timer",
    "category": "Rewards",
    "definition": "A counter that makes a rare reward more likely or guarantees it after enough misses.",
    "source": "poteto"
  },
  {
    "term": "progressive disclosure",
    "category": "Interface",
    "definition": "Showing the essentials first and revealing more options as people need them.",
    "source": "poteto"
  },
  {
    "term": "rubber banding",
    "category": "Systems",
    "definition": "Adjusting the pace of competitors to keep a race close, such as speeding up a trailing rival.",
    "source": "poteto"
  },
  {
    "term": "sightlines",
    "category": "Level design",
    "definition": "The unobstructed paths along which a player can see from a particular spot.",
    "source": "poteto"
  },
  {
    "term": "silhouette readability",
    "category": "Level design",
    "definition": "How easily you can recognize a character, object or action by its outline alone.",
    "source": "poteto"
  },
  {
    "term": "sound occlusion",
    "category": "Audio",
    "definition": "The way a barrier changes a sound, like a closed door muffling music from the next room.",
    "source": "poteto"
  },
  {
    "term": "systemic interactions",
    "category": "Systems",
    "definition": "Events that emerge when independent rules meet, as when a flame ignites spilled oil.",
    "source": "poteto"
  },
  {
    "term": "the 40 second rule",
    "category": "Level design",
    "definition": "One possible reading is to give players something interesting to discover roughly every 40 seconds in an open world.",
    "source": "poteto"
  },
  {
    "term": "vacuously true",
    "category": "Logic",
    "definition": "True because nothing can contradict it. Every item in an empty list passes any test.",
    "source": "poteto"
  },
  {
    "term": "variable ratio rewards",
    "category": "Rewards",
    "definition": "Rewards given after an unpredictable number of attempts, a pattern that can keep people trying.",
    "source": "poteto"
  },
  {
    "term": "visual weenies",
    "category": "Level design",
    "definition": "Landmarks that draw people toward them, like a distant castle rising above the trees.",
    "source": "poteto"
  },
  {
    "term": "weight transfer",
    "category": "Game feel",
    "definition": "The shift of a body’s load as it moves, like a runner planting one foot before a sharp turn.",
    "source": "poteto"
  },
  {
    "term": "apples to oranges",
    "definition": "Comparing unlike things to give a price context, like a month of lessons versus one takeout dinner. The comparison can mislead if it implies equal value.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "apples to apples",
    "definition": "A comparison on equal terms. Show both plans at the same seat count, billing period and level of support.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "false equivalence",
    "definition": "Treating two things as interchangeable while ignoring a difference that matters, like comparing a template with a custom build.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "price reframing",
    "definition": "Expressing the same price in a more familiar unit. A $120 annual bill works out to $10 a month, charged yearly.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "frame of reference",
    "definition": "The comparison readers have in mind when judging a claim. A train can feel fast beside a bus and slow beside a plane.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "voice of customer",
    "definition": "The language customers actually use for their problems, alternatives and desired results, gathered from reviews, calls or interviews.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "message match",
    "definition": "How closely the page after a click delivers the promise that earned it. An ad for a free audit should lead directly to that audit.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "hook",
    "definition": "The first detail that gives someone a reason to stop and pay attention.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "lead",
    "definition": "The opening passage that makes the headline worth following and sets up the rest of the pitch.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "lede",
    "definition": "The opening of a news story, often the sentence that tells you what happened and why it matters.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "eyebrow",
    "definition": "A short line above a headline that names the audience or puts the headline in context.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "deck",
    "definition": "A line beneath a headline that adds detail or explains what the reader will get.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "big idea",
    "definition": "The central thought that holds a campaign together and gives people something simple to remember.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "angle",
    "definition": "The particular reason a story matters to a reader. The same bicycle can mean a cheaper commute or a weekend adventure.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "pattern interrupt",
    "definition": "A break in an expected sequence that earns attention, like sudden silence in a noisy video.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "curiosity gap",
    "definition": "The distance between what a reader knows and the specific thing they still want to find out.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "open loop",
    "definition": "A question or unfinished story that gives the reader a reason to continue until the answer arrives.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "payoff",
    "definition": "The answer, result or reveal that makes the opening promise worth following.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "slippery slide",
    "definition": "A way of writing in which each sentence gives the reader a reason to read the next one.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "bucket brigade",
    "definition": "A short bridge between paragraphs, such as “Here’s the catch,” that pulls the reader into the next point.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "fascination",
    "definition": "A bullet that promises a specific discovery while leaving the explanation for later.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "feature",
    "definition": "Something the product has or does. A camera can save a second copy of every photo.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "benefit",
    "definition": "What a feature does for the person using it. A backup means a broken memory card won’t cost you the wedding photos.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "benefit of the benefit",
    "definition": "The personal consequence one step beyond a practical gain. A faster commute means getting home for dinner.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "specificity",
    "definition": "Replacing a vague claim with a detail someone can picture or check. “Fits under an airline seat” gives “compact” a size.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "demonstration",
    "definition": "Showing the product doing the thing you claim it can do, like pouring water over a sealed bag and opening it dry.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "reason why",
    "definition": "The concrete explanation that makes a promise or offer believable, like a discount on last season’s colors.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "proof point",
    "definition": "One piece of evidence for a claim, such as a measured result, a live demonstration or a customer’s account.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "objection handling",
    "definition": "Answering a real hesitation where it arises. A sizing guide beside the size selector can settle a fit question.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "even-if clause",
    "definition": "A phrase that brings a reader’s doubt into the promise. “Make your first loaf even if you’ve never baked.”",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "risk reversal",
    "definition": "Moving some risk from buyer to seller through a trial, guarantee or clear return policy.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "future pacing",
    "definition": "Inviting the reader to picture a specific moment after the change, like opening an empty inbox on Friday afternoon.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "before–after–bridge",
    "definition": "A structure that shows the current problem, pictures a better outcome and explains the steps between them.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "AIDA",
    "definition": "A copy sequence that earns attention, builds interest, creates desire and asks for action.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "PAS",
    "definition": "Problem, agitation, solution. Name the problem, show what it costs and explain how to solve it.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "FAB",
    "definition": "Features, advantages, benefits. Say what a product has, what that enables and why the buyer cares.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "call to action",
    "definition": "The invitation to take a particular next step, often shortened to CTA. “Choose your seat” tells the reader what happens next.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "microcopy",
    "definition": "A few words that help someone act, such as a field hint, a button label or a recovery message.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "click trigger",
    "definition": "A small reassurance near a button that answers a last-second question, such as “No card required.”",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "weasel words",
    "definition": "Qualifiers that weaken a claim while keeping its impressive sound. “Up to” tells you the ceiling and leaves the usual result unknown.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "burying the lede",
    "definition": "Making the reader work through background before reaching the detail that would have earned their attention.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "parallelism",
    "definition": "Repeating a grammatical shape so related ideas are easy to compare. “Pack lighter. Walk farther.”",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "antithesis",
    "definition": "Placing opposing ideas in a balanced phrase so the contrast stands out. “Small screen, big story.”",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "anaphora",
    "definition": "Starting successive phrases with the same words for emphasis. “For the first mile. For the last mile.”",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "rule of three",
    "definition": "Grouping ideas in threes to create a memorable rhythm, as in “Stop, look, listen.”",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "concrete language",
    "definition": "Words that call up a physical image or action. “The lid clicks shut” lets you hear what “secure” means.",
    "category": "Copywriting",
    "source": "other"
  },
  {
    "term": "positioning",
    "definition": "The place a product aims to occupy in a buyer’s mind relative to the alternatives they would actually consider.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "unique selling proposition",
    "definition": "The specific reason to choose one offer over the others, often shortened to USP.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "unique mechanism",
    "definition": "The distinctive process a seller says produces the result. A credible explanation connects the process to the promise.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "value proposition",
    "definition": "A short statement of who a product helps, what they gain and why the offer is worth choosing.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "category design",
    "definition": "Defining a new way to group and evaluate products so buyers recognize a problem or solution they previously overlooked.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "commoditization",
    "definition": "The process by which buyers come to see competing products as interchangeable and start choosing mainly on price.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "differentiation",
    "definition": "Making a meaningful difference easy to recognize, such as same-day repair in a market where repairs take a week.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "jobs to be done",
    "definition": "A way to study what someone wants to accomplish in a particular situation and what they might use to get there.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "switching cost",
    "definition": "What a customer gives up or spends to change products, including time, retraining and moving old data.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "status quo",
    "definition": "What a customer does today, even if it is a spreadsheet, a workaround or doing nothing.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "awareness ladder",
    "definition": "A way to match a message to how much the audience already knows about the problem, solutions and offer.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "unaware",
    "definition": "A reader who has yet to recognize the problem. A familiar scene may make it easier to spot.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "problem-aware",
    "definition": "A reader who can name the pain and is still figuring out what might solve it.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "solution-aware",
    "definition": "A reader who knows the main ways to solve the problem and wants help choosing an approach.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "product-aware",
    "definition": "A reader who knows the product and needs a reason to choose it over another option.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "most aware",
    "definition": "A reader who already knows what they want and mainly needs the terms of the offer and a way to act.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "market sophistication",
    "definition": "How familiar an audience is with the promises and methods already used to sell similar products.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "lead magnet",
    "definition": "Something useful offered in return for contact details, such as a worksheet or a tailored estimate.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "tripwire offer",
    "definition": "A small, low-cost first purchase that gives a prospect a way to try buying from a business.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "offer stack",
    "definition": "The main product, services, extras and terms presented together so a buyer can see what the price includes.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "price anchoring",
    "definition": "Presenting a reference price that shapes how expensive or inexpensive a later price feels.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "decoy effect",
    "definition": "A third, clearly inferior option can make the similar, stronger option look more attractive.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "upsell",
    "definition": "An offer to move to a higher-value version of the purchase, like upgrading a room to a suite.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "cross-sell",
    "definition": "An offer for a related product, like a case alongside a new phone.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "downsell",
    "definition": "A smaller or less expensive alternative offered when someone passes on the original offer.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "order bump",
    "definition": "A small optional add-on a buyer can select directly at checkout.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "conversion rate",
    "definition": "The share of a defined audience that completes a chosen action. Five orders from 100 visitors is 5%.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "activation rate",
    "definition": "The share of new users who reach a chosen first success within a defined period.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "cohort",
    "definition": "A group measured together because its members share a starting point or behavior, such as joining in May.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "retention curve",
    "definition": "A plot showing how much of a starting group still returns or remains active as time passes.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "churn",
    "definition": "The loss of customers or subscribers over a period. A churn rate needs a clear starting group and time window.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "customer acquisition cost",
    "definition": "The cost of gaining a paying customer, or CAC. Divide acquisition spend by the new customers it brought in.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "lifetime value",
    "definition": "An estimate of what a customer will contribute across the relationship. Specify whether LTV measures revenue or profit.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "attribution",
    "definition": "The rule used to assign credit for a conversion to ads, visits or other interactions along the way.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "incrementality",
    "definition": "The extra results caused by an action beyond what would have happened without it.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "holdout group",
    "definition": "A group kept outside a change or campaign so its results can be compared with those of the exposed group.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "referral loop",
    "definition": "A cycle in which existing users invite new users who can later invite others themselves.",
    "category": "Marketing",
    "source": "other"
  },
  {
    "term": "hue",
    "definition": "The color family, like blue, green or red. A pale blue and a deep blue can share a hue.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "chroma",
    "definition": "How far a color sits from a neutral gray of the same lightness. Higher chroma gives a more vivid color.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "saturation",
    "definition": "How colorful a shade looks relative to its brightness. Lowering saturation makes a color look more muted.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "value",
    "definition": "How light or dark a color looks. Squint at a painting to see its large groups of light and dark.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "lightness",
    "definition": "How light a surface appears relative to a white reference. This is the L control in OKLCH.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "tint",
    "definition": "A lighter variation made by mixing a color with white, like pink made from red.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "shade",
    "definition": "A darker variation made by mixing a color with black.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "tone",
    "definition": "In color mixing, a variation made by adding gray to a hue to soften its intensity.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "undertone",
    "definition": "A subtle color beneath the dominant one. Two white papers can look cream and blue when placed side by side.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "color temperature",
    "definition": "The warm or cool quality of a color relative to its neighbors. An orange-red feels warmer than a violet-red.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "achromatic",
    "definition": "Having no hue. Pure black, white and neutral grays are achromatic.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "monochromatic palette",
    "definition": "A set of colors built around one hue, with variations in lightness and intensity.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "analogous colors",
    "definition": "Hues that sit beside one another on a color wheel, such as yellow, yellow-green and green.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "complementary colors",
    "definition": "Two hues opposite each other on a chosen color wheel. Placing them side by side creates strong hue contrast.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "split complementary",
    "definition": "A palette made from a base hue and the two hues on either side of its opposite.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "triadic palette",
    "definition": "Three hues spaced equally around a color wheel. One can dominate while the other two provide accents.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "tetradic palette",
    "definition": "Four hues arranged as two complementary pairs on a color wheel.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "color harmony",
    "definition": "The relationship among colors that makes a palette feel coherent, whether the effect is quiet or dramatic.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "simultaneous contrast",
    "definition": "A color can look different beside different neighbors. The same gray patch looks lighter against black than against white.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "afterimage",
    "definition": "A visual impression that remains briefly after looking away, sometimes in a color opposite the original.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "color constancy",
    "definition": "The tendency to see a familiar object as roughly the same color under different lighting.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "additive color",
    "definition": "Mixing light to make colors. A screen combines red, green and blue light to produce white.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "subtractive color",
    "definition": "Mixing materials that absorb parts of the light falling on them, as inks do on paper.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "color gamut",
    "definition": "The range of colors a particular screen, printer or color space can represent.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "gamut mapping",
    "definition": "Fitting colors into a narrower range, like adapting a vivid screen image for print.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "sRGB",
    "definition": "A common RGB color space used for web images and standard displays.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "Display P3",
    "definition": "An RGB color space that can represent some more vivid reds and greens than sRGB.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "OKLCH",
    "definition": "A color model with separate controls for perceived lightness, chroma and hue. Useful for building related color scales.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "relative luminance",
    "definition": "A measure of a color’s light output relative to white that gives more weight to green than to blue.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "contrast ratio",
    "definition": "A measure of the light–dark difference between two colors. Black text on white has a ratio of 21 to 1.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "color ramp",
    "definition": "A sequence of related colors arranged in steps, such as the pale through deep blues used for a button’s states.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "accent color",
    "definition": "A color used sparingly to draw the eye toward a control, detail or selected item.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "semantic color",
    "definition": "A color assigned a consistent meaning, such as amber for a warning. A label or symbol can carry the same meaning.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "duotone",
    "definition": "An image built from two ink colors, often with one coloring the shadows and the other the highlights.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "color banding",
    "definition": "Visible stripes in a gradient where the color should change smoothly.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "dithering",
    "definition": "Mixing tiny dots of available colors to suggest intermediate tones and soften visible bands.",
    "category": "Color theory",
    "source": "other"
  },
  {
    "term": "affordance",
    "definition": "An action an object makes possible. A handle affords pulling, even before anyone adds a label.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "signifier",
    "definition": "A visible or audible clue to an action, like a dotted grip showing where to drag a row.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "discoverability",
    "definition": "How easily someone can find an available action without already knowing where it lives.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "mental model",
    "definition": "A person’s working idea of how something behaves. A trash can suggests that deleted files might be recoverable.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "mapping",
    "definition": "The relationship between a control and its effect. Four stove knobs laid out like the burners make that relationship visible.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "feedback",
    "definition": "The response that tells someone what their action did. A saved timestamp answers “Did that work?”",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "feedforward",
    "definition": "A preview of what will happen before a person commits, like a drop zone showing where a card will land.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "desire path",
    "definition": "A shortcut people create for themselves. Repeatedly copying a title into search may point to a missing direct link.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "cognitive load",
    "definition": "The mental effort needed to follow a task. Asking someone to remember a code from another screen adds to it.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "recognition over recall",
    "definition": "Showing choices people can recognize so they don’t have to remember exact names or commands.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "information architecture",
    "definition": "How content is grouped, named and connected so people can find their way through it.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "wayfinding",
    "definition": "The cues that help people tell where they are, how they got there and where they can go next.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "breadcrumb trail",
    "definition": "A chain of links showing the current page’s place in a hierarchy, such as Home › Books › Design.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "empty state",
    "definition": "What a screen shows before it has content. An empty reading list might offer a first book to save.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "zero results state",
    "definition": "What appears when a search or filter finds nothing. A clear-filters action can give the reader a way back.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "skeleton screen",
    "definition": "A temporary outline of the coming layout shown while the real content loads.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "smart default",
    "definition": "An initial choice based on the situation, like setting a return trip’s starting point to the last destination.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "progressive profiling",
    "definition": "Learning details about a person over several relevant moments instead of asking for everything at signup.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "contextual help",
    "definition": "Guidance shown next to the task it explains, like a worked example beside a confusing form field.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "inline validation",
    "definition": "Checking a field and showing any correction beside it while the person is still filling out the form.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "prescriptive error message",
    "definition": "An error that explains how to recover. “Choose a file under 10 MB” gives the person a next step.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "error prevention",
    "definition": "Designing a mistake out of the flow, such as making unavailable dates impossible to select.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "escape hatch",
    "definition": "A visible way to leave a flow or recover control, such as “Save draft and exit.”",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "dead end",
    "definition": "A state with no obvious next step, such as an error screen with neither retry nor a way back.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "friction",
    "definition": "Extra effort between someone and a goal. Requiring a password to read a public sample adds friction.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "positive friction",
    "definition": "An intentional pause that helps prevent a costly mistake, like previewing recipients before sending a mass email.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "time to value",
    "definition": "The time between starting with a product and receiving the first useful result.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "aha moment",
    "definition": "The moment a person understands why a product matters to them, often after seeing their own data do something useful.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "activation event",
    "definition": "An observable action chosen as evidence that a new user reached value, such as finishing a first lesson.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "cold start",
    "definition": "The difficulty of offering useful recommendations or a useful first screen before the product has much data.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "deferred signup",
    "definition": "Letting someone try the main action before asking for an account, often when they want to save the result.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "just-in-time permission",
    "definition": "Requesting access when its purpose becomes clear, like asking for camera access after someone taps “Scan.”",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "pre-prompt",
    "definition": "An explanation shown before a system permission dialog so the person understands what access would enable.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "re-onboarding",
    "definition": "A short return path that helps someone pick up an old task or learn what changed while they were away.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "stored value",
    "definition": "Useful work that accumulates in a product, like a personal library of annotations or saved routes.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "session handoff",
    "definition": "Carrying the current task and position into another session or device so the person can continue.",
    "category": "UX",
    "source": "other"
  },
  {
    "term": "hit target",
    "definition": "The area that accepts a click or tap. A small icon can have a much larger invisible target.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "hit testing",
    "definition": "Determining which object a pointer or finger is acting on when several objects are nearby or overlap.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "touch slop",
    "definition": "The small distance a finger can move during a tap before the interface treats it as a drag.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "drag threshold",
    "definition": "How far a pointer must move before a drag begins. This keeps a slightly shaky click from moving an item.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "pointer capture",
    "definition": "Keeping a drag connected to the original control even after the pointer moves outside its bounds.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "commit on release",
    "definition": "Triggering a button when the finger lifts over it, so sliding away before release can cancel the action.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "hover intent",
    "definition": "Using a pointer’s path or timing to tell whether someone is aiming for a menu or just passing over it.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "safe triangle",
    "definition": "An invisible corridor from a menu item to its submenu that keeps the submenu open during a diagonal pointer move.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "snap radius",
    "definition": "The distance at which a moving object starts aligning itself to a nearby guide or target.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "smart guides",
    "definition": "Temporary lines that show alignment or equal spacing while an object moves.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "nudge",
    "definition": "Moving a selected object by a small, predictable step, often with an arrow key.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "paste in place",
    "definition": "Pasting an object at the same coordinates it had in the original frame or document.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "paste to replace",
    "definition": "Swapping the selected object for clipboard content while retaining its location or other layout properties.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "undo grouping",
    "definition": "Treating a sequence of related edits as one reversible action, like pasting a table with a single undo step.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "direct manipulation",
    "definition": "Working on an object itself, like dragging a photo’s corner to resize it.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "selection handle",
    "definition": "A small control on a selected object used to change its size, shape or range.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "focus order",
    "definition": "The sequence in which controls receive keyboard focus as someone presses Tab.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "focus trap",
    "definition": "Keeping keyboard focus inside an open dialog until it closes. An unintended trap can strand a keyboard user.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "scroll anchoring",
    "definition": "Keeping the current reading position steady when content above it changes size.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "layout shift",
    "definition": "An element moving unexpectedly as surrounding content changes, like a button sliding away just before a tap.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "spatial memory",
    "definition": "Remembering where something lives on a screen. Fixed page arrows let readers turn pages without looking for them again.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "microinteraction",
    "definition": "A small response tied to one action, like a bookmark filling in as you save a page.",
    "category": "Interaction design",
    "source": "other"
  },
  {
    "term": "core loop",
    "definition": "The short sequence a player repeats throughout a game, like solve a puzzle, earn a star and spend it on a room.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "meta loop",
    "definition": "The longer cycle that gives individual sessions a purpose, like finishing an entire house over many puzzle rounds.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "first win",
    "definition": "An early success that shows someone what they can do. A first music lesson might end with a recognizable tune.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "daily quest",
    "definition": "A small objective that refreshes each day and gives someone a concrete reason to return.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "milestone",
    "definition": "A meaningful point on a longer path. Finishing a first conversation in a new language can mark one.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "streak",
    "definition": "A count of consecutive periods in which someone met a goal, like reading on seven days in a row.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "streak freeze",
    "definition": "A pass that protects a streak during a missed period without counting the missed activity as completed.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "streak repair",
    "definition": "A way to recover a broken streak after a miss, often by completing a catch-up task.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "grace period",
    "definition": "Extra time after a deadline during which an action can still count.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "friend streak",
    "definition": "A shared run of consecutive days in which two people each complete an agreed activity.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "cooperative quest",
    "definition": "A goal that several people contribute toward, like a team reading 100 pages together.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "experience points",
    "definition": "Units of progress, often called XP, earned through play or practice and commonly used to unlock levels.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "level gate",
    "definition": "A requirement to reach a particular level before a feature or area opens.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "feature drip",
    "definition": "Introducing new abilities over several sessions so players can learn one before the next arrives.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "badge",
    "definition": "A visible token of a specific accomplishment, such as completing every lesson in a chapter.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "leaderboard",
    "definition": "A ranked list that lets participants compare results within a group or time period.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "promotion zone",
    "definition": "The range of leaderboard positions that earns a move into a higher division when a round ends.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "rank floor",
    "definition": "A lower boundary a player cannot fall below once they reach it, even after losing several matches.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "season reset",
    "definition": "A scheduled restart of a competition that clears or adjusts ranks for the next round.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "season pass",
    "definition": "A time-limited track of rewards unlocked by playing, sometimes with a second paid track.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "live ops",
    "definition": "Events, challenges and changes that keep a released game active between major releases.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "catch-up mechanic",
    "definition": "A rule that helps someone regain ground after falling behind, like extra progress on missed weekly quests.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "win streak bonus",
    "definition": "An extra reward earned by winning several attempts in a row.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "first-try bonus",
    "definition": "A reward for completing a challenge on the first attempt.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "combo multiplier",
    "definition": "A factor that increases the value of actions linked together, like three quick matches doubling the score.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "near miss",
    "definition": "A loss that feels close to success, such as running out of moves with one tile left.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "dynamic difficulty adjustment",
    "definition": "Changing a challenge in response to performance, like adding a hint after several failed attempts.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "difficulty spike",
    "definition": "A sudden jump in challenge compared with the levels immediately before it.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "difficulty curve",
    "definition": "How the challenge rises, falls or levels out as someone progresses.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "cooldown",
    "definition": "A waiting period before an action becomes available again.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "energy system",
    "definition": "A limited resource spent on attempts that typically replenishes over time.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "refill timer",
    "definition": "A countdown showing when a spent resource, such as a life, will return.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "soft currency",
    "definition": "An in-game currency earned regularly through ordinary play.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "hard currency",
    "definition": "A scarce or premium in-game currency, often sold for real money.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "currency faucet",
    "definition": "A source that adds currency to a game economy, like the coins awarded for finishing a puzzle.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "reward track",
    "definition": "A visible sequence of prizes with the requirements for reaching each one.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "fixed ratio reward",
    "definition": "A payoff after a set number of actions, like a free coffee after ten purchases.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "random drop",
    "definition": "A reward chosen by chance from a set of possible items.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "drop rate",
    "definition": "The probability of receiving a particular item from an eligible attempt.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "loot table",
    "definition": "The list of items a game can award and the rules or probabilities used to choose among them.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "gacha",
    "definition": "A system where players spend a resource to draw a random character or item from a pool.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "duplicate protection",
    "definition": "A rule that prevents or reduces repeat rewards while a collection is incomplete.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "collection completion",
    "definition": "The goal of filling every slot in a set. A visible gap can make the last missing item especially appealing.",
    "category": "Gamification",
    "source": "other"
  },
  {
    "term": "habit loop",
    "definition": "A repeating connection between a cue, an action and a rewarding result, like breakfast prompting a short lesson.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "internal trigger",
    "definition": "A feeling or thought that prompts an action, like opening a sketchbook when an idea strikes.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "external trigger",
    "definition": "A cue from outside the person, such as a calendar reminder or a friend’s invitation.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "investment phase",
    "definition": "The part of a habit loop where effort makes a later visit more useful, like saving favorite topics.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "return trigger",
    "definition": "A reason to come back, like a reply arriving or a weekly report becoming available.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "stopping cue",
    "definition": "A clear signal that enough has been done for now, such as “You’re caught up.”",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "notification fatigue",
    "definition": "The tendency to ignore or disable alerts after too many interruptions.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "frequency cap",
    "definition": "A limit on how many times someone can see a message within a given period.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "quiet hours",
    "definition": "A chosen time window during which nonessential notifications are held back.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "win-back campaign",
    "definition": "A message or offer for someone who stopped using a product, often showing what has changed since they left.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "reactivation",
    "definition": "A previously inactive person returning to a meaningful activity, like finishing a lesson after a month away.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "soft paywall",
    "definition": "A subscription prompt that still allows some use without paying.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "hard paywall",
    "definition": "A barrier that requires payment or a subscription to proceed to the protected content.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "metered paywall",
    "definition": "A limit that lets someone use a set amount for free, like five articles a month.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "contextual upsell",
    "definition": "An upgrade offered at the moment someone needs a paid capability, like exporting a large file.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "trial reminder",
    "definition": "A notice before a trial ends that explains when billing begins and how to cancel.",
    "category": "Retention",
    "source": "other"
  },
  {
    "term": "loss aversion",
    "definition": "A potential loss can weigh more heavily in a decision than an equivalent gain.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "endowment effect",
    "definition": "The tendency to value something more once it feels like ours.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "IKEA effect",
    "definition": "People can place extra value on something they helped make, such as a dashboard they built themselves.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "goal gradient effect",
    "definition": "Effort can increase as the finish line gets closer. A nearly full stamp card makes the next visit feel more valuable.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "endowed progress effect",
    "definition": "A goal can feel easier to pursue when some progress is already marked, even if the remaining work is the same.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "peak-end rule",
    "definition": "The most intense moment and the ending can weigh heavily in how people remember an experience.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "Zeigarnik effect",
    "definition": "The tendency, in some circumstances, to remember interrupted tasks better than completed ones.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "mere exposure effect",
    "definition": "Repeated encounters can make something feel more familiar and likable.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "social proof",
    "definition": "Using other people’s choices or experiences to help decide what to do, especially when uncertain.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "reciprocity",
    "definition": "The inclination to return a favor after receiving something useful.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "commitment and consistency",
    "definition": "A tendency to make later choices that fit a previous commitment, such as a goal someone chose publicly.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "status quo bias",
    "definition": "A preference for keeping the current situation even when a change might help.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "default effect",
    "definition": "People often stick with a preselected option because it is easy or feels recommended.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "choice overload",
    "definition": "A situation in which comparing many options makes it harder to choose.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "framing effect",
    "definition": "The same facts can lead to different choices depending on how they are presented, such as “90% kept” versus “10% lost.”",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "scarcity",
    "definition": "Limited availability that can affect perceived value or urgency, like the last two seats on a train.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "present bias",
    "definition": "Giving extra weight to an immediate payoff when choosing between now and later.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "sunk cost fallacy",
    "definition": "Continuing because of what has already been spent, even when the remaining effort is no longer worthwhile.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "intrinsic motivation",
    "definition": "Doing an activity because the activity itself is satisfying, like solving a puzzle for the pleasure of it.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "extrinsic motivation",
    "definition": "Doing something for a separate outcome, like completing a lesson to earn a badge.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "dark pattern",
    "definition": "A design choice that steers someone toward a decision they might otherwise reject, often by hiding costs or alternatives.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "confirmshaming",
    "definition": "Putting a guilt trip in a decline option, like “No thanks, I hate saving money.”",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "loss stacking",
    "definition": "Listing several things a person would lose at once to pressure them into staying.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "false urgency",
    "definition": "A misleading impression that time is running out, like a countdown that restarts on every visit.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "obstruction",
    "definition": "Making an unwanted choice harder to complete, such as offering online signup but requiring a call to cancel.",
    "category": "Behavioral design",
    "source": "other"
  },
  {
    "term": "anticipation",
    "definition": "A small preparatory movement that helps the eye predict the next action, like a button dipping before it springs up.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "squash and stretch",
    "definition": "Compressing and lengthening a shape during motion to suggest flexibility, weight or impact.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "overshoot",
    "definition": "Moving slightly past the final position before settling back, as a springy toggle might do.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "settling time",
    "definition": "How long it takes a moving element to come to rest near its destination.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "easing",
    "definition": "The way speed changes over an animation. A panel can start quickly and slow as it comes to rest.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "stagger",
    "definition": "Starting related movements slightly apart in time, like rows appearing one after another.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "follow-through",
    "definition": "Parts of an object continuing to move after the main body stops, like a ribbon trailing a moving card.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "secondary action",
    "definition": "A smaller movement that supports the main one, like a character blinking as it nods.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "spatial continuity",
    "definition": "Keeping the relationship between screens clear through motion, like a thumbnail growing into the full photo.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "shared element transition",
    "definition": "An object that appears in two views moves between its old and new positions as the view changes.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "fly-to-target animation",
    "definition": "Showing an item travel to its destination, like earned coins flying into the balance counter.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "count-up animation",
    "definition": "A number stepping from its old value to its new one so the size of the change is visible.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "counter punch",
    "definition": "A brief pop in a counter as something lands in it, like a score bouncing when points arrive.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "praise ladder",
    "definition": "A range of feedback scaled to the achievement, from a quiet checkmark to a full celebration.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "haptic feedback",
    "definition": "A physical pulse or vibration that confirms an action or signals a change.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "haptic texture",
    "definition": "A pattern of small pulses that gives a gesture a tactile quality, like the notches of a dial.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "sound budget",
    "definition": "A limit on how many cues can play together or in quick succession so important sounds stay clear.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "reduced motion",
    "definition": "A setting that removes or simplifies movement while keeping the result and essential feedback clear.",
    "category": "Motion design",
    "source": "other"
  },
  {
    "term": "visual hierarchy",
    "definition": "The order in which the eye notices things, shaped by size, weight, color, position and spacing.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "visual weight",
    "definition": "How much attention an element attracts relative to its neighbors. A small dark mark can balance a large pale shape.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "negative space",
    "definition": "The open area around and between elements that gives them shape and separates groups.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "proximity",
    "definition": "The tendency to read nearby elements as a group. Keep a field label closer to its own input than to the one above.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "common region",
    "definition": "A shared boundary or background that makes the items inside feel related.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "figure–ground",
    "definition": "How the eye separates an object of interest from the background behind it.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "optical alignment",
    "definition": "Adjusting a mathematically aligned element until it looks aligned, like nudging a play triangle inside a circle.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "baseline",
    "definition": "The imaginary line most letters sit on. Aligning text by its baseline keeps mixed sizes looking orderly.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "x-height",
    "definition": "The height of a lowercase x in a typeface. A larger x-height can make two fonts of the same size read differently.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "kerning",
    "definition": "Adjusting the gap between a particular pair of letters, such as A and V.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "tracking",
    "definition": "Adjusting the spacing across a whole run of letters, like opening up an uppercase heading.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "leading",
    "definition": "The vertical distance between consecutive lines of type, measured from baseline to baseline.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "measure",
    "definition": "The width of a line of text, often described by how many characters fit on it.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "type scale",
    "definition": "A chosen set of text sizes that establishes consistent steps from captions to headings.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "spacing scale",
    "definition": "A small set of recurring distances used for margins, padding and gaps.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "design token",
    "definition": "A named design value shared across components, such as the color used for warning text.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "tabular figures",
    "definition": "Digits that all occupy the same width, keeping prices and changing counters aligned.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "widow",
    "definition": "A paragraph’s final line stranded at the top of the next page or column.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "orphan",
    "definition": "A paragraph’s opening line left alone at the bottom of a page or column.",
    "category": "Visual design",
    "source": "other"
  },
  {
    "term": "naive design",
    "definition": "A deliberately handmade style, also spelled naïve design. Think of a café menu with wobbly lettering and a smiling cup drawn in three strokes.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "glassmorphism",
    "definition": "Translucent panels that blur what sits behind them, like a frosted menu through which you can still see the colors of a photo.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "skeuomorphism",
    "definition": "Carrying familiar details of a physical object into a digital one, like this dictionary’s stack of paper and ribbon bookmark.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "neumorphism",
    "definition": "Also called soft UI. Paired highlights and shadows make a control look pressed into or raised from the same surface as its background.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "claymorphism",
    "definition": "A soft, rounded 3D style. Plump shapes, inner shading and a shadow underneath make icons look like little pieces of molded clay.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "Liquid Glass",
    "definition": "Apple’s interface material that bends the view behind controls and changes its highlights as the controls move.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "flat design",
    "definition": "A style that uses simple shapes, type and blocks of color with little or no simulated depth. A button can be a solid rectangle with a label.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "flat design 2.0",
    "definition": "A variation on flat design that brings back subtle depth cues, like a faint shadow under a card you can drag.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "Material Design",
    "definition": "Google’s design system. Its original paper-and-ink metaphor uses surfaces, elevation and motion to show how parts of an interface relate.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "web brutalism",
    "definition": "A raw approach to web design that leaves the structure exposed, often using plain system type, default links and abrupt changes of scale.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "neobrutalism",
    "definition": "Also called neubrutalism. Heavy outlines, bright fills and hard offset shadows give buttons and cards a bold, cutout look.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "bento grid",
    "definition": "A layout of differently sized tiles fitted together like compartments in a lunch box. A large feature can sit beside several smaller details.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "Swiss Style",
    "definition": "Also called International Typographic Style. A precise grid, asymmetric layouts and clear sans-serif type organize information on the page.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "Memphis style",
    "definition": "A playful mix of geometric shapes, squiggles, dots and clashing colors, named after the Milan design group of the 1980s.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "minimalism",
    "definition": "A design approach that keeps only the elements needed to express an idea. A single photograph and a few words can carry a whole poster.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "maximalism",
    "definition": "A deliberately abundant style that layers patterns, colors, images and lettering. A concert poster might fill every gap with another detail.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "collage",
    "definition": "An image built by combining fragments from different sources, like a cutout photograph layered over torn paper and handwritten notes.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "pixel art",
    "definition": "An illustration style that treats individual pixels as visible building blocks, like a tiny character whose expression changes with two dots.",
    "category": "Design styles",
    "source": "other"
  },
  {
    "term": "alliteration",
    "definition": "Several stressed words begin with the same sound. “Fresh figs for Friday.” Listen to the sound, even when the spelling changes.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "polyptoton",
    "definition": "Repeat a word in a different grammatical form. “Give the makers time to make.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "merism",
    "definition": "Name a few parts or extremes to suggest the whole. “From the cellar to the attic” takes in the entire house.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "blazon",
    "definition": "Build a portrait by describing a person one feature at a time. A poet might start with her eyes, then her smile, then the ink on her fingers.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "synaesthesia",
    "definition": "Describe one sense through another. In “a velvet voice,” a texture tells you how someone sounds. Also spelled synesthesia.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "aposiopesis",
    "definition": "Break off mid-sentence so the reader supplies the ending. “If that printer jams one more time—”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "hyperbaton",
    "definition": "Move words out of their usual order to put extra weight on one of them. “That morning I remember. The rest I forget.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "anadiplosis",
    "definition": "End one clause with the word that starts the next. “A sketch became a plan. The plan became a house.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "periodic sentence",
    "definition": "Keep the main clause waiting until the end. “After six drafts, two rewrites and a night on the floor, we had a title.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "hypotaxis",
    "definition": "Use subordinate clauses to show how events depend on each other. “Because the train was late, we arrived after the gates closed.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "parataxis",
    "definition": "Place clauses side by side and let readers infer the connection. “The train was late. The gates were shut. We walked home.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "polysyndeton",
    "definition": "Repeat a conjunction between items to make each one take up time. “We packed the tent and the stove and the maps and the dog.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "asyndeton",
    "definition": "Leave out the conjunctions to quicken a list. “Keys, coat, coffee, gone.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "diacope",
    "definition": "Repeat a word or phrase after a short interruption. “Home, at last, home.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "rhetorical question",
    "definition": "Ask a question to make a point the reader can supply. “Who wants to fill in the same form twice?”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "hendiadys",
    "definition": "Use two equal terms for an idea usually expressed with a modifier. “The room filled with noise and fury” suggests a furious noise.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "epistrophe",
    "definition": "End successive clauses with the same words. “We drew it here. We built it here. We opened it here.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "tricolon",
    "definition": "Arrange three parallel units in a row. “Find a trail. Pick a date. Pack a bag.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "epizeuxis",
    "definition": "Repeat a word immediately for emphasis. “Wait, wait, wait.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "syllepsis",
    "definition": "Make one word do two different jobs at once. In “She broke the silence and a glass,” one break is figurative and one is literal.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "isocolon",
    "definition": "Balance phrases of similar length and structure so they land on the same beat. “Small team. Short week. Big win.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "enallage",
    "definition": "Use a surprising grammatical form to give a speaker a distinctive voice. A tired student might say “I’m all studied out. I can’t brain today.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "versification",
    "definition": "The craft of building verse with stresses, syllables, rhyme and line breaks. Read a line aloud to hear where its rhythm changes.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "zeugma",
    "definition": "Let one word govern several parts of a sentence. “Mara brought the plates, Leo the cups, and I the cake.” Each clause borrows “brought.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "paradox",
    "definition": "A statement that seems to contradict itself until you see the point. “The more choices we added, the less anyone chose.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "chiasmus",
    "definition": "Reverse the order of two ideas or grammatical patterns in the second half of a line. “We shape our habits. Our habits shape us.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "assonance",
    "definition": "Echo a vowel sound across nearby stressed words. Hear the long o in “slow boats float home.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "fourteenth rule",
    "definition": "Mark Forsyth’s name for the vividness of a precise number. “We tested 37 handles” gives a clearer picture than “dozens.” Use a number you can verify.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "catachresis",
    "definition": "Stretch a word into an unfamiliar use, sometimes to name a thing that has no term of its own. A table borrows its “legs” from a body.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "litotes",
    "definition": "Make a point by denying its opposite. Calling a six-hour climb “no small feat” acknowledges how hard it was.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "metonymy",
    "definition": "Name something through a close association. In “The kitchen wants a word,” the room stands for the cooks.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "synecdoche",
    "definition": "Use a part to stand for a whole, or the whole for a part. “We need two more pairs of hands” means two more people.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "transferred epithet",
    "definition": "Move a description from the person who feels it to something nearby. In “an anxious wait,” the person waiting feels anxious.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "pleonasm",
    "definition": "Add words the meaning could do without. “I saw it with my own eyes” uses the extra words to insist on firsthand knowledge.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "epanalepsis",
    "definition": "Bring the opening word back at the end of the same clause. “Enough is enough.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "personification",
    "definition": "Give something nonhuman a human action or feeling. “The kettle complained until I switched it off.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "hyperbole",
    "definition": "Exaggerate for emphasis in a way the audience recognises. “That queue went on for miles.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "adynaton",
    "definition": "Take exaggeration all the way to impossibility. “I’ll take that route again when the river runs uphill.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "prolepsis",
    "definition": "Anticipate a detail before introducing it fully. In “Before she spoke, Ana folded the letter,” the pronoun arrives before the name.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "congeries",
    "definition": "Pile up related details or near-synonyms until their combined weight makes the point. “The desk was a museum of receipts, stubs, tickets, slips and tags.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "scesis onomaton",
    "definition": "Build a scene from a string of phrases without a main verb. “A dark platform. Two cold coffees. No train.”",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "peroration",
    "definition": "The closing passage of a speech that brings the argument home and leaves the audience with a reason to act.",
    "category": "Elements of Eloquence",
    "source": "other"
  },
  {
    "term": "ASD-STE100",
    "definition": "Simplified Technical English (STE) is a controlled form of English for technical documents. Issue 9 combines 53 writing rules with a dictionary of approved words and meanings.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "controlled vocabulary",
    "definition": "Rule 1.1. Choose from the STE dictionary or use a technical noun or verb that qualifies for your field.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "part of speech",
    "definition": "Rule 1.2. Check the grammar label on the word. Permission to use a word as a noun does not automatically cover its use as a verb.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "approved meaning",
    "definition": "Rule 1.3. Check what a word is allowed to mean. A familiar second meaning can change an instruction.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "approved word form",
    "definition": "Rule 1.4. Check the listed forms before changing a verb ending or making an adjective comparative.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "technical noun",
    "definition": "Rule 1.5. A specialist name can qualify through an STE category. For example, a menu name can identify part of a software interface.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "technical noun exception",
    "definition": "Rule 1.6. A word rejected for general use can still belong to a recognised technical name. Keep “backup” in “backup file.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "noun used as a verb",
    "definition": "Rule 1.7. A technical name alone gives no permission to turn it into an action. Pair the name with an approved verb.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "standard terminology",
    "definition": "Rule 1.8. Use the name recognised by your organisation or field. Check the product glossary before naming a control.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "short technical name",
    "definition": "Rule 1.9. When you can choose the term, pick a brief name that readers can understand on first sight.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "jargon",
    "definition": "Rule 1.10. Replace local nicknames and team slang with terms a reader outside the team will recognise.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "one name per item",
    "definition": "Rule 1.11. If the screen calls a feature “Inbox,” keep that name throughout the guide. Switching to “message centre” suggests another feature.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "technical verb",
    "definition": "Rule 1.12. A specialised action can qualify through a field such as computing. “Swipe” tells a phone user exactly which gesture to make.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "verb used as a noun",
    "definition": "Rule 1.13. Keep technical verbs in their action role. “Download the file” gives a direct instruction where “perform a download” turns the action into a noun.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "American spelling",
    "definition": "Rule 1.14. Write “color” and “center” by default in STE. Follow a different spelling convention when an official requirement applies.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "multi-word noun",
    "definition": "Rule 2.1. Limit ordinary noun groups to three words. Unpack a longer chain with a phrase such as “the date of the last payment.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "long technical name",
    "definition": "Rule 2.2. Give the full official name first if it exceeds three words. Then define a short form or use hyphens to show which words belong together.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "verb forms",
    "definition": "Rule 3.1. Look up the base form and its listed variants before choosing an ending, especially for irregular verbs.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "simple tenses",
    "definition": "Rule 3.2. Use simple past, present or future for events. STE also permits infinitives, commands and past participles used as adjectives.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "past participle",
    "definition": "Rule 3.3. Use this form to describe a state. In “the closed window,” “closed” tells the reader which window to find.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "auxiliary verb",
    "definition": "Rule 3.4. Avoid chains of helping verbs. For a completed action, shorten “The app has saved the file” to “The app saved the file.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "verb ending in -ing",
    "definition": "Rule 3.5. Reserve this verb form for a technical name or part of one, as in “landing gear.” Use a simple verb for an action.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "active voice",
    "definition": "Rule 3.6. Name who does what. “The app saves your draft.” A description may use the passive voice when the actor is unknown.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "nominalisation",
    "definition": "Rule 3.7. Put the action in an approved verb. Shorten “do an inspection of the seal” to “inspect the seal.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "sentence clarity",
    "definition": "Rule 4.1. Give the reader a short path from subject to action. Split a sentence when its extra clauses hide the point.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "complete wording",
    "definition": "Rule 4.2. Keep the small words that clarify meaning. Write “Do not close the window” in full, even when space is tight.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "vertical list",
    "definition": "Rule 4.3. Put complex alternatives or conditions on separate lines so readers can check each one.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "connecting words",
    "definition": "Rule 4.4. Show how statements relate. “Then” signals sequence, while “because” introduces a reason.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "articles and demonstratives",
    "definition": "Rule 4.5. Use words such as “a,” “the” or “this” where needed. “Open a file” allows a choice. “Open the file” points to a specific one.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "procedural sentence",
    "definition": "Rule 5.1. Keep each sentence in a procedure to 20 words or fewer. Use the counting conventions in section 8.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "one instruction per sentence",
    "definition": "Rule 5.2. Separate actions that happen in sequence. Keep them together when the reader must do them at the same time.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "imperative mood",
    "definition": "Rule 5.3. Give a direct command. “Select Save” makes the reader’s next action clear.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "condition before action",
    "definition": "Rule 5.4. If a reader must check a condition first, put it before the command and separate the two with a comma. “If the file is open, close it.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "informational note",
    "definition": "Rule 5.5. Use a note for extra information. Put anything the reader must do in the steps of the procedure.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "gradual explanation",
    "definition": "Rule 6.1. Start with the whole system and its purpose. Introduce the parts after readers know where each one fits.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "key words and phrases",
    "definition": "Rule 6.2. Repeat a familiar term to lead into the next point. “The app creates a draft. The draft stays on your device.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "descriptive sentence",
    "definition": "Rule 6.3. Allow up to 25 words per sentence when explaining how something works. Procedures have a shorter limit.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "paragraph grouping",
    "definition": "Rule 6.4. Put related facts together so the reader can find the complete explanation in one place.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "single-topic paragraph",
    "definition": "Rule 6.5. Start a new paragraph when the subject changes. Give account recovery its own space after sign-in.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "paragraph length",
    "definition": "Rule 6.6. Stop at six sentences per paragraph. For a longer explanation, find a natural change of focus and split there.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "signal word",
    "definition": "Rule 7.1. Choose the safety heading that matches the risk level under the applicable documentation standard.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "safety instruction",
    "definition": "Rule 7.2. Lead with the precise action to take or the condition that makes the instruction apply.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "risk explanation",
    "definition": "Rule 7.3. Tell the reader what can go wrong. A specific consequence explains why the precaution matters.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "semicolon",
    "definition": "Rule 8.1. STE excludes this punctuation mark. A full stop can separate two complete thoughts.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "hyphenation",
    "definition": "Rule 8.2. Connect words that work as a unit. The hyphen in “two-page report” shows what the number describes.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "parentheses",
    "definition": "Rule 8.3. Use round brackets for details such as figure references, item numbers, abbreviations, alternatives or short explanations.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "list word count",
    "definition": "Rule 8.4. A colon introducing a vertical list ends the lead-in for counting purposes. Count each list item separately.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "parenthetical word count",
    "definition": "Rule 8.5. Count the entire passage inside parentheses as one word. “(See figure 3)” takes one place in the sentence limit.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "STE word count",
    "definition": "Rule 8.6. Count a number with its unit, an abbreviation, an identifier, a quotation, a title, a label or a proper name as one word each. “15 mm” counts as one.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "hyphenated word count",
    "definition": "Rule 8.7. A correctly hyphenated expression such as “read-only” counts as one word.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "sentence restructuring",
    "definition": "Rule 9.1. If swapping one word makes the sentence awkward, rebuild it around the intended meaning.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "restricted meaning",
    "definition": "Rule 9.2. Check the word in its actual context. The STE verb “wear” describes damage from friction, so choose a different verb for clothing.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "phrasal verb",
    "definition": "Rule 9.3. Avoid combining ordinary words into a new idiomatic action. “Cancel the test” makes the meaning of “call off the test” explicit.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "consistent wording",
    "definition": "Rule 9.4. Use the same phrasing for repeated tasks. A change in the wording can suggest a change in the procedure.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "conjunction “that”",
    "definition": "GR-1. Keep “that” when it helps readers see the next clause. “Make sure that the screen is clear.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "ambiguous “with”",
    "definition": "GR-2. Check whether “with” identifies a tool, a feature or a companion. Rewrite the instruction if two readings are possible.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "pronoun reference",
    "definition": "GR-3. If “it” could refer to two different things, repeat the name of the one you mean.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "standalone “this”",
    "definition": "GR-4. Add a noun when “this” could refer to several earlier events. “This delay” tells readers which problem you mean.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "false friends",
    "definition": "GR-5. Similar words in two languages can mean different things. Portuguese “atualmente” means “currently,” which can trip up a writer reaching for “actually.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "Latin abbreviations",
    "definition": "GR-6. Spell out “for example” where “e.g.” could slow the reader down. Drop it if the sentence already makes the example clear.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "inclusive language",
    "definition": "GR-7. Use neutral job titles and address the reader directly. “Enter your name” works for anyone completing the form.",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "possessive form",
    "definition": "GR-8. An apostrophe can show ownership. If the relationship is unclear, spell it out with a phrase such as “the name of the file.”",
    "category": "ASD-STE100",
    "source": "other"
  },
  {
    "term": "Skinner box",
    "definition": "A chamber B. F. Skinner used to study how consequences affect behavior. A rat might press a lever to receive food. Also called an operant conditioning chamber.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "operant conditioning",
    "definition": "Learning from what follows an action. A player who earns points for exploring may start checking every side path.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "classical conditioning",
    "definition": "Learning that one event predicts another. After enough urgent messages, the notification sound alone may make you tense.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "conditioned stimulus",
    "definition": "A cue that comes to trigger a learned response. The opening notes of a game can make a regular player feel excited.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "stimulus generalization",
    "definition": "A learned response carries over to a similar cue. A chime in a new app makes you reach for your phone just like your message alert.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "stimulus discrimination",
    "definition": "Learning which differences between cues matter. You learn to distinguish the sound of a new message from the sound of a sent one.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "positive reinforcement",
    "definition": "Adding a consequence that makes an action more frequent. A learner practices more often after receiving helpful feedback on each attempt.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "negative reinforcement",
    "definition": "Removing something unpleasant makes an action more frequent. If muting a noisy channel brings relief, you may mute the next one sooner.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "positive punishment",
    "definition": "Adding a consequence that makes an action less frequent. A harsh error sound might make beginners stop trying unfamiliar tools.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "negative punishment",
    "definition": "Taking away something valued makes an action less frequent. A player takes fewer shortcuts after a shortcut costs them a turn.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "reinforcement schedule",
    "definition": "The rule that links an action to a payoff. Check whether the payoff depends on elapsed time, the number of attempts or both.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "continuous reinforcement",
    "definition": "Every occurrence of an action earns a reinforcing consequence. Each correct answer earns a token the learner values.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "intermittent reinforcement",
    "definition": "Only some occurrences of a behavior earn a payoff. Also called partial reinforcement. A player finds treasure in some chests and nothing in others.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "fixed interval schedule",
    "definition": "The first response after a set time earns a reward. After each collection, a garden makes the next harvest available exactly an hour later.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "variable interval schedule",
    "definition": "The first response after a changing wait earns a reward. Fruit ripens at unpredictable times, and the next visit collects it.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "shaping",
    "definition": "Reinforce closer and closer attempts at a skill. A drawing tutor first accepts any loop, then a closed loop, then a smooth circle.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "extinction",
    "definition": "A learned response weakens when the consequence that sustained it stops. If refreshing never reveals anything new, people may refresh less.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "spontaneous recovery",
    "definition": "A learned response that faded can briefly return after a break. A returning player tries the old shortcut again.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "observational learning",
    "definition": "Picking up a behavior by watching someone else. A new teammate learns how to group layers by seeing a designer do it.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "self-efficacy",
    "definition": "The belief that you can handle a specific task. Editing one photo successfully can make the next edit feel within reach.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "self-determination theory",
    "definition": "A theory of motivation that highlights three psychological needs. People benefit from having a say, feeling capable and connecting with others.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "autonomy",
    "definition": "The sense that you choose your own actions. A learner can pick a goal and revise it without a penalty.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "competence",
    "definition": "The feeling of being effective at what you do. A side-by-side replay lets a musician hear a passage they can now play cleanly.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "relatedness",
    "definition": "Feeling connected to and cared for by others. A personal reply from a study partner can make practice feel less lonely.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "psychological reactance",
    "definition": "The urge to reclaim a freedom that feels threatened. A mandatory sharing screen can make someone less willing to share.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "confirmation bias",
    "definition": "Giving more weight to evidence that agrees with an existing belief. A team reads praise for a redesign and skips the complaints.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "availability heuristic",
    "definition": "Judging frequency by how easily examples come to mind. One memorable complaint can make a rare problem seem common.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "fundamental attribution error",
    "definition": "Overlooking the situation when explaining someone else’s behavior. A team calls people careless before noticing that the form clears itself.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "halo effect",
    "definition": "A favorable overall impression colors a separate judgment. A polished demo may make a presenter’s unsupported claims seem more credible.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "inattentional blindness",
    "definition": "Missing something visible because attention is elsewhere. A person copying a long code may overlook an alert above the field.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "chunking",
    "definition": "Grouping details into units that are easier to hold in mind. A six-digit code becomes two groups of three digits.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "distributed practice",
    "definition": "Spreading practice across several sessions. A vocabulary app can bring yesterday’s words back in short quizzes through the week.",
    "category": "Psychology",
    "source": "other"
  },
  {
    "term": "Fogg Behavior Model",
    "definition": "In BJ Fogg’s B=MAP model, behavior depends on motivation, ability and a prompt coming together. Does the person want to do it? Can they do it now? What reminds them to act?",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "motivation",
    "definition": "In B=MAP, how much someone wants to act at this moment. A deadline can make a task feel worth doing today.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "ability",
    "definition": "In B=MAP, how easy the action is for this person right now. A saved address can make checkout possible with one hand.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "prompt",
    "definition": "In B=MAP, the cue to act now. A calendar alert can prompt someone to join a meeting. Fogg previously called this a trigger.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "action line",
    "definition": "The curve on Fogg’s chart that marks when motivation and ability are sufficient for a prompt to work. A harder task usually needs more motivation.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "ability chain",
    "definition": "A way to find what makes an action hard. Look for the tightest constraint on time, money, physical effort, mental effort or fit with routine.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "spark",
    "definition": "A prompt that adds a reason to act when someone can do the task but feels little motivation. “Your friends are ready to play.”",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "facilitator",
    "definition": "A prompt that makes the task easier for someone who already wants to act. A reminder opens the unfinished form at the next question.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "signal",
    "definition": "A prompt that simply reminds someone who is willing and able. A soft chime tells the group it is time to begin.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "aspiration",
    "definition": "A broad aim such as “read more.” Fogg’s method starts by finding specific actions that could bring the aim closer.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "target behavior",
    "definition": "The precise action a person will take. A reader opens the saved article after lunch and reads the first paragraph.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "Swarm of Behaviors",
    "definition": "Fogg’s exercise for generating many actions that could serve one aim. To read more, you might borrow a book, save an essay or join a club.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "crispification",
    "definition": "Fogg and David Ngo’s method for making an action unambiguous. “Keep in touch” becomes “I call my sister on Sunday after breakfast.”",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "focus mapping",
    "definition": "Sort candidate actions by how much they would help and how realistic they are for the person. The result is a Focus Map.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "golden behavior",
    "definition": "A high-impact action the person wants to take and can realistically carry out. Choose it before designing reminders.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "Tiny Habits",
    "definition": "BJ Fogg’s method for starting small. Tie an easy action to an existing routine and celebrate immediately afterward.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "anchor moment",
    "definition": "A reliable point in an existing routine that cues the new habit. Closing the laptop can remind you to write tomorrow’s first task.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "tiny behavior",
    "definition": "The smallest practical version of an action. On a busy day, writing one sentence can be the whole writing habit.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "celebration",
    "definition": "In Tiny Habits, something you do right after the action to feel successful. A private smile can be enough.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "Shine",
    "definition": "Fogg’s word for the feeling of success a celebration aims to create. Think of the quiet “I did it” after your first working prototype.",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "habit recipe",
    "definition": "A plan that links an anchor, a tiny action and a celebration. “After I pour my tea, I write one line in my journal and smile.”",
    "category": "BJ Fogg",
    "source": "other"
  },
  {
    "term": "sneaking",
    "definition": "Someone commits before learning a material detail of the deal. Check what the buyer knows when they make each choice.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "forced action",
    "definition": "An unrelated demand blocks a task. A photo editor insists on access to contacts before it will crop a picture.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "comparison prevention",
    "definition": "Differences in presentation make options hard to compare. One plan quotes a weekly price per seat and another an annual price per team.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "hidden costs",
    "definition": "Required fees appear late in checkout. This form of drip pricing can make the advertised price impossible to pay.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "hidden subscription",
    "definition": "A purchase or trial quietly creates recurring charges. Unexpected renewal after a trial is also called forced continuity.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "preselection",
    "definition": "A choice that benefits the provider is already checked. A paid warranty should require an explicit choice.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "hard to cancel",
    "definition": "A subscription takes seconds to start but hours to end. Also called a roach motel. Compare the steps and channels in both directions.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "visual interference",
    "definition": "The layout obscures an important choice. A large acceptance button can draw attention away from a faint refusal link.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "fake social proof",
    "definition": "Invented activity makes an offer look popular. A notice names a recent buyer even when no purchase occurred.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "trick wording",
    "definition": "Confusing language leads people to choose the opposite of what they meant. “Uncheck to avoid opting out” is a warning sign.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "disguised ads",
    "definition": "Paid placements imitate the surrounding content or controls. A banner that looks like the page’s download button can send readers elsewhere.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "fake scarcity",
    "definition": "A false claim about limited supply pressures a decision. A shop shows “only two left” for a download with unlimited copies.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "addictive design",
    "definition": "Features exploit vulnerabilities to encourage compulsive use. Check whether people can stop at the point they intended.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "nagging",
    "definition": "Repeated requests interrupt a task after someone has already declined. A permission pop-up returns every time the app opens.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "currency confusion",
    "definition": "Virtual money obscures the cash price. A game sells gems in awkward bundles and lists items only in gems. Show the real price alongside.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "sneak into basket",
    "definition": "A product appears in the cart without the shopper adding it. Review the cart for extras such as insurance or donations.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "bait and switch",
    "definition": "A promise draws someone in, then the offer or action changes. A button labeled “View receipt” opens a sales pitch instead.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "friend spam",
    "definition": "An app uses contacts to send invitations that a person never agreed to send. Finding friends and messaging them need separate choices.",
    "category": "Dark patterns",
    "source": "other"
  },
  {
    "term": "speedpainting",
    "definition": "A painting approach in which an artist throws loose, random strokes onto the canvas, often with a palette knife or large brush, to create chaos and spot interesting shapes, then develops and refines those shapes into a finished piece. Lauren uses it as a model for working with agents: have them swarm on several rough, divergent prototypes so you can mine the unusual ones and refine what works.",
    "category": "Design styles",
    "source": "poteto"
  },
  {
    "term": "rageprompting",
    "definition": "Lauren's term for driving a swarm of AI agents with forceful, demanding prompts, sometimes seeded with random words, so they produce many varied or extreme results to choose from. She suggests it as another way to get maximum variety when exploring rough prototypes.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "skill compression",
    "definition": "When a skill or craft that used to be gated behind expert knowledge and expensive equipment becomes accessible to a new audience of creators. Lauren's example is filmmaking: once only professionals with costly gear could do it, now anyone with a phone and creativity can make compelling content. As the technical details fade, the craft shifts from knowing the tools to using them creatively.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "Global Illumination (GI)",
    "definition": "Lighting that includes indirect light: light that has bounced off surfaces before reaching the eye, so shadows and colors are shaped by the whole scene, not just direct light sources.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Real-time GI",
    "definition": "Global illumination computed while the game runs, so indirect light reacts immediately to moving objects, changing lights and time of day.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Baked GI",
    "definition": "Global illumination precomputed offline and stored (for example in lightmaps), giving high-quality indirect light cheaply at runtime but not reacting to changes.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Lightmaps",
    "definition": "Textures that store precomputed lighting for static surfaces, so baked light and shadows can be shown without recalculating them each frame.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Light Probes",
    "definition": "Points placed in a scene that store incoming light from all directions, used to light dynamic objects with the surrounding baked or captured illumination.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Irradiance Volumes",
    "definition": "A 3D grid of light probes spread through a space, letting moving objects pick up smoothly interpolated indirect lighting wherever they are.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "DDGI (Dynamic Diffuse Global Illumination)",
    "definition": "A real-time GI technique that updates a grid of probes every frame using ray tracing, so diffuse indirect light responds to moving lights and geometry.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Radiance Cache",
    "definition": "Stored lighting samples, such as probes or voxels, that later shading lookups reuse instead of tracing new rays, making indirect light cheaper to compute.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Surfel GI",
    "definition": "Global illumination that represents surfaces as small discs (surfels) that gather and exchange light, used to compute indirect lighting efficiently.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Voxel GI (VXGI)",
    "definition": "Global illumination that stores scene geometry and lighting in a 3D grid of voxels and traces through it to approximate indirect light and occlusion.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Screen-Space GI (SSGI)",
    "definition": "Indirect lighting approximated from information already on screen (depth and color buffers), cheap but missing anything off screen or hidden.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Lumen-style Hybrid GI",
    "definition": "A real-time GI system like Unreal's Lumen that combines several methods (screen traces, surface caches, distance fields or ray tracing) and switches between them by distance and quality.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Multi-Bounce Indirect Light",
    "definition": "Indirect light that has reflected off more than one surface, filling in darker areas and carrying color from surface to surface.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Color Bleeding",
    "definition": "The tint that indirect light picks up from the surfaces it bounces off, such as red light spilling from a red wall onto a nearby white floor.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Sky Light",
    "definition": "A light that represents illumination coming from the sky or environment in all directions, filling shadowed areas with ambient light.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Skylight Occlusion",
    "definition": "Darkening of sky lighting in places the sky can't reach, such as under overhangs or inside rooms, so ambient light doesn't look flat.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Bent Normals",
    "definition": "Normals bent toward the average unoccluded direction, used to aim ambient or sky lighting and improve ambient occlusion.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Spherical Harmonics (SH) Lighting",
    "definition": "A compact mathematical way to store and evaluate smoothly varying light from all directions, often used for probes and low-frequency ambient lighting.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Image-Based Lighting (IBL)",
    "definition": "Lighting a scene from an image of the surroundings, usually a cube map, so surfaces pick up realistic reflections and ambient light from their environment.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "HDRI Environment Lighting",
    "definition": "Using a high dynamic range image of a real or rendered environment to light and reflect in a scene, capturing bright sources like the sun accurately.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Physical Sun & Sky",
    "definition": "A sky and sunlight model based on atmospheric scattering, producing believable sky colors, sun brightness and horizon haze for a given sun position.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Directional Light",
    "definition": "A light whose rays are all parallel, as if coming from infinitely far away, typically used for the sun or moon.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Point / Spot / Rect / Area Lights",
    "definition": "Common local light types: point lights shine in all directions from a point, spot lights cast a cone, and rect or area lights emit from a surface, giving softer shadows.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "LTC Area Lights",
    "definition": "Area light shading using Linearly Transformed Cosines, an efficient analytic method for rendering highlights and lighting from rectangular or polygonal area lights.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "IES Light Profiles",
    "definition": "Real-world light distribution data (from the Illuminating Engineering Society) that describes how a fixture's brightness varies by direction, used to reproduce realistic lamp patterns.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Light Functions / Gobos / Cookies",
    "definition": "Textures or masks placed in front of a light that shape its beam into patterns, such as window frames, leaves or moving clouds.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Emissive Lighting",
    "definition": "Light that comes from surfaces marked as glowing, such as screens, neon signs or lava, which can also light nearby objects when GI is used.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Practical Lights",
    "definition": "Light sources that are visible in the scene itself, like lamps, candles or signs, as opposed to lights added only for the camera.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Motivated Lighting",
    "definition": "Lighting designed so every light appears to come from a believable source in the scene, such as a window, lamp or fire.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Three-Point Lighting",
    "definition": "A classic setup with a key light, a fill light and a back or rim light, used to shape a subject and separate it from the background.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Rim Light",
    "definition": "A light placed behind or to the side of a subject that traces a bright edge along its outline, separating it from the background.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Bounce Card / Fill Light",
    "definition": "A secondary light, or a surface that reflects light, used to brighten shadows so the dark side of a subject keeps visible detail.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Light Portals",
    "definition": "Marked openings such as windows or doorways that tell a light baker where important outside light enters, helping it sample that light more accurately.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Clustered Forward / Deferred Lighting",
    "definition": "Lighting that divides the view into 3D clusters and assigns lights to each, so many lights can be rendered efficiently in forward or deferred pipelines.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Tiled Lighting",
    "definition": "Lighting that splits the screen into tiles and builds a list of lights affecting each tile, reducing the cost of rendering many lights.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Many-Light Sampling",
    "definition": "Techniques for rendering scenes with thousands of lights by choosing and sampling only the most important lights for each pixel.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "ReSTIR",
    "definition": "Reservoir-based Spatiotemporal Importance Resampling, a technique that reuses good light samples across pixels and frames to render many lights with few samples.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "MegaLights-style Stochastic Lighting",
    "definition": "An approach like Unreal's MegaLights that stochastically samples many shadow-casting lights per pixel and denoises the result, allowing large numbers of dynamic shadowed lights.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Light Leaking Prevention",
    "definition": "Fixing unwanted light passing through walls or thin geometry, often caused by low-resolution shadows, lightmaps or GI approximations.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Physically Based Light Units (Lux, Lumens, Candela)",
    "definition": "Setting light brightness in real photometric units: lux for illuminance, lumens for total light output and candela for intensity, so lights relate to each other realistically.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Kelvin Color Temperature",
    "definition": "Describing a light's color by the temperature of a glowing black body in kelvin, from warm orange at low values to cool blue at high values.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Time-of-Day Lighting",
    "definition": "Lighting that changes with the in-game time, moving the sun and moon and shifting sky color, light intensity and shadows.",
    "category": "Lighting",
    "source": "other"
  },
  {
    "term": "Shadow Maps",
    "definition": "Depth textures rendered from a light's point of view, compared against scene depth to decide which pixels are in shadow.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Cascaded Shadow Maps (CSM)",
    "definition": "Shadow maps split into several slices by distance from the camera, giving sharp shadows nearby and covering far distances for directional lights like the sun.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Cascade Blending",
    "definition": "Smoothly blending between neighboring cascades in cascaded shadow maps so the change in shadow resolution isn't visible as a line.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Virtual Shadow Maps",
    "definition": "Very high-resolution shadow maps split into pages that are allocated and cached only where needed, giving detailed shadows over large areas.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "PCF Soft Shadows",
    "definition": "Percentage-Closer Filtering, which averages several shadow map comparisons around a point to soften shadow edges.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "PCSS (Percentage-Closer Soft Shadows)",
    "definition": "A shadow technique where the blur grows with distance between the shadow caster and receiver, producing contact-hardening shadows.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Contact Shadows",
    "definition": "Short shadows cast close to where objects touch surfaces, often traced in screen space to add grounding detail that shadow maps miss.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Screen-Space Shadows",
    "definition": "Shadows computed by tracing rays through the depth buffer, adding fine shadow detail on screen at low cost but missing off-screen casters.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Distance Field Shadows",
    "definition": "Shadows traced through a signed distance field representation of the scene, giving soft shadows from distant objects cheaply.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Capsule Shadows",
    "definition": "Soft shadows approximated from simple capsule shapes fitted to characters, used as a cheap way to ground characters and objects.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Ray-Traced Shadows",
    "definition": "Shadows computed by tracing rays toward light sources, producing accurate shapes and naturally soft penumbras from area lights.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Cloud Shadows",
    "definition": "Shadows cast on the ground and scene by clouds overhead, often from a projected cloud or cookie texture that moves with the wind.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Shadow Bias / Slope Bias",
    "definition": "Offsets applied when comparing depths in shadow maps to prevent shadow acne, with slope-scaled bias adjusting for surfaces angled away from the light.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Ambient Occlusion (AO)",
    "definition": "Shading that darkens creases, corners and contact points where ambient light is blocked, adding depth and grounding to objects.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "SSAO",
    "definition": "Screen-Space Ambient Occlusion, which estimates ambient occlusion from the depth buffer, a cheap real-time approximation.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "HBAO+",
    "definition": "An NVIDIA horizon-based ambient occlusion technique that improves on SSAO with more accurate, higher-quality occlusion.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "GTAO",
    "definition": "Ground Truth Ambient Occlusion, a screen-space AO method that integrates visibility over the horizon for results closer to ray-traced occlusion.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Ray-Traced AO (RTAO)",
    "definition": "Ambient occlusion computed by tracing rays into the scene, giving accurate occlusion of off-screen and distant geometry.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Distance Field AO",
    "definition": "Ambient occlusion computed from distance fields, allowing occlusion from larger and off-screen objects at moderate cost.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Baked AO",
    "definition": "Ambient occlusion precomputed offline and stored in textures or vertex data, adding contact shading with no runtime cost.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Specular Occlusion",
    "definition": "Darkening of reflections and specular highlights in areas where surrounding geometry blocks incoming light, keeping shiny surfaces from looking too bright in crevices.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Micro-Shadowing",
    "definition": "Small-scale shadowing derived from a normal map and ambient occlusion, darkening tiny surface details that the main shadow misses.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Horizon-Based Occlusion",
    "definition": "An ambient occlusion approach that finds the horizon angle in several directions around each pixel and uses it to estimate how much light is blocked.",
    "category": "Shadows & Occlusion",
    "source": "other"
  },
  {
    "term": "Screen-Space Reflections (SSR)",
    "definition": "Reflections computed by tracing rays through the depth buffer using only on-screen information, cheap but missing anything off screen.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Hi-Z SSR",
    "definition": "Screen-space reflections that trace through a hierarchical depth (Hi-Z) buffer, skipping empty space in large steps for faster, longer traces.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Reflection Probes",
    "definition": "Captured images of the surroundings, usually cube maps, placed in a scene so reflective surfaces can show their environment.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Reflection Captures",
    "definition": "Stored snapshots of the environment from a point in the scene, used as the reflection source for nearby surfaces.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Box-Projected / Parallax-Corrected Cubemaps",
    "definition": "Adjusting reflection cube map lookups as if the environment were a box around the probe, so reflections line up correctly with nearby room geometry.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Planar Reflections",
    "definition": "Reflections rendered from a mirrored camera for flat surfaces like floors, mirrors or calm water, accurate but only for planes.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Ray-Traced Reflections",
    "definition": "Reflections computed by tracing rays into the scene, capturing off-screen objects and accurate shapes.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Hybrid Reflections (SSR + RT Fallback)",
    "definition": "Reflections that use screen-space tracing where possible and fall back to ray tracing or probes when the screen-space ray misses or leaves the screen.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Stochastic SSR",
    "definition": "Screen-space reflections that trace randomly jittered rays and denoise over time, producing rough, glossy reflections more cheaply.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Glossy Reflections",
    "definition": "Blurred reflections on semi-rough surfaces, as opposed to sharp mirror reflections, with blur increasing with roughness.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Fresnel",
    "definition": "The effect where surfaces reflect more light at grazing angles than when viewed straight on, such as water looking mirror-like near the horizon.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Specular Highlights",
    "definition": "Bright spots where a light source is reflected directly toward the viewer on a shiny surface.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Specular Anti-Aliasing",
    "definition": "Techniques that reduce flickering and shimmering in specular highlights, often by adjusting roughness based on normal map variation.",
    "category": "Reflections",
    "source": "other"
  },
  {
    "term": "Hardware Ray Tracing",
    "definition": "Ray tracing accelerated by dedicated GPU hardware, such as RT cores, which speeds up ray-triangle and ray-box intersection tests.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "Ray Queries / Inline Ray Tracing",
    "definition": "A way to cast rays directly from any shader stage without a separate ray tracing pipeline, useful for effects like shadows or ambient occlusion.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "BVH (Bounding Volume Hierarchy)",
    "definition": "A tree of nested bounding boxes around scene geometry that lets ray tracing skip large empty regions quickly.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "TLAS / BLAS",
    "definition": "The two levels of a ray tracing acceleration structure: the bottom level (BLAS) holds a mesh's triangles, and the top level (TLAS) holds instances of those meshes in the scene.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "RT Global Illumination (RTGI)",
    "definition": "Global illumination computed with ray tracing, tracing rays from surfaces to gather bounced light.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "RT Reflections",
    "definition": "Reflections computed with ray tracing, showing accurate reflections of objects whether or not they are on screen.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "RT Shadows",
    "definition": "Shadows computed with ray tracing, giving accurate shapes and soft edges from area lights.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "RT Translucency",
    "definition": "Ray-traced handling of light passing through translucent materials such as glass, leaves or thin fabric.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "RT Caustics",
    "definition": "Light patterns formed when rays are focused by reflection or refraction through curved or transparent surfaces, computed with ray or path tracing.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "Path Tracing",
    "definition": "A rendering method that traces many random light paths per pixel, including multiple bounces, to simulate lighting, reflections, shadows and GI in one physically based way.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "Denoising",
    "definition": "Removing noise from images rendered with few ray-traced samples, using spatial and temporal filtering to produce a clean result.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "SVGF / Temporal Denoiser",
    "definition": "Spatiotemporal Variance-Guided Filtering, a denoiser that reuses samples across frames and filters based on estimated variance to clean noisy ray-traced images.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "NRD-style Denoising",
    "definition": "Denoising like NVIDIA's Real-time Denoisers (NRD), which clean noisy ray-traced signals such as shadows, AO and GI using temporal and spatial filtering.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "Importance Sampling",
    "definition": "Choosing random samples with higher probability where they contribute most, such as toward bright lights, to reduce noise in Monte Carlo rendering.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "Blue Noise Sampling",
    "definition": "Using sample patterns with blue-noise properties, where errors look like fine grain rather than clumps, so noise is less noticeable and easier to denoise.",
    "category": "Ray Tracing & Path Tracing",
    "source": "other"
  },
  {
    "term": "PBR (Physically Based Rendering)",
    "definition": "A shading approach based on physical light behavior, using consistent material properties so surfaces look plausible under any lighting.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Metallic / Roughness Workflow",
    "definition": "A PBR material setup where a metallic map separates metals from non-metals and a roughness map controls how sharp or blurred reflections are.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Albedo / Base Color",
    "definition": "The intrinsic color of a surface without lighting or shadows, the base color input in PBR materials.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Normal Maps",
    "definition": "Textures that store surface direction per pixel, making a flat surface appear to have bumps and fine detail when lit.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Detail Normal Maps",
    "definition": "Small, often tiled normal maps blended over a base normal map to add fine surface detail up close.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Roughness Maps",
    "definition": "Textures that vary surface roughness across a material, controlling where reflections are sharp or blurry.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Height Maps",
    "definition": "Grayscale textures storing surface height, used for displacement, parallax effects or blending materials.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Parallax Occlusion Mapping (POM)",
    "definition": "A technique that shifts texture lookups based on view angle and a height map, making flat surfaces look deeply bumpy with self-occlusion.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Displacement",
    "definition": "Moving a mesh's vertices according to a height map or texture, creating real geometric surface detail.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Tessellation",
    "definition": "Subdividing mesh triangles into smaller ones, often on the GPU, to add detail for displacement or smooth curves.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Micro-Displacement",
    "definition": "Very fine displacement of a highly subdivided surface, adding small geometric detail such as pores, cracks or fabric weave.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Triplanar Mapping",
    "definition": "Projecting textures onto a surface from three directions (X, Y, Z) and blending them, avoiding UV unwrapping on rocks, terrain or cliffs.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Layered Materials",
    "definition": "Materials built from stacked layers, such as metal under paint or dirt, blended with masks to create complex surfaces.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Material Blending",
    "definition": "Mixing two or more materials across a surface using masks, vertex colors or height, such as grass fading into dirt.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Vertex Color Blending",
    "definition": "Using colors painted on mesh vertices to blend between materials or textures.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Height-Based Blending",
    "definition": "Blending materials using their height maps so one material fills the gaps of another, like dirt settling into cracks between stones.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Clear Coat",
    "definition": "A material layer simulating a thin transparent coating over a base, such as car paint or lacquer, adding a second sharper reflection.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Anisotropy",
    "definition": "Reflections stretched along a direction, seen on brushed metal, hair or satin.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Sheen",
    "definition": "A soft, fabric-like highlight at grazing angles, used for cloth such as velvet or satin.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Thin-Film Iridescence",
    "definition": "Rainbow color shifts caused by light interfering in a thin surface layer, seen on soap bubbles, oil slicks or beetle shells.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Subsurface Scattering (SSS)",
    "definition": "Light entering a translucent material, scattering inside and exiting nearby, giving a soft glow to skin, wax, marble or leaves.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Screen-Space Subsurface Scattering",
    "definition": "Approximating subsurface scattering by blurring lighting in screen space, a cheap way to soften skin shading.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Translucency",
    "definition": "The way light passes through a material and lights its other side, as with leaves, paper or thin curtains.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Two-Sided Foliage Shading",
    "definition": "Shading thin leaves on both faces so the back side is lit when light passes through, avoiding black-looking foliage.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Transmission",
    "definition": "Light passing through a material to the other side, used for glass, thin surfaces and subsurface effects.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Multi-Scatter Energy Compensation",
    "definition": "Correcting the energy lost by single-scattering shading models on rough surfaces, so rough metals and materials don't look too dark.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "GGX / Microfacet BRDF",
    "definition": "A widely used physically based reflection model that treats a surface as many tiny facets, with a GGX distribution controlling highlight shape.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Detail Textures",
    "definition": "High-frequency textures layered over base textures to add fine detail when the camera is close.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Texture Atlases",
    "definition": "Large textures that pack many smaller images together, reducing texture switches and draw calls.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Trim Sheets",
    "definition": "Textures containing strips of reusable details like borders, panels and moldings, mapped onto many models to save texture memory.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Tileable Textures",
    "definition": "Textures that repeat seamlessly, so they can cover large surfaces without visible seams.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Texture Bombing / Anti-Tiling",
    "definition": "Breaking up visible repetition in tiled textures by randomly varying placement, rotation or blending of texture patches.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Stochastic Texturing",
    "definition": "Tiling textures with randomized offsets and blending so repeated patterns are hidden without obvious seams.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Decals",
    "definition": "Images projected or placed onto surfaces to add details like bullet holes, posters, stains or cracks without changing the base mesh.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Deferred Decals",
    "definition": "Decals applied during deferred rendering by projecting onto the G-buffer, letting them conform to existing geometry.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Mesh Decals",
    "definition": "Decals made of actual geometry placed slightly above a surface, useful when projection decals would distort.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Wear & Tear / Edge Wear",
    "definition": "Surface detail showing use, such as scratches, chipped paint and worn edges, often driven by curvature or masks.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Weathering",
    "definition": "Surface changes caused by exposure over time, such as fading, rust, staining or erosion.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Grime / Dirt Masks",
    "definition": "Masks that control where dirt and grime appear on a surface, often in crevices, corners or low areas.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Curvature Maps",
    "definition": "Textures showing convex and concave areas of a mesh, used to place edge wear on ridges or dirt in crevices.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Wetness / Rain Puddles",
    "definition": "Material effects that make surfaces look wet, darkening colors, lowering roughness and adding puddles in low areas.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Snow Accumulation",
    "definition": "Adding snow on top-facing surfaces based on normals and exposure, often blended by height or world direction.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Moss / Age Layers",
    "definition": "Layers of moss or aging added to surfaces over time, often placed by orientation, moisture or masks.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Procedural Materials",
    "definition": "Materials generated from rules and noise functions rather than painted textures, easily varied and resolution independent.",
    "category": "Materials & Surfaces",
    "source": "other"
  },
  {
    "term": "Level of Detail (LOD)",
    "definition": "Using simpler versions of a model as it gets farther from the camera, saving rendering cost where detail isn't visible.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "HLOD (Hierarchical LOD)",
    "definition": "Combining groups of distant objects into a single simplified mesh, reducing draw calls for far-away parts of a scene.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Virtual Geometry (Nanite-style)",
    "definition": "Geometry systems like Unreal's Nanite that stream and render very detailed meshes as small clusters, choosing detail per pixel automatically.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Meshlets / Cluster Culling",
    "definition": "Splitting meshes into small clusters (meshlets) that can be culled and processed individually on the GPU.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "GPU-Driven Rendering",
    "definition": "Letting the GPU decide what to draw, doing culling and building draw commands itself to reduce CPU overhead.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Indirect Draw",
    "definition": "Draw calls whose parameters are supplied from GPU memory, allowing the GPU to issue draws without CPU involvement.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Instancing",
    "definition": "Drawing many copies of the same mesh in a single draw call, each with its own transform or properties.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Hierarchical Instanced Meshes",
    "definition": "Instanced mesh rendering organized in a hierarchy, allowing per-instance culling and LOD for large numbers of copies such as foliage.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Impostors",
    "definition": "Flat images or simple geometry that stand in for complex 3D objects at a distance.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Octahedral Impostors",
    "definition": "Impostors that store views of an object from many directions in an octahedral layout and blend between them as the camera moves.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Billboards",
    "definition": "Flat quads that rotate to face the camera, used for particles, distant trees or sprites.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Mesh Simplification",
    "definition": "Reducing a mesh's polygon count while keeping its overall shape, used to create LODs.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Bevel / Chamfer Edges",
    "definition": "Angled or rounded edges on models that catch highlights, making objects look more realistic than perfectly sharp edges.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Weighted Normals",
    "definition": "Vertex normals weighted by face area or angle, giving cleaner shading on hard-surface models with bevels.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Smoothing Groups",
    "definition": "Groups of faces that share smooth shading, controlling where a model appears smooth or has hard edges.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Silhouette Detail",
    "definition": "Detail along an object's outline, such as bumps or breaks, that makes its shape readable and interesting.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Kitbashing",
    "definition": "Building new models or scenes by combining pieces from existing model kits or asset libraries.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Modular Assets",
    "definition": "Reusable pieces built to fit together, such as walls, floors and corners, used to assemble levels quickly and consistently.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Frustum Culling",
    "definition": "Skipping objects outside the camera's view volume (frustum) so they aren't rendered.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Occlusion Culling",
    "definition": "Skipping objects hidden behind other objects so they aren't rendered.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Hi-Z Occlusion",
    "definition": "Occlusion culling that tests objects against a hierarchical depth (Hi-Z) buffer, often on the GPU, to reject hidden objects quickly.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Distance Culling",
    "definition": "Hiding objects beyond a set distance from the camera to save rendering cost.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Streaming",
    "definition": "Loading and unloading assets as needed while the game runs, so large worlds fit in memory.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Virtual Texturing",
    "definition": "Splitting large textures into tiles (pages) and loading only the ones visible on screen, allowing very high-resolution texturing.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Runtime Virtual Texturing",
    "definition": "Rendering material output, such as blended terrain, into a virtual texture at runtime so it can be reused cheaply by other objects.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Mipmapping",
    "definition": "Storing smaller prefiltered versions of a texture and using them at a distance, reducing aliasing and improving performance.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Texture Streaming",
    "definition": "Loading texture mip levels on demand based on what is visible, keeping memory use down.",
    "category": "Geometry & Detail",
    "source": "other"
  },
  {
    "term": "Physical Sky Atmosphere",
    "definition": "A sky rendered by simulating atmospheric scattering of sunlight, producing realistic colors and gradients through the day.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Rayleigh Scattering",
    "definition": "Scattering of light by air molecules, stronger for shorter wavelengths, which makes the sky blue and sunsets red.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Mie Scattering",
    "definition": "Scattering of light by larger particles like dust and water droplets, creating haze and the bright glow around the sun.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Aerial Perspective",
    "definition": "The fading of contrast and shift toward sky color with distance, caused by atmosphere, which conveys depth.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Height Fog",
    "definition": "Fog whose density changes with altitude, such as mist pooling in valleys.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Exponential Height Fog",
    "definition": "Height fog whose density falls off exponentially with height, a common real-time fog model.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Volumetric Fog",
    "definition": "Fog simulated in 3D space that interacts with lights, producing light shafts and varying density.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Froxel Fog",
    "definition": "Volumetric fog computed on a grid of frustum-aligned voxels (froxels), a common way to render volumetric lighting efficiently.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "God Rays / Light Shafts",
    "definition": "Visible beams of light through air or fog, such as sunlight streaming through windows or trees.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Crepuscular Rays",
    "definition": "Sunbeams made visible by haze or clouds, often seen when the sun is low or behind clouds.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Volumetric Clouds",
    "definition": "Clouds rendered as 3D volumes with lighting and scattering, rather than flat textures.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Sky Dome",
    "definition": "A large dome or sphere surrounding the scene with the sky texture or sky shader applied.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Star Field / Night Sky",
    "definition": "Rendering stars and the night sky, often with a star texture, moon and Milky Way.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Moonlight",
    "definition": "Lighting from the moon, typically a dim, cool directional light used for night scenes.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Weather System",
    "definition": "A system that controls weather conditions such as rain, snow, wind, fog and clouds, and how they change over time.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Rain / Snow Particles",
    "definition": "Particle effects that simulate falling rain or snow around the camera.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Wind System",
    "definition": "A system that provides wind direction and strength to drive foliage, cloth, particles and other effects.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Dust / Haze",
    "definition": "Atmospheric particles that soften distant views and catch light, adding depth and mood.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "Heat Shimmer",
    "definition": "A distortion effect that makes the air appear to ripple above hot surfaces.",
    "category": "Atmosphere & Sky",
    "source": "other"
  },
  {
    "term": "FFT Ocean",
    "definition": "Ocean waves generated using a Fast Fourier Transform of a wave spectrum, producing realistic large-scale sea surfaces.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Gerstner Waves",
    "definition": "A wave model where water points move in circles, creating sharper peaks and flatter troughs than simple sine waves.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Water Caustics",
    "definition": "Shifting light patterns formed when light is focused by rippling water onto surfaces below or nearby.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Underwater Fog",
    "definition": "Fog applied underwater that tints and obscures distant objects, conveying depth and water color.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Refraction",
    "definition": "The bending of light as it passes between materials, such as seeing objects distorted through water or glass.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Foam",
    "definition": "White frothy water detail on wave crests, shorelines or where objects disturb the surface.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Shoreline Waves",
    "definition": "Waves that roll in and break along a shore, often animated to match the coastline.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Flow Maps",
    "definition": "Textures that store flow direction, used to animate water, rivers or other moving surfaces.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Depth-Based Water Color",
    "definition": "Water color that changes with depth, typically clearer and lighter in shallows and darker in deep water.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Water Reflections",
    "definition": "Reflections on a water surface, from sky, surroundings and objects, often using SSR, planar reflections or probes.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Wet Surfaces",
    "definition": "Surfaces made to look wet, typically darker and shinier, near water, rain or shorelines.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Ripples",
    "definition": "Small waves spreading across a water surface, often from rain, movement or impacts.",
    "category": "Water",
    "source": "other"
  },
  {
    "term": "Foliage Wind Animation",
    "definition": "Animating plants and trees to sway in the wind, usually with vertex shaders.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Vertex Wind",
    "definition": "Moving mesh vertices in a shader to simulate wind, commonly used for grass, leaves and cloth.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Pivot Painter",
    "definition": "An Unreal Engine tool that stores pivot points and hierarchy data in textures, letting shaders animate parts like branches and leaves around their pivots.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Grass Instancing",
    "definition": "Rendering large amounts of grass by drawing many instances of grass meshes.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Grass Interaction",
    "definition": "Grass bending or moving in response to characters, vehicles or other objects passing through it.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Tree Impostors",
    "definition": "Flat, image-based stand-ins for trees at a distance, reducing rendering cost.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Foliage Translucency",
    "definition": "Light passing through leaves, making them glow when lit from behind.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Leaf Backlighting",
    "definition": "Leaves glowing when lit from behind, caused by light passing through them.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Alpha-to-Coverage",
    "definition": "Converting alpha transparency into multisample coverage, giving smoother edges on cutout foliage than alpha testing.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Dithered LOD Transition",
    "definition": "Blending between LOD levels using a dither pattern that fades over time, avoiding sudden pops.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Procedural Scattering",
    "definition": "Placing objects like trees, rocks and grass automatically according to rules.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Biome Rules",
    "definition": "Rules that decide which plants, terrain and props appear in each biome or region.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Ground Cover",
    "definition": "Small plants, grass and debris covering the ground.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Rocks & Debris Scattering",
    "definition": "Distributing rocks and debris across terrain, often procedurally.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Terrain Blending",
    "definition": "Blending objects such as rocks or meshes into the terrain so they don't show hard intersections.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "Landscape Layers",
    "definition": "Material layers on terrain, such as grass, dirt and rock, painted or blended with weights.",
    "category": "Foliage & Nature",
    "source": "other"
  },
  {
    "term": "HDR Rendering",
    "definition": "Rendering with high dynamic range values, preserving bright highlights and dark details before tone mapping to the display.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Tone Mapping",
    "definition": "Converting high dynamic range colors to the display's range while preserving contrast and detail.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "ACES",
    "definition": "Academy Color Encoding System, a standard color pipeline and tone mapping widely used in film and games.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Filmic Tone Curve",
    "definition": "A tone mapping curve shaped like film response, with a soft toe and shoulder for natural highlights and shadows.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "AgX",
    "definition": "A tone mapping transform designed to handle bright saturated colors gracefully, avoiding hue shifts.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Color Grading",
    "definition": "Adjusting the colors of the final image for mood and style.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "LUTs",
    "definition": "Lookup tables that map input colors to output colors, used for color grading.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Auto-Exposure / Eye Adaptation",
    "definition": "Automatically adjusting image brightness like the eye adapting to light, so bright and dark areas stay visible.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "EV100 Exposure",
    "definition": "Exposure measured in EV at ISO 100, a photographic scale used to set brightness in physically based cameras.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Local Exposure",
    "definition": "Adjusting exposure differently across parts of the image, preserving detail in both bright and dark regions.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Bloom",
    "definition": "A glow around bright areas that simulates light scattering in the lens or eye.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Lens Flare",
    "definition": "Artifacts caused by light scattering in a lens, such as streaks and ghost shapes, often simulated for realism.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Anamorphic Flare",
    "definition": "Horizontal streaks of lens flare characteristic of anamorphic lenses.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Depth of Field (DoF)",
    "definition": "Blurring objects outside the camera's focus distance, as in real photography.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Bokeh",
    "definition": "The look of out-of-focus highlights in depth of field, often shaped by the lens aperture.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Motion Blur",
    "definition": "Blurring of moving objects or the camera view to convey speed.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Per-Object Motion Blur",
    "definition": "Motion blur applied to individual moving objects, separate from camera motion blur.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Chromatic Aberration",
    "definition": "Color fringing at edges caused by a lens focusing colors differently, often simulated as a lens effect.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Vignette",
    "definition": "Darkening toward the edges of the image.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Film Grain",
    "definition": "Fine noise added to mimic the texture of photographic film.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Lens Distortion",
    "definition": "Bending of the image caused by a lens, such as barrel or pincushion distortion.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Sharpening",
    "definition": "Increasing edge contrast to make an image look crisper, often after upscaling or TAA.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Physical Camera (Aperture, Shutter, ISO)",
    "definition": "A camera model using real photographic settings: aperture, shutter speed and ISO, which together control exposure and depth of field.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Cine Camera",
    "definition": "A camera with film-style controls like focal length, aperture and sensor size, used for cinematic shots.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Focal Length / Sensor Size",
    "definition": "Camera properties that determine field of view and perspective: longer focal length or larger sensor changes how zoomed and compressed the view looks.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "Camera Shake",
    "definition": "Shaking the camera to convey impact, explosions or intensity.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "White Balance",
    "definition": "Adjusting colors so that neutral objects appear neutral under different lighting color temperatures.",
    "category": "Post-Processing & Camera",
    "source": "other"
  },
  {
    "term": "TAA (Temporal Anti-Aliasing)",
    "definition": "Anti-aliasing that combines samples from previous frames using motion data to smooth jagged edges.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "TSR (Temporal Super Resolution)",
    "definition": "Unreal Engine's temporal upscaler that renders at lower resolution and reconstructs a higher-resolution image using previous frames.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "DLSS",
    "definition": "NVIDIA Deep Learning Super Sampling, an AI upscaler that reconstructs higher-resolution frames from lower-resolution rendering.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "FSR",
    "definition": "AMD FidelityFX Super Resolution, an upscaling technology that reconstructs higher-resolution images.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "XeSS",
    "definition": "Intel Xe Super Sampling, an upscaling technology that reconstructs higher-resolution images.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "MSAA",
    "definition": "Multisample Anti-Aliasing, which samples geometry edges multiple times per pixel to smooth jagged edges.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "FXAA",
    "definition": "Fast Approximate Anti-Aliasing, a post-process that smooths edges based on image contrast.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "SMAA",
    "definition": "Subpixel Morphological Anti-Aliasing, a post-process anti-aliasing method that detects and blends edges.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "Temporal Reprojection",
    "definition": "Reusing data from previous frames by mapping it to the current frame using motion vectors.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "Jitter",
    "definition": "Slightly offsetting the camera's sample position each frame, used by temporal anti-aliasing and upscaling.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "Motion Vectors",
    "definition": "Per-pixel data describing how pixels moved between frames, used for temporal effects like TAA and motion blur.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "Dynamic Resolution",
    "definition": "Adjusting render resolution on the fly to maintain frame rate.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "Frame Generation",
    "definition": "Creating extra interpolated frames between rendered frames to increase displayed frame rate.",
    "category": "Anti-Aliasing & Upscaling",
    "source": "other"
  },
  {
    "term": "Skeletal Animation",
    "definition": "Animating a mesh using a hierarchy of bones that deform it.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Control Rig",
    "definition": "A rigging system, such as in Unreal Engine, for building animation controls and procedural animation.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "IK (Inverse Kinematics)",
    "definition": "Computing joint rotations so an end point, like a hand or foot, reaches a target position.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Full-Body IK",
    "definition": "Inverse kinematics applied across the whole body so limbs and torso adjust together to reach targets.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Foot IK / Foot Placement",
    "definition": "Adjusting foot positions and leg joints so feet land correctly on uneven ground.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Motion Matching",
    "definition": "Choosing animation frames from a large database that best match the character's current pose and desired movement.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Animation Blending",
    "definition": "Mixing two or more animations to create smooth transitions or combinations.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Blend Spaces",
    "definition": "Blending animations based on input values, such as speed and direction, to produce smooth locomotion.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "State Machines",
    "definition": "Animation logic that moves between states, such as idle, walk and jump, with transitions between them.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Root Motion",
    "definition": "Movement driven by the animation itself rather than code, so the character moves as the animation dictates.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Motion Warping",
    "definition": "Adjusting an animation's root motion so the character reaches a target position or orientation.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Procedural Animation",
    "definition": "Animation generated by rules or physics at runtime rather than pre-made clips.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Additive Animation",
    "definition": "Animation stored as differences from a base pose, layered on top of other animations.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Ragdoll",
    "definition": "Physics-driven character animation where the body goes limp and falls according to physics.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Physical Animation",
    "definition": "Blending physics simulation with animation so characters react physically while following animated poses.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Cloth Simulation",
    "definition": "Simulating fabric movement in response to motion, wind and collisions.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Hair / Groom",
    "definition": "Hair and fur assets and their rendering and simulation.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Strand Hair",
    "definition": "Hair rendered as individual strands rather than cards or meshes.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Facial Animation",
    "definition": "Animating a character's face for expressions and speech.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Blend Shapes / Morph Targets",
    "definition": "Stored deformed versions of a mesh blended to create expressions or shape changes.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Eye Shading",
    "definition": "Shading for eyes, including cornea refraction, reflections and moisture.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Skin Shading",
    "definition": "Shading for skin, often using subsurface scattering for a soft, lifelike look.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Secondary Motion",
    "definition": "Extra motion of parts like hair, cloth or accessories that follows the main movement.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Retargeting",
    "definition": "Transferring animation from one skeleton to another with different proportions.",
    "category": "Animation & Characters",
    "source": "other"
  },
  {
    "term": "Particle Systems",
    "definition": "Systems that emit and simulate many small particles for effects like smoke, fire and sparks.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "GPU Particles",
    "definition": "Particles simulated and rendered on the GPU, allowing very large numbers.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Niagara-style VFX",
    "definition": "Flexible, modular visual effects systems like Unreal's Niagara.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Flipbook Textures",
    "definition": "Textures containing animation frames in a grid, played back over time on particles or surfaces.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Soft Particles",
    "definition": "Particles that fade where they intersect geometry, avoiding hard edges.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Fluid Simulation",
    "definition": "Simulating liquid or gas movement.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Smoke / Fire Simulation",
    "definition": "Simulating smoke and fire, often with volumetric fluid simulation.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Destruction",
    "definition": "Breaking objects apart in response to impacts or forces.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Fracture",
    "definition": "Breaking a mesh into pieces, often precomputed, for destruction effects.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Rigid Body Physics",
    "definition": "Physics simulation of solid objects that don't deform.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Vehicle Physics",
    "definition": "Physics simulation for vehicles, including wheels, suspension and handling.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Soft Body",
    "definition": "Physics simulation of deformable objects.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Debris",
    "definition": "Small pieces of broken material scattered by impacts or destruction.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Impact Effects",
    "definition": "Visual effects shown when something hits, such as sparks, dust or flashes.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Screen-Space Effects",
    "definition": "Effects computed using screen-space data like depth and color buffers.",
    "category": "VFX & Physics",
    "source": "other"
  },
  {
    "term": "Screen Shake",
    "definition": "Shaking the screen or camera to emphasize impacts or events.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Camera Lag / Smoothing",
    "definition": "Camera following the target with a delay or smoothing, making movement feel fluid.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Camera Look-Ahead",
    "definition": "Camera positioning ahead of the player's movement direction to show more of what's coming.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Animation Canceling",
    "definition": "Allowing a player to interrupt an animation with another action, making controls feel responsive.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Juice",
    "definition": "Extra visual and audio feedback that makes interactions feel satisfying.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Haptics / Rumble",
    "definition": "Controller vibration feedback that reinforces actions and impacts.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Responsive Controls",
    "definition": "Controls that react quickly and predictably to player input.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Easing Curves",
    "definition": "Curves describing how speed changes over time in an animation or transition.",
    "category": "Game Feel",
    "source": "other"
  },
  {
    "term": "Spatial Audio",
    "definition": "Audio positioned in 3D space so sounds seem to come from specific directions.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "HRTF",
    "definition": "Head-Related Transfer Function, modeling how sound reaches each ear, used for realistic 3D headphone audio.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Occlusion / Obstruction",
    "definition": "In audio, sound being blocked or muffled by objects between the source and listener.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Reverb Zones",
    "definition": "Areas that apply specific reverb settings to sounds.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Convolution Reverb",
    "definition": "Reverb created by combining sound with an impulse response of a real space.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Ambisonics",
    "definition": "A full-sphere surround sound format.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Procedural Audio",
    "definition": "Sound generated or modified by algorithms at runtime.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Adaptive Music",
    "definition": "Music that changes in response to gameplay.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Dynamic Mixing",
    "definition": "Adjusting audio levels and effects in real time based on game state.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Footstep Surface Detection",
    "definition": "Detecting the surface a character walks on to play matching footstep sounds.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Doppler Effect",
    "definition": "Change in pitch as a sound source moves toward or away from the listener.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "Ambient Soundscapes",
    "definition": "Background environmental sounds that set the atmosphere of a place.",
    "category": "Audio",
    "source": "other"
  },
  {
    "term": "World Partition / Streaming",
    "definition": "Dividing a large world into cells that load and unload as needed.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Open World Streaming",
    "definition": "Loading and unloading parts of an open world as the player moves.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Procedural Content Generation (PCG)",
    "definition": "Generating game content such as terrain, levels or props algorithmically.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Data Layers",
    "definition": "Layers that group actors so they can be loaded or toggled together, such as for different world states.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Level Instances",
    "definition": "Reusable level assets placed as instances within other levels.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Landscape Sculpting",
    "definition": "Shaping terrain by raising, lowering and smoothing it.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Spline Tools",
    "definition": "Tools that use curves to place or shape content like roads, rivers and fences.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Road Generation",
    "definition": "Creating roads automatically or along splines.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Set Dressing",
    "definition": "Placing props and details in a scene to make it feel lived-in and believable.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Environmental Storytelling",
    "definition": "Telling a story through the environment and its details rather than dialogue.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Composition",
    "definition": "Arranging elements in a frame to guide the viewer's eye.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Leading Lines",
    "definition": "Lines in a scene that guide the viewer's eye toward a point of interest.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Value Hierarchy",
    "definition": "Organizing light and dark values so the most important elements stand out.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Color Scripting",
    "definition": "Planning the color palette across a game or sequence to support mood and story.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Scale Reference",
    "definition": "Objects of known size placed in a scene to convey scale.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Clutter / Props",
    "definition": "Small objects and details placed in a scene to add richness.",
    "category": "World Building",
    "source": "other"
  },
  {
    "term": "Frame Budget",
    "definition": "The time available to render each frame, such as 16.7 ms for 60 fps.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "GPU Profiling",
    "definition": "Measuring GPU performance to find rendering bottlenecks.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Draw Call Batching",
    "definition": "Combining multiple draw calls into fewer ones to reduce CPU overhead.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Async Compute",
    "definition": "Running compute work on the GPU alongside graphics work to use idle resources.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Shader Caching",
    "definition": "Storing compiled shaders so they don't need recompiling, reducing stutter.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "PSO Precaching",
    "definition": "Precompiling pipeline state objects ahead of time to avoid stutter when they're first used.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Variable Rate Shading",
    "definition": "Shading groups of pixels at lower rates where detail is less noticeable, saving GPU work.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Overdraw Reduction",
    "definition": "Reducing how many times the same pixel is shaded by overlapping objects.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Memory Streaming",
    "definition": "Loading data into memory as needed to stay within memory limits.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Bindless Rendering",
    "definition": "Accessing resources through indices instead of binding them individually, reducing overhead.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "Render Graph",
    "definition": "A system that describes render passes and their resource dependencies, allowing automatic scheduling and optimization.",
    "category": "Performance",
    "source": "other"
  },
  {
    "term": "shift left",
    "definition": "Catching and fixing a problem earlier in the process instead of after the fact. Lauren's usage: when you keep correcting your coding agent for the same kind of mistake, tell it to shift left, so the check or guardrail moves earlier (into types, lints, tests or the prompt) and the mistake is prevented up front.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "design-principles",
    "definition": "A skill built on durable principles that you use to make decisions. Lauren treats it as one of three core skills for letting agents work more autonomously, once those principles are written down and evaluated.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "project-goals",
    "definition": "A skill that asks how you measure success for the overall project and for its subsystems. Lauren treats it as one of three core skills for letting agents work more autonomously.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "empirical-research",
    "definition": "A skill for researching new requests and ideas against your principles and skills, with those ideas checked empirically. Lauren treats it as one of three core skills for letting agents work more autonomously.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "mechanical enforcement",
    "definition": "Rules enforced by code, types, and tests rather than by long written instructions. Lauren says her project is light on skills and unstructured text, and relies instead on mechanical enforcement: skills hold durable judgment, while the mechanics are checked by the code itself.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "merge queue",
    "definition": "A single serialized line that is the only writer to the main branch. In Lauren's setup there are no pull requests: changes land through one merge queue, in small batches, and that queue is the sole writer.",
    "category": "Software",
    "source": "other"
  },
  {
    "term": "blinded A/B eval",
    "definition": "A comparison of two versions judged without knowing which is which. Lauren puts every skill edit behind a blinded A/B eval, keeps the edit only if it passes, and drops rules that show no lift.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "fail-closed bisect",
    "definition": "A search that narrows down, in logarithmic steps, which change broke a gate, and refuses to let a failure through. On her exact-SHA 3-OS gate, a fault is bounced and the bisect lands clean instead of merging anyway.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "fault injection",
    "definition": "Deliberately planting bugs to see whether the checks catch them. In Lauren's shift-left setup, automated fault injection blocks the commit unless the planted bugs are killed.",
    "category": "Software",
    "source": "other"
  },
  {
    "term": "deterministic simulation",
    "definition": "A simulation that replays the same schedule from a seed, so a failure can be reproduced exactly. She uses it against flaky concurrency races that otherwise appear as crashes nobody can reproduce, replaying any fault byte for byte.",
    "category": "Software",
    "source": "other"
  },
  {
    "term": "lint theater",
    "definition": "Checks that look rigorous but do not catch real bugs, such as treating a coverage percentage as a vanity metric. She contrasts weak tests and lint theater with automated fault injection before merge.",
    "category": "Software",
    "source": "other"
  },
  {
    "term": "ablation",
    "definition": "Removing one piece of a skill or rule and seeing whether the result gets worse. Lauren uses ablation cuts when creating skills, and deletes rules that show zero lift.",
    "category": "Software",
    "source": "other"
  },
  {
    "term": "exact-SHA 3-OS gate",
    "definition": "A merge gate that checks the exact commit on Linux, macOS, and Windows, and fails closed. She uses it so a broken main, or a check that was silently skipped, cannot land and then need a manual rollback after deploy.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "interleaved ABBA",
    "definition": "A benchmark pattern that alternates two versions so drift over time does not favor one of them. Her interleaved ABBA bench gates fail a change before merge when hardware counters or RAM regress.",
    "category": "Software",
    "source": "other"
  },
  {
    "term": "machine-checked formal proofs",
    "definition": "Proofs checked by a machine that an invariant holds for every possible input, not just for hand-picked examples. She uses them to catch edge-case math and state bugs before code merges, instead of relying on unit tests written by hand.",
    "category": "Software",
    "source": "other"
  },
  {
    "term": "Perf Demon",
    "definition": "An agent role in Lauren's org chart that owns all performance work. It reports through the Engineering Manager, next to Executor, and can spawn ephemeral agent swarms on demand.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "Lander",
    "definition": "An agent role in Lauren's org chart that is the only writer to the main branch. It sits under the Engineering Manager and handles landings onto main.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "Formalizer",
    "definition": "An agent role in Lauren's org chart that formalizes requirements. It sits under the Researcher, alongside Backlog and Research.",
    "category": "Software",
    "source": "poteto"
  },
  {
    "term": "ephemeral agent swarms",
    "definition": "Groups of agents spawned on demand under the roles in Lauren's org chart, rather than kept as a permanent team.",
    "category": "Software",
    "source": "poteto"
  }
]
