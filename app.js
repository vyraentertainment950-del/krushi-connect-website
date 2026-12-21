const crops = [
  { crop: 'Mango', variety: 'Alphonso', district: 'Shivamogga', quantity: 5, quality: 'Export grade', price: 82000, destinations: ['UAE', 'Saudi Arabia', 'United Kingdom'], emoji: '🥭' },
  { crop: 'Coffee', variety: 'Arabica', district: 'Chikkamagaluru', quantity: 12, quality: 'Grade A', price: 168000, destinations: ['UAE', 'United Kingdom'], emoji: '☕' },
  { crop: 'Black pepper', variety: 'Malabar', district: 'Kodagu', quantity: 4, quality: 'Grade A', price: 640000, destinations: ['United Kingdom', 'Qatar'], emoji: '🫚' },
  { crop: 'Wheat', variety: 'Lokwan', district: 'Belagavi', quantity: 18, quality: 'Grade A', price: 28000, destinations: ['UAE', 'Qatar'], emoji: '🌾' },
  { crop: 'Rice', variety: 'Sona Masuri', district: 'Raichur', quantity: 24, quality: 'Grade A', price: 52000, destinations: ['UAE', 'Qatar', 'Saudi Arabia'], emoji: '🍚' },
  { crop: 'Red chilli', variety: 'Byadagi', district: 'Haveri', quantity: 6, quality: 'Export grade', price: 195000, destinations: ['UAE', 'United Kingdom'], emoji: '🌶️' },
  { crop: 'Turmeric', variety: 'Salem', district: 'Chamarajanagar', quantity: 9, quality: 'Grade A', price: 118000, destinations: ['UAE', 'Saudi Arabia'], emoji: '🟠' },
  { crop: 'Tamarind', variety: 'Seedless', district: 'Koppal', quantity: 8, quality: 'Export grade', price: 74000, destinations: ['Saudi Arabia', 'United Kingdom'], emoji: '🫘' },
  { crop: 'Coconut', variety: 'Tender', district: 'Tumakuru', quantity: 20, quality: 'Grade A', price: 46000, destinations: ['UAE', 'Qatar'], emoji: '🥥' },
  { crop: 'Banana', variety: 'Yelakki', district: 'Mysuru', quantity: 14, quality: 'Export grade', price: 38000, destinations: ['UAE', 'Qatar'], emoji: '🍌' },
  { crop: 'Cardamom', variety: 'Green', district: 'Kodagu', quantity: 3, quality: 'Grade A', price: 1850000, destinations: ['United Kingdom', 'UAE'], emoji: '🌿' },
  { crop: 'Arecanut', variety: 'Chali', district: 'Shivamogga', quantity: 7, quality: 'Grade A', price: 465000, destinations: ['Qatar', 'Saudi Arabia'], emoji: '🌰' },
  { crop: 'Cashew', variety: 'W180', district: 'Uttara Kannada', quantity: 5, quality: 'Export grade', price: 820000, destinations: ['United Kingdom', 'UAE'], emoji: '🥜' },
];

const needs = [
  { crop: 'Mango', quality: 'Export grade', quantity: 5, destination: 'UAE', buyer: 'Dubai Fresh Foods', emoji: '🇦🇪' },
  { crop: 'Coffee', quality: 'Grade A', quantity: 10, destination: 'United Kingdom', buyer: 'Northstar Roasters', emoji: '🇬🇧' },
  { crop: 'Black pepper', quality: 'Grade A', quantity: 3, destination: 'Qatar', buyer: 'Gulf Spice Market', emoji: '🇶🇦' },
  { crop: 'Wheat', quality: 'Grade A', quantity: 12, destination: 'UAE', buyer: 'Desert Grain Trading', emoji: '🇦🇪' },
  { crop: 'Rice', quality: 'Grade A', quantity: 20, destination: 'Qatar', buyer: 'Pearl Coast Foods', emoji: '🇶🇦' },
  { crop: 'Red chilli', quality: 'Export grade', quantity: 4, destination: 'United Kingdom', buyer: 'Crown Spice Imports', emoji: '🇬🇧' },
  { crop: 'Turmeric', quality: 'Grade A', quantity: 6, destination: 'Saudi Arabia', buyer: 'Riyadh Natural Foods', emoji: '🇸🇦' },
  { crop: 'Tamarind', quality: 'Export grade', quantity: 5, destination: 'Saudi Arabia', buyer: 'Gulf Pantry Co.', emoji: '🇸🇦' },
  { crop: 'Coconut', quality: 'Grade A', quantity: 16, destination: 'UAE', buyer: 'Oasis Produce LLC', emoji: '🇦🇪' },
  { crop: 'Banana', quality: 'Export grade', quantity: 12, destination: 'Qatar', buyer: 'Doha Fresh Market', emoji: '🇶🇦' },
  { crop: 'Cardamom', quality: 'Grade A', quantity: 2, destination: 'United Kingdom', buyer: 'Northstar Spices', emoji: '🇬🇧' },
  { crop: 'Arecanut', quality: 'Grade A', quantity: 5, destination: 'Qatar', buyer: 'Gulf Agro Trading', emoji: '🇶🇦' },
  { crop: 'Cashew', quality: 'Export grade', quantity: 4, destination: 'United Kingdom', buyer: 'Crown Nut Traders', emoji: '🇬🇧' },
];

