# 🚀 Tech With Bee Mun - NEW FEATURES & CUSTOMIZATION GUIDE

---

## ✨ WHAT'S NEW?

### 1. **📊 Admin Dashboard** (admin.html)
- **View all contact messages** from the "Get In Touch" form
- **See newsletter subscribers** list
- **View course testimonials** submitted by students
- **Track course completion** statistics
- **Export data as CSV** for backup/analysis
- **Delete old messages** or spam

**Access:** Go to `admin.html` or click "Admin" in navigation
**Default Password:** `admin123` (you can change this)

---

### 2. **💬 Testimonials Form**
- Visitors can now **submit their own reviews** after completing courses
- Form collects: Name, Course, Rating (1-5 stars), Review
- All testimonials appear in **admin dashboard**
- Featured testimonials can be promoted to homepage

**Located:** After the testimonials section on homepage

---

### 3. **📢 Announcements Section**
- Display **important updates** and news on homepage
- Easy to add/modify announcements
- Beautiful styled cards with icons
- Shows date for each announcement

**Located:** Between courses and testimonials sections

---

### 4. **💚 WhatsApp Chat Button**
- **Floating WhatsApp button** fixed on page
- Clicking opens WhatsApp directly with your number
- Pre-filled message: "Hello Bee Mun, I have a question about your courses"
- Available 24/7 for student support

**Your Number:** 0788018512 (customizable)

---

## 🎯 HOW TO CUSTOMIZE FEATURES

### 🎨 CHANGE WHATSAPP NUMBER

**File:** `index.html`
**Find:** WhatsApp button comment (near footer)
**Look for:** `href="https://wa.me/263788018512`
**Change to:** Replace `263788018512` with your WhatsApp number

**Format:** Country code + phone number (no spaces or +)
- Zimbabwe: `263` + number (e.g., 263788018512)
- South Africa: `27` + number
- USA: `1` + number

---

### 📢 ADD NEW ANNOUNCEMENTS

**File:** `script.js`
**Find:** The `loadAnnouncements()` function

**Step 1:** Open script.js in your text editor
**Step 2:** Search for `function loadAnnouncements()`
**Step 3:** Find the `announcements` array
**Step 4:** Add a new announcement object:

```javascript
{
    title: "🎁 New Feature Released!",
    message: "We just added certificate downloads. Check it out!",
    date: "March 2, 2026",
    icon: "fa-gift"  // Change this icon
}
```

**Available Icons:** 
- `fa-star` ⭐
- `fa-gift` 🎁
- `fa-trophy` 🏆
- `fa-bell` 🔔
- `fa-refresh` 🔄
- `fa-check-circle` ✓
- `fa-rocket` 🚀

---

### 🔐 CHANGE ADMIN PASSWORD

**File:** `admin.html`
**Find:** Search for `correctPassword = 'admin123'`
**Change to:** Your new password

Example:
```javascript
const correctPassword = 'MySecurePassword123'; // Your password
```

---

### ⭐ PROMOTE TESTIMONIALS TO HOMEPAGE

The testimonials form saves data in the admin dashboard. To feature a testimonial on homepage:

**File:** `index.html`
**Find:** The testimonials section
**Look for:** The `<div class="testimonial-card">` elements
**Add:** New testimonials here like the examples

```html
<div class="testimonial-card">
    <div class="stars">⭐⭐⭐⭐⭐</div>
    <p>"Your customer's quote here!"</p>
    <strong>- Customer Name</strong>
</div>
```

---

## 📊 ADMIN DASHBOARD DETAILS

### **Access Admin Dashboard**
1. Go to your website
2. Click "Admin" in navigation menu
3. Enter password: `admin123` (default)

### **Dashboard Tabs:**

| Tab | What It Shows |
|-----||
| **Messages** | All contact form submissions |
| **Subscribers** | Email list of newsletter subscribers |
| **Testimonials** | Student course reviews |
| **Analytics** | Course completion statistics |

### **Actions Available**
- ✅ View all data in organized tables
- ✅ Delete individual entries
- ✅ Export data as CSV (for Excel/Google Sheets)
- ✅ See submission dates/times

---

## 🎓 COURSE TESTIMONIALS FORM

