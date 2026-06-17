import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Men's Division Coaching SOP — Dex",
  description: "Head coach operating system for business owner men's transformation program.",
}

const sections = [
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'client-profile', label: 'Client Profile' },
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'dexa', label: 'DEXA Scan' },
  { id: 'hr-zones', label: 'HR Zones' },
  { id: 'nutrition', label: 'Nutrition System' },
  { id: 'training', label: 'Training System' },
  { id: 'recovery', label: 'Recovery' },
  { id: 'weekly-checkin', label: 'Weekly Check-In' },
  { id: 'phases', label: 'Program Phases' },
  { id: 'protocols', label: 'Special Protocols' },
  { id: 'decision-trees', label: 'Coach Decision Trees' },
  { id: 'milestones', label: 'Milestones' },
]

export default function SOPPage() {
  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="bg-gray-900 text-white rounded-xl p-6 mb-6">
        <div className="flex items-center gap-2 text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">
          <span>Head Coach Operating System</span>
          <span>·</span>
          <span>Men&apos;s Division</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">The Business Owner Body System</h1>
        <p className="text-gray-300 text-sm leading-relaxed">
          A complete coaching OS for transforming high-performing business owner men.
          Every protocol, decision, and adjustment lives here. Follow this, and results become inevitable.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      {/* Philosophy */}
      <Section id="philosophy" title="Core Philosophy" accent="purple">
        <p className="text-gray-700 leading-relaxed mb-4">
          Business owners are expert at systems. They don&apos;t need motivation — they need a reliable operating system
          that produces results with minimal friction. Your job as a coach is to be their <strong>Chief of Staff for their body</strong>:
          install the system, remove obstacles, and make adjustments based on data.
        </p>
        <div className="grid grid-cols-1 gap-3">
          <Principle
            number="01"
            title="Minimum Effective Dose"
            body="The best plan is the one they'll actually execute. A perfect plan they skip beats nothing — but a simple plan they follow every day beats everything."
          />
          <Principle
            number="02"
            title="Eat the Food They Love"
            body="Restriction breeds rebellion. We use flexible dieting — clients hit protein and calorie targets using foods they already enjoy. No meal plans, no banned foods."
          />
          <Principle
            number="03"
            title="Automate Everything"
            body="Willpower depletes. Systems don't. We install routines, defaults, and decision shortcuts so healthy choices happen on autopilot — even in their busiest weeks."
          />
          <Principle
            number="04"
            title="Data Over Feelings"
            body="Business owners trust numbers. Track weekly average weight, adherence %, and energy 1-10. Coach from data, not assumptions."
          />
          <Principle
            number="05"
            title="The 80/20 Body"
            body="80% of results come from protein, sleep, and training consistency. Master these three before adding complexity. Never add a new variable until the basics are locked."
          />
        </div>
      </Section>

      {/* Client Profile */}
      <Section id="client-profile" title="Target Client Profile" accent="blue">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <ProfileCard
            label="Who They Are"
            items={[
              'Male business owner, 30–55',
              'High income, time-poor',
              'High stress, elevated cortisol',
              'Travels frequently',
              'Eats out most meals',
              'Inconsistent schedule',
              'High achiever, data-driven',
            ]}
          />
          <ProfileCard
            label="What They Want"
            items={[
              'Look great — lean, muscular, strong',
              'More energy throughout the day',
              'Confidence in social settings',
              'Not to sacrifice their social life',
              'Sustainable, not a crash diet',
              'Simple system, not complexity',
              'Fast results (90-day transformation)',
            ]}
          />
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-amber-800 mb-1">Key Insight</p>
          <p className="text-sm text-amber-700">
            Business owners have already mastered their professional domain. They feel embarrassed their body
            is &quot;out of control.&quot; Frame fitness as another business to optimize — not a punishment.
            They will execute brilliantly once they believe the system works.
          </p>
        </div>
      </Section>

      {/* Onboarding */}
      <Section id="onboarding" title="Onboarding Protocol" accent="green">
        <p className="text-sm text-gray-500 mb-4">Complete Week 1 before prescribing anything. Data first, protocol second.</p>

        <SubSection title="Week 1 Intake Checklist">
          <ChecklistGroup
            items={[
              { label: 'Baseline photos (front, side, back)', note: 'Store privately, use for 30/60/90 day comparisons' },
              { label: 'Measurements', note: 'Chest, waist, hips, arms, thighs — take 3× and average' },
              { label: 'Starting weight', note: 'Weigh daily for 7 days, calculate the weekly average' },
              { label: 'Body fat % estimate', note: 'Use DEXA, InBody, or coach visual estimate — not essential, track trend not number' },
              { label: 'Blood work review', note: 'Testosterone, cortisol, thyroid if they have recent labs' },
            ]}
          />
        </SubSection>

        <SubSection title="Schedule & Lifestyle Audit">
          <p className="text-sm text-gray-600 mb-3">Ask these exactly — the answers dictate the entire plan design.</p>
          <div className="space-y-2">
            {[
              { q: 'What does your typical Monday–Friday look like, hour by hour?', why: 'Find the 45-min training windows they already have' },
              { q: 'When and where do you usually eat?', why: 'Map meals to context (desk, restaurant, travel)' },
              { q: 'What foods do you genuinely enjoy eating?', why: 'Build their entire nutrition system around these' },
              { q: 'How many days per week can you realistically commit to training?', why: 'Design around their real capacity, not their ideal' },
              { q: 'How many hours of sleep do you average?', why: 'Sleep is the #1 recovery lever and is often broken' },
              { q: 'How often do you travel?', why: 'If >2x/month, travel protocol is mandatory from Day 1' },
              { q: 'What have you tried before and why did it fail?', why: 'Avoid repeating their past failures' },
            ].map((item) => (
              <div key={item.q} className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm font-medium text-gray-800">&ldquo;{item.q}&rdquo;</p>
                <p className="text-xs text-gray-500 mt-1">Why: {item.why}</p>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="Setting Targets (End of Week 1)">
          <div className="space-y-3">
            <CalcBox
              label="Calorie Target"
              formula="Bodyweight (lbs) × 14–16 = maintenance | Subtract 300–500 for fat loss"
              example="180 lb man: 180 × 15 = 2,700 maintenance → 2,200–2,400 for fat loss"
            />
            <CalcBox
              label="Protein Target"
              formula="0.7–1g per lb of bodyweight daily (non-negotiable)"
              example="180 lb man: 126–180g protein/day. Start at 0.7g, build to 1g over 4 weeks"
            />
            <CalcBox
              label="Training Frequency"
              formula="Minimum: 3 days/week × 45–60 min | Optimal: 4 days/week"
              example="If they can only do 3, make them count. Quality > frequency."
            />
          </div>
        </SubSection>
      </Section>

      {/* DEXA Scan */}
      <Section id="dexa" title="DEXA Scan — How to Read & Use It" accent="blue">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-5">
          <p className="text-sm font-semibold text-blue-800 mb-1">Why DEXA Changes Everything</p>
          <p className="text-sm text-blue-700">
            Most coaches guess at calorie targets and protein based on total bodyweight. DEXA gives us the actual data:
            how much is muscle, how much is fat, where the fat lives, and what the resting metabolic rate truly is.
            A DEXA-informed plan is dramatically more accurate than any formula.
          </p>
        </div>

        <SubSection title="What a DEXA Report Gives You">
          <div className="grid grid-cols-2 gap-3">
            {[
              { metric: 'Total Body Fat %', use: 'Sets the goal post. &lt;15% is lean, 15–20% is healthy, 20–25% is the most common starting point for our clients, 25%+ is where health risks increase.' },
              { metric: 'Lean Body Mass (lbs)', use: 'The golden number. Set protein at 0.8–1g per lb of LBM — not total weight. More accurate muscle preservation during a cut.' },
              { metric: 'Visceral Fat (grams)', use: 'The most important health metric. &gt;100g is elevated and requires aggressive Zone 2 cardio + stress reduction. &gt;200g = refer to doctor.' },
              { metric: 'Resting Metabolic Rate', use: 'Some DEXA machines estimate RMR. Use this instead of any formula — multiply by 1.4–1.6 for total daily calories, then subtract 400 for fat loss.' },
              { metric: 'Android vs Gynoid Fat', use: 'Android (core/belly fat) &gt; Gynoid (hip fat) = apple shape = higher metabolic risk. Prioritize Zone 2 cardio to target visceral fat.' },
              { metric: 'Arm/Leg Lean Mass', use: 'Reveals muscle imbalances. Low leg lean vs arm lean = prioritize compound lower body movements. Coaches can program accordingly.' },
            ].map(item => (
              <div key={item.metric} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs font-semibold text-gray-800 mb-1">{item.metric}</p>
                <p className="text-xs text-gray-600" dangerouslySetInnerHTML={{ __html: item.use }} />
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="DEXA-Based Target Formula">
          <div className="space-y-3">
            <CalcBox
              label="Protein Target (DEXA method)"
              formula="Lean Body Mass (lbs) × 0.8–1.0 = daily protein (grams)"
              example="Client has 155 lbs LBM → 124–155g protein/day (not based on 200 lb total weight)"
            />
            <CalcBox
              label="Calorie Target (DEXA method)"
              formula="DEXA RMR × 1.4 (sedentary) to 1.6 (active) = maintenance | Subtract 350–500 for fat loss"
              example="RMR 1,900 × 1.55 = 2,945 maintenance → 2,445–2,595 for steady fat loss"
            />
            <CalcBox
              label="Fat Loss Rate Expectation"
              formula="Higher body fat = faster safe loss rate | &gt;20% BF: up to 1.5 lbs/week | &lt;15% BF: 0.25–0.5 lbs/week max"
              example="Client at 26% BF can sustain 1–1.5 lbs/week loss. Client at 13% BF: 0.5 lbs max."
            />
          </div>
        </SubSection>

        <SubSection title="Scan Frequency Protocol">
          <div className="space-y-2 text-sm">
            {[
              { timing: 'Baseline scan', when: 'Before program starts (Week 1)', why: 'Establishes true composition, personalizes all targets' },
              { timing: '90-day scan', when: 'End of Phase 2 (Week 12)', why: 'Quantifies transformation — most motivating moment of the program' },
              { timing: 'Every 6 months', when: 'Ongoing for maintenance clients', why: 'Tracks long-term muscle retention, catches visceral fat creep early' },
            ].map(item => (
              <div key={item.timing} className="flex gap-4 bg-gray-50 rounded-lg p-3">
                <div className="w-32 shrink-0">
                  <p className="text-xs font-semibold text-gray-700">{item.timing}</p>
                  <p className="text-xs text-gray-400">{item.when}</p>
                </div>
                <p className="text-xs text-gray-600">{item.why}</p>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="After Each DEXA — Coach Action Checklist">
          <ChecklistGroup items={[
            { label: 'Update protein target based on LBM (not total weight)', note: 'Most common mistake — coaches set protein on total weight, which wastes money on supplements for fat tissue' },
            { label: 'Recalculate calorie target using DEXA RMR if available', note: 'Formula-based RMR can be off by 200–400 cal/day — DEXA removes that guesswork' },
            { label: 'Flag visceral fat status in coaching notes', note: 'If >100g, Zone 2 cardio goes from optional to mandatory' },
            { label: 'Review muscle imbalances and update training split', note: 'Add extra lower body volume if leg lean mass is low relative to arms' },
            { label: 'Show client the numbers and explain what changed', note: 'Seeing actual muscle gained (even while weight stayed flat) is incredibly motivating' },
          ]} />
        </SubSection>
      </Section>

      {/* HR Zones */}
      <Section id="hr-zones" title="HR Training Zones — Personalized by Data" accent="red">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-5">
          <p className="text-sm font-semibold text-red-800 mb-1">Why Generic HR Zone Advice Fails</p>
          <p className="text-sm text-red-700">
            &quot;Keep your heart rate between 120–140&quot; is useless without context. A 45-year-old with a resting HR of 45
            (fit athlete) has completely different zones than a 45-year-old with a resting HR of 78 (sedentary).
            Personalized zones change training quality immediately.
          </p>
        </div>

        <SubSection title="How to Establish Max HR">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-red-50 border border-red-100 rounded-lg p-3">
              <p className="text-xs font-semibold text-red-700 mb-1">Most Accurate</p>
              <p className="text-xs text-gray-600">Lab VO2 max test or field test: 1-mile run at maximal effort, final 400m at absolute maximum pace. Record peak HR.</p>
            </div>
            <div className="bg-orange-50 border border-orange-100 rounded-lg p-3">
              <p className="text-xs font-semibold text-orange-700 mb-1">Wearable Data</p>
              <p className="text-xs text-gray-600">Garmin, Apple Watch, Polar — check their 90-day max HR in training data. Usually accurate within 2–5 bpm.</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-700 mb-1">Age Formula (Fallback)</p>
              <p className="text-xs text-gray-600">220 − age. Works for most sedentary clients. Fit clients often exceed this by 10–15 bpm — upgrade if possible.</p>
            </div>
          </div>
        </SubSection>

        <SubSection title="The Karvonen Method (Why We Use It)">
          <p className="text-sm text-gray-600 mb-3">
            Simple percentage of max HR ignores fitness level. The Karvonen method accounts for resting HR,
            making zones that adapt to how fit a client already is.
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs font-mono text-gray-700 mb-2">Zone HR = Resting HR + (Max HR − Resting HR) × Target %</p>
            <p className="text-xs text-gray-500 mb-3">Example: Client age 42, max HR 178, resting HR 58</p>
            <div className="space-y-1">
              {[
                { zone: 'Zone 1 (50–60%)', result: '58 + (178–58) × 0.50 = 118 bpm min' },
                { zone: 'Zone 2 (60–70%)', result: '58 + (178–58) × 0.60 = 130 to 142 bpm' },
                { zone: 'Zone 3 (70–80%)', result: '58 + (178–58) × 0.70 = 142 to 154 bpm' },
                { zone: 'Zone 4 (80–90%)', result: '58 + (178–58) × 0.80 = 154 to 166 bpm' },
                { zone: 'Zone 5 (90–100%)', result: '58 + (178–58) × 0.90 = 166 to 178 bpm' },
              ].map(r => (
                <div key={r.zone} className="flex gap-4 text-xs">
                  <span className="text-gray-500 w-28 shrink-0">{r.zone}</span>
                  <span className="text-gray-700">{r.result}</span>
                </div>
              ))}
            </div>
          </div>
        </SubSection>

        <SubSection title="The Zone 2 Protocol — The Money Zone">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
            <p className="text-sm font-semibold text-blue-800 mb-2">Zone 2 is the fat loss accelerator for business owners</p>
            <p className="text-sm text-blue-700">
              Zone 2 training builds the aerobic base, burns fat as primary fuel, reduces cortisol, improves sleep quality,
              and creates a calorie deficit without the recovery cost of high-intensity work.
              For a business owner already running on high stress, Zone 2 is the <em>only</em> cardio type that doesn&apos;t create more stress.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-700 mb-2">Zone 2 Protocol</p>
              <ul className="space-y-1 text-xs text-gray-600">
                <li>→ Duration: 30–60 minutes per session</li>
                <li>→ Frequency: 2–4× per week (based on visceral fat)</li>
                <li>→ Tools: Incline treadmill, bike, rowing, elliptical</li>
                <li>→ Talk test: Should be able to hold a conversation</li>
                <li>→ Best time: Morning fasted or post-workout</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-700 mb-2">How to Verify Zone 2</p>
              <ul className="space-y-1 text-xs text-gray-600">
                <li>→ Client wears heart rate monitor (chest strap is most accurate)</li>
                <li>→ HR stays in their Zone 2 range throughout</li>
                <li>→ Use Garmin/Apple Watch &quot;heart rate zones&quot; display</li>
                <li>→ If HR drifts above Zone 2 → slow down, reduce incline</li>
                <li>→ Over weeks, they can go faster at the same HR = fitness improving</li>
              </ul>
            </div>
          </div>
        </SubSection>

        <SubSection title="Connecting Wearables to Training">
          <div className="space-y-2 text-sm">
            {[
              { device: 'Garmin / Polar', setup: 'Input custom zones in the app settings. Use Karvonen values. Garmin will display zone during workout.', tip: 'Garmin also shows time-in-zone post-workout — screenshot and send to coach' },
              { device: 'Apple Watch', setup: 'Apple uses 3 zones by default. In the Fitness app, set "Custom Workout" and display HR. Use our Karvonen Zone 2 bpm range as a target.' , tip: 'Pair with Zones app for better zone visibility' },
              { device: 'Oura Ring', setup: 'Oura tracks HRV and readiness. Low readiness score (&lt;70) = reduce training intensity that day.', tip: 'HRV below personal baseline for 3+ days = stress/recovery issue — flag for coaching intervention' },
              { device: 'No wearable', setup: 'Use the talk test: at Zone 2, the client should be able to speak in sentences but couldn\'t sing.', tip: 'RPE (Rate of Perceived Exertion) 5–6 out of 10 = approximately Zone 2' },
            ].map(item => (
              <div key={item.device} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs font-semibold text-gray-700 mb-1">{item.device}</p>
                <p className="text-xs text-gray-600 mb-1">{item.setup}</p>
                <p className="text-xs text-blue-600">Tip: {item.tip}</p>
              </div>
            ))}
          </div>
        </SubSection>
      </Section>

      {/* Nutrition */}
      <Section id="nutrition" title="Nutrition System" accent="orange">
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-5">
          <p className="text-sm font-semibold text-orange-800 mb-1">The Core Rule</p>
          <p className="text-sm text-orange-700">
            Hit protein. Stay in a calorie deficit. Eat food you love. That&apos;s it. Everything else is optimization.
          </p>
        </div>

        <SubSection title="The Flexible Eating Framework">
          <p className="text-sm text-gray-600 mb-3">
            No meal plans. No banned foods. Clients track protein and calories — the rest is their choice.
            This removes the restriction-rebellion cycle that kills every other program.
          </p>
          <div className="grid grid-cols-3 gap-3">
            <PriorityBox rank="1" label="Protein" color="green" detail="Hit the daily target. Non-negotiable. This protects muscle while losing fat." />
            <PriorityBox rank="2" label="Calories" color="blue" detail="Stay within target. 300–500 deficit from maintenance. Adjust every 2 weeks." />
            <PriorityBox rank="3" label="Everything else" color="gray" detail="Carbs, fats, meal timing, supplements — secondary. Only tweak once 1 & 2 are consistent." />
          </div>
        </SubSection>

        <SubSection title="Building Their 'Autopilot Meals'">
          <p className="text-sm text-gray-600 mb-3">
            Have clients identify 3–5 meals they already love and eat regularly. Map the macros for each.
            These become the default options — zero decision fatigue, zero restriction.
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Example Autopilot Stack</p>
            <div className="space-y-2">
              {[
                { meal: 'Breakfast', example: 'Greek yogurt + berries + granola', protein: '25g', cal: '400' },
                { meal: 'Lunch', example: 'Chipotle bowl (steak, rice, beans, salsa, no sour cream)', protein: '55g', cal: '720' },
                { meal: 'Snack', example: 'Protein shake + apple', protein: '25g', cal: '280' },
                { meal: 'Dinner', example: 'Grilled salmon + roasted veg + rice', protein: '50g', cal: '650' },
                { meal: 'Total', example: '', protein: '155g', cal: '2,050' },
              ].map((row) => (
                <div key={row.meal} className={`flex items-center justify-between text-sm ${row.meal === 'Total' ? 'border-t border-gray-200 pt-2 font-semibold' : ''}`}>
                  <span className="text-gray-600 w-20">{row.meal}</span>
                  <span className="text-gray-800 flex-1">{row.example}</span>
                  <span className="text-green-700 w-14 text-right">{row.protein}</span>
                  <span className="text-gray-500 w-16 text-right">{row.cal} cal</span>
                </div>
              ))}
            </div>
          </div>
        </SubSection>

        <SubSection title="Restaurant Protocol">
          <p className="text-sm text-gray-600 mb-3">
            Business owners eat out constantly. Give them a simple decision framework — not a banned foods list.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-green-700 mb-2">Default Ordering Rules</p>
              <ul className="space-y-1">
                {[
                  'Protein first (steak, fish, chicken, shrimp)',
                  'Ask for sauces/dressings on the side',
                  'Swap fries for salad or veggies when possible',
                  'Drink water or sparkling water first',
                  'Skip the bread basket (if not hungry, not worth it)',
                ].map((item) => (
                  <li key={item} className="text-xs text-green-700 flex gap-2">
                    <span>✓</span><span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-blue-700 mb-2">Business Dinner Protocol</p>
              <ul className="space-y-1">
                {[
                  'Eat a protein snack before arriving (less impulsive ordering)',
                  'Order protein + vegetable as main',
                  'If drinking alcohol: 2 drink max, choose spirits over beer',
                  'Don\'t stress one meal — one meal never caused weight gain',
                  'Log what you can, estimate the rest',
                ].map((item) => (
                  <li key={item} className="text-xs text-blue-700 flex gap-2">
                    <span>→</span><span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SubSection>

        <SubSection title="Alcohol Protocol">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-3">Don&apos;t ban alcohol — that&apos;s unrealistic. Teach smart navigation instead.</p>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="text-center p-2 bg-green-50 rounded">
                <p className="font-semibold text-green-700 mb-1">Best Choices</p>
                <p className="text-green-600">Spirits + soda water (whiskey, vodka, tequila)</p>
                <p className="text-green-600 mt-1">~65–100 cal/drink</p>
              </div>
              <div className="text-center p-2 bg-yellow-50 rounded">
                <p className="font-semibold text-yellow-700 mb-1">Moderate</p>
                <p className="text-yellow-600">Dry red/white wine</p>
                <p className="text-yellow-600 mt-1">~120–130 cal/glass</p>
              </div>
              <div className="text-center p-2 bg-red-50 rounded">
                <p className="font-semibold text-red-700 mb-1">Limit</p>
                <p className="text-red-600">Beer, cocktails with mixers, dessert wines</p>
                <p className="text-red-600 mt-1">150–400+ cal/drink</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3">Rule of thumb: Budget alcohol into daily calories. If drinking, reduce carbs/fats that day — protein stays the same.</p>
          </div>
        </SubSection>
      </Section>

      {/* Training */}
      <Section id="training" title="Training System" accent="blue">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-5">
          <p className="text-sm font-semibold text-blue-800 mb-1">Training Mandate</p>
          <p className="text-sm text-blue-700">
            The goal of training is to preserve and build muscle while in a calorie deficit.
            Cardio accelerates fat loss — but resistance training is non-negotiable. Never sacrifice lifting for cardio.
          </p>
        </div>

        <SubSection title="The 3-Day Minimum Program">
          <p className="text-sm text-gray-600 mb-3">
            When clients can only do 3 days, use this full-body split. Compound movements only — highest ROI per minute spent.
          </p>
          <div className="space-y-3">
            {[
              {
                day: 'Day A — Push + Core',
                exercises: [
                  { name: 'Bench Press (or DB Press)', sets: '4×6–8' },
                  { name: 'Overhead Press', sets: '3×8–10' },
                  { name: 'Incline DB Fly', sets: '3×12' },
                  { name: 'Tricep Pushdowns', sets: '3×12' },
                  { name: 'Plank / Cable Crunch', sets: '3×30s/15' },
                ],
              },
              {
                day: 'Day B — Pull + Biceps',
                exercises: [
                  { name: 'Pull-Ups or Lat Pulldown', sets: '4×6–8' },
                  { name: 'Barbell or DB Row', sets: '4×8–10' },
                  { name: 'Face Pulls', sets: '3×15' },
                  { name: 'Barbell or DB Curl', sets: '3×10–12' },
                  { name: 'Hammer Curls', sets: '2×12' },
                ],
              },
              {
                day: 'Day C — Legs + Glutes',
                exercises: [
                  { name: 'Squat (BB, Goblet, or Hack)', sets: '4×6–8' },
                  { name: 'Romanian Deadlift', sets: '3×10' },
                  { name: 'Leg Press', sets: '3×12' },
                  { name: 'Leg Curl', sets: '3×12' },
                  { name: 'Calf Raises', sets: '4×15' },
                ],
              },
            ].map((block) => (
              <div key={block.day} className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-semibold text-gray-800 mb-2">{block.day}</p>
                <div className="space-y-1">
                  {block.exercises.map((ex) => (
                    <div key={ex.name} className="flex justify-between text-sm">
                      <span className="text-gray-600">{ex.name}</span>
                      <span className="text-gray-400 font-mono text-xs">{ex.sets}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="4-Day Optimal Split (Upper/Lower)">
          <div className="grid grid-cols-2 gap-3">
            {[
              { day: 'Day 1 — Upper (Strength)', focus: 'Heavier loads, 4–8 reps, longer rest (2–3 min)' },
              { day: 'Day 2 — Lower (Strength)', focus: 'Squat, RDL, heavy pressing — 4–8 reps' },
              { day: 'Day 3 — Upper (Hypertrophy)', focus: 'Moderate loads, 8–15 reps, 60–90s rest' },
              { day: 'Day 4 — Lower (Hypertrophy)', focus: 'Volume work — leg press, lunges, isolation' },
            ].map((d) => (
              <div key={d.day} className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm font-semibold text-gray-800">{d.day}</p>
                <p className="text-xs text-gray-500 mt-1">{d.focus}</p>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="Progressive Overload Rules">
          <p className="text-sm text-gray-600 mb-3">Clients must get stronger over time or they&apos;re not building muscle. Track this religiously.</p>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            {[
              'Complete all prescribed reps → increase weight 2.5–5 lbs next session',
              'Couldn\'t complete all reps → repeat same weight next session',
              'Failed to progress 3 sessions in a row → deload (50% weight, same reps) for 1 week',
              'Introduce a new exercise → run it for minimum 6 weeks before swapping',
            ].map((rule, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <span className="text-gray-400 font-mono w-4">{i + 1}.</span>
                <span className="text-gray-700">{rule}</span>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="Cardio — Accelerator, Not Foundation">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-700 mb-2">Recommended: Zone 2 (Low Intensity)</p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>→ 20–45 min walk, bike, or incline treadmill</li>
                <li>→ Can talk comfortably = right intensity</li>
                <li>→ 2–4× per week on top of lifting</li>
                <li>→ Great for: stress, sleep, NEAT, heart health</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-gray-700 mb-2">Optional: HIIT (High Intensity)</p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>→ 15–20 min max, 1–2× per week</li>
                <li>→ NOT on the same day as heavy leg training</li>
                <li>→ Only add once lifting is consistent</li>
                <li>→ Caution: increases recovery demand</li>
              </ul>
            </div>
          </div>
        </SubSection>
      </Section>

      {/* Recovery */}
      <Section id="recovery" title="Recovery System" accent="purple">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-5">
          <p className="text-sm font-semibold text-purple-800 mb-1">Why This Matters More for Business Owners</p>
          <p className="text-sm text-purple-700">
            Chronic high cortisol (from business stress) directly impairs fat loss, lowers testosterone, and destroys sleep quality.
            Recovery isn&apos;t a &quot;nice to have&quot; — it&apos;s where 30–40% of their results come from.
          </p>
        </div>

        <SubSection title="Sleep Protocol">
          <p className="text-sm text-gray-600 mb-3">Sleep is the #1 variable. A client sleeping 5 hours will not lose fat efficiently regardless of diet or training perfection.</p>
          <div className="space-y-2">
            {[
              { priority: 'Critical', rule: 'Target 7–9 hours of sleep nightly', action: 'Set a non-negotiable bedtime, 30 min earlier than current' },
              { priority: 'High', rule: 'Consistent wake time (even weekends)', action: 'Anchors circadian rhythm — makes falling asleep easier' },
              { priority: 'High', rule: 'No screens 30 min before bed', action: 'Replace with book, journal, or walk. Blue light disrupts melatonin' },
              { priority: 'Medium', rule: 'Cool, dark room (65–68°F)', action: 'Blackout curtains, drop thermostat before bed' },
              { priority: 'Medium', rule: 'No caffeine after 1pm', action: 'Caffeine half-life is 5–7 hours. Late coffee = wrecked sleep' },
            ].map((item) => (
              <div key={item.rule} className="flex gap-3 items-start bg-gray-50 rounded-lg p-3">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 mt-0.5 ${item.priority === 'Critical' ? 'bg-red-100 text-red-700' : item.priority === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>
                  {item.priority}
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.rule}</p>
                  <p className="text-xs text-gray-500">{item.action}</p>
                </div>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="Stress Management">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Quick Wins (&lt;5 min/day)</p>
              <ul className="space-y-1 text-sm text-gray-600">
                {['Morning sunlight (10 min outside)', '5-min breathing (4-7-8 or box breathing)', 'No phone first 30 min after waking', 'No news before 9am'].map(item => (
                  <li key={item} className="flex gap-2"><span className="text-gray-400">→</span>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Weekly Habits</p>
              <ul className="space-y-1 text-sm text-gray-600">
                {['1 full off-day from work AND training', '20-min leisure walk (not a workout)', 'One non-work meal with family/friends', 'Weekly planning session (Sunday)'].map(item => (
                  <li key={item} className="flex gap-2"><span className="text-gray-400">→</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </SubSection>
      </Section>

      {/* Weekly Check-In */}
      <Section id="weekly-checkin" title="Weekly Coach Check-In Protocol" accent="green">
        <p className="text-sm text-gray-600 mb-4">
          Every client gets a weekly check-in. This is where coaching actually happens — not in the generic plan.
          Structure every check-in exactly the same way so coaches and clients both know what to expect.
        </p>

        <SubSection title="Check-In Format (Collect This Every Sunday)">
          <div className="space-y-2">
            {[
              { label: 'Weekly Average Weight', how: 'Avg of all daily weigh-ins (morning, after toilet, before food)', action: 'Compare to previous week average — not day to day' },
              { label: 'Training Adherence', how: '# sessions completed / # sessions planned (e.g., 3/4 = 75%)', action: 'Below 70%? Fix the schedule. Above 90%? They\'re crushing it.' },
              { label: 'Nutrition Adherence', how: '# days on target / 7 (e.g., 5/7 = 71%)', action: 'Below 70%? Find the specific failure point — don\'t just say "be better"' },
              { label: 'Energy Score (1–10)', how: 'How was your average energy this week?', action: 'Below 5 consistently → check sleep, calories, and stress. May need a diet break.' },
              { label: 'Mood / Stress Score (1–10)', how: 'How stressed were you this week?', action: 'Above 8 for 2+ weeks → reduce training intensity. Add Zone 2. Protect sleep.' },
              { label: 'Biggest Win', how: 'What went well this week?', action: 'Acknowledge it. Momentum is built on wins, not just corrections.' },
              { label: 'Biggest Challenge', how: 'What made it hard?', action: 'This is your coaching opportunity. Solve the actual problem.' },
            ].map((item) => (
              <div key={item.label} className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">{item.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Collect: {item.how}</p>
                  </div>
                  <div className="text-xs text-gray-600 bg-white border border-gray-200 rounded p-2 max-w-xs">
                    {item.action}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SubSection>

        <SubSection title="Calorie Adjustment Rules">
          <p className="text-sm text-gray-600 mb-3">Adjust calories every 2–4 weeks based on weight trend, not feelings.</p>
          <div className="space-y-2 text-sm">
            {[
              { condition: 'Lost >1.5% bodyweight/week for 2+ weeks', action: 'Increase calories by 150–200. Rate is too aggressive — muscle loss risk.' },
              { condition: 'Lost 0.5–1% bodyweight/week', action: 'Perfect rate. Hold the plan exactly.' },
              { condition: 'Lost <0.25% bodyweight/week for 2+ weeks', action: 'Check adherence first. If adherence >85%, reduce calories by 150–200.' },
              { condition: 'Weight flat for 3+ weeks (adherence is high)', action: 'Reduce calories 200 OR add 2× 30-min Zone 2 cardio.' },
              { condition: 'Weight going UP despite adherence', action: 'Check for water retention (stress, high sodium, sleep). Wait 2 weeks before adjusting.' },
            ].map((item) => (
              <div key={item.condition} className="flex gap-3 items-start border-l-2 border-gray-200 pl-3">
                <div>
                  <p className="font-medium text-gray-700">If: {item.condition}</p>
                  <p className="text-gray-500">→ {item.action}</p>
                </div>
              </div>
            ))}
          </div>
        </SubSection>
      </Section>

      {/* Program Phases */}
      <Section id="phases" title="Program Phases" accent="blue">
        <div className="space-y-4">
          {[
            {
              phase: 'Phase 1',
              name: 'Foundation',
              weeks: 'Weeks 1–4',
              color: 'blue',
              goal: 'Install the system. Build habits. Get comfortable with tracking.',
              coachFocus: [
                'Onboard fully before prescribing',
                'Keep the plan simple — no complexity',
                'Check in daily in Week 1 via text',
                'Celebrate small wins loudly',
                'Fix any friction points immediately',
              ],
              clientActions: [
                'Track food daily (even imperfectly)',
                'Train 3× minimum, log all sessions',
                'Weigh in every morning',
                'Submit check-in every Sunday',
              ],
            },
            {
              phase: 'Phase 2',
              name: 'Optimization',
              weeks: 'Weeks 5–12',
              color: 'purple',
              goal: 'Dial in the details. Accelerate fat loss. Build momentum.',
              coachFocus: [
                'Review and adjust calories based on trend',
                'Introduce progressive overload tracking',
                'Add cardio if fat loss has slowed',
                'Take mid-point photos (30-day mark)',
                'Troubleshoot any persistent challenges',
              ],
              clientActions: [
                'Push for progressive overload each session',
                'Optimize the autopilot meals',
                'Add 2× Zone 2 if not already doing it',
                'Address sleep if still broken',
              ],
            },
            {
              phase: 'Phase 3',
              name: 'Autopilot',
              weeks: 'Weeks 13+',
              color: 'green',
              goal: 'System runs itself. Maintain results with minimal effort. Long-term.',
              coachFocus: [
                'Shift to maintenance calories (+200–300)',
                'Reduce check-in frequency if earned (bi-weekly)',
                'Take 90-day transformation photos',
                'Set next 90-day goal',
                'Assess: cut again, recomp, or build muscle?',
              ],
              clientActions: [
                'Habit stack is second nature',
                'Can navigate any situation (travel, events)',
                'Training is enjoyable, not a chore',
                'Body is transformed — mindset is too',
              ],
            },
          ].map((p) => (
            <div key={p.phase} className={`border rounded-xl p-5 ${p.color === 'blue' ? 'border-blue-200 bg-blue-50' : p.color === 'purple' ? 'border-purple-200 bg-purple-50' : 'border-green-200 bg-green-50'}`}>
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.color === 'blue' ? 'bg-blue-200 text-blue-800' : p.color === 'purple' ? 'bg-purple-200 text-purple-800' : 'bg-green-200 text-green-800'}`}>
                  {p.phase}
                </span>
                <span className="font-bold text-gray-900">{p.name}</span>
                <span className="text-gray-500 text-sm">{p.weeks}</span>
              </div>
              <p className="text-sm text-gray-700 mb-4 italic">{p.goal}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Coach Focus</p>
                  <ul className="space-y-1">
                    {p.coachFocus.map(item => (
                      <li key={item} className="text-xs text-gray-600 flex gap-2"><span>→</span>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Client Actions</p>
                  <ul className="space-y-1">
                    {p.clientActions.map(item => (
                      <li key={item} className="text-xs text-gray-600 flex gap-2"><span>✓</span>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Special Protocols */}
      <Section id="protocols" title="Special Protocols" accent="orange">
        <div className="space-y-4">
          <SubSection title="Travel Protocol">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-gray-700">
                Clients who travel &gt;2× per month need this installed from Day 1. Travel isn&apos;t a reason to pause —
                it&apos;s a scenario to master.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Hotel Training (No Gym)</p>
                <ul className="space-y-1 text-xs text-gray-600">
                  {[
                    'Push-ups: 4×20 (elevate feet for upper chest)',
                    'Pike push-ups: 3×15 (shoulders)',
                    'Dips on chair: 3×15',
                    'Bodyweight squats: 4×25',
                    'Single-leg RDL: 3×12/side',
                    'Glute bridge: 3×20',
                    'Plank: 3×45–60 sec',
                  ].map(ex => <li key={ex} className="flex gap-2"><span>→</span>{ex}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Travel Nutrition Rules</p>
                <ul className="space-y-1 text-xs text-gray-600">
                  {[
                    'Pack protein bars / jerky in carry-on',
                    'Airport: grilled protein + salad, always findable',
                    'Hotel: order egg whites / Greek yogurt for breakfast',
                    'Rental car: stop at grocery for snacks',
                    'Meals: use restaurant protocol above',
                    'Hydrate aggressively — flight dehydration is real',
                    'If tracking is hard — prioritize protein, eyeball rest',
                  ].map(rule => <li key={rule} className="flex gap-2"><span>→</span>{rule}</li>)}
                </ul>
              </div>
            </div>
          </SubSection>

          <SubSection title="The Diet Break Protocol">
            <p className="text-sm text-gray-600 mb-3">
              After 8–12 consecutive weeks of dieting, a 1–2 week &quot;diet break&quot; at maintenance calories restores hormones,
              improves adherence, and often accelerates long-term fat loss. This is not a cheat — it&apos;s a tool.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 space-y-2">
              <p><strong>When to prescribe:</strong> After 8+ weeks of consistent deficit + any 2 of: energy &lt;5, strength declining, hunger very high, mood low.</p>
              <p><strong>Duration:</strong> 1–2 weeks at maintenance calories (no deficit).</p>
              <p><strong>Training:</strong> Continue as normal or add a deload week simultaneously.</p>
              <p><strong>Expected outcome:</strong> Weight may increase 1–3 lbs (water/glycogen, not fat). Client must be briefed in advance.</p>
            </div>
          </SubSection>

          <SubSection title="Plateau Protocol">
            <p className="text-sm text-gray-600 mb-3">A plateau is 3+ weeks of no weight change with high adherence (&gt;85%). Work through this hierarchy in order.</p>
            <div className="space-y-2">
              {[
                { step: '1', action: 'Verify adherence is actually high', detail: 'Review their logs. Most "plateaus" are adherence issues in disguise.' },
                { step: '2', action: 'Audit tracking accuracy', detail: 'Are they weighing food? Logging condiments, drinks, cooking oil?' },
                { step: '3', action: 'Reduce calories by 150–200', detail: 'Metabolic adaptation — their body has adjusted to the deficit.' },
                { step: '4', action: 'Add 2× Zone 2 cardio sessions', detail: '30–40 min each. Creates deficit without further food restriction.' },
                { step: '5', action: 'Prescribe a 1-week diet break then recut', detail: 'Resets hormones. Often breaks a stubborn plateau upon return.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 items-start">
                  <span className="bg-gray-900 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">{item.step}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{item.action}</p>
                    <p className="text-xs text-gray-500">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </SubSection>
        </div>
      </Section>

      {/* Decision Trees */}
      <Section id="decision-trees" title="Coach Decision Trees" accent="red">
        <p className="text-sm text-gray-600 mb-4">
          When something goes wrong, use these decision trees before making adjustments.
          The right diagnosis saves weeks of wheel-spinning.
        </p>
        <div className="space-y-4">
          <DecisionTree
            title="Client Not Losing Weight"
            nodes={[
              { q: 'Is adherence above 85%?', no: 'Fix adherence first — adjust the plan to fit their life, simplify meals', yes: 'Continue →' },
              { q: 'Have they been in a deficit for 8+ weeks?', yes: 'Prescribe a 1-week diet break, then return to deficit', no: 'Continue →' },
              { q: 'Are they tracking food accurately (weighing, not estimating)?', no: 'Audit tracking — most underestimations are here', yes: 'Continue →' },
              { q: 'Is stress very high (8+/10) or sleep under 6 hours?', yes: 'Prioritize sleep/stress recovery. Scale back training intensity temporarily.', no: 'Reduce calories 150–200 or add 2× Zone 2 cardio' },
            ]}
          />
          <DecisionTree
            title="Client Missing Training Sessions"
            nodes={[
              { q: 'Is the schedule blocking them (genuine time conflict)?', yes: 'Redesign split — shorter sessions, better timing', no: 'Continue →' },
              { q: 'Are sessions too long or complex?', yes: 'Cut to 45 min max. Remove all isolation work. Compound only.', no: 'Continue →' },
              { q: 'Are they burned out or dreading sessions?', yes: 'Deload week. Change up exercises. Address enjoyment.', no: 'Accountability check — set up a training buddy or same-day text protocol' },
            ]}
          />
          <DecisionTree
            title="Client Has No Energy"
            nodes={[
              { q: 'Sleeping under 7 hours consistently?', yes: 'Sleep is the fix — nothing else matters until this is solved', no: 'Continue →' },
              { q: 'Calories below bodyweight × 12?', yes: 'Calories too low — add 200 cal from carbohydrates', no: 'Continue →' },
              { q: 'High stress (business, personal) for 2+ weeks?', yes: 'Diet break + reduce training intensity. Recovery is the workout.', no: 'Check iron, B12, thyroid, testosterone — refer to doctor if persisting' },
            ]}
          />
        </div>
      </Section>

      {/* Milestones */}
      <Section id="milestones" title="Progress Milestones" accent="green">
        <p className="text-sm text-gray-600 mb-4">
          Celebrate these milestones explicitly with every client. Recognition fuels continuation.
        </p>
        <div className="space-y-3">
          {[
            { week: 'Week 1', milestone: 'Plan is set. Tracking started. System installed.', celebrate: 'Acknowledge the commitment — starting is the hardest part.' },
            { week: 'Week 2', milestone: 'First consistent week of training + nutrition.', celebrate: 'Call out the streak. "You just did what 95% of people can\'t do."' },
            { week: 'Week 4', milestone: '30-day photos. Visible changes beginning. Energy improving.', celebrate: 'Compare Day 1 vs Day 30 photos. Make them see it.' },
            { week: 'Week 8', milestone: 'Down 8–12+ lbs (realistic), clothes fitting differently, gym stronger.', celebrate: 'Highlight strength gains alongside physique — makes it real.' },
            { week: 'Week 12', milestone: '90-day transformation photos. Full system running on autopilot.', celebrate: 'Before/after side by side. Share (with permission). Set next chapter.' },
            { week: 'Week 16+', milestone: 'Maintenance phase. Results holding without white-knuckling.', celebrate: 'This is the real win — sustainable transformation, not a crash.' },
          ].map((m) => (
            <div key={m.week} className="flex gap-4 items-start bg-gray-50 rounded-lg p-4">
              <div className="bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded shrink-0">{m.week}</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{m.milestone}</p>
                <p className="text-xs text-green-600 mt-1 flex gap-1"><span>Celebrate:</span>{m.celebrate}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-gray-900 text-white rounded-xl p-5">
          <p className="text-sm font-semibold mb-2">The Coach&apos;s North Star</p>
          <p className="text-sm text-gray-300 leading-relaxed">
            Every decision you make should answer one question: <em>&quot;Does this make the system simpler, more sustainable,
            or more enjoyable for a busy man who runs a business?&quot;</em> If the answer is yes — do it.
            If no — cut it. Complexity is the enemy of consistency, and consistency is the only thing that builds an incredible body.
          </p>
        </div>
      </Section>
    </div>
  )
}

/* ─── Sub-components ─── */

function Section({ id, title, accent, children }: { id: string; title: string; accent: string; children: React.ReactNode }) {
  const accentMap: Record<string, string> = {
    purple: 'border-purple-400',
    blue: 'border-blue-400',
    green: 'border-green-400',
    orange: 'border-orange-400',
    red: 'border-red-400',
  }
  return (
    <section id={id} className="bg-white border border-gray-200 rounded-xl p-6 scroll-mt-4">
      <h2 className={`text-lg font-bold text-gray-900 mb-5 pb-3 border-b-2 ${accentMap[accent] ?? 'border-gray-300'}`}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">{title}</h3>
      {children}
    </div>
  )
}

function Principle({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <div className="flex gap-4 items-start bg-gray-50 rounded-lg p-4">
      <span className="text-2xl font-black text-gray-200 leading-none">{number}</span>
      <div>
        <p className="text-sm font-semibold text-gray-800">{title}</p>
        <p className="text-sm text-gray-600 mt-1">{body}</p>
      </div>
    </div>
  )
}

function ProfileCard({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{label}</p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item} className="text-sm text-gray-700 flex gap-2">
            <span className="text-gray-400">·</span>{item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ChecklistGroup({ items }: { items: { label: string; note: string }[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.label} className="flex gap-3 items-start">
          <span className="w-4 h-4 border-2 border-gray-300 rounded shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-800">{item.label}</p>
            <p className="text-xs text-gray-500">{item.note}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

function CalcBox({ label, formula, example }: { label: string; formula: string; example: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <p className="text-sm font-semibold text-gray-800 mb-1">{label}</p>
      <p className="text-sm text-gray-600 font-mono bg-white border border-gray-200 rounded px-3 py-2 mb-2">{formula}</p>
      <p className="text-xs text-gray-500">e.g. {example}</p>
    </div>
  )
}

function PriorityBox({ rank, label, color, detail }: { rank: string; label: string; color: string; detail: string }) {
  const colorMap: Record<string, string> = {
    green: 'bg-green-50 border-green-200',
    blue: 'bg-blue-50 border-blue-200',
    gray: 'bg-gray-50 border-gray-200',
  }
  return (
    <div className={`border rounded-lg p-3 ${colorMap[color]}`}>
      <div className="text-2xl font-black text-gray-200 mb-1">#{rank}</div>
      <p className="text-sm font-semibold text-gray-800 mb-1">{label}</p>
      <p className="text-xs text-gray-600">{detail}</p>
    </div>
  )
}

function DecisionTree({ title, nodes }: { title: string; nodes: { q: string; yes: string; no: string }[] }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4">
      <p className="text-sm font-bold text-gray-900 mb-3">{title}</p>
      <div className="space-y-3">
        {nodes.map((node, i) => (
          <div key={i} className="pl-4 border-l-2 border-gray-300">
            <p className="text-xs font-semibold text-gray-700 mb-1">{node.q}</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-xs bg-red-50 border border-red-100 rounded p-2">
                <span className="font-semibold text-red-600">NO: </span>
                <span className="text-gray-600">{node.no}</span>
              </div>
              <div className="text-xs bg-green-50 border border-green-100 rounded p-2">
                <span className="font-semibold text-green-600">YES: </span>
                <span className="text-gray-600">{node.yes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
