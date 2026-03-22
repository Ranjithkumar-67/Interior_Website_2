# CRAFTED NEST WEBSITE — Setup Guide

## File Structure
```
craftednest/
├── index.html          ← Home page
├── about.html          ← About Us page  
├── products.html       ← Products page
├── services.html       ← Services page
├── works.html          ← Portfolio / Works page
├── contact.html        ← Contact + Quote form
├── css/
│   └── style.css       ← All styles (white luxury theme)
└── js/
    └── main.js         ← Interactions, carousel, cursor, reveal
```

---

## ✅ TO REPLACE BEFORE GOING LIVE

Open each file and replace these placeholders:

| Placeholder | Replace With |
|---|---|
| `+91 XXXXX XXXXX` | Your actual phone number |
| `craftednest@gmail.com` | Your actual email address |
| `Salem, Tamil Nadu — 636 XXX` | Your full address with PIN code |
| `YOUR_GOOGLE_FORM_ID` | Your Google Form ID (see below) |
| `entry.FIELD_NAME` | Your Google Form field entry IDs (see below) |

---

## 📧 GOOGLE FORMS INTEGRATION (Auto-Email on Submission)

### Step 1: Create the Google Form
1. Go to **forms.google.com** → Click "+" to create new form
2. Set title: **"Crafted Nest — Client Enquiry"**
3. Add these fields (use Short Answer for all except Message which is Paragraph):
   - Full Name
   - Mobile Number
   - Email Address
   - Property Type (Dropdown)
   - Services Interested (Checkboxes)
   - Budget
   - City / Area
   - Message
   - How did you hear about us (Dropdown)

### Step 2: Get the Form Action URL
1. In Google Forms, click the 3-dot menu → **"Get pre-filled link"**
2. Fill dummy values in each field → Click "Get Link"
3. Copy the URL — it looks like:
   `https://docs.google.com/forms/d/e/ABCDEFG.../viewform?entry.123=Name&entry.456=Phone...`
4. Your **Form ID** is the part after `/d/e/` and before `/viewform`
5. Your **entry IDs** are the `entry.XXXXXXX` numbers for each field

### Step 3: Update contact.html
Replace in `contact.html`:
```
data-form-action="https://docs.google.com/forms/d/e/YOUR_GOOGLE_FORM_ID/formResponse"
```
→ Replace `YOUR_GOOGLE_FORM_ID` with your actual form ID

Then update each `name="entry.FIELD_XXX"` attribute on form inputs with the actual entry IDs from your form.

### Step 4: Set Up Email Notifications
1. In Google Forms → Click the bell icon (Responses tab)  
2. Click "Get email notifications for new responses"  
3. Enter **craftednest@gmail.com**  
4. Now every form submission will automatically email you!

---

## 🗺️ GOOGLE MAPS EMBED

In `contact.html`, find the `<iframe>` tag and replace the `src` with your actual Google Maps embed:
1. Go to **maps.google.com**
2. Search for your exact address
3. Click "Share" → "Embed a map" → Copy the iframe src URL
4. Paste it into the `src=""` attribute of the iframe in contact.html

---

## 📸 REPLACING IMAGES

All images currently use Unsplash placeholder photos. To use your own portfolio photos:
1. Put your images in the `craftednest/` folder
2. Replace `https://images.unsplash.com/...` URLs with your file paths, e.g. `images/living-room-project.jpg`

---

## 🚀 HOSTING OPTIONS

### Option A: Free (GitHub Pages)
1. Create a GitHub account → New repository named `craftednest`
2. Upload all files → Go to Settings → Pages → Deploy from main branch
3. Your site is live at `https://yourusername.github.io/craftednest`

### Option B: Paid (Recommended for Business)
- **Hostinger** (~₹150/month) — Buy domain like `craftednest.in`
- Upload via File Manager in cPanel

---

## 📱 WHATSAPP BUTTON
Replace `91XXXXXXXXXX` with your number (country code + number, no spaces):
Example: `91 98765 43210` → use `919876543210`

---

Built with ❤️ for Crafted Nest, Salem — @_craftednest_
