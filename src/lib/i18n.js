export const LOCALE_STORAGE_KEY = 'app-language';

export const LOCALES = [
  { code: 'en', label: 'English' },
  { code: 'rw', label: 'Kinyarwanda' },
  { code: 'fr', label: 'Français' }
];

const translations = {
  en: {
    English: 'English',
    Kinyarwanda: 'Kinyarwanda',
    Français: 'Français',
    'Main navigation': 'Main navigation',
    'Use system theme': 'Use system theme',
    'Light mode': 'Light mode',
    'Dark mode': 'Dark mode',
    'Language': 'Language',
    'Sign out': 'Sign out',
    'Open menu': 'Open menu',
    'Close menu': 'Close menu',
    'Overview': 'Overview',
    'Users': 'Users',
    'Meal packages': 'Meal packages',
    'Attendance': 'Attendance',
    'QR scanner': 'QR scanner',
    'Bulk upload': 'Bulk upload',
    'Gallery': 'Gallery',
    'Reviews': 'Reviews',
    'Feedback': 'Feedback',
    'Settings': 'Settings',
    'QR Code': 'QR Code',
    'History': 'History',
    'Account': 'Account',
    'Recent scans': 'Recent scans',
    'Scanner': 'Scanner',
    'Admin': 'Admin',
    'Customer': 'Customer',
    'Member': 'Member',
    'Administrator': 'Administrator',
    'Scanner access': 'Scanner access',
    'Scans this session': 'Scans this session'
    ,'Main navigation': 'Main navigation'
    ,'User': 'User'
    ,'User management': 'User management'
    ,'Manage members, status, and password resets.': 'Manage members, status, and password resets.'
    ,'Add user': 'Add user'
    ,'Customers': 'Customers'
    ,'Staff': 'Staff'
    ,'Search name or email…': 'Search name or email…'
    ,'All roles': 'All roles'
    ,'All statuses': 'All statuses'
    ,'Active': 'Active'
    ,'Inactive': 'Inactive'
    ,'users': 'users'
    ,'Loading users…': 'Loading users…'
    ,'No users match your search.': 'No users match your search.'
    ,'Plan': 'Plan'
    ,'No plan': 'No plan'
    ,'Access': 'Access'
    ,'Staff account': 'Staff account'
    ,'User details': 'User details'
    ,'Meal plan': 'Meal plan'
    ,'Reset password': 'Reset password'
    ,'Member': 'Member'
    ,'Status': 'Status'
    ,'Account type': 'Account type'
    ,'Actions': 'Actions'
    ,'Edit': 'Edit'
    ,'Reset': 'Reset'
    ,'Customer meal plan': 'Customer meal plan'
    ,"Manage this customer's meal access and remaining days.": "Manage this customer's meal access and remaining days."
    ,'Loading meal plan…': 'Loading meal plan…'
    ,'Breakfast': 'Breakfast'
    ,'Lunch': 'Lunch'
    ,'Dinner': 'Dinner'
    ,'Days remaining': 'Days remaining'
    ,'Total days': 'Total days'
    ,'Valid until': 'Valid until'
    ,'Cancel': 'Cancel'
    ,'Save plan': 'Save plan'
    ,'Edit member': 'Edit member'
    ,'Role': 'Role'
    ,'User': 'User'
    ,'Save': 'Save'
    ,'Catering Services': 'Catering Services'
    ,'Navigation': 'Navigation'
    ,'Login': 'Login'
    ,'Home': 'Home'
    ,'Services': 'Services'
    ,'Meet Our Team': 'Meet Our Team'
    ,'About Us': 'About Us'
    ,'Contact': 'Contact'
    ,'Michel Events Catering Services': 'Michel Events Catering Services'
    ,'Quality is our priority': 'Quality is our priority'
    ,'Creating unforgettable culinary experiences for your special occasions': 'Creating unforgettable culinary experiences for your special occasions'
    ,'Our Services': 'Our Services'
    ,'Discover our range of premium catering solutions': 'Discover our range of premium catering solutions'
    ,'Meet Our Team': 'Meet Our Team'
    ,"The talented people behind Michel Events' exceptional services": "The talented people behind Michel Events' exceptional services"
    ,'About Us': 'About Us'
    ,'Learn more about our story and commitment to excellence': 'Learn more about our story and commitment to excellence'
    ,'Our Story': 'Our Story'
    ,'Our Mission': 'Our Mission'
    ,'Why Choose Us': 'Why Choose Us'
    ,'Our Gallery': 'Our Gallery'
    ,'Moments from our catering and event setups': 'Moments from our catering and event setups'
    ,'Our Clients': 'Our Clients'
    ,'Proud to serve leading organizations across Rwanda': 'Proud to serve leading organizations across Rwanda'
    ,'Contact Us': 'Contact Us'
    ,'Get in touch with us for your next event': 'Get in touch with us for your next event'
    ,'Location': 'Location'
    ,'Click to view on map': 'Click to view on map'
    ,'Phone': 'Phone'
    ,'Email': 'Email'
    ,'Quick Links': 'Quick Links'
    ,'Contact Information': 'Contact Information'
    ,'Follow Us': 'Follow Us'
    ,'Business Hours': 'Business Hours'
    ,'Monday - Friday: 8:00 AM - 6:00 PM': 'Monday - Friday: 8:00 AM - 6:00 PM'
    ,'Saturday: 9:00 AM - 5:00 PM': 'Saturday: 9:00 AM - 5:00 PM'
    ,'Sunday: Closed': 'Sunday: Closed'
    ,'Dark / Light Mode:': 'Dark / Light Mode:'
    ,'Customer Reviews': 'Customer Reviews'
    ,'No reviews yet — be the first to leave feedback!': 'No reviews yet — be the first to leave feedback!'
    ,'Your Name': 'Your Name'
    ,'Your Email': 'Your Email'
    ,'Subject': 'Subject'
    ,'Your Message': 'Your Message'
    ,'Send via Email': 'Send via Email'
    ,'Chat on WhatsApp': 'Chat on WhatsApp'
    ,'Book via Email': 'Book via Email'
    ,'Book via WhatsApp': 'Book via WhatsApp'
    ,'Delivery Service': 'Delivery Service'
    ,'Fresh, delicious meals delivered right to your doorstep. Perfect for corporate events and private gatherings.': 'Fresh, delicious meals delivered right to your doorstep. Perfect for corporate events and private gatherings.'
    ,'Wedding Catering': 'Wedding Catering'
    ,'Make your special day unforgettable with our exquisite wedding catering services.': 'Make your special day unforgettable with our exquisite wedding catering services.'
    ,'Small Parties': 'Small Parties'
    ,'Perfect catering solutions for intimate gatherings and small celebrations.': 'Perfect catering solutions for intimate gatherings and small celebrations.'
    ,'Corporate Events': 'Corporate Events'
    ,'Professional catering services for business meetings and corporate events.': 'Professional catering services for business meetings and corporate events.'
    ,'Meeting Catering': 'Meeting Catering'
    ,'Keep your team energized with our professional meeting catering services.': 'Keep your team energized with our professional meeting catering services.'
    ,'Fine Dining': 'Fine Dining'
    ,'Experience the art of fine dining with our premium catering services.': 'Experience the art of fine dining with our premium catering services.'
    ,'waiters': 'waiters'
    ,'Service Staff': 'Service Staff'
    ,'Owner': 'Owner'
    ,'Head Chef': 'Head Chef'
    ,'Cleaning Staff': 'Cleaning Staff'
    ,'Janitorial Team': 'Janitorial Team'
    ,'Experienced and professional team': 'Experienced and professional team'
    ,'Fresh, high-quality ingredients': 'Fresh, high-quality ingredients'
    ,'Customized menu options': 'Customized menu options'
    ,'Exceptional customer service': 'Exceptional customer service'
    ,'Competitive pricing': 'Competitive pricing'
    ,'Founded in 2024, Michel Events Catering Services has been serving Kigali with exceptional culinary experiences. Our journey began with a simple mission: to provide high-quality, delicious food for every occasion.': 'Founded in 2024, Michel Events Catering Services has been serving Kigali with exceptional culinary experiences. Our journey began with a simple mission: to provide high-quality, delicious food for every occasion.'
    ,'We are committed to creating memorable dining experiences through our passion for food, attention to detail, and dedication to customer satisfaction. Our team of professional chefs and staff work tirelessly to ensure every event is a success.': 'We are committed to creating memorable dining experiences through our passion for food, attention to detail, and dedication to customer satisfaction. Our team of professional chefs and staff work tirelessly to ensure every event is a success.'
    ,'View the full gallery': 'View the full gallery'
    ,'Tap the button to explore all photos in a clean, professional view.': 'Tap the button to explore all photos in a clean, professional view.'
    ,'View Full Gallery': 'View Full Gallery'
    ,'Sign in': 'Sign in'
    ,'Back to home': 'Back to home'
    ,'Enter your email and password to continue.': 'Enter your email and password to continue.'
    ,'Forgot password?': 'Forgot password?'
    ,'Password': 'Password'
    ,'Your password': 'Your password'
    ,'Signing in…': 'Signing in…'
    ,'Please enter your email and password': 'Please enter your email and password'
    ,'Total members': 'Total members'
    ,'Active plans': 'Active plans'
    ,'Check-ins today': 'Check-ins today'
    ,'Recent records': 'Recent records'
    ,'System activity at a glance.': 'System activity at a glance.'
    ,'Members overview': 'Members overview'
    ,'Search name, email, role, or plan…': 'Search name, email, role, or plan…'
    ,'members': 'members'
    ,'Loading members…': 'Loading members…'
    ,'No members match the current filters.': 'No members match the current filters.'
    ,'None': 'None'
    ,'Showing': 'Showing'
    ,'of': 'of'
    ,'Previous': 'Previous'
    ,'Next': 'Next'
    ,'Page': 'Page'
    ,'No records': 'No records'
    ,'Previous page': 'Previous page'
    ,'Next page': 'Next page'
    ,'Hello,': 'Hello,'
    ,'Your meal plan overview for today.': 'Your meal plan overview for today.'
    ,'Plan status': 'Plan status'
    ,'Your meals': 'Your meals'
    ,'Included': 'Included'
    ,'Not included': 'Not included'
    ,'Quick actions': 'Quick actions'
    ,'Generate QR code': 'Generate QR code'
    ,'View history': 'View history'
    ,'Meal access QR': 'Meal access QR'
    ,'Present this code for': 'Present this code for'
    ,'No meal window is active right now. Your code will refresh when a session starts.': 'No meal window is active right now. Your code will refresh when a session starts.'
    ,'Meal access QR code': 'Meal access QR code'
    ,'Expires in': 'Expires in'
    ,'Regenerate': 'Regenerate'
    ,'How to use': 'How to use'
    ,'Increase screen brightness.': 'Increase screen brightness.'
    ,'Hold the code 10–15 cm from the scanner.': 'Hold the code 10–15 cm from the scanner.'
    ,'Wait for confirmation before closing the screen.': 'Wait for confirmation before closing the screen.'
    ,'Single-use codes expire automatically for security.': 'Single-use codes expire automatically for security.'
    ,'Attendance history': 'Attendance history'
    ,'Your past meal check-ins.': 'Your past meal check-ins.'
    ,'Search date or meal…': 'Search date or meal…'
    ,'All meals': 'All meals'
    ,'Export': 'Export'
    ,'Date': 'Date'
    ,'Meal': 'Meal'
    ,'Time': 'Time'
    ,'No records found.': 'No records found.'
    ,'Service Feedback': 'Service Feedback'
    ,'Your feedback helps us improve the dining and meal management service.': 'Your feedback helps us improve the dining and meal management service.'
    ,'Thank You!': 'Thank You!'
    ,'Submit another feedback': 'Submit another feedback'
    ,'Submit Feedback': 'Submit Feedback'
    ,'Submitting as:': 'Submitting as:'
    ,'Feedback Category': 'Feedback Category'
    ,'Food Quality': 'Food Quality'
    ,'Service Speed': 'Service Speed'
    ,'App Experience': 'App Experience'
    ,'Catering Staff': 'Catering Staff'
    ,'Other': 'Other'
    ,'How would you rate the service?': 'How would you rate the service?'
    ,'Poor': 'Poor'
    ,'Fair': 'Fair'
    ,'Good': 'Good'
    ,'Very Good': 'Very Good'
    ,'Excellent': 'Excellent'
    ,'Tell us more details': 'Tell us more details'
    ,'Tell us what you liked or how we can improve...': 'Tell us what you liked or how we can improve...'
    ,'Sending...': 'Sending...'
    ,'Please enter a comment': 'Please enter a comment'
    ,'Feedback submitted successfully!': 'Feedback submitted successfully!'
    ,'Failed to submit feedback': 'Failed to submit feedback'
    ,'Account settings': 'Account settings'
    ,'Manage your profile and security.': 'Manage your profile and security.'
    ,'Profile': 'Profile'
    ,'Name': 'Name'
    ,'Email': 'Email'
    ,'Change password': 'Change password'
    ,'Current password': 'Current password'
    ,'New password': 'New password'
    ,'Confirm new password': 'Confirm new password'
    ,'Update password': 'Update password'
    ,'Saving…': 'Saving…'
    ,'New password must be at least 8 characters': 'New password must be at least 8 characters'
    ,'Passwords do not match': 'Passwords do not match'
    ,'Password updated successfully': 'Password updated successfully'
    ,'Could not update password': 'Could not update password'
    ,'Appearance': 'Appearance'
    ,'Choose how Michel Events looks.': 'Choose how Michel Events looks.'
    ,'System': 'System'
    ,'Light': 'Light'
    ,'Dark': 'Dark'
    ,'Match your device or browser setting': 'Match your device or browser setting'
    ,'Always use light mode': 'Always use light mode'
    ,'Always use dark mode': 'Always use dark mode'
    ,'Color theme': 'Color theme'
    ,'Active now:': 'Active now:'
    ,'from system': 'from system'
    ,'Hide password': 'Hide password'
    ,'Show password': 'Show password'
    ,'Your feedback has been sent directly to the administrators in real time. We appreciate your response to help us serve you better.': 'Your feedback has been sent directly to the administrators in real time. We appreciate your response to help us serve you better.'
    ,'Please enter a comment': 'Please enter a comment'
    ,'Password updated successfully': 'Password updated successfully'
    ,'Current Session:': 'Current Session:'
    ,'Scanning Active': 'Scanning Active'
    ,'No active meal session at this time.': 'No active meal session at this time.'
    ,'QR Code Scanner': 'QR Code Scanner'
    ,'Verifying...': 'Verifying...'
    ,'Or simulate scan by pasting data manually:': 'Or simulate scan by pasting data manually:'
    ,'Paste payload...': 'Paste payload...'
    ,'Verify': 'Verify'
    ,'Session Scans': 'Session Scans'
    ,'Scans': 'Scans'
    ,'No scans yet.': 'No scans yet.'
    ,'Scanned users will appear here in real-time.': 'Scanned users will appear here in real-time.'
    ,'Granted': 'Granted'
    ,'Denied': 'Denied'
    ,'Recent scanned': 'Recent scanned'
    ,'Real-time log of meal check-ins this session.': 'Real-time log of meal check-ins this session.'
    ,'Search by name or ID…': 'Search by name or ID…'
    ,'Search scans': 'Search scans'
    ,'No scans found': 'No scans found'
    ,'Check back after scanning users.': 'Check back after scanning users.'
    ,'User ID': 'User ID'
    ,'App Feedback': 'App Feedback'
    ,'App & Service Feedback': 'App & Service Feedback'
    ,'Report any technical issues, scanner latency, or feedback about the meal check-in process.': 'Report any technical issues, scanner latency, or feedback about the meal check-in process.'
    ,'Feedback Received!': 'Feedback Received!'
    ,'Thank you for your report. Your feedback has been sent directly to the administration dashboard in real time.': 'Thank you for your report. Your feedback has been sent directly to the administration dashboard in real time.'
    ,'Submit another report': 'Submit another report'
    ,'Submit Scanner Report': 'Submit Scanner Report'
    ,'Reporting as:': 'Reporting as:'
    ,'Scanner Agent': 'Scanner Agent'
    ,'Report Category': 'Report Category'
    ,'Scanning App': 'Scanning App'
    ,'Hardware/Camera': 'Hardware/Camera'
    ,'Internet/Connection': 'Internet/Connection'
    ,'Service Logistics': 'Service Logistics'
    ,'How is the app performing today?': 'How is the app performing today?'
    ,'Very Dissatisfied': 'Very Dissatisfied'
    ,'Dissatisfied': 'Dissatisfied'
    ,'Neutral': 'Neutral'
    ,'Satisfied': 'Satisfied'
    ,'Very Satisfied': 'Very Satisfied'
    ,'Report Details / Comments': 'Report Details / Comments'
    ,'Describe what happened, any errors, scanner latency, or feedback about the catering line...': 'Describe what happened, any errors, scanner latency, or feedback about the catering line...'
    ,'Send to Admin': 'Send to Admin'
    ,'Scanner feedback submitted!': 'Scanner feedback submitted!'
    ,'Settings — Scanner': 'Settings — Scanner'
    ,'Change your password and view your profile.': 'Change your password and view your profile.'
    ,'Welcome back,': 'Welcome back,'
    ,'Login failed': 'Login failed'
    ,'Check-in successful': 'Check-in successful'
    ,'Invalid QR code': 'Invalid QR code'
  },
  rw: {
    English: 'Icyongereza',
    Kinyarwanda: 'Kinyarwanda',
    Français: 'Igifaransa',
    'Main navigation': 'Ibikorwa byingenzi',
    'Use system theme': 'Koresha isura ya sisitemu',
    'Light mode': 'Isura yaka',
    'Dark mode': 'Isura yijimye',
    Language: 'Ururimi',
    'Sign out': 'Sohoka',
    'Open menu': 'Fungura menu',
    'Close menu': 'Funga menu',
    Overview: 'Incamake',
    Users: 'Abakoresha',
    'Meal packages': 'Gahunda z’amafunguro',
    Attendance: 'Abitabiriye',
    'QR scanner': 'Gusoma QR',
    'Bulk upload': 'Kohereza byinshi',
    Gallery: 'Amafoto',
    Reviews: 'Isuzuma',
    Feedback: 'Ibitekerezo',
    Settings: 'Amagenamiterere',
    'QR Code': 'Kode ya QR',
    History: 'Amateka',
    Account: 'Konti',
    'Recent scans': 'QR zasomwe vuba',
    Scanner: 'Gusoma QR',
    Admin: 'Umuyobozi',
    Customer: 'Umukiriya',
    Member: 'Umunyamuryango',
    Administrator: 'Umuyobozi mukuru',
    'Scanner access': 'Uburenganzira bwo gusoma QR',
    'Scans this session': 'QR zasomwe muri iyi nshuro',
    'Main navigation': 'Ibikorwa byingenzi',
    User: 'Umukoresha',
    'User management': 'Imicungire y’abakoresha',
    'Manage members, status, and password resets.': 'Gucunga abanyamuryango, uko konti zimeze no gusubiramo ijambo ry’ibanga.',
    'Add user': 'Ongeramo umukoresha',
    Customers: 'Abakiriya',
    Staff: 'Abakozi',
    'Search name or email…': 'Shakisha izina cyangwa imeyili…',
    'All roles': 'Inshingano zose',
    'All statuses': 'Imimerere yose',
    Active: 'Arakora',
    Inactive: 'Ntakora',
    users: 'abakoresha',
    'Loading users…': 'Abakoresha barimo gufunguka…',
    'No users match your search.': 'Nta bakoresha bahuye n’ishakiro ryawe.',
    Plan: 'Gahunda',
    'No plan': 'Nta gahunda',
    Access: 'Uburenganzira',
    'Staff account': 'Konti y’umukozi',
    'User details': 'Ibirambuye by’umukoresha',
    'Meal plan': 'Gahunda y’amafunguro',
    'Reset password': 'Subiramo ijambo ry’ibanga',
    Member: 'Umunyamuryango',
    Status: 'Imimerere',
    'Account type': 'Ubwoko bwa konti',
    Actions: 'Ibikorwa',
    Edit: 'Hindura',
    Reset: 'Subiramo',
    'Customer meal plan': 'Gahunda y’amafunguro y’umukiriya',
    "Manage this customer's meal access and remaining days.": 'Gucunga amafunguro y’uyu mukiriya n’iminsi asigaje.',
    'Loading meal plan…': 'Gahunda y’amafunguro irimo gufunguka…',
    Breakfast: 'Ifunguro rya mu gitondo',
    Lunch: 'Ifunguro rya saa sita',
    Dinner: 'Ifunguro rya nimugoroba',
    'Days remaining': 'Iminsi isigaye',
    'Total days': 'Iminsi yose',
    'Valid until': 'Byemewe kugeza',
    Cancel: 'Hagarika',
    'Save plan': 'Bika gahunda',
    'Edit member': 'Hindura umunyamuryango',
    Role: 'Inshingano',
    User: 'Umukoresha',
    Save: 'Bika'
    ,'Catering Services': 'Serivisi zo gutegura amafunguro'
    ,Navigation: 'Imiyoborere'
    ,Login: 'Injira'
    ,Home: 'Ahabanza'
    ,Services: 'Serivisi'
    ,'Meet Our Team': 'Menya ikipe yacu'
    ,'About Us': 'Abo turi bo'
    ,Contact: 'Twandikire'
    ,'Michel Events Catering Services': 'Serivisi zo gutegura amafunguro za Michel Events'
    ,'Quality is our priority': 'Ubwiza ni bwo dushyira imbere'
    ,'Creating unforgettable culinary experiences for your special occasions': 'Dukora ibirori by’amafunguro bitazibagirana ku bihe byanyu byihariye'
    ,'Our Services': 'Serivisi zacu'
    ,'Discover our range of premium catering solutions': 'Menya serivisi zacu z’akataraboneka zo gutegura amafunguro'
    ,'The talented people behind Michel Events\' exceptional services': 'Abantu b’abahanga batuma serivisi za Michel Events ziba nziza'
    ,'Learn more about our story and commitment to excellence': 'Menya byinshi ku mateka yacu n’ubwitange dufite ku bwiza'
    ,'Our Story': 'Amateka yacu'
    ,'Our Mission': 'Intego yacu'
    ,'Why Choose Us': 'Kuki waduhitamo'
    ,'Our Gallery': 'Amafoto yacu'
    ,'Moments from our catering and event setups': 'Ibihe byo gutegura amafunguro n’ibirori byacu'
    ,'Our Clients': 'Abakiriya bacu'
    ,'Proud to serve leading organizations across Rwanda': 'Twishimira gukorera imiryango ikomeye yo mu Rwanda'
    ,'Contact Us': 'Twandikire'
    ,'Get in touch with us for your next event': 'Twandikire ku birori byawe bitaha'
    ,Location: 'Aho duherereye'
    ,'Click to view on map': 'Kanda urebe ku ikarita'
    ,Phone: 'Telefoni'
    ,Email: 'Imeyili'
    ,'Quick Links': 'Imiyoboro yihuse'
    ,'Contact Information': 'Amakuru yo kutwandikira'
    ,'Follow Us': 'Dukurikire'
    ,'Business Hours': 'Amasaha y’akazi'
    ,'Monday - Friday: 8:00 AM - 6:00 PM': 'Kuwa mbere - kuwa gatanu: 8:00 - 18:00'
    ,'Saturday: 9:00 AM - 5:00 PM': 'Kuwa gatandatu: 9:00 - 17:00'
    ,'Sunday: Closed': 'Ku cyumweru: Turafunze'
    ,'Dark / Light Mode:': 'Isura yijimye / yaka:'
    ,'Customer Reviews': 'Isuzuma ry’abakiriya'
    ,'No reviews yet — be the first to leave feedback!': 'Nta suzuma riraboneka — ba uwa mbere utange igitekerezo!'
    ,'Your Name': 'Izina ryawe'
    ,'Your Email': 'Imeyili yawe'
    ,Subject: 'Umutwe'
    ,'Your Message': 'Ubutumwa bwawe'
    ,'Send via Email': 'Ohereza kuri imeyili'
    ,'Chat on WhatsApp': 'Ganira kuri WhatsApp'
    ,'Book via Email': 'Bika ukoresheje imeyili'
    ,'Book via WhatsApp': 'Bika ukoresheje WhatsApp'
    ,'Delivery Service': 'Serivisi yo kugeza amafunguro'
    ,'Fresh, delicious meals delivered right to your doorstep. Perfect for corporate events and private gatherings.': 'Amafunguro mashya kandi aryoshye akugezwaho. Ni meza ku birori by’akazi n’iby’abantu ku giti cyabo.'
    ,'Wedding Catering': 'Amafunguro y’ubukwe'
    ,'Make your special day unforgettable with our exquisite wedding catering services.': 'Tuma umunsi wawe wihariye utazibagirana hamwe na serivisi zacu z’amafunguro y’ubukwe.'
    ,'Small Parties': 'Ibirori bito'
    ,'Perfect catering solutions for intimate gatherings and small celebrations.': 'Serivisi nziza z’amafunguro ku materaniro mato n’ibirori byoroheje.'
    ,'Corporate Events': 'Ibirori by’akazi'
    ,'Professional catering services for business meetings and corporate events.': 'Serivisi z’umwuga z’amafunguro ku nama n’ibirori by’akazi.'
    ,'Meeting Catering': 'Amafunguro y’inama'
    ,'Keep your team energized with our professional meeting catering services.': 'Komeza ikipe yawe ifite imbaraga hamwe na serivisi zacu z’amafunguro y’inama.'
    ,'Fine Dining': 'Amafunguro meza cyane'
    ,'Experience the art of fine dining with our premium catering services.': 'Iyumvire ubuhanga bw’amafunguro meza hamwe na serivisi zacu z’akataraboneka.'
    ,waiters: 'Abatetsi n’abakozi'
    ,'Service Staff': 'Abakozi ba serivisi'
    ,Owner: 'Nyir’ubucuruzi'
    ,'Head Chef': 'Umukuru w’abatetsi'
    ,'Cleaning Staff': 'Abakozi b’isuku'
    ,'Janitorial Team': 'Ikipe y’isuku'
    ,'Experienced and professional team': 'Ikipe ifite uburambe n’ubunyamwuga'
    ,'Fresh, high-quality ingredients': 'Ibikoresho bishya kandi byiza'
    ,'Customized menu options': 'Amahitamo y’amafunguro ahujwe n’ibyo ushaka'
    ,'Exceptional customer service': 'Serivisi y’abakiriya y’indashyikirwa'
    ,'Competitive pricing': 'Ibiciro bihatana'
    ,'Founded in 2024, Michel Events Catering Services has been serving Kigali with exceptional culinary experiences. Our journey began with a simple mission: to provide high-quality, delicious food for every occasion.': 'Yashinzwe mu 2024, Michel Events Catering Services imaze gukorera Kigali itanga amafunguro yihariye. Urugendo rwacu rwatangiriye ku ntego yoroshye: gutanga amafunguro meza kandi aryoshye kuri buri birori.'
    ,'We are committed to creating memorable dining experiences through our passion for food, attention to detail, and dedication to customer satisfaction. Our team of professional chefs and staff work tirelessly to ensure every event is a success.': 'Twiyemeje gukora ibihe by’amafunguro bitazibagirana binyuze mu rukundo dukunda amafunguro, kwita ku bintu no kunyurwa kw’abakiriya. Ikipe yacu ikora cyane kugira ngo buri birori bigende neza.'
    ,'View the full gallery': 'Reba amafoto yose'
    ,'Tap the button to explore all photos in a clean, professional view.': 'Kanda buto urebe amafoto yose mu buryo busukuye kandi bw’umwuga.'
    ,'View Full Gallery': 'Reba amafoto yose'
    ,'Sign in': 'Injira'
    ,'Back to home': 'Subira ahabanza'
    ,'Enter your email and password to continue.': 'Andika imeyili n’ijambo ry’ibanga kugira ngo ukomeze.'
    ,'Forgot password?': 'Wibagiwe ijambo ry’ibanga?'
    ,Password: 'Ijambo ry’ibanga'
    ,'Your password': 'Ijambo ry’ibanga ryawe'
    ,'Signing in…': 'Kwinjira…'
    ,'Please enter your email and password': 'Andika imeyili n’ijambo ry’ibanga'
    ,'Total members': 'Abanyamuryango bose'
    ,'Active plans': 'Gahunda zikora'
    ,'Check-ins today': 'Abinjiye uyu munsi'
    ,'Recent records': 'Inyandiko za vuba'
    ,'System activity at a glance.': 'Incamake y’ibikorwa bya sisitemu.'
    ,'Members overview': 'Incamake y’abanyamuryango'
    ,'Search name, email, role, or plan…': 'Shakisha izina, imeyili, inshingano cyangwa gahunda…'
    ,members: 'abanyamuryango'
    ,'Loading members…': 'Abanyamuryango barimo gufunguka…'
    ,'No members match the current filters.': 'Nta banyamuryango bahuye n’ibi byayunguruwe.'
    ,None: 'Nta na kimwe'
    ,Showing: 'Herekanwa'
    ,of: 'muri'
    ,Previous: 'Ibibanza'
    ,Next: 'Ibikurikira'
    ,Page: 'Ipaji'
    ,'No records': 'Nta nyandiko'
    ,'Previous page': 'Ipaji ibanza'
    ,'Next page': 'Ipaji ikurikira'
    ,'Hello,': 'Muraho,'
    ,'Your meal plan overview for today.': 'Incamake ya gahunda y’amafunguro yawe y’uyu munsi.'
    ,'Plan status': 'Imimerere ya gahunda'
    ,'Your meals': 'Amafunguro yawe'
    ,'Included': 'Birimo'
    ,'Not included': 'Ntibirimo'
    ,'Quick actions': 'Ibikorwa byihuse'
    ,'Generate QR code': 'Kora kode ya QR'
    ,'View history': 'Reba amateka'
    ,'Meal access QR': 'QR yo kubona ifunguro'
    ,'Present this code for': 'Erekana iyi kode kuri'
    ,'No meal window is active right now. Your code will refresh when a session starts.': 'Nta gihe cy’ifunguro kirimo gukorwa ubu. Kode yawe izavugururwa igihe serivisi itangiye.'
    ,'Meal access QR code': 'Kode ya QR yo kubona ifunguro'
    ,'Expires in': 'Irangira mu'
    ,'Regenerate': 'Ongera ukore'
    ,'How to use': 'Uko ikoreshwa'
    ,'Increase screen brightness.': 'Ongera urumuri rwa telefoni cyangwa mudasobwa.'
    ,'Hold the code 10–15 cm from the scanner.': 'Fata kode kuri santimetero 10–15 uvuye ku gikoresho gisoma.'
    ,'Wait for confirmation before closing the screen.': 'Tegereza kwemezwa mbere yo gufunga iyi paji.'
    ,'Single-use codes expire automatically for security.': 'Kode ikoreshwa rimwe irangira ubwayo mu rwego rw’umutekano.'
    ,'Attendance history': 'Amateka yo kwitabira'
    ,'Your past meal check-ins.': 'Amateka y’uko winjiye gufata amafunguro.'
    ,'Search date or meal…': 'Shakisha itariki cyangwa ifunguro…'
    ,'All meals': 'Amafunguro yose'
    ,'Export': 'Ohereza hanze'
    ,'Date': 'Itariki'
    ,'Meal': 'Ifunguro'
    ,'Time': 'Igihe'
    ,'No records found.': 'Nta nyandiko zabonetse.'
    ,'Service Feedback': 'Ibitekerezo kuri serivisi'
    ,'Your feedback helps us improve the dining and meal management service.': 'Ibitekerezo byawe bidufasha kunoza serivisi y’amafunguro n’imicungire yayo.'
    ,'Thank You!': 'Murakoze!'
    ,'Submit another feedback': 'Tanga ikindi gitekerezo'
    ,'Submit Feedback': 'Ohereza igitekerezo'
    ,'Submitting as:': 'Ohereza nka:'
    ,'Feedback Category': 'Icyiciro cy’igitekerezo'
    ,'Food Quality': 'Ubwiza bw’amafunguro'
    ,'Service Speed': 'Umuvuduko wa serivisi'
    ,'App Experience': 'Imikoreshereze ya porogaramu'
    ,'Catering Staff': 'Abakozi b’amafunguro'
    ,'Other': 'Ibindi'
    ,'How would you rate the service?': 'Waha iyi serivisi amanota angahe?'
    ,'Poor': 'Ntabwo ari byiza'
    ,'Fair': 'Birashimishije'
    ,'Good': 'Ni byiza'
    ,'Very Good': 'Ni byiza cyane'
    ,'Excellent': 'Ni indashyikirwa'
    ,'Tell us more details': 'Tubwire ibisobanuro birambuye'
    ,'Tell us what you liked or how we can improve...': 'Tubwire ibyo wishimiye cyangwa uko twanoza serivisi...'
    ,'Sending...': 'Birimo koherezwa...'
    ,'Please enter a comment': 'Andika igitekerezo'
    ,'Feedback submitted successfully!': 'Igitekerezo cyoherejwe neza!'
    ,'Failed to submit feedback': 'Kohereza igitekerezo byanze'
    ,'Account settings': 'Amagenamiterere ya konti'
    ,'Manage your profile and security.': 'Gucunga umwirondoro n’umutekano byawe.'
    ,'Profile': 'Umwirondoro'
    ,'Name': 'Izina'
    ,'Email': 'Imeyili'
    ,'Change password': 'Hindura ijambo ry’ibanga'
    ,'Current password': 'Ijambo ry’ibanga ukoresha ubu'
    ,'New password': 'Ijambo ry’ibanga rishya'
    ,'Confirm new password': 'Emeza ijambo ry’ibanga rishya'
    ,'Update password': 'Vugurura ijambo ry’ibanga'
    ,'Saving…': 'Birimo kubikwa…'
    ,'New password must be at least 8 characters': 'Ijambo ry’ibanga rishya rigomba kugira inyuguti nibura 8'
    ,'Passwords do not match': 'Amagambo y’ibanga ntahura'
    ,'Password updated successfully': 'Ijambo ry’ibanga ryavuguruwe neza'
    ,'Could not update password': 'Ntibyashobotse kuvugurura ijambo ry’ibanga'
    ,'Appearance': 'Imigaragarire'
    ,'Choose how Michel Events looks.': 'Hitamo uko Michel Events igaragara.'
    ,System: 'Sisitemu'
    ,Light: 'Yaka'
    ,Dark: 'Yijimye'
    ,'Match your device or browser setting': 'Jyana n’imiterere y’igikoresho cyangwa mushakisha'
    ,'Always use light mode': 'Buri gihe koresha isura yaka'
    ,'Always use dark mode': 'Buri gihe koresha isura yijimye'
    ,'Color theme': 'Isura y’amabara'
    ,'Active now:': 'Ikoreshwa ubu:'
    ,'from system': 'bivuye kuri sisitemu'
    ,'Hide password': 'Hisha ijambo ry’ibanga'
    ,'Show password': 'Erekana ijambo ry’ibanga'
    ,'Your feedback has been sent directly to the administrators in real time. We appreciate your response to help us serve you better.': 'Igitekerezo cyawe cyoherejwe ku bayobozi ako kanya. Turagushimira kandi kizadufasha kugukorera neza.'
    ,'Please enter a comment': 'Andika igitekerezo'
    ,'Password updated successfully': 'Ijambo ry’ibanga ryavuguruwe neza'
    ,'Current Session:': 'Igihe kiri gukorwa:'
    ,'Scanning Active': 'Gusoma birakomeje'
    ,'No active meal session at this time.': 'Nta gihe cy’ifunguro kiri gukorwa ubu.'
    ,'QR Code Scanner': 'Igikoresho gisoma QR'
    ,'Verifying...': 'Birimo kugenzurwa...'
    ,'Or simulate scan by pasting data manually:': 'Cyangwa gerageza ushyiramo amakuru hano:'
    ,'Paste payload...': 'Shyiramo amakuru...'
    ,'Verify': 'Genzura'
    ,'Session Scans': 'QR zasomwe muri iki gihe'
    ,'Scans': 'QR zasomwe'
    ,'No scans yet.': 'Nta QR irasomwa.'
    ,'Scanned users will appear here in real-time.': 'Abakoresha basomwe bazagaragara hano ako kanya.'
    ,'Granted': 'Byemewe'
    ,'Denied': 'Byanzwe'
    ,'Recent scanned': 'QR zasomwe vuba'
    ,'Real-time log of meal check-ins this session.': 'Amakuru y’igihe nyacyo y’abinjiye gufata amafunguro muri iki gihe.'
    ,'Search by name or ID…': 'Shakisha izina cyangwa ID…'
    ,'Search scans': 'Shakisha QR zasomwe'
    ,'No scans found': 'Nta QR zabonetse'
    ,'Check back after scanning users.': 'Garuka nyuma yo gusoma abakoresha.'
    ,'User ID': 'ID y’umukoresha'
    ,'App Feedback': 'Ibitekerezo kuri porogaramu'
    ,'App & Service Feedback': 'Ibitekerezo kuri porogaramu na serivisi'
    ,'Report any technical issues, scanner latency, or feedback about the meal check-in process.': 'Tumenyeshe ibibazo bya tekiniki, gutinda kwa QR cyangwa ibitekerezo ku buryo bwo kwinjira ufata amafunguro.'
    ,'Feedback Received!': 'Igitekerezo cyakiriwe!'
    ,'Thank you for your report. Your feedback has been sent directly to the administration dashboard in real time.': 'Turagushimira kubw’itangazo ryawe. Igitekerezo cyawe cyoherejwe ku buyobozi ako kanya.'
    ,'Submit another report': 'Ohereza irindi tangazo'
    ,'Submit Scanner Report': 'Ohereza raporo y’igikoresho gisoma QR'
    ,'Reporting as:': 'Raporo itanzwe na:'
    ,'Scanner Agent': 'Umukozi usoma QR'
    ,'Report Category': 'Icyiciro cya raporo'
    ,'Scanning App': 'Porogaramu isoma QR'
    ,'Hardware/Camera': 'Igikoresho cyangwa kamera'
    ,'Internet/Connection': 'Interineti cyangwa ihuzanzira'
    ,'Service Logistics': 'Imigendekere ya serivisi'
    ,'How is the app performing today?': 'Porogaramu ikora ite uyu munsi?'
    ,'Very Dissatisfied': 'Ntabwo nanyuzwe na gato'
    ,'Dissatisfied': 'Ntabwo nanyuzwe'
    ,'Neutral': 'Hagati'
    ,'Satisfied': 'Nanyuzwe'
    ,'Very Satisfied': 'Nanyuzwe cyane'
    ,'Report Details / Comments': 'Ibisobanuro bya raporo / Ibitekerezo'
    ,'Describe what happened, any errors, scanner latency, or feedback about the catering line...': 'Sobanura ibyabaye, amakosa, gutinda kwa QR cyangwa ibitekerezo ku murongo w’amafunguro...'
    ,'Send to Admin': 'Ohereza ku muyobozi'
    ,'Scanner feedback submitted!': 'Igitekerezo cy’umusoma QR cyoherejwe!'
    ,'Settings — Scanner': 'Amagenamiterere — Gusoma QR'
    ,'Change your password and view your profile.': 'Hindura ijambo ry’ibanga urebe umwirondoro wawe.'
    ,'Welcome back,': 'Murakaza neza nanone,'
    ,'Login failed': 'Kwinjira byanze'
    ,'Check-in successful': 'Kwinjira byemewe'
    ,'Invalid QR code': 'Kode ya QR si yo'
  },
  fr: {
    English: 'Anglais',
    Kinyarwanda: 'Kinyarwanda',
    Français: 'Français',
    'Main navigation': 'Navigation principale',
    'Use system theme': 'Utiliser le thème du système',
    'Light mode': 'Mode clair',
    'Dark mode': 'Mode sombre',
    Language: 'Langue',
    'Sign out': 'Se déconnecter',
    'Open menu': 'Ouvrir le menu',
    'Close menu': 'Fermer le menu',
    Overview: 'Vue d’ensemble',
    Users: 'Utilisateurs',
    'Meal packages': 'Forfaits repas',
    Attendance: 'Présence',
    'QR scanner': 'Scanner QR',
    'Bulk upload': 'Import groupé',
    Gallery: 'Galerie',
    Reviews: 'Avis',
    Feedback: 'Commentaires',
    Settings: 'Paramètres',
    'QR Code': 'Code QR',
    History: 'Historique',
    Account: 'Compte',
    'Recent scans': 'Scans récents',
    Scanner: 'Scanner',
    Admin: 'Admin',
    Customer: 'Client',
    Member: 'Membre',
    Administrator: 'Administrateur',
    'Scanner access': 'Accès scanner',
    'Scans this session': 'Scans de cette session',
    'Main navigation': 'Navigation principale',
    User: 'Utilisateur',
    'User management': 'Gestion des utilisateurs',
    'Manage members, status, and password resets.': 'Gérez les membres, leur statut et les réinitialisations de mot de passe.',
    'Add user': 'Ajouter un utilisateur',
    Customers: 'Clients',
    Staff: 'Personnel',
    'Search name or email…': 'Rechercher un nom ou un e-mail…',
    'All roles': 'Tous les rôles',
    'All statuses': 'Tous les statuts',
    Active: 'Actif',
    Inactive: 'Inactif',
    users: 'utilisateurs',
    'Loading users…': 'Chargement des utilisateurs…',
    'No users match your search.': 'Aucun utilisateur ne correspond à votre recherche.',
    Plan: 'Forfait',
    'No plan': 'Aucun forfait',
    Access: 'Accès',
    'Staff account': 'Compte du personnel',
    'User details': 'Détails de l’utilisateur',
    'Meal plan': 'Forfait repas',
    'Reset password': 'Réinitialiser le mot de passe',
    Member: 'Membre',
    Status: 'Statut',
    'Account type': 'Type de compte',
    Actions: 'Actions',
    Edit: 'Modifier',
    Reset: 'Réinitialiser',
    'Customer meal plan': 'Forfait repas du client',
    "Manage this customer's meal access and remaining days.": 'Gérez l’accès aux repas de ce client et les jours restants.',
    'Loading meal plan…': 'Chargement du forfait repas…',
    Breakfast: 'Petit-déjeuner',
    Lunch: 'Déjeuner',
    Dinner: 'Dîner',
    'Days remaining': 'Jours restants',
    'Total days': 'Nombre total de jours',
    'Valid until': 'Valide jusqu’au',
    Cancel: 'Annuler',
    'Save plan': 'Enregistrer le forfait',
    'Edit member': 'Modifier le membre',
    Role: 'Rôle',
    User: 'Utilisateur',
    Save: 'Enregistrer'
    ,'Catering Services': 'Services de traiteur'
    ,Navigation: 'Navigation'
    ,Login: 'Connexion'
    ,Home: 'Accueil'
    ,Services: 'Services'
    ,'Meet Our Team': 'Notre équipe'
    ,'About Us': 'À propos de nous'
    ,Contact: 'Contact'
    ,'Michel Events Catering Services': 'Services de traiteur Michel Events'
    ,'Quality is our priority': 'La qualité est notre priorité'
    ,'Creating unforgettable culinary experiences for your special occasions': 'Nous créons des expériences culinaires inoubliables pour vos événements spéciaux'
    ,'Our Services': 'Nos services'
    ,'Discover our range of premium catering solutions': 'Découvrez notre gamme de solutions de traiteur haut de gamme'
    ,"The talented people behind Michel Events' exceptional services": 'Les personnes talentueuses derrière les services exceptionnels de Michel Events'
    ,'Learn more about our story and commitment to excellence': 'Découvrez notre histoire et notre engagement envers l’excellence'
    ,'Our Story': 'Notre histoire'
    ,'Our Mission': 'Notre mission'
    ,'Why Choose Us': 'Pourquoi nous choisir'
    ,'Our Gallery': 'Notre galerie'
    ,'Moments from our catering and event setups': 'Moments de nos services traiteur et installations événementielles'
    ,'Our Clients': 'Nos clients'
    ,'Proud to serve leading organizations across Rwanda': 'Fiers de servir les principales organisations du Rwanda'
    ,'Contact Us': 'Contactez-nous'
    ,'Get in touch with us for your next event': 'Contactez-nous pour votre prochain événement'
    ,Location: 'Adresse'
    ,'Click to view on map': 'Cliquez pour voir sur la carte'
    ,Phone: 'Téléphone'
    ,Email: 'E-mail'
    ,'Quick Links': 'Liens rapides'
    ,'Contact Information': 'Informations de contact'
    ,'Follow Us': 'Suivez-nous'
    ,'Business Hours': 'Heures d’ouverture'
    ,'Monday - Friday: 8:00 AM - 6:00 PM': 'Lundi - vendredi : 8 h 00 - 18 h 00'
    ,'Saturday: 9:00 AM - 5:00 PM': 'Samedi : 9 h 00 - 17 h 00'
    ,'Sunday: Closed': 'Dimanche : fermé'
    ,'Dark / Light Mode:': 'Mode sombre / clair :'
    ,'Customer Reviews': 'Avis des clients'
    ,'No reviews yet — be the first to leave feedback!': 'Aucun avis pour le moment. Soyez le premier à donner votre avis !'
    ,'Your Name': 'Votre nom'
    ,'Your Email': 'Votre e-mail'
    ,Subject: 'Objet'
    ,'Your Message': 'Votre message'
    ,'Send via Email': 'Envoyer par e-mail'
    ,'Chat on WhatsApp': 'Discuter sur WhatsApp'
    ,'Book via Email': 'Réserver par e-mail'
    ,'Book via WhatsApp': 'Réserver par WhatsApp'
    ,'Delivery Service': 'Service de livraison'
    ,'Fresh, delicious meals delivered right to your doorstep. Perfect for corporate events and private gatherings.': 'Des repas frais et délicieux livrés à votre porte. Parfait pour les événements professionnels et privés.'
    ,'Wedding Catering': 'Traiteur de mariage'
    ,'Make your special day unforgettable with our exquisite wedding catering services.': 'Rendez votre journée spéciale inoubliable grâce à nos services raffinés de traiteur de mariage.'
    ,'Small Parties': 'Petites fêtes'
    ,'Perfect catering solutions for intimate gatherings and small celebrations.': 'Des solutions de traiteur parfaites pour les réunions intimes et les petites célébrations.'
    ,'Corporate Events': 'Événements professionnels'
    ,'Professional catering services for business meetings and corporate events.': 'Des services de traiteur professionnels pour les réunions et événements d’entreprise.'
    ,'Meeting Catering': 'Traiteur pour réunions'
    ,'Keep your team energized with our professional meeting catering services.': 'Gardez votre équipe pleine d’énergie grâce à nos services professionnels de traiteur pour réunions.'
    ,'Fine Dining': 'Gastronomie'
    ,'Experience the art of fine dining with our premium catering services.': 'Découvrez l’art de la gastronomie avec nos services de traiteur haut de gamme.'
    ,waiters: 'Serveurs'
    ,'Service Staff': 'Personnel de service'
    ,Owner: 'Propriétaire'
    ,'Head Chef': 'Chef cuisinier'
    ,'Cleaning Staff': 'Personnel d’entretien'
    ,'Janitorial Team': 'Équipe d’entretien'
    ,'Experienced and professional team': 'Équipe expérimentée et professionnelle'
    ,'Fresh, high-quality ingredients': 'Ingrédients frais et de grande qualité'
    ,'Customized menu options': 'Menus personnalisés'
    ,'Exceptional customer service': 'Service client exceptionnel'
    ,'Competitive pricing': 'Prix compétitifs'
    ,'Founded in 2024, Michel Events Catering Services has been serving Kigali with exceptional culinary experiences. Our journey began with a simple mission: to provide high-quality, delicious food for every occasion.': 'Fondé en 2024, Michel Events Catering Services sert Kigali avec des expériences culinaires exceptionnelles. Notre aventure a commencé avec une mission simple : proposer des plats délicieux et de grande qualité pour chaque occasion.'
    ,'We are committed to creating memorable dining experiences through our passion for food, attention to detail, and dedication to customer satisfaction. Our team of professional chefs and staff work tirelessly to ensure every event is a success.': 'Nous nous engageons à créer des expériences gastronomiques mémorables grâce à notre passion pour la cuisine, notre souci du détail et notre dévouement à la satisfaction client. Notre équipe travaille sans relâche pour garantir le succès de chaque événement.'
    ,'View the full gallery': 'Voir toute la galerie'
    ,'Tap the button to explore all photos in a clean, professional view.': 'Appuyez sur le bouton pour découvrir toutes les photos dans une présentation claire et professionnelle.'
    ,'View Full Gallery': 'Voir toute la galerie'
    ,'Sign in': 'Se connecter'
    ,'Back to home': 'Retour à l’accueil'
    ,'Enter your email and password to continue.': 'Saisissez votre e-mail et votre mot de passe pour continuer.'
    ,'Forgot password?': 'Mot de passe oublié ?'
    ,Password: 'Mot de passe'
    ,'Your password': 'Votre mot de passe'
    ,'Signing in…': 'Connexion…'
    ,'Please enter your email and password': 'Veuillez saisir votre e-mail et votre mot de passe'
    ,'Total members': 'Nombre total de membres'
    ,'Active plans': 'Forfaits actifs'
    ,'Check-ins today': 'Présences aujourd’hui'
    ,'Recent records': 'Enregistrements récents'
    ,'System activity at a glance.': 'L’activité du système en un coup d’œil.'
    ,'Members overview': 'Vue d’ensemble des membres'
    ,'Search name, email, role, or plan…': 'Rechercher un nom, un e-mail, un rôle ou un forfait…'
    ,members: 'membres'
    ,'Loading members…': 'Chargement des membres…'
    ,'No members match the current filters.': 'Aucun membre ne correspond aux filtres actuels.'
    ,None: 'Aucun'
    ,Showing: 'Affichage de'
    ,of: 'sur'
    ,Previous: 'Précédent'
    ,Next: 'Suivant'
    ,Page: 'Page'
    ,'No records': 'Aucun enregistrement'
    ,'Previous page': 'Page précédente'
    ,'Next page': 'Page suivante'
  }
};

export function translate(locale, key) {
  return translations[locale]?.[key] || translations.en[key] || key;
}