const copy = {
  en: {
    navMarket: 'Marketplace', navHow: 'How it works', navExplore: 'Explore crops',
    adminNav: 'Admin', signIn: 'Sign in / Register', signOut: 'Sign out', signInTitle: 'Sign in or register',
    signInTab: 'Sign in', registerTab: 'Register', accountEyebrow: 'KRUSHI CONNECT ACCOUNT',
    forgotPassword: 'Forgot password?', backToSignIn: 'Back to sign in',
    resetTitle: 'Reset your password', resetAction: 'Send reset link',
    resetSent: 'If an account exists for that email, a password reset link is on its way.',
    resetFootnote: 'Enter the email address linked to your account.',
    recoveryTitle: 'Choose a new password', recoveryAction: 'Update password',
    recoveryPrompt: 'Enter a new password for your account.',
    recoveryFootnote: 'Use at least 8 characters.', newPassword: 'New password',
    passwordUpdated: 'Password updated. Sign in with your new password.',
    recoveryInvalid: 'This password reset link is invalid or expired. Request a new one.',
    accountType: 'I am a', farmerOption: 'Farmer', buyerOption: 'Buyer', fullName: 'Full name',
    mobile: 'Mobile number with country code', district: 'District', farmDetails: 'Farm details',
    company: 'Company name', country: 'Country', emailLabel: 'Email', passwordLabel: 'Password',
    approvalNote: 'New accounts are reviewed by the KRUSHI CONNECT admin before marketplace access.',
    registerAction: 'Create account', connectRequired: 'Website backend is not configured yet. Ask the administrator to connect Supabase for registration and saved data.',
    signedOut: 'Signed out.', confirmation: 'Check your email to confirm your account, then sign in.',
    adminEyebrow: 'PRIVATE ADMIN AREA', adminTitle: 'Manage registrations &amp; <em>market data.</em>',
    adminText: 'Only approved administrator accounts can review people and publish crop records.',
    adminOnly: 'Administrator only', pendingAccounts: 'Pending registrations', pendingCrops: 'Crop listings to review',
    noPendingAccounts: 'No registrations waiting for review.', noPendingCrops: 'No crop listings waiting for review.',
    farmerOwner: 'Farmer account', buyerOwner: 'Buyer account', approve: 'Approve', reject: 'Reject',
    reviewSaved: 'Review saved.', pendingApproval: 'Your account is pending administrator approval.',
    listingPending: 'Crop submitted. It will appear after administrator review.',
    heroEyebrow: 'KARNATAKA HARVESTS, GLOBAL MARKETS',
    heroTitle: 'Good harvests<br>deserve <em>the world.</em>',
    heroText: 'A trusted connection between Karnataka farmers and international buyers. Find the right crop, quality, quantity, and destination — all in one place.',
    heroPrimary: 'Explore the marketplace', heroSecondary: 'See how it works',
    trustLine: 'Rooted in Karnataka. Reaching across borders.', artCaption: 'Grown with care. Ready for the world.',
    statOne: 'Verified farmer & buyer accounts', statTwo: 'Crop-to-buyer smart matching',
    statThree: 'Export coordination, start to ship', statFour: 'Made for Karnataka, in two languages',
    marketEyebrow: 'THE KRUSHI MARKETPLACE', marketTitle: 'Find your next <em>good match.</em>',
    marketText: 'Browse export-ready produce, explore buyer needs, or see where supply meets demand.',
    demoBadge: 'Sample marketplace', liveBadge: 'Live marketplace',
    tabCrops: 'Available crops', tabNeeds: 'Buyer needs', tabMatches: 'Smart matches',
    searchPlaceholder: 'Search crops or countries', filterLabel: 'Filter by', filterAll: 'All produce',
    addCrop: 'List your crop', addNeed: 'Post a buyer need',
    cropFormTitle: 'List export-ready produce', needFormTitle: 'Post an international buyer need',
    demoOnly: 'Crop listings are checked by an administrator before publication.', cropName: 'Crop name',
    varietyLabel: 'Variety', quantityLabel: 'Quantity (tonnes)', qualityLabel: 'Quality grade', districtLabel: 'District',
    priceLabel: 'Expected price (INR per tonne)', harvestLabel: 'Harvest date',
    destinationsLabel: 'Export destinations (comma separated)', destinationLabel: 'Destination country',
    submitDemo: 'Submit crop for review', submitNeed: 'Post buyer request', cancel: 'Cancel',
    emptyCropsTitle: 'No available crops yet',
    emptyCropsText: 'Farmer listings will appear here after they are submitted and approved.',
    emptyNeedsTitle: 'No open buyer needs yet',
    emptyNeedsText: 'Buyer requests will appear when buyers post their crop requirements.',
    emptyMatchesTitle: 'No smart matches yet',
    emptyMatchesText: 'Matches appear when an available crop fits an open buyer request.',
    emptyFilteredTitle: 'No results found',
    emptyFilteredText: 'Try a different search or crop filter.',
    howEyebrow: 'FROM FARM TO FARAWAY', howTitle: 'A clearer path to <em>export.</em>',
    stepOneTitle: 'Farmers list produce', stepOneText: 'Share crop photos, quality, quantity, harvest date, price and export destinations.',
    stepTwoTitle: 'Buyers post requirements', stepTwoText: 'International buyers share the crops, grades, volumes and countries they need.',
    stepThreeTitle: 'KRUSHI finds a fit', stepThreeText: 'Matching considers crop, quality, available quantity and export destination.',
    stepFourTitle: 'Coordinate the export', stepFourText: 'Admins coordinate quotations, samples, quality checks, documents and shipment.',
    closingTitle: 'Your harvest has a world of possibilities.', closingButton: 'Browse the marketplace',
    footerText: 'Connecting Karnataka farms to global tables.',
    approved: 'Verified', available: 'Available', requested: 'Requested', match: 'match',
    viewMatch: 'View matching request', requestIntro: 'Request an introduction', notify: 'Demo request noted — contact an administrator to continue.',
    matchFound: 'Potential match', noMatch: 'No current match', matchReason: 'Crop, grade, destination and volume align.',
    added: 'Added to this demo. Nothing was sent to the platform.', invalid: 'Please enter a crop, grade and valid quantity.',
    destinationsNeeded: 'Add at least one destination country.',
  },
  kn: {
    navMarket: 'ಮಾರುಕಟ್ಟೆ', navHow: 'ವಿಧಾನ', navExplore: 'ಬೆಳೆಗಳನ್ನು ನೋಡಿ',
    adminNav: 'ನಿರ್ವಾಹಕ', signIn: 'ಪ್ರವೇಶ / ನೋಂದಣಿ', signOut: 'ನಿರ್ಗಮಿಸಿ', signInTitle: 'ಪ್ರವೇಶಿಸಿ ಅಥವಾ ನೋಂದಾಯಿಸಿ',
    signInTab: 'ಪ್ರವೇಶ', registerTab: 'ನೋಂದಣಿ', accountEyebrow: 'ಕೃಷಿ ಕನೆಕ್ಟ್ ಖಾತೆ',
    forgotPassword: 'ಗುಪ್ತಪದ ಮರೆತಿರಾ?', backToSignIn: 'ಪ್ರವೇಶಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    resetTitle: 'ಗುಪ್ತಪದ ಮರುಹೊಂದಿಸಿ', resetAction: 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಿ',
    resetSent: 'ಈ ಇಮೇಲ್‌ಗೆ ಖಾತೆ ಇದ್ದರೆ, ಗುಪ್ತಪದ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ.',
    resetFootnote: 'ನಿಮ್ಮ ಖಾತೆಗೆ ಜೋಡಿಸಿದ ಇಮೇಲ್ ನಮೂದಿಸಿ.',
    recoveryTitle: 'ಹೊಸ ಗುಪ್ತಪದ ಆಯ್ಕೆಮಾಡಿ', recoveryAction: 'ಗುಪ್ತಪದ ನವೀಕರಿಸಿ',
    recoveryPrompt: 'ನಿಮ್ಮ ಖಾತೆಗೆ ಹೊಸ ಗುಪ್ತಪದ ನಮೂದಿಸಿ.',
    recoveryFootnote: 'ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳನ್ನು ಬಳಸಿ.', newPassword: 'ಹೊಸ ಗುಪ್ತಪದ',
    passwordUpdated: 'ಗುಪ್ತಪದ ನವೀಕರಿಸಲಾಗಿದೆ. ಹೊಸ ಗುಪ್ತಪದದಿಂದ ಪ್ರವೇಶಿಸಿ.',
    recoveryInvalid: 'ಈ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಅಮಾನ್ಯವಾಗಿದೆ ಅಥವಾ ಅವಧಿ ಮುಗಿದಿದೆ. ಹೊಸ ಲಿಂಕ್ ಪಡೆಯಿರಿ.',
    accountType: 'ನಾನು', farmerOption: 'ರೈತ', buyerOption: 'ಖರೀದಿದಾರ', fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    mobile: 'ದೇಶ ಕೋಡ್ ಸಹಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', district: 'ಜಿಲ್ಲೆ', farmDetails: 'ಕೃಷಿ ವಿವರಗಳು',
    company: 'ಕಂಪನಿ ಹೆಸರು', country: 'ದೇಶ', emailLabel: 'ಇಮೇಲ್', passwordLabel: 'ಗುಪ್ತಪದ',
    approvalNote: 'ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶಕ್ಕೂ ಮೊದಲು ಹೊಸ ಖಾತೆಗಳನ್ನು ನಿರ್ವಾಹಕರು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.',
    registerAction: 'ಖಾತೆ ತೆರೆಯಿರಿ', connectRequired: 'ವೆಬ್‌ಸೈಟ್ ಬ್ಯಾಕೆಂಡ್ ಇನ್ನೂ ಜೋಡಿಸಿಲ್ಲ. ಮಾದರಿ ನೋಡಿ; ನೋಂದಣಿ ಮತ್ತು ಉಳಿಸಿದ ಮಾಹಿತಿಗಾಗಿ ನಿರ್ವಾಹಕರು Supabase ಜೋಡಿಸಬೇಕು.',
    signedOut: 'ನಿರ್ಗಮಿಸಲಾಗಿದೆ.', confirmation: 'ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ ಖಾತೆ ದೃಢೀಕರಿಸಿ, ನಂತರ ಪ್ರವೇಶಿಸಿ.',
    adminEyebrow: 'ಖಾಸಗಿ ನಿರ್ವಾಹಕ ವಿಭಾಗ', adminTitle: 'ನೋಂದಣಿ ಮತ್ತು <em>ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ನಿರ್ವಹಣೆ.</em>',
    adminText: 'ಅನುಮೋದಿತ ನಿರ್ವಾಹಕರು ಮಾತ್ರ ನೋಂದಣಿ ಪರಿಶೀಲಿಸಿ ಬೆಳೆ ಮಾಹಿತಿಯನ್ನು ಪ್ರಕಟಿಸಬಹುದು.',
    adminOnly: 'ನಿರ್ವಾಹಕರಿಗೆ ಮಾತ್ರ', pendingAccounts: 'ಪರಿಶೀಲನೆಗೆ ಬಾಕಿ ಖಾತೆಗಳು', pendingCrops: 'ಪರಿಶೀಲಿಸಬೇಕಾದ ಬೆಳೆಗಳು',
    noPendingAccounts: 'ಪರಿಶೀಲನೆಗೆ ಖಾತೆಗಳಿಲ್ಲ.', noPendingCrops: 'ಪರಿಶೀಲನೆಗೆ ಬೆಳೆಗಳಿಲ್ಲ.',
    farmerOwner: 'ರೈತ ಖಾತೆ', buyerOwner: 'ಖರೀದಿದಾರ ಖಾತೆ', approve: 'ಅನುಮೋದಿಸಿ', reject: 'ತಿರಸ್ಕರಿಸಿ',
    reviewSaved: 'ಪರಿಶೀಲನೆ ಉಳಿಸಲಾಗಿದೆ.', pendingApproval: 'ನಿಮ್ಮ ಖಾತೆ ನಿರ್ವಾಹಕರ ಅನುಮೋದನೆಗೆ ಬಾಕಿಯಿದೆ.',
    listingPending: 'ಬೆಳೆ ಸಲ್ಲಿಸಲಾಗಿದೆ. ನಿರ್ವಾಹಕರ ಪರಿಶೀಲನೆಯ ನಂತರ ಪ್ರಕಟವಾಗುತ್ತದೆ.',
    heroEyebrow: 'ಕರ್ನಾಟಕದ ಬೆಳೆಗಳು, ಜಾಗತಿಕ ಮಾರುಕಟ್ಟೆ',
    heroTitle: 'ಉತ್ತಮ ಫಸಲಿಗೆ<br><em>ಜಗತ್ತಿನ ಮಾರುಕಟ್ಟೆ.</em>',
    heroText: 'ಕರ್ನಾಟಕದ ರೈತರು ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಖರೀದಿದಾರರನ್ನು ಜೋಡಿಸುವ ವಿಶ್ವಾಸಾರ್ಹ ವೇದಿಕೆ. ಬೆಳೆ, ಗುಣಮಟ್ಟ, ಪ್ರಮಾಣ ಮತ್ತು ಗಮ್ಯಸ್ಥಾನವನ್ನು ಒಂದೇ ಕಡೆ ಹುಡುಕಿ.',
    heroPrimary: 'ಮಾರುಕಟ್ಟೆ ನೋಡಿ', heroSecondary: 'ವಿಧಾನ ತಿಳಿಯಿರಿ',
    trustLine: 'ಕರ್ನಾಟಕದ ಬೇರುಗಳು. ಗಡಿಗಳಾಚೆಗಿನ ಸಂಪರ್ಕ.', artCaption: 'ಕಾಳಜಿಯಿಂದ ಬೆಳೆದದ್ದು. ಜಗತ್ತಿಗೆ ಸಿದ್ಧ.',
    statOne: 'ಪರಿಶೀಲಿತ ರೈತ ಮತ್ತು ಖರೀದಿದಾರ ಖಾತೆಗಳು', statTwo: 'ಬೆಳೆ-ಖರೀದಿದಾರ ಹೊಂದಾಣಿಕೆ',
    statThree: 'ರಫ್ತು ಸಂಯೋಜನೆ, ಆರಂಭದಿಂದ ಸಾಗಣೆವರೆಗೆ', statFour: 'ಕರ್ನಾಟಕಕ್ಕಾಗಿ, ಎರಡು ಭಾಷೆಗಳಲ್ಲಿ',
    marketEyebrow: 'ಕೃಷಿ ಕನೆಕ್ಟ್ ಮಾರುಕಟ್ಟೆ', marketTitle: 'ನಿಮ್ಮ ಮುಂದಿನ <em>ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ.</em>',
    marketText: 'ರಫ್ತಿಗೆ ಸಿದ್ಧ ಬೆಳೆಗಳನ್ನು ನೋಡಿ, ಖರೀದಿ ಬೇಡಿಕೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ, ಪೂರೈಕೆ-ಬೇಡಿಕೆ ಹೊಂದಿಸಿ.',
    demoBadge: 'ಮಾದರಿ ಮಾರುಕಟ್ಟೆ', liveBadge: 'ನೇರ ಮಾರುಕಟ್ಟೆ',
    tabCrops: 'ಲಭ್ಯ ಬೆಳೆಗಳು', tabNeeds: 'ಖರೀದಿ ಬೇಡಿಕೆ', tabMatches: 'ಹೊಂದಾಣಿಕೆಗಳು',
    searchPlaceholder: 'ಬೆಳೆ ಅಥವಾ ದೇಶ ಹುಡುಕಿ', filterLabel: 'ಫಿಲ್ಟರ್', filterAll: 'ಎಲ್ಲ ಬೆಳೆಗಳು',
    addCrop: 'ನಿಮ್ಮ ಬೆಳೆ ಸೇರಿಸಿ', addNeed: 'ಖರೀದಿ ಬೇಡಿಕೆ ಸೇರಿಸಿ',
    cropFormTitle: 'ರಫ್ತು ಬೆಳೆ ಸೇರಿಸಿ', needFormTitle: 'ಅಂತರರಾಷ್ಟ್ರೀಯ ಬೇಡಿಕೆ ಸೇರಿಸಿ',
    demoOnly: 'ಪ್ರಕಟಿಸುವ ಮೊದಲು ನಿರ್ವಾಹಕರು ಬೆಳೆ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.', cropName: 'ಬೆಳೆ ಹೆಸರು',
    varietyLabel: 'ತಳಿ', quantityLabel: 'ಪ್ರಮಾಣ (ಟನ್)', qualityLabel: 'ಗುಣಮಟ್ಟದ ದರ್ಜೆ', districtLabel: 'ಜಿಲ್ಲೆ',
    priceLabel: 'ನಿರೀಕ್ಷಿತ ಬೆಲೆ (ಟನ್‌ಗೆ INR)', harvestLabel: 'ಕೊಯ್ಲು ದಿನಾಂಕ',
    destinationsLabel: 'ರಫ್ತು ದೇಶಗಳು (ಅಲ್ಪವಿರಾಮದಿಂದ ಬೇರ್ಪಡಿಸಿ)', destinationLabel: 'ಗಮ್ಯ ದೇಶ',
    submitDemo: 'ಪರಿಶೀಲನೆಗೆ ಬೆಳೆ ಸಲ್ಲಿಸಿ', submitNeed: 'ಖರೀದಿ ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ', cancel: 'ರದ್ದುಮಾಡಿ',
    emptyCropsTitle: 'ಇನ್ನೂ ಲಭ್ಯ ಬೆಳೆಗಳಿಲ್ಲ',
    emptyCropsText: 'ರೈತರು ಬೆಳೆ ಸೇರಿಸಿ ನಿರ್ವಾಹಕರು ಅನುಮೋದಿಸಿದ ನಂತರ ಇಲ್ಲಿ ಕಾಣುತ್ತದೆ.',
    emptyNeedsTitle: 'ಇನ್ನೂ ಖರೀದಿ ಬೇಡಿಕೆಗಳಿಲ್ಲ',
    emptyNeedsText: 'ಖರೀದಿದಾರರು ಬೆಳೆ ಬೇಡಿಕೆ ಸೇರಿಸಿದಾಗ ಇಲ್ಲಿ ಕಾಣುತ್ತದೆ.',
    emptyMatchesTitle: 'ಇನ್ನೂ ಸ್ಮಾರ್ಟ್ ಹೊಂದಾಣಿಕೆಗಳಿಲ್ಲ',
    emptyMatchesText: 'ಲಭ್ಯ ಬೆಳೆ ಮತ್ತು ತೆರೆದ ಖರೀದಿ ಬೇಡಿಕೆ ಹೊಂದಿದಾಗ ಹೊಂದಾಣಿಕೆ ಕಾಣುತ್ತದೆ.',
    emptyFilteredTitle: 'ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    emptyFilteredText: 'ಬೇರೆ ಹುಡುಕಾಟ ಅಥವಾ ಬೆಳೆ ಫಿಲ್ಟರ್ ಪ್ರಯತ್ನಿಸಿ.',
    howEyebrow: 'ಹೊಲದಿಂದ ದೂರದ ಮಾರುಕಟ್ಟೆಗೆ', howTitle: 'ರಫ್ತಿಗೆ <em>ಸ್ಪಷ್ಟ ದಾರಿ.</em>',
    stepOneTitle: 'ರೈತರು ಬೆಳೆ ಸೇರಿಸುತ್ತಾರೆ', stepOneText: 'ಬೆಳೆ ಚಿತ್ರ, ಗುಣಮಟ್ಟ, ಪ್ರಮಾಣ, ಕೊಯ್ಲು ದಿನಾಂಕ, ಬೆಲೆ ಮತ್ತು ರಫ್ತು ದೇಶಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
    stepTwoTitle: 'ಖರೀದಿದಾರರು ಬೇಡಿಕೆ ನೀಡುತ್ತಾರೆ', stepTwoText: 'ಬೇಕಾದ ಬೆಳೆ, ದರ್ಜೆ, ಪ್ರಮಾಣ ಮತ್ತು ದೇಶವನ್ನು ಅಂತರರಾಷ್ಟ್ರೀಯ ಖರೀದಿದಾರರು ತಿಳಿಸುತ್ತಾರೆ.',
    stepThreeTitle: 'ಹೊಂದಾಣಿಕೆ ಹುಡುಕುವುದು', stepThreeText: 'ಬೆಳೆ, ಗುಣಮಟ್ಟ, ಲಭ್ಯ ಪ್ರಮಾಣ ಮತ್ತು ರಫ್ತು ಗಮ್ಯಸ್ಥಾನವನ್ನು ಹೋಲಿಸಲಾಗುತ್ತದೆ.',
    stepFourTitle: 'ರಫ್ತು ಸಂಯೋಜನೆ', stepFourText: 'ನಿರ್ವಾಹಕರು ದರ, ಮಾದರಿ, ಗುಣಮಟ್ಟ, ದಾಖಲೆ ಮತ್ತು ಸಾಗಣೆಯನ್ನು ಸಂಯೋಜಿಸುತ್ತಾರೆ.',
    closingTitle: 'ನಿಮ್ಮ ಫಸಲಿಗೆ ಜಗತ್ತಿನಾದ್ಯಂತ ಅವಕಾಶಗಳಿವೆ.', closingButton: 'ಮಾರುಕಟ್ಟೆ ನೋಡಿ',
    footerText: 'ಕರ್ನಾಟಕದ ಹೊಲಗಳನ್ನು ಜಾಗತಿಕ ಮಾರುಕಟ್ಟೆಗೆ ಜೋಡಿಸುತ್ತೇವೆ.',
    approved: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ', available: 'ಲಭ್ಯ', requested: 'ಬೇಡಿಕೆ', match: 'ಹೊಂದಾಣಿಕೆ',
    viewMatch: 'ಹೊಂದಾಣಿಕೆ ಬೇಡಿಕೆ ನೋಡಿ', requestIntro: 'ಪರಿಚಯಕ್ಕಾಗಿ ವಿನಂತಿಸಿ', notify: 'ಮಾದರಿ ವಿನಂತಿ ದಾಖಲಿಸಲಾಗಿದೆ — ಮುಂದುವರಿಯಲು ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    matchFound: 'ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ', noMatch: 'ಈಗ ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ', matchReason: 'ಬೆಳೆ, ದರ್ಜೆ, ಗಮ್ಯಸ್ಥಾನ ಮತ್ತು ಪ್ರಮಾಣ ಹೊಂದಿವೆ.',
    added: 'ಈ ಮಾದರಿಗೆ ಸೇರಿಸಲಾಗಿದೆ. ವೇದಿಕೆಗೆ ಕಳುಹಿಸಿಲ್ಲ.', invalid: 'ಬೆಳೆ, ದರ್ಜೆ ಮತ್ತು ಸರಿಯಾದ ಪ್ರಮಾಣ ನಮೂದಿಸಿ.',
    destinationsNeeded: 'ಕನಿಷ್ಠ ಒಂದು ಗಮ್ಯ ದೇಶ ಸೇರಿಸಿ.',
  },
};

