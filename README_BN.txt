CarT Online Shopping — Android Chrome Setup
============================================

ফাইল:
- index.html: Customer storefront
- style.css: Design এবং animation
- firebase.js: Firebase connection
- app.js: Login, products, cart, order, customer dashboard
- admin.html এবং admin.js: Admin panel
- firestore.rules: Database security rules

গুরুত্বপূর্ণ:
এই starter site Firebase Authentication + Cloud Firestore ব্যবহার করে।
Product image-এর জন্য আপাতত public image URL ব্যবহার করা হয়েছে; Firebase Storage প্রয়োজন নেই।
Online payment gateway এখনো সংযুক্ত নয়। Online Payment বেছে নিলে order pending থাকবে।
এটি পূর্ণ payment processing নয়।

A. Firebase config বসান
1. firebase.js খুলুন।
2. Firebase Console > Project settings > General > Your apps > SDK setup and configuration > Config থেকে
   apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId কপি করুন।
3. firebase.js-এর PASTE... placeholder-গুলোর জায়গায় বসান।
4. storageBucket যদি আপনার config-এ না থাকে, সেই property বাদ দিতে পারেন।

B. Admin email সেট করুন
1. Firebase Authentication-এ আপনার নিজের email দিয়ে একটি account Register করুন (website চালু হলে)।
2. admin.js-এর ADMIN_EMAIL-এ ওই email বসান।
3. firestore.rules-এর CHANGE_TO_YOUR_ADMIN_EMAIL-এ একই email বসান।
4. Firestore > Rules-এ সম্পূর্ণ firestore.rules কপি করে Publish করুন।
5. Admin email অবশ্যই একই হতে হবে। এই email-কে গোপন password হিসেবে ব্যবহার করবেন না।

C. Firebase Auth
Authentication > Sign-in method > Email/Password Enable করুন।

D. Firestore
Firestore Database তৈরি করুন এবং উপরের rules Publish করুন।

E. Hosting (GitHub Pages)
1. GitHub-এ নতুন public repository তৈরি করুন, যেমন cart-online-shop।
2. ZIP extract করে সব ফাইল repository root-এ upload করুন।
3. Repository > Settings > Pages > Deploy from a branch > main > /(root) > Save।
4. HTTPS website URL খুলুন।
5. Firebase Authentication > Settings > Authorized domains-এ আপনার GitHub Pages domain যোগ করুন
   (যেমন username.github.io)। localhost test করলে localhost-ও authorized থাকতে হবে।

F. পরীক্ষা
1. Website-এ Register করুন।
2. Admin email account দিয়ে Admin Panel খুলুন।
3. Product যোগ করুন; product image URL দিন।
4. অন্য customer account দিয়ে Login করে cart এবং order পরীক্ষা করুন।

নিরাপত্তা নোট:
- Firestore rules অবশ্যই Publish করুন; test mode বা open rules ব্যবহার করবেন না।
- Admin email দুই জায়গায় ঠিকমতো বসান।
- Firebase web config সাধারণত public web config; কিন্তু service account private key কখনো website-এ দেবেন না।
- Admin access email-based rules দিয়ে সীমিত। Admin email-এর account নিরাপদ রাখুন এবং শক্তিশালী password ব্যবহার করুন।
- Order totals client-side থেকে পাঠানো হচ্ছে; production commerce চালুর আগে Cloud Functions/secure backend দিয়ে price পুনরায় যাচাই করুন।
- প্রকৃত online payment নিতে payment provider এবং server-side verification যুক্ত করতে হবে।
- Firebase Storage এখনো ব্যবহার করা হয়নি; product image URL ব্যবহার হচ্ছে।
