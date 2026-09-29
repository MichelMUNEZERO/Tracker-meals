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
  }
};

export function translate(locale, key) {
  return translations[locale]?.[key] || translations.en[key] || key;
}