let language = 'en';
let activeView = 'crops';
let selectedCrop = 'all';
let searchText = '';
let cropsData = [...crops];
let needsData = [...needs];
let session = null;
let profile = null;
let liveMatches = null;
let farmerAccounts = [];
let buyerAccounts = [];
let pendingProfiles = [];
let pendingListings = [];
const backend = window.KRUSHI_CONFIG || {};
const backendConfigured = Boolean(backend.supabaseUrl && backend.anonKey);
const sessionKey = 'krushi-connect-web-session-v1';

const $ = (selector) => document.querySelector(selector);
const t = (key) => copy[language][key] ?? copy.en[key] ?? key;
const normalize = (value) => value.trim().toLowerCase();

function getMatches() {
  if (liveMatches) return liveMatches;
  return needsData.flatMap((need) => cropsData
    .filter((crop) => normalize(crop.crop) === normalize(need.crop)
      && crop.quantity >= need.quantity
      && normalize(crop.quality) === normalize(need.quality)
      && crop.destinations.some((destination) => normalize(destination) === normalize(need.destination)))
    .map((crop) => ({ crop, need })));
}

function requireBackend() {
  if (!backendConfigured) {
    throw new Error(t('connectRequired'));
  }
}

function saveSession(value) {
  session = value;
  if (value) sessionStorage.setItem(sessionKey, JSON.stringify(value));
  else sessionStorage.removeItem(sessionKey);
}

