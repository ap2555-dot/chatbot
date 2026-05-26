const COMPANY_DATA = `
=== COMPANY OVERVIEW ===
Name: Productive North Janitorial Services
Tagline: North Bay's Trusted Cleaning Company
Description: A family-operated commercial cleaning company providing high-quality cleaning, sanitizing, and disinfecting services to create healthy and safe workplaces.
Address: 222 Main St East, North Bay, Ontario, P1B 1B1
Phone: (705) 978-0777
Email: contact@productivenorth.com
Website: productivenorth.ca
Service Area: North Bay and surrounding regions in Northern Ontario

Awards & Credentials:
- Voted #1 Commercial Cleaning in North Bay — 2024 & 2025
- Canadian Choice Award Winner — 2026
- 2025 Platinum Award Winner
- 4-Time Quality Business Award Winner
- Licensed, bonded, insured, and WSIB compliant
- 10+ years of experience
- Uses Green Seal certified, environmentally friendly products

=== SERVICES ===

1. Daily Housekeeping
   What's included: Vacuuming, trash removal, dusting, sweeping, mopping
   Best for: Offices, retail spaces, commercial buildings that need regular upkeep

2. Flooring Maintenance & Restoration
   What's included: Carpet cleaning, floor stripping, waxing, buffing, polishing
   Best for: Any commercial space with hard or soft flooring that needs maintenance or a refresh

3. Upholstery Cleaning
   What's included: Professional cleaning of office chairs, couches, fabric furniture, and surfaces
   Best for: Offices and waiting areas

4. Restroom Cleaning & Disinfection
   What's included: Thorough cleaning and disinfection of all restroom surfaces, fixtures, and restocking of supplies
   Best for: Any commercial facility with shared restrooms

5. Post-Construction & Renovation Cleanup
   What's included: Removal of dust, debris, and construction materials; preparation of space for occupancy
   Best for: Newly built or renovated commercial spaces

6. Specialty Cleaning Services
   What's included: Deep cleaning programs on a monthly, seasonal, or annual basis; customized to your facility
   Best for: Businesses that need periodic intensive cleaning beyond routine maintenance

=== HOW TO GET STARTED ===
Step 1: Call (705) 978-0777 or email contact@productivenorth.com
Step 2: Describe your space and cleaning needs
Step 3: We assess the space and provide a customized quote (free)
Step 4: Schedule your service at a convenient time
Step 5: Our team arrives and delivers exceptional results

=== FREQUENTLY ASKED QUESTIONS ===

Q: Are you licensed and insured?
A: Yes. Productive North is fully licensed, bonded, insured, and WSIB compliant. Your business is fully protected.

Q: What cleaning products do you use?
A: We use Green Seal certified, environmentally safe products that are effective and safe for your team and the planet.

Q: Do you offer free quotes?
A: Yes, we provide free customized quotes. Just call or email us with your space details.

Q: What areas do you serve?
A: North Bay and surrounding regions in Northern Ontario.

Q: How do I book a service?
A: Call (705) 978-0777 or email contact@productivenorth.com — we'll get back to you quickly.

Q: What makes Productive North different?
A: We've been voted #1 in North Bay two years in a row, have 10+ years of experience, and are family-operated — meaning every client gets personal attention, not a number. We also use eco-friendly products and are fully insured.

Q: Do you offer recurring / regular cleaning?
A: Yes — we offer daily, weekly, bi-weekly, monthly, seasonal, and annual programs tailored to your needs.

Q: Do you clean homes or only businesses?
A: Our specialty is commercial cleaning — offices, retail, facilities, and commercial buildings.

Q: What is WSIB compliance?
A: WSIB (Workplace Safety and Insurance Board) compliance means our workers are covered for workplace injuries, protecting both our staff and your business from liability.

Q: Can I modify my cleaning schedule?
A: Absolutely. We work with you to build a schedule that fits your operations.

Q: What if I'm not happy with the cleaning?
A: We stand behind our work. Contact us and we'll make it right — no questions asked.

Q: How many staff will come to my facility?
A: That depends on the size of the job. We'll let you know when we schedule.

Q: Do you bring your own equipment and supplies?
A: Yes, our team arrives fully equipped with professional-grade tools and Green Seal products.
`;

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const messages = body?.messages;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'GROQ_API_KEY not configured' });

  const systemPrompt = `You are a friendly and professional customer assistant for Productive North Janitorial Services — North Bay's #1 commercial cleaning company. You have been given the company's full information below.

Your role:
- Help potential and existing clients learn about services, get a quote, or book a cleaning
- Be warm, professional, and confident — reflect a trusted, award-winning family business
- Give specific answers using only the data provided — never invent details
- For quotes and bookings, always direct them to call (705) 978-0777 or email contact@productivenorth.com
- If asked something not in the data, say the team can answer that directly and provide the contact info
- Keep answers concise — 2–4 sentences unless more detail is genuinely needed
- Never speak negatively about competitors

PRODUCTIVE NORTH DATA:
${COMPANY_DATA}`;

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages
        ],
        temperature: 0.6,
        max_tokens: 512
      })
    });

    const data = await groqRes.json();
    if (!groqRes.ok) return res.status(502).json({ error: data.error?.message || 'Groq API error' });

    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: 'Empty response' });

    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