### **What Visitors Submit:**
- ✅ Their name
- ✅ Which course they took
- ✅ Star rating (1-5)
- ✅ Written review

### **Where It's Stored:**
- Browser's local storage
- Visible in admin dashboard
- Can be exported or deleted

---

## 📝 QUICK MODIFICATION CHECKLIST

- [ ] **Change WhatsApp number** (index.html)
- [ ] **Change admin password** (admin.html)
- [ ] **Add your first announcement** (script.js)
- [ ] **Test testimonials form** (submit one!)
- [ ] **Visit admin dashboard** (admin.html)
- [ ] **Export your data** (CSV format)

---

## 🔧 TECHNICAL DETAILS FOR DEVELOPERS

### **Local Storage Keys Used:**
```javascript
'darkMode'                    // User theme preference
'contactSubmissions'          // Contact form messages
'newsletterSubscribers'       // Newsletter email list
'courseTestimonials'          // Student reviews
'course-{courseId}'           // Course completion status
'adminAuth'                   // Admin login session
```

### **How Data is Stored:**
- All data stored in browser's `localStorage`
- Survives page refreshes
- Survives browser restarts
- Only cleared if user clears browser cache
- Not synced to any server (100% private)

### **To View Saved Data:**
1. Open Developer Tools (F12)
2. Go to Application tab
3. Click "Local Storage"
4. Click your website
5. See all saved data

---

## 🎨 STYLING CUSTOMIZATION

### **Announcement Card Colors**
**File:** `style.css`
**Find:** `.announcement-card`
**Modify:** Background color, border colors, etc.

### **WhatsApp Button Style**
**File:** `style.css`
**Find:** `.whatsapp-button`
**Modify:** Background color (currently green #25d366)

### **Form Input Styling**
**File:** `style.css`
**Find:** `.testimonial-form input` or `select` or `textarea`
**Modify:** Font size, colors, padding, etc.

---

## ❓ COMMON QUESTIONS

### **Q: Where are my contact messages stored?**
A: In your browser's local storage. View in admin.html or in DevTools.

### **Q: Can I download my messages?**
A: Yes! In admin dashboard, click "Export as CSV" button.

### **Q: What if I forget the admin password?**
A: Change it in admin.html (line with `correctPassword`).

### **Q: How do I delete old announcements?**
A: Remove them from the `announcements` array in script.js's `loadAnnouncements()` function.

### **Q: Can I change the WhatsApp message?**
A: Yes! In index.html, find the WhatsApp button, modify the `?text=` parameter.

### **Q: Is my data safe?**
A: Yes, stored locally on your computer. Never sent to any server.

---

## 📱 MOBILE COMPATIBILITY

All new features are **fully responsive:**
- ✅ Testimonials form works on mobile
- ✅ Admin dashboard works on mobile
- ✅ Announcements display beautifully
- ✅ WhatsApp button accessible on all devices

---

## 🚀 NEXT STEPS

1. **Test everything** - Fill out forms, visit admin page
2. **Add your announcements** - Keep students informed
3. **Monitor feedback** - Check admin dashboard regularly
4. **Export data** - Backup important information
5. **Share with users** - Let them know they can submit testimonials

---

## 📚 FILE REFERENCE

| File | What to Edit |
|------|--------------|
| `index.html` | Add sections, change WhatsApp number, modify forms |
| `admin.html` | Change admin password, customize dashboard |
| `script.js` | Add announcements, modify testimonials, update quiz |
| `style.css` | Change colors, fonts, sizes of all elements |

---

## 💡 PRO TIPS

1. **Backup your data**: Regularly export CSV files from admin dashboard
2. **Update announcements**: Keep students informed of new courses
3. **Engage with testimonials**: Move great reviews to homepage
4. **Monitor messages**: Check admin dashboard weekly for inquiries
5. **Tree cleaning**: Delete old messages to keep dashboard clean

---

## 🎉 You're All Set!

Your website now has:
- ✅ Admin dashboard to manage data
- ✅ Student testimonials system
- ✅ Announcements section
- ✅ WhatsApp direct chat
- ✅ Comprehensive customization guide

**Questions?** Check the comments in script.js for detailed explanations!

---

*Last Updated: March 2, 2026*
*Tech With Bee Mun - Empowering Zimbabwe Through Technology*