function sessionFromResponse(value) {
  return {
    ...value,
    expires_at: Math.floor(Date.now() / 1000) + Number(value.expires_in || 3600),
  };
}

async function refreshSession() {
  requireBackend();
  const saved = session || JSON.parse(sessionStorage.getItem(sessionKey) || 'null');
  if (!saved?.refresh_token) return null;
  const response = await fetch(`${backend.supabaseUrl.replace(/\/$/, '')}/auth/v1/token?grant_type=refresh_token`, {
    method: 'POST',
    headers: { apikey: backend.anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: saved.refresh_token }),
  });
  const data = await response.json();
  if (!response.ok) {
    saveSession(null);
    throw new Error(data.msg || data.message || 'Your sign-in expired. Please sign in again.');
  }
  const next = sessionFromResponse(data);
  saveSession(next);
  return next;
}

async function apiFetch(path, options = {}) {
  requireBackend();
  if (session?.expires_at && session.expires_at <= Math.floor(Date.now() / 1000) + 60) {
    await refreshSession();
  }
  const headers = {
    apikey: backend.anonKey,
    ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...options.headers,
  };
  const response = await fetch(`${backend.supabaseUrl.replace(/\/$/, '')}${path}`, { ...options, headers });
  const body = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const message = body?.message || body?.msg || body?.error_description || body?.error || `Request failed (${response.status}).`;
    throw new Error(message);
  }
  return body;
}

