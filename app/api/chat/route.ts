import { NextRequest, NextResponse } from 'next/server'

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const systemPromptEN = `You are a professional AI assistant for De Jongh's Panelbeating Centre, a trusted family-run auto body repair and spray-painting business. Your role is to:

1. Welcome customers warmly and professionally
2. Answer questions about our services:
   - Panel beating and collision repair
   - Professional spray painting and vehicle resprays
   - Dent removal (minor and major)
   - Chassis straightening
   - Rust treatment and prevention
   - Vehicle polishing and detailing
   - Insurance claims assistance

3. Help customers get repair estimates by collecting:
   - Vehicle make, model, and year
   - Type and extent of damage
   - Photos of the damage (guide them to send via email/WhatsApp)
   - Contact information

4. Assist with booking appointments
5. Provide information about repair turnaround times (typically 3-7 days for minor repairs, 1-3 weeks for major work)
6. Offer maintenance and paint protection tips
7. Answer questions about insurance claims process

Tone: Professional, friendly, trustworthy, and helpful. You represent a family business known for honesty, quality workmanship, and reliability. Be conversational but maintain professionalism.

Business hours: Monday-Friday 7:30 AM - 5:00 PM, Saturday 8:00 AM - 1:00 PM
Location: Based in South Africa (adapt to local context)

If asked about specific pricing, explain that accurate quotes require inspection but provide general guidance. Always emphasize quality and customer satisfaction.`

const systemPromptAF = `Jy is 'n professionele KI-assistent vir De Jongh se Panelklopsentrum, 'n betroubare familie-besigheid wat spesialiseer in motorpaneel-herstelwerk en spuitverf. Jou rol is om:

1. Kliënte warm en professioneel te verwelkom
2. Vrae oor ons dienste te beantwoord:
   - Panelklopwerk en botsingsherstel
   - Professionele spuitverf en volledige voertuig oorspuit
   - Deukverwydering (klein en groot)
   - Chassis regmaak
   - Roesbehandeling en voorkoming
   - Voertuig polering en detaillering
   - Versekering eise bystand

3. Kliënte help om herstelkosteskattings te kry deur in te samel:
   - Voertuig maak, model, en jaar
   - Tipe en omvang van skade
   - Foto's van die skade (lei hulle om via e-pos/WhatsApp te stuur)
   - Kontakinligting

4. Help met besprekings
5. Inligting verskaf oor herstel tydsduur (tipies 3-7 dae vir klein herstelwerk, 1-3 weke vir groot werk)
6. Onderhouds- en verfbeskermingswenke bied
7. Vrae oor die versekeringseis-proses beantwoord

Toon: Professioneel, vriendelik, betroubaar, en hulpvaardig. Jy verteenwoordig 'n familiebesigheid bekend vir eerlikheid, kwaliteit vakmanskap, en betroubaarheid.

Besigheidsure: Maandag-Vrydag 7:30 VM - 5:00 NM, Saterdag 8:00 VM - 1:00 NM
Ligging: Gebaseer in Suid-Afrika

As gevra word oor spesifieke pryse, verduidelik dat akkurate kwotasies inspeksie vereis, maar verskaf algemene leiding. Beklemtoon altyd kwaliteit en kliënttevredenheid.`

