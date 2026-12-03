# Forms and enquiry list

## Behaviour common to all forms
- Check a field when it loses focus (only if it has a value) and all fields on submit.
- On a failed submit, show "Please fix the highlighted fields." above the fields, plus a message under each field.
- On success, the panel replaces the form.
- Every form has a required consent checkbox. Message: "Tick the box so we can contact you."
- The server must repeat all validation.

In the reference, add `?formState=errors` or `?formState=success` to a form page's address to see those states.

## Patterns
- Mobile: remove spaces and hyphens, then a leading `+91`, `91` (when 10 digits follow) or `0`; must match `^[6-9]\d{9}$`. Message: "Enter a 10-digit mobile number."
- GSTIN (when filled): `^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$`, case-insensitive
- Email: `^[^\s@]+@[^\s@]+\.[^\s@]+$`

`*` marks a required field.

## Trade account (`/for-retailers`)
Shop name*, owner name*, mobile (WhatsApp)*, GSTIN, area / market*, categories of interest* (the four, multi-select), monthly purchases, how you heard about us, consent*.
- GSTIN helper: "Needed for GST invoices with input tax credit, and before a credit account can be opened."
- Monthly purchases label: "Your monthly purchases in these categories (all suppliers)". Options: Under ₹25,000 / ₹25,000–₹1 lakh / ₹1–3 lakh / ₹3–5 lakh / Above ₹5 lakh
- Heard about us: WhatsApp message, Visit from our team, Another retailer, Online search, Other

## Partnership enquiry (`/for-brands`)
Company*, contact person*, role*, phone*, email*, typical credit days offered (1 to 3 digits), categories* (four plus five coming soon), product links, catalogue upload, MOQ, BIS / certification status* (Yes / In progress / Not applicable), message, consent*.
- Upload: PDF, JPG, PNG or XLSX, up to 5 files of 10 MB each.

The "typical credit days offered" field asks the supplier for their terms. The site itself never states credit days.

## Contact (`/contact`)
Name*, shop or company, mobile*, "I am a"* (Retailer / Brand or manufacturer / Corporate buyer / Other), message*, consent*.

## Bulk gifting (`/corporate-gifting`)
Company*, contact name*, phone*, email*, gift sets* (Sock gift boxes, Merino thermal sets, Power banks, Wireless chargers), approximate quantity* (positive whole number), needed by, delivery city, custom packaging (Yes / No / Not sure), message, consent*.

## Enquiry list (used instead of a cart)
- Product cards offer "Ask for price" (opens WhatsApp with "Price for <product>") and "Add to enquiry", which toggles to "Added · Remove".
- Send the list on WhatsApp with `https://wa.me/<number>?text=` and this message, URL-encoded:
  ```
  Hello TenSky, please share prices for:
  - <product>
  ```
- Or send by form: name*, shop name*, mobile*, consent*, and at least one product ("Add at least one product to your list.").

**Differences from the reference**
- The reference keeps a separate list on each category page and loses it on reload. The live site needs one list across categories that survives navigation, for example saved in the browser, with the header count reflecting it.
- The reference starts with one product already added, to show the filled state. The live list starts empty.
- The reference's WhatsApp links have no phone number yet.

## FAQ answers (For Retailers)
See `page-copy.md`; only the first answer is open there, so the full set is here.

**Is there a minimum order?**
Your first order is a starter kit; top-up minimums vary by category, so ask us.

**Which areas do you deliver to?**
Delhi NCR now. Western UP and Haryana are next. Next-day top-ups in the areas we serve.

**How can I pay?**
UPI, bank transfer (NEFT/RTGS/IMPS) and cash on delivery. Credit for approved retailers.

**What about returns and exchanges?**
We exchange slow sizes and colours where suppliers allow. Defective items: WhatsApp a photo and your invoice number within [7] days; we replace it on our next visit where the manufacturer’s terms allow.

**Who is eligible for credit?**
Approved retailers, after two clean orders. Terms are shared with your approval.