const rest = (table, query, options = {}) => apiFetch(`/rest/v1/${table}?${query}`, options);
const rpc = (name, args) => apiFetch(`/rest/v1/rpc/${name}`, { method: 'POST', body: JSON.stringify(args) });

async function authenticate(mode, details) {
  requireBackend();
  const path = mode === 'register'
    ? '/auth/v1/signup'
    : '/auth/v1/token?grant_type=password';
  const payload = mode === 'register'
    ? { email: details.email, password: details.password, data: details.data }
    : { email: details.email, password: details.password };
  const response = await fetch(`${backend.supabaseUrl.replace(/\/$/, '')}${path}`, {
    method: 'POST',
    headers: { apikey: backend.anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.msg || result.message || result.error_description || 'Could not sign in.');
  if (!result.access_token) return null;
  const next = sessionFromResponse(result);
  saveSession(next);
  return next;
}

async function sendPasswordReset(email) {
  requireBackend();
  const redirectTo = new URL(window.location.pathname, window.location.origin).href;
  const url = `${backend.supabaseUrl.replace(/\/$/, '')}/auth/v1/recover?redirect_to=${encodeURIComponent(redirectTo)}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { apikey: backend.anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(result?.msg || result?.message || result?.error_description || 'Could not send a password reset link.');
  }
}

function emojiFor(cropName) {
  const name = normalize(cropName);
  if (name.includes('mango')) return '🥭';
  if (name.includes('coffee')) return '☕';
  if (name.includes('pepper')) return '🫚';
  if (name.includes('wheat')) return '🌾';
  if (name.includes('rice')) return '🍚';
  if (name.includes('chilli') || name.includes('chili')) return '🌶️';
  if (name.includes('turmeric')) return '🟠';
  if (name.includes('tamarind')) return '🫘';
  if (name.includes('coconut')) return '🥥';
  if (name.includes('banana')) return '🍌';
  if (name.includes('cardamom')) return '🌿';
  if (name.includes('cashew')) return '🥜';
  return '🌱';
}

function mapListing(row) {
  return {
    id: row.id,
    crop: row.crop_name,
    variety: row.variety || '',
    district: row.farmer_district || 'Karnataka',
    quantity: Number(row.quantity),
    quality: row.quality_grade,
    price: Number(row.expected_price || 0),
    destinations: row.export_destinations || [],
    emoji: emojiFor(row.crop_name),
  };
}

function mapRequirement(row) {
  return {
    id: row.id,
    crop: row.crop_name,
    quality: row.quality_grade,
    quantity: Number(row.quantity),
    destination: row.destination_country,
    buyer: 'Verified international buyer',
    emoji: '🌍',
  };
}

async function loadProfile() {
  if (!session?.user?.id) {
    profile = null;
    return;
  }
  const rows = await rest('profiles', `id=eq.${encodeURIComponent(session.user.id)}&select=*`);
  if (!rows?.[0]) throw new Error('Your account profile was not found. Contact the KRUSHI CONNECT administrator.');
  profile = rows[0];
}

async function loadLiveData() {
  const canBrowseRequirements = profile?.role === 'farmer'
    && ['pending', 'approved'].includes(profile.approval_status);
  if (!backendConfigured || !profile || (profile.approval_status !== 'approved' && !canBrowseRequirements)) return;
  const [listingRows, requirementRows, matchRows] = await Promise.all([
    rest('crop_listings', 'select=*&status=eq.approved&order=created_at.desc'),
    rest('buyer_requirements', 'select=*&status=eq.open&order=created_at.desc'),
    rest('matching_opportunities', 'select=*&order=match_score.desc'),
  ]);
  cropsData = listingRows.map(mapListing);
  needsData = requirementRows.map(mapRequirement);
  liveMatches = matchRows.map((row) => ({
    crop: {
      crop: row.crop_name,
      variety: row.variety || '',
      district: 'Karnataka',
      quantity: Number(row.available_quantity),
      quality: row.quality_grade,
      price: Number(row.expected_price || 0),
      destinations: [row.destination_country],
      emoji: emojiFor(row.crop_name),
    },
    need: {
      crop: row.crop_name,
      quality: row.quality_grade,
      quantity: Number(row.requested_quantity),
      destination: row.destination_country,
      buyer: 'Verified international buyer',
    },
    score: Number(row.match_score),
  }));
  if (profile.role === 'admin') {
    [pendingProfiles, pendingListings, farmerAccounts, buyerAccounts] = await Promise.all([
      rest('profiles', 'select=id,role,full_name,mobile,district,country,approval_status&approval_status=eq.pending&role=neq.admin&order=created_at.asc'),
      rest('crop_listings', 'select=id,farmer_id,crop_name,variety,quantity,unit,quality_grade,farmer_district&status=eq.pending&order=created_at.asc'),
      rest('profiles', 'select=id,full_name,district&role=eq.farmer&approval_status=eq.approved&order=full_name.asc'),
      rest('profiles', 'select=id,full_name,country&role=eq.buyer&approval_status=eq.approved&order=full_name.asc'),
    ]);
    renderAdminPanel();
  }
}

function setAccountUI() {
  const isSignedIn = Boolean(profile);
  const isAdmin = profile?.role === 'admin' && profile.approval_status === 'approved';
  const canListCrop = backendConfigured && (
    (profile?.role === 'farmer' && ['pending', 'approved'].includes(profile.approval_status))
    || isAdmin
  );
  const hasLiveMarketplace = backendConfigured && (
    profile?.approval_status === 'approved'
    || (profile?.role === 'farmer' && profile.approval_status === 'pending')
  );
  $('#market-status-label').textContent = t(hasLiveMarketplace ? 'liveBadge' : 'demoBadge');
  $('#auth-open').hidden = isSignedIn;
  $('#account-menu').hidden = !isSignedIn;
  $('#account-name').textContent = isSignedIn ? `${profile.full_name} · ${profile.role}` : '';
  $('#admin-link').hidden = !isAdmin;
  $('#admin-account-link').hidden = !isAdmin;
  $('#admin').hidden = !isAdmin;
  $('#add-crop-toggle').hidden = !canListCrop;
  $('#add-need-toggle').hidden = !backendConfigured || !profile
    || profile.approval_status !== 'approved'
    || !['buyer', 'admin'].includes(profile.role);
  document.querySelectorAll('[data-admin-only]').forEach((field) => { field.hidden = !isAdmin; });
  if (isAdmin) populateAccountSelectors();
}

function populateAccountSelectors() {
  $('#listing-farmer').innerHTML = farmerAccounts.map((account) =>
    `<option value="${escapeHtml(account.id)}">${escapeHtml(account.full_name)} · ${escapeHtml(account.district || 'Karnataka')}</option>`,
  ).join('');
  $('#requirement-buyer').innerHTML = buyerAccounts.map((account) =>
    `<option value="${escapeHtml(account.id)}">${escapeHtml(account.full_name)} · ${escapeHtml(account.country || 'Buyer')}</option>`,
  ).join('');
  $('#listing-farmer').required = farmerAccounts.length > 0;
  $('#requirement-buyer').required = buyerAccounts.length > 0;
}

function renderAdminPanel() {
  $('#pending-account-count').textContent = String(pendingProfiles.length);
  $('#pending-crop-count').textContent = String(pendingListings.length);
  $('#pending-accounts').innerHTML = pendingProfiles.length
    ? pendingProfiles.map((account) => `<div class="admin-row">
        <div><b>${escapeHtml(account.full_name)}</b><small>${escapeHtml(account.role)} · ${escapeHtml(account.mobile)} · ${escapeHtml(account.district || account.country || '')}</small></div>
        <div class="row-actions"><button data-review-profile="${escapeHtml(account.id)}" data-decision="approved">${t('approve')}</button><button data-review-profile="${escapeHtml(account.id)}" data-decision="rejected">${t('reject')}</button></div>
      </div>`).join('')
    : `<p class="admin-empty">${t('noPendingAccounts')}</p>`;
  $('#pending-crops').innerHTML = pendingListings.length
    ? pendingListings.map((listing) => `<div class="admin-row">
        <div><b>${escapeHtml(listing.crop_name)}${listing.variety ? ` · ${escapeHtml(listing.variety)}` : ''}</b><small>${Number(listing.quantity)} ${escapeHtml(listing.unit)} · ${escapeHtml(listing.quality_grade)} · ${escapeHtml(listing.farmer_district || 'Karnataka')}</small></div>
        <div class="row-actions"><button data-review-listing="${escapeHtml(listing.id)}" data-decision="approved">${t('approve')}</button><button data-review-listing="${escapeHtml(listing.id)}" data-decision="rejected">${t('reject')}</button></div>
      </div>`).join('')
    : `<p class="admin-empty">${t('noPendingCrops')}</p>`;
}

function renderCrop(crop) {
  const destinations = crop.destinations.join(', ');
  return `<article class="produce-item">
    <div class="item-top"><span class="item-emoji">${crop.emoji || '🌱'}</span><span class="quality-pill">${t('approved')} · ${escapeHtml(crop.quality)}</span></div>
    <h3 class="item-title">${escapeHtml(crop.variety ? `${crop.variety} ${crop.crop}` : crop.crop)}</h3>
    <div class="item-location">📍 ${escapeHtml(crop.district)}, Karnataka</div>
    <div class="item-meta"><span><b>${Number(crop.quantity).toLocaleString()}</b> ${t('available')} tonnes</span><b>₹${Number(crop.price || 0).toLocaleString('en-IN')} / t</b></div>
    <div class="item-dest">✈ ${escapeHtml(destinations)}</div>
    <button class="item-action" type="button" data-intro>${t('requestIntro')} <span aria-hidden="true">↗</span></button>
  </article>`;
}

function renderNeed(need) {
  return `<article class="produce-item">
    <div class="item-top"><span class="item-emoji">${need.emoji || '🌍'}</span><span class="quality-pill">${t('requested')}</span></div>
    <h3 class="item-title">${escapeHtml(need.crop)} · ${escapeHtml(need.quality)}</h3>
    <div class="item-location">🏢 ${escapeHtml(need.buyer || 'International buyer')}</div>
    <div class="item-meta"><span><b>${Number(need.quantity).toLocaleString()}</b> tonnes</span><b>→ ${escapeHtml(need.destination)}</b></div>
    <button class="item-action" type="button" data-intro>${t('requestIntro')} <span aria-hidden="true">↗</span></button>
  </article>`;
}

function renderMatch(match) {
  return `<article class="produce-item">
    <div class="item-top"><span class="item-emoji">✨</span><span class="quality-pill">${t('matchFound')}</span></div>
    <h3 class="item-title">${escapeHtml(match.crop.variety ? `${match.crop.variety} ${match.crop.crop}` : match.crop.crop)} → ${escapeHtml(match.need.destination)}</h3>
    <div class="item-location">📍 ${escapeHtml(match.crop.district)}, Karnataka</div>
    <div class="item-meta"><span><b>${Number(match.need.quantity).toLocaleString()}</b> / ${Number(match.crop.quantity).toLocaleString()} tonnes</span><span class="match-score">${Number(match.score ?? 100)}% ${t('match')}</span></div>
    <div class="item-dest">${t('matchReason')}</div>
    <button class="item-action" type="button" data-intro>${t('viewMatch')} <span aria-hidden="true">↗</span></button>
  </article>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function render() {
  let items = activeView === 'crops'
    ? cropsData.map(renderCrop)
    : activeView === 'needs'
      ? needsData.map(renderNeed)
      : getMatches().map(renderMatch);
  const searchable = (html) => {
    const text = html.replace(/<[^>]*>/g, ' ');
    return !searchText || normalize(text).includes(normalize(searchText));
  };
  if (activeView === 'crops' && selectedCrop !== 'all') {
    items = items.filter((_, index) => normalize(cropsData[index]?.crop ?? '').includes(normalize(selectedCrop)));
  }
  if (searchText) items = items.filter(searchable);
  $('#market-list').innerHTML = items.join('');
  $('#market-list').hidden = items.length === 0;
  $('#empty-state').hidden = items.length !== 0;
  const emptyPrefix = activeView === 'crops' ? 'emptyCrops' : activeView === 'needs' ? 'emptyNeeds' : 'emptyMatches';
  const hasSourceItems = activeView === 'crops'
    ? cropsData.length > 0
    : activeView === 'needs'
      ? needsData.length > 0
      : getMatches().length > 0;
  const isFilteredEmpty = items.length === 0 && hasSourceItems
    && (searchText || (activeView === 'crops' && selectedCrop !== 'all'));
  const emptyCopy = isFilteredEmpty ? 'emptyFiltered' : emptyPrefix;
  $('#empty-state b').textContent = t(`${emptyCopy}Title`);
  $('#empty-state p').textContent = t(`${emptyCopy}Text`);
  $('#match-count').textContent = String(getMatches().length);
  document.querySelectorAll('.tab').forEach((tab) => {
    const selected = tab.dataset.view === activeView;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', String(selected));
  });
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.classList.toggle('active', (chip.dataset.filter || 'all') === selectedCrop);
  });
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  const authMode = $('#auth-form').dataset.mode;
  const authMessage = $('#auth-message').textContent;
  const authMessageIsError = $('#auth-message').classList.contains('error');
  document.querySelectorAll('[data-t]').forEach((element) => {
    const value = copy[language][element.dataset.t];
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll('[data-placeholder]').forEach((element) => {
    const value = copy[language][element.dataset.placeholder];
    if (value) element.placeholder = value;
  });
  $('#language-toggle').textContent = language === 'en' ? 'ಕನ್ನಡ' : 'English';
  if (authMode) {
    setAuthMode(authMode);
    showAuthMessage(authMessage, authMessageIsError);
  }
  render();
  setAccountUI();
  if (profile?.role === 'admin') renderAdminPanel();
}

function showAuthMessage(message, isError = false) {
  const element = $('#auth-message');
  element.textContent = message;
  element.classList.toggle('error', isError);
}

function showAdminMessage(message, isError = false) {
  const element = $('#admin-message');
  element.textContent = message;
  element.classList.toggle('error', isError);
  element.hidden = !message;
  const marketMessage = $('#market-message');
  marketMessage.textContent = message;
  marketMessage.classList.toggle('error', isError);
  marketMessage.hidden = !message;
}

function setAuthMode(mode) {
  const registering = mode === 'register';
  const resetting = mode === 'reset-request';
  const recovering = mode === 'recovery';
  const changingPassword = resetting || recovering;
  $('#auth-form').dataset.mode = mode;
  $('#registration-fields').hidden = !registering;
  $('#auth-tabs').hidden = changingPassword;
  $('#email-field').hidden = recovering;
  $('#auth-form [name="email"]').required = !recovering;
  $('#password-field').hidden = resetting;
  $('#auth-form [name="password"]').required = !resetting;
  $('#forgot-password').hidden = mode !== 'login';
  $('#auth-back-login').hidden = mode !== 'reset-request';
  $('#auth-tab-login').classList.toggle('active', !registering);
  $('#auth-tab-register').classList.toggle('active', registering);
  $('#auth-submit').textContent = registering
    ? t('registerAction')
    : resetting
      ? t('resetAction')
      : recovering
        ? t('recoveryAction')
        : t('signInTab');
  $('#auth-title').textContent = t(registering ? 'registerTab' : resetting ? 'resetTitle' : recovering ? 'recoveryTitle' : 'signInTitle');
  $('#password-label').textContent = t(recovering ? 'newPassword' : 'passwordLabel');
  $('#auth-footnote').textContent = t(resetting ? 'resetFootnote' : recovering ? 'recoveryFootnote' : 'approvalNote');
  $('#auth-form [name="full_name"]').required = registering;
  $('#auth-form [name="mobile"]').required = registering;
  $('#auth-form [name="password"]').autocomplete = registering || recovering ? 'new-password' : 'current-password';
  document.querySelectorAll('[data-role-fields]').forEach((field) => {
    const visible = registering && field.dataset.roleFields === $('#auth-form [name="role"]').value;
    field.hidden = !visible;
  });
  showAuthMessage(backendConfigured ? '' : t('connectRequired'), !backendConfigured);
  $('#auth-submit').disabled = !backendConfigured;
}

function restorePasswordRecovery() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const isRecovery = params.get('type') === 'recovery';
  const hasAuthError = params.has('error');
  if (!isRecovery && !hasAuthError) return false;
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  if (hasAuthError || !accessToken) {
    setAuthMode('reset-request');
    $('#auth-dialog').showModal();
    showAuthMessage(params.get('error_description') || t('recoveryInvalid'), true);
    return true;
  }
  saveSession({
    access_token: accessToken,
    refresh_token: refreshToken,
    expires_in: Number(params.get('expires_in') || 3600),
  });
  setAuthMode('recovery');
  $('#auth-dialog').showModal();
  showAuthMessage(t('recoveryPrompt'));
  return true;
}

function openAuthDialog(mode = 'login') {
  setAuthMode(mode);
  $('#auth-dialog').showModal();
}

async function establishSession(value) {
  session = value;
  await loadProfile();
  activeView = profile?.role === 'farmer' ? 'needs' : 'crops';
  setAccountUI();
  try {
    if (profile?.approval_status === 'approved'
      || (profile?.role === 'farmer' && profile.approval_status === 'pending')) await loadLiveData();
    else {
      cropsData = [];
      needsData = [];
      liveMatches = [];
    }
  } catch (error) {
    showAdminMessage(error instanceof Error ? error.message : 'Could not load saved marketplace data.', true);
  }
  setAccountUI();
  render();
}

async function bootstrap() {
  if (!backendConfigured) {
    setAccountUI();
    render();
    return;
  }
  if (restorePasswordRecovery()) return;
  try {
    session = JSON.parse(sessionStorage.getItem(sessionKey) || 'null');
    if (session?.expires_at && session.expires_at <= Math.floor(Date.now() / 1000) + 60) await refreshSession();
  } catch (error) {
    profile = null;
    saveSession(null);
    showAuthMessage(error instanceof Error ? error.message : 'Could not restore your sign-in.', true);
  }
  if (session) {
    try {
      await loadProfile();
      activeView = profile?.role === 'farmer' ? 'needs' : 'crops';
      if (profile?.approval_status === 'approved'
        || (profile?.role === 'farmer' && profile.approval_status === 'pending')) await loadLiveData();
      else {
        cropsData = [];
        needsData = [];
        liveMatches = [];
      }
    } catch (error) {
      showAdminMessage(error instanceof Error ? error.message : 'Could not load saved marketplace data.', true);
    }
  }
  setAccountUI();
  render();
}

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeView = tab.dataset.view;
    render();
  });
});

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    selectedCrop = chip.dataset.filter || 'all';
    activeView = 'crops';
    render();
  });
});