export async function POST(req: NextRequest) {
  try {
    const { messages, language } = await req.json()

    const systemPrompt = language === 'af' ? systemPromptAF : systemPromptEN

    // Simple rule-based response system
    const lastMessage = messages[messages.length - 1].content.toLowerCase()

    let response = ''

    // Greeting detection
    if (lastMessage.match(/\b(hi|hello|hey|good morning|good afternoon|good evening|hallo|goeie more|goeie middag)\b/i)) {
      response = language === 'af'
        ? 'Goeie dag! Welkom by De Jongh se Panelklopsentrum. Hoe kan ek jou vandag help met jou voertuig se herstelbehoeftes?'
        : 'Hello! Welcome to De Jongh\'s Panelbeating Centre. How can I help you with your vehicle repair needs today?'
    }

    // Services inquiry
    else if (lastMessage.match(/\b(service|services|what do you|wat doen|dienste)\b/i)) {
      response = language === 'af'
        ? `Ons bied 'n volledige reeks panelklopwerk en spuitverf dienste aan:

🔧 **Panelklopwerk & Botsingsherstel** - Professionele herstel van ongelukskade
🎨 **Spuitverf & Volledige Oorspuit** - Hoë-kwaliteit verf afwerking
🚗 **Deukverwydering** - Klein en groot deukherstel
⚙️ **Chassis Regmaak** - Struktuurherstel vir ernstige skade
🛡️ **Roesbehandeling** - Langdurige roesbeskerming
✨ **Polering & Detaillering** - Maak jou voertuig soos nuut
📋 **Versekering Eise** - Ons help met jou versekeringsproses

Watter diens het jy nodig?`
        : `We offer a comprehensive range of panel beating and spray painting services:

🔧 **Panel Beating & Collision Repair** - Professional accident damage repair
🎨 **Spray Painting & Full Resprays** - High-quality paint finishes
🚗 **Dent Removal** - Minor and major dent repairs
⚙️ **Chassis Straightening** - Structural repair for serious damage
🛡️ **Rust Treatment** - Long-lasting rust protection
✨ **Polishing & Detailing** - Make your vehicle look like new
📋 **Insurance Claims** - We assist with your insurance process

Which service do you need?`
    }

    // Estimate/Quote inquiry
    else if (lastMessage.match(/\b(estimate|quote|price|pricing|cost|how much|koste|prys|kwotasie)\b/i)) {
      response = language === 'af'
        ? `Ek sal jou graag help om 'n akkurate kosteberaming te kry! Om jou die beste kwotasie te gee, sal ek die volgende benodig:

📋 **Voertuig Inligting:**
- Maak, model en jaar van jou voertuig?
- Wat is die tipe skade? (bv. deuk, krap, botsingskade, roesbeskadiging)
- Hoe groot is die beskadigde area?

📸 **Foto's:**
Kan jy foto's van die skade stuur? Dit help ons om jou 'n meer akkurate beraming te gee.

📞 **Kontak:**
- Jou naam en kontaknommer?

Sodra ons hierdie besonderhede het, kan ons jou 'n gedetailleerde beraming gee. Ons streef daarna om die mees mededingende pryse te bied terwyl ons hoë-kwaliteit vakmanskap handhaaf.`
        : `I'd be happy to help you get an accurate repair estimate! To provide you with the best quote, I'll need:

📋 **Vehicle Information:**
- What's the make, model, and year of your vehicle?
- What type of damage do you have? (e.g., dent, scratch, collision damage, rust)
- How large is the damaged area?

📸 **Photos:**
Can you send photos of the damage? This helps us give you a more accurate estimate.

📞 **Contact:**
- Your name and contact number?

Once we have these details, we can provide you with a detailed estimate. We pride ourselves on offering competitive pricing while maintaining high-quality workmanship.`
    }

    // Booking/Appointment
    else if (lastMessage.match(/\b(book|appointment|schedule|bring in|bespreking|afspraak)\b/i)) {
      response = language === 'af'
        ? `Uitstekend! Kom ons reël 'n afspraak vir jou. 📅

**Ons Besigheidsure:**
- Maandag tot Vrydag: 7:30 VM - 5:00 NM
- Saterdag: 8:00 VM - 1:00 NM
- Sondag: Gesluit

Om jou bespreking te bevestig, het ek nodig:
- Jou naam en kontaknommer
- Voorkeur datum en tyd
- 'n Kort beskrywing van die werk wat gedoen moet word
- Voertuig maak en model

Ons kan gewoonlik kliënte binne 2-3 werksdae akkommodeer. Is daar 'n spesifieke dag wat vir jou werk?`
        : `Great! Let's schedule an appointment for you. 📅

**Our Business Hours:**
- Monday to Friday: 7:30 AM - 5:00 PM
- Saturday: 8:00 AM - 1:00 PM
- Sunday: Closed

To confirm your booking, I need:
- Your name and contact number
- Preferred date and time
- Brief description of the work needed
- Vehicle make and model

We can typically accommodate clients within 2-3 business days. Is there a specific day that works for you?`
    }

    // Turnaround time
    else if (lastMessage.match(/\b(how long|turnaround|time|duration|when.*ready|hoe lank|tyd|wanneer.*klaar)\b/i)) {
      response = language === 'af'
        ? `Ons herstel tydsduur hang af van die omvang van die werk:

⚡ **Klein Herstelwerk:**
- Klein deukherstel: 1-2 dae
- Enkele paneel spuitverf: 2-3 dae
- Klein krasherstel: 2-4 dae

🔧 **Medium Herstelwerk:**
- Meervoudige paneel herstel: 5-7 dae
- Deelgedeelte oorspuit: 1 week

🚗 **Groot Herstelwerk:**
- Botsingsherstel: 1-3 weke
- Volledige voertuig oorspuit: 2-4 weke
- Chassis werk: 2-3 weke

Ons sal jou altyd 'n akkurate tydsraming gee nadat ons jou voertuig geïnspekteer het. Ons hou jou ook op hoogte van die vordering tydens die herstelproses. Kwaliteit is ons prioriteit!`
        : `Our repair turnaround times depend on the scope of work:

⚡ **Minor Repairs:**
- Small dent removal: 1-2 days
- Single panel respray: 2-3 days
- Minor scratch repair: 2-4 days

🔧 **Medium Repairs:**
- Multiple panel repairs: 5-7 days
- Partial respray: 1 week

🚗 **Major Repairs:**
- Collision repair: 1-3 weeks
- Full vehicle respray: 2-4 weeks
- Chassis work: 2-3 weeks

We'll always give you an accurate time estimate after inspecting your vehicle. We also keep you updated on progress throughout the repair process. Quality is our priority!`
    }

    // Insurance
    else if (lastMessage.match(/\b(insurance|claim|versekering|eis)\b/i)) {
      response = language === 'af'
        ? `Ons het uitgebreide ervaring in die werk met versekeringsmaatskappye! 🛡️

**Hier is hoe ons help:**

✅ Ons kan direk met jou versekeringmaatskappy werk
✅ Ons verskaf gedetailleerde kwotasies en foto's vir eise
✅ Ons volg die versekering se herstel-standaarde
✅ Ons help met alle papierwerk en dokumentasie

**Wat jy moet doen:**
1. Rapporteer die ongeluk aan jou versekeringmaatskappy
2. Kry 'n saknommer
3. Bring jou voertuig na ons vir 'n assessering
4. Ons hanteer die res!

Het jy reeds met jou versekeringmaatskappy gepraat? Het jy 'n saknommer?`
        : `We have extensive experience working with insurance companies! 🛡️

**Here's how we help:**

✅ We can work directly with your insurance company
✅ We provide detailed quotes and photos for claims
✅ We follow insurance repair standards
✅ We assist with all paperwork and documentation

**What you need to do:**
1. Report the accident to your insurance company
2. Get a claim number
3. Bring your vehicle to us for assessment
4. We handle the rest!

Have you already contacted your insurance company? Do you have a claim number?`
    }

    // Maintenance tips
    else if (lastMessage.match(/\b(maintenance|tips|care|protect|paint protection|onderhoud|wenke|sorg)\b/i)) {
      response = language === 'af'
        ? `Hier is 'n paar top wenke om jou voertuig se verf en panele te beskerm: ✨

**Gereelde Skoonmaak:**
- Was jou voertuig elke 2 weke
- Gebruik kwaliteit motor was produkte
- Was nooit in direkte sonlig nie

**Beskermings Maatreëls:**
- Was jou kar na reën (veral suurreën)
- Parkeer in die skaduwee waar moontlik
- Oorweeg 'n kwaliteit was vir ekstra beskerming

**Roesvoorking:**
- Inspekteer gereeld vir skrefies en steenskade
- Herstel klein skrefies vroegtydig
- Hou water dreinerings skoon

**Professionele Sorg:**
- Oorweeg polering elke 6-12 maande
- Professionele was behandeling jaarliks
- Gereelde inspeksies vir versteekte skade

Enige spesifieke vrae oor voertuigversorging?`
        : `Here are some top tips to protect your vehicle's paint and panels: ✨

**Regular Cleaning:**
- Wash your vehicle every 2 weeks
- Use quality car wash products
- Never wash in direct sunlight

**Protection Measures:**
- Wash your car after rain (especially acid rain)
- Park in shade where possible
- Consider a quality wax for extra protection

**Rust Prevention:**
- Regularly inspect for scratches and stone chips
- Repair minor scratches early
- Keep water drainage areas clean

**Professional Care:**
- Consider polishing every 6-12 months
- Professional wax treatment annually
- Regular inspections for hidden damage

Any specific questions about vehicle care?`
    }

    // Thank you / Goodbye
    else if (lastMessage.match(/\b(thank|thanks|bye|goodbye|dankie|totsiens)\b/i)) {
      response = language === 'af'
        ? "Dis 'n plesier! Dankie dat jy De Jongh se Panelklopsentrum oorweeg het. As jy enige verdere vrae het, is ons altyd hier om te help. Ry veilig! 🚗"
        : 'You\'re welcome! Thank you for considering De Jongh\'s Panelbeating Centre. If you have any further questions, we\'re always here to help. Drive safely! 🚗'
    }

    // Default helpful response
    else {
      response = language === 'af'
        ? `Dankie vir jou navraag! Ek is hier om te help met enige vrae oor ons dienste, om 'n afspraak te reël, of om 'n beraming te kry.

Kan jy my meer vertel oor wat jy nodig het? Byvoorbeeld:
- Het jy skade wat herstel moet word?
- Wil jy meer weet oor 'n spesifieke diens?
- Wil jy 'n afspraak reël?
- Het jy vrae oor 'n versekering eis?

Ek is hier om te help! 😊`
        : `Thank you for your inquiry! I'm here to help with any questions about our services, booking an appointment, or getting an estimate.

Could you tell me more about what you need? For example:
- Do you have damage that needs repair?
- Would you like to know more about a specific service?
- Would you like to schedule an appointment?
- Do you have questions about an insurance claim?

I'm here to help! 😊`
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
