// Longer explanations and add-ons for each ERP. Delete anything you do not offer.
const addon = (name, text) => ({ name, text });

const COMMON = [
  addon("Branded mobile app", "An app with your institution's name and logo."),
  addon("WhatsApp and SMS pack", "Automatic alerts and reminders. Message charges are billed by usage."),
  addon("Public website", "A website with an enquiry form that feeds into the system."),
  addon("Data migration", "We help move your records from Excel or your old software."),
  addon("Custom reports and workflows", "Screens and reports built around how you already work."),
];

export const EXTRAS = {
  "school-erp": {
    benefits: [
      ["Less paperwork", "Admissions, registers, receipts and report cards are kept in one system instead of separate files."],
      ["Clear fee position", "See what is collected, what is pending and who needs a reminder."],
      ["Parents stay informed", "Attendance, homework, notices and results reach families on their phones."],
      ["Teachers save time", "Attendance and marks are entered once and flow into reports."],
    ],
    groups: {
      "Admissions": "Take an enquiry from the first call to a confirmed seat in a class.",
      "Student information": "One profile per child, with family details, documents and certificates.",
      "Fee management": "Set up fees once, collect online or at the counter, and track dues.",
      "Attendance": "Daily attendance for students and staff, with alerts to parents.",
      "Academics": "Plan classes, periods, lessons and homework for the whole year.",
      "Exams and results": "Schedule exams, enter marks and produce report cards.",
      "Communication": "Reach a class, a section or the whole school from one screen.",
      "Staff and payroll": "Staff records, leave and monthly salary.",
      "Operations": "The day-to-day running of buses, library, hostel and stores.",
      "Security and reports": "Each person sees only their own work, and management sees the full picture.",
    },
    addons: [
      addon("Biometric or RFID attendance", "Attendance recorded from a device at the gate."),
      addon("GPS bus tracking", "Parents and staff can see where the school bus is."),
      addon("Online classes", "Live class links and recorded lessons inside the system."),
      addon("Online exams", "Objective tests with automatic marking."),
    ],
  },
  "college-erp": {
    benefits: [
      ["One record from admission to result", "A student's details, attendance, marks and fees stay connected."],
      ["Attendance shortage visible early", "Faculty and students can act before the exam deadline."],
      ["Faster results", "Internal and exam marks are combined without retyping."],
      ["Department-wise view", "Heads see courses, workload and performance in one place."],
    ],
    groups: {
      "Admissions": "Applications, merit lists, seat allocation and enrolment.",
      "Courses and academics": "Programmes, semesters, electives and study material.",
      "Attendance": "Subject-wise attendance with shortage alerts.",
      "Exams and results": "From internal assessment to published grade points.",
      "Fees and accounts": "Course-wise fees, scholarships, payments and expenses.",
      "Student services": "Library, hostel, transport, certificates and placements.",
      "Staff and payroll": "Faculty records, workload, leave and salary.",
      "Communication and reports": "Notices, logins and dashboards for every role.",
    },
    addons: [
      addon("Biometric or RFID attendance", "Attendance recorded from a device on campus."),
      addon("Placement portal", "Company drives, student applications and offers in one place."),
      addon("Online classes and exams", "Live lectures, recordings and objective tests."),
      addon("Accreditation reports", "Data collected in the layout your accreditation work needs."),
    ],
  },
  "hospital-erp": {
    benefits: [
      ["Shorter front desk queues", "Registration and appointments are quick to enter and easy to find."],
      ["Patient history at hand", "Doctors see earlier visits and prescriptions before they decide."],
      ["Complete billing", "Consultation, pharmacy and lab charges come together in one bill."],
      ["Stock under control", "Low and expiring medicines are flagged."],
    ],
    groups: {
      "Front office": "Register patients, book appointments and manage the queue.",
      "OPD and IPD": "Consultations, admissions, beds and discharge.",
      "Patient records": "History, vitals, documents and follow-ups.",
      "Billing and payments": "Bills, packages, payments and insurance records.",
      "Pharmacy and inventory": "Medicine stock, purchases and pharmacy bills.",
      "Laboratory and radiology": "Orders, samples, results and reports.",
      "Staff and payroll": "Rosters, attendance and salary.",
      "Reports and security": "Daily collections, dashboards and role-based access.",
    },
    addons: [
      addon("Patient app", "Appointment booking and report downloads on the phone."),
      addon("Online consultation", "Video appointments linked to the patient record."),
      addon("Lab machine integration", "Results brought in from supported analysers."),
      addon("Multiple branches", "Manage several centres with combined reports."),
    ],
  },
  "gym-erp": {
    benefits: [
      ["Fewer missed renewals", "See whose plan ends soon and remind them."],
      ["Fees tracked", "Paid and pending amounts are clear for every member."],
      ["Attendance on record", "Know who is coming regularly and who has stopped."],
      ["Simple front desk", "Enquiry, sign-up and billing in a few steps."],
    ],
    groups: {
      "Members": "From first enquiry to plan renewal.",
      "Billing": "Collect fees, give receipts and follow up dues.",
      "Attendance and training": "Check-ins, trainers and workout plans.",
      "Business": "Product sales, offers and reports for the owner.",
    },
    addons: [
      addon("Biometric or QR check-in", "Members check in at the door."),
      addon("Member app", "Plans, payments and workout details on the phone."),
      addon("Class and slot booking", "Members reserve a batch or a session."),
      addon("Multiple branches", "One login for all your centres."),
    ],
  },
  "salon-erp": {
    benefits: [
      ["An organised calendar", "Bookings are arranged by stylist and time."],
      ["Quick billing", "Services, products and packages on one bill."],
      ["Customers come back", "Visit history and reminders help you follow up."],
      ["Clear staff earnings", "Commission is calculated from completed services."],
    ],
    groups: {
      "Appointments": "Book, rearrange and remind.",
      "Billing": "Bills, packages, payments and offers.",
      "Customers": "Know each customer's history and preferences.",
      "Staff and stock": "Attendance, commission and product stock.",
    },
    addons: [
      addon("Online booking page", "Customers book a slot themselves."),
      addon("Customer app", "Bookings, offers and loyalty points on the phone."),
      addon("Marketing campaigns", "Festival and birthday offers sent to chosen customers."),
      addon("Multiple branches", "One login for all your salons."),
    ],
  },
};

export const addonsFor = (slug) => [...EXTRAS[slug].addons, ...COMMON];