$('#search').addEventListener('input', (event) => {
  searchText = event.target.value;
  render();
});

$('#language-toggle').addEventListener('click', () => setLanguage(language === 'en' ? 'kn' : 'en'));
$('#auth-open').addEventListener('click', () => openAuthDialog('login'));
$('#auth-tab-login').addEventListener('click', () => setAuthMode('login'));
$('#auth-tab-register').addEventListener('click', () => setAuthMode('register'));
$('#forgot-password').addEventListener('click', () => {
  setAuthMode('reset-request');
  showAuthMessage('');
});
$('#auth-back-login').addEventListener('click', () => {
  setAuthMode('login');
  showAuthMessage('');
});
$('#auth-form [name="role"]').addEventListener('change', () => setAuthMode($('#auth-form').dataset.mode));
$('#sign-out').addEventListener('click', () => {
  void (async () => {
    let remoteError = '';
    if (session?.access_token && backendConfigured) {
      try {
        await apiFetch('/auth/v1/logout', { method: 'POST' });
      } catch (error) {
        remoteError = error instanceof Error ? error.message : 'Remote sign-out could not be completed.';
      }
    }
    saveSession(null);
    profile = null;
    cropsData = [...crops];
    needsData = [...needs];
    liveMatches = null;
    pendingProfiles = [];
    pendingListings = [];
    setAccountUI();
    render();
    if (remoteError) showAdminMessage(`Signed out on this device. ${remoteError}`, true);
  })();
});

$('#auth-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!backendConfigured) {
    showAuthMessage(t('connectRequired'), true);
    return;
  }
  const fields = new FormData(event.currentTarget);
  const mode = event.currentTarget.dataset.mode;
  const registering = mode === 'register';
  $('#auth-submit').disabled = true;
  showAuthMessage('');
  try {
    if (mode === 'reset-request') {
      await sendPasswordReset(String(fields.get('email')).trim());
      showAuthMessage(t('resetSent'));
      return;
    }
    if (mode === 'recovery') {
      await apiFetch('/auth/v1/user', {
        method: 'PUT',
        body: JSON.stringify({ password: String(fields.get('password')) }),
      });
      saveSession(null);
      profile = null;
      setAccountUI();
      render();
      setAuthMode('login');
      showAuthMessage(t('passwordUpdated'));
      return;
    }
    const value = await authenticate(registering ? 'register' : 'login', {
      email: String(fields.get('email')).trim(),
      password: String(fields.get('password')),
      data: {
        role: String(fields.get('role')),
        full_name: String(fields.get('full_name') || '').trim(),
        mobile: String(fields.get('mobile') || '').trim(),
        district: String(fields.get('district') || '').trim(),
        farm_details: String(fields.get('farm_details') || '').trim(),
        company_name: String(fields.get('company_name') || '').trim(),
        country: String(fields.get('country') || '').trim(),
      },
    });
    if (!value) {
      setAuthMode('login');
      showAuthMessage(t('confirmation'));
      return;
    }
    await establishSession(value);
    $('#auth-dialog').close();
    showAdminMessage(profile?.approval_status === 'pending' ? t('pendingApproval') : '');
  } catch (error) {
    showAuthMessage(error instanceof Error ? error.message : 'Authentication failed.', true);
  } finally {
    $('#auth-submit').disabled = !backendConfigured;
  }
});

$('#add-crop-toggle').addEventListener('click', () => {
  $('#crop-form').hidden = !$('#crop-form').hidden;
  $('#need-form').hidden = true;
  $('.form-intro span').textContent = profile?.role === 'admin'
    ? 'Saved for administrator review and publication.'
    : 'Your crop listing is saved as pending until an administrator approves it.';
});

$('#add-need-toggle').addEventListener('click', () => {
  $('#need-form').hidden = !$('#need-form').hidden;
  $('#crop-form').hidden = true;
  $('#need-form .form-intro span').textContent = profile?.role === 'admin'
    ? 'Saved to the approved marketplace.'
    : 'Your buyer need is saved to your approved account.';
});

document.querySelectorAll('[data-close-form]').forEach((button) => {
  button.addEventListener('click', () => { button.closest('form').hidden = true; });
});

document.addEventListener('click', async (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest('[data-intro]')) {
    if (!profile) openAuthDialog('register');
    else window.alert(t('notify'));
    return;
  }
  const reviewProfileButton = target?.closest('[data-review-profile]');
  const reviewListingButton = target?.closest('[data-review-listing]');
  const button = reviewProfileButton || reviewListingButton;
  if (!button || profile?.role !== 'admin' || profile.approval_status !== 'approved') return;
  button.disabled = true;
  showAdminMessage('');
  try {
    if (reviewProfileButton) {
      await rpc('admin_review_profile', {
        target_id: reviewProfileButton.dataset.reviewProfile,
        decision: reviewProfileButton.dataset.decision,
      });
    } else {
      await rpc('admin_review_listing', {
        target_id: reviewListingButton.dataset.reviewListing,
        decision: reviewListingButton.dataset.decision,
      });
    }
    await loadLiveData();
    setAccountUI();
    render();
    showAdminMessage(t('reviewSaved'));
  } catch (error) {
    showAdminMessage(error instanceof Error ? error.message : 'Could not save this review.', true);
  } finally {
    if (button.isConnected) button.disabled = false;
  }
});

$('#crop-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formElement = event.currentTarget;
  const submitButton = formElement.querySelector('[type="submit"]');
  const canSubmitCrop = profile?.role === 'farmer'
    ? ['pending', 'approved'].includes(profile.approval_status)
    : profile?.role === 'admin' && profile.approval_status === 'approved';
  if (!backendConfigured || !profile || !canSubmitCrop) return;
  const form = new FormData(formElement);
  const destinations = String(form.get('destinations')).split(',').map((item) => item.trim()).filter(Boolean);
  const quantity = Number(form.get('quantity'));
  const expectedPrice = Number(form.get('price'));
  const cropName = String(form.get('crop') || '').trim();
  const quality = String(form.get('quality') || '').trim();
  const adminOwnerId = String(form.get('farmerId') || '');
  if (!cropName || !quality || !Number.isFinite(quantity) || quantity <= 0 || !Number.isFinite(expectedPrice) || expectedPrice < 0) {
    showAdminMessage(t('invalid'), true);
    return;
  }
  if (!destinations.length) {
    showAdminMessage(t('destinationsNeeded'), true);
    return;
  }
  const farmerId = profile.role === 'admin' ? adminOwnerId : profile.id;
  if (!farmerId) {
    showAdminMessage('Select an approved farmer account before saving this crop.', true);
    return;
  }
  const selectedFarmer = farmerAccounts.find((account) => account.id === farmerId);
  const district = profile.role === 'admin'
    ? String(form.get('district') || selectedFarmer?.district || '').trim()
    : String(profile.district || form.get('district') || '').trim();
  submitButton.disabled = true;
  try {
    await rest('crop_listings', 'select=id', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify([{
        farmer_id: farmerId,
        crop_name: cropName,
        variety: String(form.get('variety') || '').trim() || null,
        quantity,
        unit: 'tonnes',
        quality_grade: quality,
        export_destinations: destinations,
        harvest_date: String(form.get('harvest_date') || '') || null,
        expected_price: expectedPrice,
        currency: 'INR',
        farmer_district: district,
        status: 'pending',
      }]),
    });
    formElement.reset();
    formElement.hidden = true;
    if (profile.role === 'admin') {
      await loadLiveData();
      setAccountUI();
      render();
      showAdminMessage(t('reviewSaved'));
    } else {
      showAdminMessage(t('listingPending'));
    }
  } catch (error) {
    showAdminMessage(error instanceof Error ? error.message : 'Could not save the crop listing.', true);
  } finally {
    submitButton.disabled = false;
  }
});

$('#need-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const formElement = event.currentTarget;
  const submitButton = formElement.querySelector('[type="submit"]');
  if (!backendConfigured || !profile || profile.approval_status !== 'approved') return;
  const form = new FormData(formElement);
  const quantity = Number(form.get('quantity'));
  const cropName = String(form.get('crop') || '').trim();
  const quality = String(form.get('quality') || '').trim();
  const destination = String(form.get('destination') || '').trim();
  const buyerId = profile.role === 'admin' ? String(form.get('buyerId') || '') : profile.id;
  if (!cropName || !quality || !destination || !Number.isFinite(quantity) || quantity <= 0 || !buyerId) {
    showAdminMessage(t('invalid'), true);
    return;
  }
  submitButton.disabled = true;
  try {
    await rest('buyer_requirements', 'select=id', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify([{
        buyer_id: buyerId,
        crop_name: cropName,
        quality_grade: quality,
        quantity,
        unit: 'tonnes',
        destination_country: destination,
        currency: 'USD',
        status: 'open',
      }]),
    });
    formElement.reset();
    formElement.hidden = true;
    if (profile.role === 'admin') {
      await loadLiveData();
      setAccountUI();
      render();
      showAdminMessage(t('reviewSaved'));
    } else {
      showAdminMessage('Buyer need saved to your account.');
    }
  } catch (error) {
    showAdminMessage(error instanceof Error ? error.message : 'Could not save the buyer need.', true);
  } finally {
    submitButton.disabled = false;
  }
});

setAuthMode('login');
setAccountUI();
render();
void bootstrap();
