import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';

import React, { useState, useRef, createContext, useContext, useEffect, useMemo } from 'react';

import {
  IonApp, IonContent, IonHeader, IonMenu, IonMenuButton, IonToolbar, IonTitle,
  IonPage, IonTabs, IonTab, IonTabBar, IonTabButton, IonIcon, IonButton,
  IonButtons, IonItem, IonLabel, IonSelect, IonSelectOption, IonInput, IonModal,
  IonTextarea, IonChip, IonProgressBar, IonSearchbar, IonFab, IonFabButton,
  IonGrid, IonRow, IonCol, IonSpinner, IonList, IonMenuToggle, IonBadge,
  setupIonicReact,
} from '@ionic/react';

import {
  homeOutline, sparklesOutline, peopleOutline, notificationsOutline, addOutline,
  arrowBackOutline, callOutline, checkmarkCircle, warningOutline, locationOutline,
  chatbubbleOutline, storefrontOutline, searchOutline, analyticsOutline, bulbOutline,
  cashOutline, documentTextOutline, businessOutline, languageOutline, arrowForwardOutline,
  heartOutline, heartSharp, cartOutline, trendingUpOutline, personOutline,
  pricetagOutline, peopleCircleOutline, createOutline, logOutOutline, starOutline,
  starSharp, closeOutline, checkmarkOutline, chevronDownOutline,trashOutline,
} from 'ionicons/icons';
console.log('FULL KEY:', import.meta.env.VITE_GEMINI_API_KEY);
setupIonicReact({ mode: 'ios' });

/* ─── i18n SYSTEM ────────────────────────────────────────────────────────── */

type Lang = 'ar' | 'en';

const translations = {
  // App name
  app_name:                   { ar: 'نبراس',                              en: 'Nabras' },
  app_tagline:                { ar: 'Nabras · نبراس',                     en: 'Nabras · نبراس' },

  // Tab labels
  tab_home:                   { ar: 'الرئيسية',                           en: 'Home' },
  tab_market:                 { ar: 'السوق',                              en: 'Market' },
  tab_ai:                     { ar: 'نبراس AI',                           en: 'AI' },
  tab_community:              { ar: 'المجتمع',                            en: 'Community' },
  tab_profile:                { ar: 'حسابي',                              en: 'Profile' },

  // Page titles
  page_home:                  { ar: 'الرئيسية',                           en: 'Home' },
  page_market:                { ar: 'سوق نبراس',                          en: 'Nabras Market' },
  page_nabras_ai:             { ar: 'نبراس AI',                           en: 'Nabras AI' },
  page_community:             { ar: 'المجتمع',                            en: 'Community' },
  page_my_account:            { ar: 'حسابي',                              en: 'My Account' },
  page_find_supplier:         { ar: 'بحث ذكي عن مورّد',                   en: 'Find a Supplier' },
  page_searching:             { ar: 'جاري البحث',                         en: 'Searching...' },
  page_results:               { ar: 'النتائج',                            en: 'Results' },
  page_business_health:       { ar: 'تقييم عملك',                         en: 'Business Health' },
  page_health_result:         { ar: 'نتيجة التقييم',                      en: 'Health Result' },
  page_advisor:               { ar: 'الإرشاد والدعم',                     en: 'Advisor & Support' },
  page_register_store:        { ar: 'سجّل متجرك',                         en: 'Register Your Store' },
  page_new_group_buy:         { ar: 'طلب جماعي جديد',                     en: 'New Group Buy' },
  page_new_post:              { ar: 'منشور جديد',                         en: 'New Post' },
  page_log_sale:              { ar: 'تسجيل بيع اليوم',                    en: "Log Today's Sale" },
  page_edit_account:          { ar: 'تعديل الحساب',                       en: 'Edit Account' },

  // Common actions
  cancel:                     { ar: 'إلغاء',                              en: 'Cancel' },
  save:                       { ar: 'حفظ',                                en: 'Save' },
  add:                        { ar: 'إضافة',                              en: 'Add' },
  delete:                     { ar: 'حذف',                                en: 'Delete' },
  edit:                       { ar: 'تعديل',                              en: 'Edit' },
  confirm:                    { ar: 'تأكيد',                              en: 'Confirm' },
  back:                       { ar: 'رجوع',                               en: 'Back' },
  continue:                   { ar: 'متابعة',                             en: 'Continue' },
  skip:                       { ar: 'تخطٍّ الآن',                         en: 'Skip for now' },
  post:                       { ar: 'نشر',                                en: 'Post' },
  create:                     { ar: 'إنشاء',                              en: 'Create' },
  search_now:                 { ar: 'ابحث الآن',                          en: 'Search Now' },
  view:                       { ar: 'عرض',                                en: 'View' },
  reply:                      { ar: 'رد',                                 en: 'Reply' },
  join:                       { ar: 'انضم للطلب',                         en: 'Join Order' },
  joined:                     { ar: 'أنت منضمّ',                          en: 'Already Joined' },
  contact_seller:             { ar: 'تواصل مع البائع',                    en: 'Contact Seller' },
  contact_store:              { ar: 'تواصل مع المتجر',                    en: 'Contact Store' },
  view_store:                 { ar: 'عرض المتجر والمنتجات',               en: 'View Store & Products' },
  view_my_store:              { ar: 'عرض متجري في السوق',                 en: 'View My Store in Market' },
  publish_store:              { ar: 'نشر المتجر في سوق نبراس',            en: 'Publish Store in Nabras Market' },
  register_store:             { ar: 'سجّل متجرك',                         en: 'Register Your Store' },
  create_account:             { ar: 'إنشاء الحساب',                       en: 'Create Account' },
  create_account_store:       { ar: 'إنشاء الحساب والمتجر',               en: 'Create Account & Store' },
  retake_assessment:          { ar: 'إعادة التقييم',                      en: 'Retake Assessment' },
  log_sale:                   { ar: 'سجل بيع',                            en: 'Log Sale' },
  order:                      { ar: 'اطلب',                               en: 'Order' },
  start_group_buy:            { ar: 'ابدأ طلباً جماعياً',                 en: 'Start a Group Buy' },
  analyze_ai:                 { ar: 'حلّل الطلب بالذكاء الاصطناعي',       en: 'Analyze with AI' },
  analyzing:                  { ar: 'جارٍ التحليل…',                      en: 'Analyzing...' },
  add_product:                { ar: '+ أضف',                              en: '+ Add' },
  add_new_category:           { ar: '+ فئة جديدة…',                      en: '+ New Category…' },

  // Search & filter
  search:                     { ar: 'بحث',                                en: 'Search' },
  search_placeholder:         { ar: 'ابحث باسم المتجر أو المنتج…',        en: 'Search by store or product…' },
  search_posts_placeholder:   { ar: 'ابحث في المنشورات...',               en: 'Search posts...' },
  all:                        { ar: 'الكل',                               en: 'All' },
  filter_need:                { ar: 'مطلوب',                              en: 'Need' },
  filter_offer:               { ar: 'معروض',                              en: 'Offer' },

  // Hero / home
  hello_user:                 { ar: 'أهلاً،',                             en: 'Hello,' },
  hero_subtitle:              { ar: 'نبراس يحوّل ما يدور حولك إلى قرارات مبنية على معلومة.',
                                en: 'Nabras turns your market signals into data-driven decisions.' },
  open_market:                { ar: 'ادخل سوق نبراس',                     en: 'Open Nabras Market' },

  // Stats
  stat_health:                { ar: 'صحة العمل',                          en: 'Health' },
  stat_stores:                { ar: 'متجر',                               en: 'Stores' },
  stat_group_buys:            { ar: 'طلب جماعي',                          en: 'Group Buys' },
  stat_local_needs:           { ar: 'طلب محلي',                           en: 'Local Needs' },
  stat_revenue:               { ar: 'المبيعات (درهم)',                    en: 'Revenue (AED)' },
  stat_cost:                  { ar: 'التكلفة (درهم)',                      en: 'Cost (AED)' },
  stat_profit_margin:         { ar: 'هامش الربح',                         en: 'Profit Margin' },

  // Section titles
  section_services:           { ar: 'الخدمات',                            en: 'Services' },
  section_recent_activity:    { ar: 'النشاط الأخير',                      en: 'Recent Activity' },
  section_weekly_sales:       { ar: 'المبيعات هذا الأسبوع',               en: "This Week's Sales" },
  section_store_products:     { ar: 'منتجات المتجر',                      en: 'Store Products' },
  section_products_prices:    { ar: 'المنتجات والأسعار',                  en: 'Products & Prices' },
  section_recommendations:    { ar: 'توصيات',                             en: 'Recommendations' },
  section_my_store:           { ar: 'متجري',                              en: 'My Store' },
  section_my_orders:          { ar: 'طلباتي',                             en: 'My Orders' },
  section_saved_stores:       { ar: 'المتاجر المحفوظة',                   en: 'Saved Stores' },
  section_my_posts:           { ar: 'منشوراتي',                           en: 'My Posts' },

  // Services
  svc_find_supplier:          { ar: 'بحث ذكي عن مورّد',                   en: 'Find Supplier' },
  svc_find_supplier_desc:     { ar: 'بالذكاء الاصطناعي + الويب',          en: 'AI + web search' },
  svc_market_prices:          { ar: 'أسعار السوق',                        en: 'Market Prices' },
  svc_market_prices_desc:     { ar: 'قارن واعرف الأرخص',                  en: 'Compare & find cheapest' },
  svc_group_buy:              { ar: 'شراء جماعي',                         en: 'Group Buy' },
  svc_group_buy_desc:         { ar: 'اجمع طلبك ووفّر',                    en: 'Pool orders, save more' },
  svc_market_pulse:           { ar: 'نبض السوق',                          en: 'Market Trends' },
  svc_market_pulse_desc:      { ar: 'ماذا يحتاج مجتمعك',                  en: 'What your community needs' },
  svc_business_health:        { ar: 'تقييم عملك',                         en: 'Business Health' },
  svc_business_health_desc:   { ar: '٨ أسئلة وتشخيص',                     en: '8 questions, full diagnosis' },
  svc_advisor:                { ar: 'الإرشاد والدعم',                     en: 'Advisor' },
  svc_advisor_desc:           { ar: 'تمويل وجهات حكومية',                 en: 'Funding & gov programs' },

  // Market sub-tabs
  sub_stores:                 { ar: 'المتاجر',                            en: 'Stores' },
  sub_prices:                 { ar: 'الأسعار',                            en: 'Prices' },
  sub_group:                  { ar: 'جماعي',                              en: 'Group' },
  sub_pulse:                  { ar: 'نبض',                                en: 'Trends' },

  // Store
  store_open:                 { ar: 'مفتوح',                              en: 'Open' },
  store_closed:               { ar: 'مغلق',                               en: 'Closed' },
  store_free_delivery:        { ar: 'توصيل مجاني',                        en: 'Free Delivery' },
  store_delivery_fee:         { ar: 'درهم توصيل',                         en: 'AED delivery' },
  your_store_badge:           { ar: 'متجرك',                              en: 'Your Store' },
  cheapest_tag:               { ar: 'الأرخص',                             en: 'Cheapest' },

  // Register store
  register_store_subtitle:    { ar: 'متجرك ومنتجاتك سيظهران في سوق نبراس — مجاناً.',
                                en: 'Your store and products will appear in Nabras Market — for free.' },
  promo_have_store:           { ar: 'عندك متجر أو منتجات؟',               en: 'Have a store or products?' },
  promo_have_store_desc:      { ar: 'سجّل متجرك مجاناً ليظهر هنا أمام كل أصحاب الأعمال.',
                                en: 'Register your store for free and reach all business owners.' },

  // Form labels
  label_store_name:           { ar: 'اسم المتجر',                         en: 'Store Name' },
  label_name:                 { ar: 'الاسم',                              en: 'Name' },
  label_name_or_business:     { ar: 'الاسم أو اسم العمل',                 en: 'Name or Business Name' },
  label_phone:                { ar: 'رقم التواصل',                        en: 'Contact Number' },
  label_region:               { ar: 'المنطقة',                            en: 'Region' },
  label_delivery_fee:         { ar: 'رسوم التوصيل',                       en: 'Delivery Fee' },
  label_delivery_time:        { ar: 'زمن الوصول',                         en: 'Delivery Time' },
  label_store_desc:           { ar: 'وصف المتجر',                         en: 'Store Description' },
  label_store_desc_ph:        { ar: 'ماذا تقدّم؟ لمن توصّل؟',             en: 'What do you offer? Who do you deliver to?' },
  label_product_name:         { ar: 'اسم المنتج',                         en: 'Product Name' },
  label_price:                { ar: 'السعر',                              en: 'Price' },
  label_unit:                 { ar: 'الوحدة (كجم، حبة…)',                 en: 'Unit (kg, piece…)' },
  label_total_revenue:        { ar: 'إجمالي المبيعات (درهم)',              en: 'Total Revenue (AED)' },
  label_total_cost:           { ar: 'إجمالي التكلفة (درهم)',              en: 'Total Cost (AED)' },
  label_note:                 { ar: 'ملاحظة',                             en: 'Note' },
  label_category:             { ar: 'الفئة',                              en: 'Category' },
  label_new_category:         { ar: 'اسم الفئة الجديدة',                  en: 'New Category Name' },
  label_required_product:     { ar: 'المنتج المطلوب',                     en: 'Required Product' },
  label_target_members:       { ar: 'عدد المشاركين المستهدف',              en: 'Target Participants' },
  label_note_modal:           { ar: 'ملاحظة',                             en: 'Note' },
  label_details:              { ar: 'التفاصيل',                           en: 'Details' },
  label_location_select:      { ar: 'الموقع',                             en: 'Location' },
  label_where_location:       { ar: 'أين موقعك؟',                         en: 'Where are you located?' },
  label_max_delivery_fee:     { ar: 'أقصى رسوم توصيل (درهم)',             en: 'Max Delivery Fee (AED)' },

  // Placeholders
  ph_store_name:              { ar: 'مثال: مطاحن العين',                  en: 'e.g. Al Ain Mills' },
  ph_buyer_name:              { ar: 'مثال: مخبز القوع',                   en: 'e.g. Al Qua Bakery' },
  ph_phone:                   { ar: '05X-XXXXXXX',                        en: '05X-XXXXXXX' },
  ph_product_name:            { ar: 'اسم المنتج',                         en: 'Product name' },
  ph_price:                   { ar: 'السعر',                              en: 'Price' },
  ph_required_product:        { ar: 'مثال: دقيق فاخر بالجملة',            en: 'e.g. Premium flour in bulk' },
  ph_note:                    { ar: 'تفاصيل الكمية أو الموعد…',           en: 'Quantity or timing details…' },
  ph_post_details:            { ar: 'مثال: أبحث عن مورّد دقيق يوصّل للقوع أسبوعياً…',
                                en: 'e.g. Looking for a flour supplier delivering to Al Qua weekly…' },

  // Onboarding
  welcome:                    { ar: 'أهلاً بك في نبراس',                  en: 'Welcome to Nabras' },
  welcome_subtitle:           { ar: 'نبراس يربط أصحاب الأعمال الصغيرة في مجتمعك. أنشئ حسابك للبدء.',
                                en: 'Nabras connects small business owners in your community. Create your account to get started.' },
  role_buyer_title:           { ar: 'صاحب عمل / مشترٍ',                  en: 'Business Owner / Buyer' },
  role_buyer_desc:            { ar: 'أبحث عن موردين، أقارن الأسعار',      en: 'Looking for suppliers, comparing prices' },
  role_supplier_title:        { ar: 'مورّد / متجر',                       en: 'Supplier / Store' },
  role_supplier_desc:         { ar: 'أعرض منتجاتي وأصل لزبائن جدد',       en: 'Showcasing my products, reaching new customers' },
  onboard_step2_supplier:     { ar: 'بيانات متجرك',                       en: 'Your Store Details' },
  onboard_step2_buyer:        { ar: 'بياناتك',                            en: 'Your Details' },
  onboard_step2_supplier_sub: { ar: 'ستظهر في سوق نبراس للزبائن.',        en: 'Will appear in Nabras Market for customers.' },
  onboard_step2_buyer_sub:    { ar: 'نستخدمها لتخصيص تجربتك.',            en: 'Used to personalize your experience.' },

  // Group buy
  gb_subtitle:                { ar: 'اجمع طلبك مع جيرانك للوصول لسعر الجملة وتقليل التوصيل.',
                                en: 'Pool your order with neighbors to get bulk pricing and reduce delivery costs.' },
  gb_joined_count:            { ar: 'انضمّوا',                            en: 'joined' },
  gb_from:                    { ar: 'من',                                  en: 'of' },
  gb_missing:                 { ar: 'ناقص',                               en: 'more needed' },
  gb_complete:                { ar: 'مكتمل',                              en: 'Complete' },
  gb_complete_msg:            { ar: 'تم تفعيل السعر الجماعي — سيتواصل المنظّم مع الأعضاء.',
                                en: 'Group price activated — the organizer will contact members.' },

  // Community
  community_no_posts:         { ar: 'لا توجد منشورات مطابقة.\nكن أول من ينشر بالزر +',
                                en: 'No matching posts.\nBe the first to post using the + button.' },

  // Prices view
  prices_subtitle:            { ar: 'قارن أسعار نفس المنتج بين المتاجر قبل أن تشتري.',
                                en: 'Compare prices of the same product across stores before buying.' },
  cheapest_price:             { ar: 'أرخص سعر (درهم)',                    en: 'Cheapest Price (AED)' },
  market_average:             { ar: 'متوسط السوق (درهم)',                  en: 'Market Average (AED)' },
  no_products_category:       { ar: 'لا توجد منتجات في هذه الفئة بعد.',   en: 'No products in this category yet.' },

  // Pulse view
  pulse_subtitle:             { ar: 'كل بحث وكل طلب يتحوّل هنا إلى صورة واضحة — بالأرقام لا بالتخمين.',
                                en: 'Every search and request becomes a clear picture here — in numbers, not guesses.' },
  pulse_insight_title:        { ar: 'تحليل نبراس للسوق',                  en: 'Nabras Market Analysis' },
  pulse_this_month:           { ar: 'هذا الشهر في',                       en: 'This month in' },
  pulse_signals:              { ar: 'إشارة طلب على',                      en: 'demand signals across' },
  pulse_categories:           { ar: 'فئة. اضغط لتحليلها.',                en: 'categories. Click to analyze.' },
  pulse_top_demand:           { ar: 'أكثر ما يحتاجه السوق',               en: 'Most Needed by Market' },
  pulse_no_signals:           { ar: 'لا توجد إشارات طلب بعد.',            en: 'No demand signals yet.' },
  pulse_market_gaps:          { ar: 'فجوات السوق · فرص غير مغطّاة',       en: 'Market Gaps · Uncovered Opportunities' },
  pulse_gaps_subtitle:        { ar: 'فئات يزيد فيها الطلب عن عدد المتاجر — فرص لمن يدخل السوق.',
                                en: 'Categories where demand exceeds store count — opportunities for market entrants.' },
  pulse_demand_label:         { ar: 'طلب',                                en: 'demand' },
  pulse_stores_label:         { ar: 'متاجر',                              en: 'stores' },
  pulse_opportunity:          { ar: 'فرصة:',                              en: 'Opportunity:' },

  // Supplier search
  supplier_subtitle:          { ar: 'يبحث نبراس مباشرة على الإنترنت عن موردين حقيقيين يوصّلون لمنطقتك.',
                                en: 'Nabras searches the web directly for real suppliers who deliver to your area.' },
  supplier_searching:         { ar: 'نبحث عن موردين…',                   en: 'Searching for suppliers…' },
  supplier_step1:             { ar: 'فهم طلبك',                           en: 'Understanding your request' },
  supplier_step2:             { ar: 'البحث عن موردين',                    en: 'Searching for suppliers' },
  supplier_step3:             { ar: 'مقارنة تكاليف التوصيل',              en: 'Comparing delivery costs' },
  supplier_step4:             { ar: 'ترتيب التوصيات',                     en: 'Ranking recommendations' },
  supplier_delivery:          { ar: 'التوصيل',                            en: 'Delivery' },
  supplier_eta:               { ar: 'الوصول المتوقع',                     en: 'Expected Arrival' },
  supplier_contact_fallback:  { ar: 'عرض جهة الاتصال',                   en: 'View Contact' },
  supplier_error:             { ar: 'تعذّر جلب النتائج الآن. تأكد من الاتصال وحاول مرة أخرى.',
                                en: 'Could not fetch results. Please check your connection and try again.' },

  // Business health
  health_analyzing:           { ar: 'جاري تحليل وضع عملك...',            en: 'Analysing your business...' },
  health_analyzing_checklist: { ar: 'نحلّل عملك…',                       en: 'Analysing your business…' },
  health_step1:               { ar: 'مراجعة إجاباتك',                     en: 'Reviewing your answers' },
  health_step2:               { ar: 'تحليل نقاط القوة',                   en: 'Analysing strengths' },
  health_step3:               { ar: 'رصد ما يحتاج انتباهاً',              en: 'Identifying areas of attention' },
  health_step4:               { ar: 'ربط النتائج بطلب السوق',             en: 'Linking results to market demand' },
  health_question_label:      { ar: 'السؤال',                             en: 'Question' },
  health_of:                  { ar: 'من',                                  en: 'of' },
  health_out_of_100:          { ar: 'من ١٠٠',                             en: 'out of 100' },
  health_strengths:           { ar: 'نقاط القوة',                         en: 'Strengths' },
  health_attention:           { ar: 'يحتاج انتباهاً',                     en: 'Needs Attention' },
  health_market_opportunities:{ ar: 'فرص من نبض السوق',                   en: 'Opportunities from Market Pulse' },
  health_executive_summary:   { ar: 'ملخص تنفيذي',                        en: 'Executive Summary' },
  health_dimensions:          { ar: 'مؤشرات الأداء',                      en: 'Performance Breakdown' },
  health_weaknesses:          { ar: 'نقاط الضعف',                         en: 'Weaknesses' },
  health_insights:            { ar: 'رؤى وتحليل',                         en: 'Insights' },
  health_opportunities:       { ar: 'فرص السوق',                          en: 'Market Opportunities' },
  health_ask_advisor:         { ar: 'اسأل المستشار عن نتائجك',             en: 'Ask the Advisor about your results' },

  // Advisor
  advisor_subtitle:           { ar: 'برامج تمويل وجهات حكومية حقيقية في الإمارات مع روابطها الرسمية.',
                                en: 'Real funding programs and government entities in the UAE with official links.' },
  advisor_cat_funding:        { ar: 'تمويل ومنح',                         en: 'Funding & Grants' },
  advisor_cat_license:        { ar: 'تراخيص وتسجيل',                      en: 'Licenses & Registration' },
  advisor_cat_advice:         { ar: 'استشارة تجارية',                     en: 'Business Consultation' },
  advisor_cat_gov:            { ar: 'برامج حكومية',                       en: 'Government Programs' },
  advisor_searching_prefix:   { ar: 'جارٍ البحث عن',                      en: 'Searching for' },
  advisor_checklist_title:    { ar: 'نجهّز الإرشاد…',                     en: 'Preparing guidance…' },
  advisor_step1:              { ar: 'تحديد احتياجك',                      en: 'Identifying your needs' },
  advisor_step2:              { ar: 'مطابقة البرامج المناسبة',             en: 'Matching suitable programs' },
  advisor_step3:              { ar: 'جمع جهات الاتصال الرسمية',            en: 'Gathering official contacts' },
  advisor_error:              { ar: 'تعذّر جلب البرامج الآن. حاول مرة أخرى.',
                                en: 'Could not fetch programs. Please try again.' },
  advisor_eligible:           { ar: 'مؤهل:',                              en: 'Eligible:' },
  advisor_ai_desc:            { ar: 'خدمات الذكاء الاصطناعي',             en: 'AI Services' },
  advisor_ai_subtitle:        { ar: 'نبراس يستخدم الذكاء الاصطناعي للبحث عن موردين حقيقيين، تقييم وضع عملك، والإرشاد لأفضل برامج الدعم الحكومي.',
                                en: 'Nabras uses AI to find real suppliers, assess your business health, and guide you to the best government support programs.' },
  advisor_chat_intro:    { ar: 'مرحباً! كيف يمكنني مساعدتك في', en: 'Hello! How can I help you with' },
  advisor_chat_ph:       { ar: 'اكتب سؤالك هنا...', en: 'Type your question here...' },
  advisor_chat_empty:    { ar: 'اختر فئة أعلاه للبدء', en: 'Select a category above to start' },
  svc_ai_supplier_desc:       { ar: 'بالذكاء الاصطناعي + بحث حقيقي',     en: 'AI + real web search' },

  // Profile
  role_buyer_label:           { ar: 'صاحب عمل / مشترٍ',                  en: 'Business Owner / Buyer' },
  role_supplier_label:        { ar: 'مورّد / متجر',                       en: 'Supplier / Store' },
  role_guest_label:           { ar: 'ضيف',                                en: 'Guest' },
  role_buyer_short:           { ar: 'مشترٍ',                              en: 'Buyer' },
  role_supplier_short:        { ar: 'مورّد',                              en: 'Supplier' },
  profile_no_store:           { ar: 'لم تنشئ متجرك بعد',                  en: "You haven't created your store yet" },
  profile_no_store_desc:      { ar: 'سجّل متجرك ليظهر في سوق نبراس.',     en: 'Register your store to appear in Nabras Market.' },
  profile_have_offer:         { ar: 'هل لديك ما تعرضه؟',                  en: 'Have something to offer?' },
  profile_have_offer_desc:    { ar: 'سجّل متجرك مجاناً وابدأ بالوصول لزبائن جدد.',
                                en: 'Register your store for free and start reaching new customers.' },
  profile_no_saved:           { ar: 'لم تحفظ أي متجر بعد.',               en: 'No saved stores yet.' },
  profile_edit_btn:           { ar: 'تعديل',                              en: 'Edit' },

  // Orders
  product_label:              { ar: 'منتج',                               en: 'product' },
  orders_empty:               { ar: 'لا توجد طلبات.',                     en: 'No orders yet.' },
  added_to_orders:            { ar: 'أُضيف إلى طلباتك',                   en: 'Added to your orders' },

  // Post
  post_need:                  { ar: 'مطلوب',                              en: 'Need' },
  post_offer:                 { ar: 'معروض',                              en: 'Offer' },
  post_replies:               { ar: 'رد',                                  en: 'replies' },

  // Sales tracker
  sales_revenue_chart:        { ar: 'مبيعات',                             en: 'Revenue' },
  sales_cost_chart:           { ar: 'تكلفة',                              en: 'Cost' },

  // Activity
  activity_stores:            { ar: 'متجر متاح في السوق',                 en: 'stores available' },
  activity_group_buys:        { ar: 'طلب جماعي مفتوح',                    en: 'open group buys' },
  activity_local_needs:       { ar: 'طلب محلي هذا الأسبوع',               en: 'local needs this week' },

  // Menu
  menu_version:               { ar: 'Nabras · نبراس v1.0',               en: 'Nabras · نبراس v1.0' },
  menu_buyer_role:            { ar: 'صاحب عمل',                           en: 'Business Owner' },
  menu_my_store:               { ar: 'متجري',                en: 'My Store' },
  menu_orders_payments:        { ar: 'الطلبات والمدفوعات',   en: 'Orders & Payments' },
  menu_my_orders:               { ar: 'طلباتي',                en: 'My Orders' },
  menu_saved_stores:            { ar: 'المتاجر المحفوظة',     en: 'Saved Stores' },
  menu_inventory:               { ar: 'المخزون',               en: 'Inventory' },
  menu_categories:              { ar: 'الفئات',                en: 'Categories' },
  menu_products:                { ar: 'المنتجات',              en: 'Products' },
  menu_business_health:         { ar: 'تقييم العمل',          en: 'Business Health' },
  menu_settings:                { ar: 'الإعدادات',             en: 'Settings' },
  menu_help:                    { ar: 'المساعدة',             en: 'Help' },
  menu_log_out:                 { ar: 'تسجيل الخروج',         en: 'Log Out' },
  settings_language:   { ar: 'اللغة',                                    en: 'Language' },
  help_subtitle:       { ar: 'إجابات سريعة على أكثر الأسئلة شيوعاً.',     en: 'Quick answers to common questions.' },
  help_q1:             { ar: 'كيف أسجّل متجري؟',                          en: 'How do I register my store?' },
  help_a1:             { ar: 'من تبويب السوق، اضغط "سجّل متجرك" وأكمل البيانات.',
                          en: 'From the Market tab, tap "Register Your Store" and fill in the details.' },
  help_q2:             { ar: 'كيف يعمل البحث الذكي عن الموردين؟',         en: 'How does the AI supplier search work?' },
  help_a2:             { ar: 'يستخدم نبراس البحث على الإنترنت لإيجاد موردين حقيقيين قريبين منك.',
                          en: 'Nabras uses live web search to find real suppliers near you.' },
  help_q3:             { ar: 'هل نبراس مجاني؟',                           en: 'Is Nabras free to use?' },
  help_a3:             { ar: 'نعم، تسجيل المتجر واستخدام التطبيق مجاني بالكامل.',
                          en: 'Yes, registering a store and using the app is completely free.' },
  help_contact:        { ar: 'تواصل مع الدعم',                            en: 'Contact Support' },
  // Toast messages

  // Toast messages
  toast_joined_group:         { ar: 'انضممت للطلب الجماعي',               en: 'Joined the group order' },
  toast_group_created:        { ar: 'تم إنشاء الطلب الجماعي',             en: 'Group order created' },
  toast_store_published:      { ar: 'نُشر متجرك في السوق',                en: 'Your store was published to the market' },

  // Status
  status_open:                { ar: 'مفتوح',                              en: 'Open' },
  status_closed:              { ar: 'مغلق',                               en: 'Closed' },

  // Loading / misc
  loading:                    { ar: 'جارٍ التحميل…',                      en: 'Loading…' },
  saving:                     { ar: 'جارٍ الحفظ…',                        en: 'Saving…' },
  please_wait:                { ar: 'يرجى الانتظار…',                     en: 'Please wait…' },
  no_matching_stores:         { ar: 'لا توجد متاجر مطابقة.\nجرّب فئة أخرى أو سجّل متجرك.',
                                en: 'No matching stores.\nTry another category or register your store.' },
  stores_count:               { ar: 'منتج · يبدأ من',                     en: 'products · starting from' },
  currency:                   { ar: 'درهم',                               en: 'AED' },

  // Misc
  contact_show:               { ar: 'عرض جهة الاتصال',                   en: 'View Contact' },
  aed:                        { ar: 'درهم',                               en: 'AED' },
};

type TranslationKey = keyof typeof translations;

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
}

const LangCtx = createContext<LangContextType>({
  lang: 'ar',
  setLang: () => {},
  t: (key) => translations[key]?.ar ?? key,
});

const useLang = () => useContext(LangCtx);

/* ─── THEME ──────────────────────────────────────────────────────────────── */

const THEME = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap');

  * { box-sizing: border-box; }

  #main-content { position: absolute; top: 0; left: 0; right: 0; bottom: 0; }

  :root {
    --n-bg:      #fffff8;
    --n-surface: #fef1e2;
    --n-dark:    #244039;
    --n-green:   #25715d;
    --n-green2:  #1d5a4a;
    --n-muted:   #6b7b74;
    --n-border:  #dde8e4;
    --n-white:   #ffffff;
    --n-red:     #6e1813;
    --n-red-bg:  #fff0f0;
    --n-green-bg:#f0fdf8;
    --n-gold:    #d4994c;
    --n-gold-bg: #f6ecd6;
    --n-orange:  #ba6f4d;
    --n-orange-bg: #e3d0bf;

    --ion-background-color:     #fffff8;
    --ion-background-color-rgb: 255,255,248;
    --ion-text-color:           #244039;
    --ion-text-color-rgb:       36,64,57;
    --ion-color-primary:        #25715d;
    --ion-color-primary-rgb:    37,113,93;
    --ion-color-primary-contrast: #ffffff;
    --ion-color-primary-shade:  #1d5a4a;
    --ion-color-primary-tint:   #2d8570;
    --ion-card-background:      #ffffff;
    --ion-item-background:      #ffffff;
    --ion-border-color:         #dde8e4;
    --ion-toolbar-background:   #244039;
    --ion-toolbar-color:        #fffff8;
    --ion-tab-bar-background:   #244039;
    --ion-tab-bar-color:        #7a9e95;
    --ion-tab-bar-color-selected: #fef1e2;
  }

  ion-app, ion-page { background: var(--n-bg) !important; }
  ion-content { --background: var(--n-bg); }
  ion-toolbar { --background: var(--n-dark); --color: var(--n-bg); --border-color: transparent; }
  ion-tab-bar { --background: var(--n-dark); border-top: 1px solid rgba(255,255,255,0.08); height: 60px; }
  ion-tab-button { --color: #7a9e95; --color-selected: #fef1e2; }
  ion-card { border-radius: 16px; box-shadow: 0 1px 6px rgba(36,64,57,0.08); margin: 0 0 12px; border: 1px solid var(--n-border); }
  ion-button { --border-radius: 12px; font-weight: 700; text-transform: none; letter-spacing: 0; }
  ion-chip { --background: var(--n-bg); --color: var(--n-muted); border: 1.5px solid var(--n-border); border-radius: 20px; font-weight: 600; }
  ion-chip.chip-sel { --background: var(--n-dark); --color: var(--n-bg); border-color: var(--n-dark); }
  ion-item { --background: #ffffff; --border-color: var(--n-border); --color: var(--n-dark); }
  ion-searchbar { --background: #ffffff; --border-radius: 12px; --box-shadow: 0 1px 4px rgba(36,64,57,0.08); --color: var(--n-dark); --placeholder-color: var(--n-muted); --icon-color: var(--n-muted); }
  ion-menu { --background: var(--n-bg); }

  .page-bg { --background: var(--n-bg); }

  body, ion-label, ion-note, ion-title, p, span, div, button {
    font-family: 'IBM Plex Sans Arabic', 'Inter', sans-serif;
  }

  /* cards */
  .stat-card { background: #ffffff; border-radius: 16px; padding: 14px 10px; text-align: center; box-shadow: 0 1px 4px rgba(36,64,57,0.07); border: 1px solid var(--n-border); }
  .stat-value { font-size: 22px; font-weight: 800; }
  .stat-label { font-size: 11px; color: var(--n-muted); margin-top: 3px; }

  .svc-card { background: #ffffff; border-radius: 16px; padding: 18px 16px; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 1px 4px rgba(36,64,57,0.07); border: 1.5px solid var(--n-border); cursor: pointer; width: 100%; text-align: right; transition: box-shadow 0.14s, transform 0.14s; }
  .svc-card:active { box-shadow: 0 3px 14px rgba(36,64,57,0.14); transform: scale(0.975); }
  .svc-title { font-size: 14px; font-weight: 700; color: var(--n-dark); }
  .svc-desc  { font-size: 12px; color: var(--n-muted); }

  .svc-row { background: #ffffff; border-radius: 16px; padding: 16px; display: flex; align-items: center; gap: 14px; box-shadow: 0 1px 4px rgba(36,64,57,0.07); border: 1.5px solid var(--n-border); cursor: pointer; width: 100%; margin-bottom: 12px; transition: box-shadow 0.14s, transform 0.14s; }
  .svc-row:active { box-shadow: 0 3px 14px rgba(36,64,57,0.14); transform: scale(0.975); }

  .icon-circle { width: 46px; height: 46px; border-radius: 50%; background: var(--n-dark); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .icon-circle.gold { background: var(--n-gold); }
  .icon-circle.orange { background: var(--n-orange); }

  .post-card { background: #ffffff; border-radius: 16px; padding: 16px; margin-bottom: 12px; box-shadow: 0 1px 4px rgba(36,64,57,0.07); border: 1px solid var(--n-border); }
  .badge-need  { background: var(--n-red-bg);   color: var(--n-red);   font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }
  .badge-offer { background: var(--n-green-bg); color: var(--n-green); font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }
  .badge-cat   { background: var(--n-gold-bg);  color: #8a6a1e;        font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }

  .supplier-card { background: #ffffff; border-radius: 16px; padding: 16px; margin-bottom: 12px; box-shadow: 0 1px 4px rgba(36,64,57,0.07); border: 1px solid var(--n-border); }

  .q-card { background: var(--n-dark); color: #ffffff; border-radius: 18px; padding: 24px; margin-bottom: 20px; }

  .section-title { font-size: 14px; font-weight: 700; color: var(--n-muted); text-transform: uppercase; letter-spacing: 0.06em; margin: 20px 0 10px; }

  .lang-btn { background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; color: var(--n-bg); font-size: 12px; font-weight: 700; padding: 4px 10px; cursor: pointer; display: flex; align-items: center; gap: 4px; font-family: 'Inter', sans-serif; }

  .activity-item { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--n-border); }
  .activity-item:last-child { border-bottom: none; }

  /* store card */
  .store-card { background: #fff; border-radius: 18px; border: 1px solid var(--n-border); padding: 16px; margin-bottom: 12px; box-shadow: 0 1px 4px rgba(36,64,57,0.07); animation: rise 0.35s ease both; }
  @keyframes rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  .store-logo { width: 54px; height: 54px; border-radius: 15px; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 22px; flex-shrink: 0; }
  .store-badge { font-size: 11.5px; font-weight: 700; background: var(--n-green-bg); color: var(--n-green); padding: 4px 9px; border-radius: 9px; }
  .store-badge.orange { background: var(--n-orange-bg); color: #b05e1c; }
  .open-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--n-green); display: inline-block; margin-left: 4px; }
  .open-dot.closed { background: var(--n-muted); }

  /* product row */
  .prod-row { display: flex; justify-content: space-between; align-items: center; padding: 11px 0; border-bottom: 1px dashed var(--n-border); }
  .prod-row:last-child { border: none; }
  .prod-price { font-weight: 800; color: var(--n-green); font-size: 15px; white-space: nowrap; }
  .cheap-tag { background: var(--n-green); color: #fff; font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 7px; margin-right: 6px; }

  /* progress bar custom */
  .n-progress { height: 8px; background: var(--n-border); border-radius: 999px; overflow: hidden; margin-bottom: 16px; }
  .n-progress-fill { height: 100%; background: var(--n-green); border-radius: 999px; transition: width 0.3s; }
  .n-progress-fill.orange { background: var(--n-orange); }

  /* group-buy bar */
  .gb-bar-track { height: 13px; background: var(--n-green-bg); border-radius: 999px; overflow: hidden; }
  .gb-bar-fill { height: 100%; background: linear-gradient(90deg, var(--n-green), #1aa583); border-radius: 999px; width: 0; animation: growBar 0.9s cubic-bezier(.2,.8,.2,1) forwards; }
  .demand-bar-track { height: 13px; background: var(--n-orange-bg); border-radius: 999px; overflow: hidden; }
  .demand-bar-fill { height: 100%; background: linear-gradient(90deg, var(--n-orange), #d57a52); border-radius: 999px; width: 0; animation: growBar 0.9s cubic-bezier(.2,.8,.2,1) forwards; }
  @keyframes growBar { to { width: var(--w); } }

  /* insight block */
  .insight-box { background: var(--n-gold-bg); border: 1px solid #ecdcb6; border-radius: 16px; padding: 14px; margin-bottom: 14px; }
  .insight-title { font-weight: 800; font-size: 14px; color: #7a5c14; margin-bottom: 6px; }
  .opp-box { margin-top: 9px; background: #fff; border-radius: 12px; padding: 10px 12px; font-size: 13.5px; border: 1px solid #ecdcb6; }

  /* score ring */
  .score-ring { width: 130px; height: 130px; border-radius: 50%; margin: 6px auto 14px; display: grid; place-items: center; }
  .score-ring-inner { width: 104px; height: 104px; border-radius: 50%; background: #fff; display: grid; place-items: center; }
  .score-number { font-weight: 800; font-size: 52px; color: var(--n-green); line-height: 1; }

  /* checklist */
  .checklist-card { background: #fff; border: 1px solid var(--n-border); border-radius: 16px; padding: 16px; margin-bottom: 12px; }
  .check-step { display: flex; align-items: center; gap: 10px; font-size: 14px; padding: 6px 0; color: var(--n-muted); transition: color 0.3s; }
  .check-step.done { color: var(--n-dark); }
  .check-mk { width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0; display: grid; place-items: center; font-size: 12px; border: 2px solid var(--n-border); color: transparent; }
  .check-step.done .check-mk { background: var(--n-green); border-color: var(--n-green); color: #fff; }
  .check-step.run .check-mk { border-color: var(--n-orange); border-top-color: transparent; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* hero */
  .hero-card { background: linear-gradient(135deg, var(--n-dark), #1a5446); color: #fff; border-radius: 22px; padding: 20px; margin-bottom: 16px; position: relative; overflow: hidden; }
  .hero-card:after { content: ""; position: absolute; left: -30px; bottom: -40px; width: 150px; height: 150px; border-radius: 50%; background: rgba(234,140,58,0.22); }

  /* toast */
  .n-toast { position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%); background: var(--n-dark); color: #fff; font-size: 13.5px; font-weight: 600; padding: 10px 18px; border-radius: 999px; z-index: 9999; animation: fadeIn 0.2s; pointer-events: none; }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  /* onboarding overlay */
  .onboard-ov { position: fixed; inset: 0; background: rgba(20,30,24,.55); z-index: 9000; display: flex; align-items: center; justify-content: center; padding: 18px; animation: fadeIn .2s; }
  .onboard-box { background: var(--n-bg); width: 100%; max-width: 420px; border-radius: 22px; padding: 24px 20px 28px; animation: fadeIn .2s; }

  /* seg control */
  .seg-ctrl { display: flex; background: #fff; border: 1px solid var(--n-border); border-radius: 13px; padding: 4px; margin-bottom: 14px; gap: 4px; }
  .seg-btn { flex: 1; padding: 9px; border-radius: 10px; font-weight: 700; font-size: 13.5px; background: transparent; color: var(--n-muted); border: none; cursor: pointer; }
  .seg-btn.on { background: var(--n-green); color: #fff; }

  /* gap row */
  .gap-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px dashed var(--n-border); font-size: 14px; }
  .gap-row:last-child { border: none; }
  .gap-val { font-weight: 800; font-size: 13px; background: var(--n-orange-bg); color: #b05e1c; padding: 3px 9px; border-radius: 8px; }

  /* profile card */
  .p-avatar { width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, var(--n-green), #16a085); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 28px; flex-shrink: 0; }

  /* menu item */
  .menu-item { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border-radius: 14px; margin-bottom: 4px; cursor: pointer; transition: background 0.14s; }
  .menu-item:hover { background: var(--n-green-bg); }
  .menu-item.active { background: var(--n-dark); color: #fff; }
  .menu-item.active .menu-item-label { color: #fff; }
  .menu-item-label { font-size: 15px; font-weight: 600; color: var(--n-dark); }

  /* stars */
  .stars-gold { color: var(--n-gold); font-size: 14px; letter-spacing: 1px; }
`;

/* ─── DATA ───────────────────────────────────────────────────────────────── */

type Bilingual = { id: string; ar: string; en: string };

const CATEGORIES: Bilingual[] = [
  { id: 'flour',    ar: 'دقيق وطحين',     en: 'Flour & Grains' },
  { id: 'coldtrans', ar: 'نقل مبرّد',     en: 'Cold Transport' },
  { id: 'feed',      ar: 'أعلاف',         en: 'Animal Feed' },
  { id: 'dates',     ar: 'تمور',          en: 'Dates' },
  { id: 'packaging', ar: 'تغليف',         en: 'Packaging' },
  { id: 'produce',   ar: 'خضار وفواكه',   en: 'Fruits & Vegetables' },
  { id: 'gas',       ar: 'غاز',           en: 'Gas' },
  { id: 'maintenance', ar: 'صيانة',       en: 'Maintenance' },
];

const LOCATIONS: Bilingual[] = [
  { id: 'qoa',   ar: 'القوع',      en: 'Al Quwa\u2019' },
  { id: 'ain',   ar: 'العين',      en: 'Al Ain' },
  { id: 'abu',   ar: 'أبوظبي',     en: 'Abu Dhabi' },
  { id: 'zayed', ar: 'مدينة زايد', en: 'Madinat Zayed' },
  { id: 'liwa',  ar: 'ليوا',       en: 'Liwa' },
];

// Small helper used everywhere you need a label for the current language
const label = (item: Bilingual, lang: Lang) => (lang === 'ar' ? item.ar : item.en);

const locLabel = (ar: string, lang: Lang) => LOCATIONS.find(l => l.ar === ar)?.[lang] ?? ar;
const catLabel = (ar: string, lang: Lang) => CATEGORIES.find(c => c.ar === ar)?.[lang] ?? ar;

// Keep these around only if other code still keys off the raw Arabic string
// (e.g. existing seed data for stores/posts/groupbuys) — use BASE_CATS/LOCS_AR
// as plain string fallbacks during migration:
const BASE_CATS = CATEGORIES.map(c => c.ar);
const LOCS_AR = LOCATIONS.map(l => l.ar);
const LOGO_COLORS = ['#244039', '#C2603A', '#C99A3B', '#1c7a91', '#7a5cb0', '#2e7d4f', '#b04a6a', '#557a2e'];
const colorFor = (s: string) => LOGO_COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % LOGO_COLORS.length];

type Store = {
  id: string; name: string; cat: string; loc: string; rating: number; fee: number;
  eta: string; open: boolean; phone: string; desc: string; products: { n: string; p: number; u: string }[];
  owner?: boolean;
};
type GroupBuy = { id: string; item: string; cat: string; loc: string; target: number; note: string; members: string[]; t: number };
type Post = { id: string; type: 'need' | 'offer'; cat: string; loc: string; text: string; author: string; comments: number; t: number };
type Profile = { name: string; role: string; loc: string; category: string; saved: string[] };
type Order = { store: string; product: string; price: number; unit: string; t: number };

const SEED_STORES: Store[] = [
  { id: 'st1', name: 'مطاحن العين التجارية', cat: 'دقيق وطحين', loc: 'العين', rating: 5, fee: 80, eta: 'غداً', open: true, phone: '03-XXXXXXX', desc: 'دقيق وطحين بكميات الجملة، توصيل لكل مناطق العين والقوع.', products: [{ n: 'دقيق فاخر', p: 95, u: 'كيس ٥٠كجم' }, { n: 'طحين أسمر', p: 80, u: 'كيس ٥٠كجم' }, { n: 'دقيق بر', p: 68, u: 'كيس ٢٥كجم' }] },
  { id: 'st2', name: 'مزرعة الظفرة للتمور', cat: 'تمور', loc: 'العين', rating: 5, fee: 0, eta: 'يومان', open: true, phone: '050-XXXXXXX', desc: 'تمور خلاص وفرض طازجة بأسعار المزرعة المباشرة.', products: [{ n: 'تمر خلاص', p: 35, u: 'كجم' }, { n: 'تمر فرض', p: 28, u: 'كجم' }, { n: 'تمر مجدول', p: 55, u: 'كجم' }] },
  { id: 'st3', name: 'نقل الواحة المبرّد', cat: 'نقل مبرّد', loc: 'القوع', rating: 4, fee: 120, eta: 'حسب الطلب', open: true, phone: '050-XXXXXXX', desc: 'شاحنات تبريد للألبان واللحوم والخضار بين العين والقوع.', products: [{ n: 'توصيل مبرّد داخل العين', p: 120, u: 'رحلة' }, { n: 'اشتراك أسبوعي', p: 400, u: 'شهري' }] },
  { id: 'st4', name: 'أعلاف الرمال', cat: 'أعلاف', loc: 'القوع', rating: 4, fee: 60, eta: 'غداً', open: true, phone: '055-XXXXXXX', desc: 'أعلاف للإبل والمواشي بأسعار الجملة مع توصيل للمزارع.', products: [{ n: 'علف إبل', p: 45, u: 'كيس' }, { n: 'علف أغنام', p: 38, u: 'كيس' }] },
  { id: 'st5', name: 'مزرعة هيلي للخضار', cat: 'خضار وفواكه', loc: 'العين', rating: 5, fee: 40, eta: 'اليوم', open: true, phone: '052-XXXXXXX', desc: 'خضار وفواكه محلية طازجة يومياً للمحلات والمطاعم.', products: [{ n: 'طماطم', p: 6, u: 'كجم' }, { n: 'خيار', p: 5, u: 'كجم' }, { n: 'بطاطا', p: 4, u: 'كجم' }] },
  { id: 'st6', name: 'تغليف الإمارات', cat: 'تغليف', loc: 'أبوظبي', rating: 4, fee: 100, eta: '٣ أيام', open: false, phone: '02-XXXXXXX', desc: 'علب وأكياس تغليف للمخابز والمطاعم بكل المقاسات.', products: [{ n: 'علب كرتون', p: 1.5, u: 'حبة' }, { n: 'أكياس ورقية', p: 0.3, u: 'حبة' }] },
];

const SEED_GROUPBUYS: GroupBuy[] = [
  { id: 'g1', item: 'دقيق فاخر', cat: 'دقيق وطحين', loc: 'القوع', target: 5, note: 'نجمع طلب دقيق لتوصيل مجاني وسعر جملة أقل.', members: ['مخبز القوع', 'مخبز النخيل', 'حلويات العين'], t: Date.now() - 86400000 },
  { id: 'g2', item: 'نقل مبرّد مشترك', cat: 'نقل مبرّد', loc: 'القوع', target: 4, note: 'اشتراك تبريد أسبوعي مشترك لتقليل التكلفة على الجميع.', members: ['بقالة الواحة', 'سوبرماركت القوع'], t: Date.now() - 172800000 },
  { id: 'g3', item: 'أعلاف إبل بالجملة', cat: 'أعلاف', loc: 'القوع', target: 6, note: 'شراء أعلاف بكمية كبيرة لخفض السعر للمزارع.', members: ['مزرعة الرمال'], t: Date.now() - 259200000 },
];

const SEED_POSTS: Post[] = [
  { id: 's1', type: 'need', cat: 'نقل مبرّد', loc: 'القوع', text: 'أبحث عن نقل مبرّد أسبوعي للمنتجات الطازجة من العين إلى القوع.', author: 'مخبز القوع', comments: 3, t: Date.now() - 86400000 },
  { id: 's2', type: 'need', cat: 'دقيق وطحين', loc: 'القوع', text: 'مطلوب مورّد دقيق يوصّل للقوع بكميات صغيرة وبسعر مناسب.', author: 'مخبز النخيل', comments: 5, t: Date.now() - 86400000 },
  { id: 's3', type: 'offer', cat: 'تمور', loc: 'العين', text: 'تمور خلاص طازجة بالجملة، توصيل لكل مناطق العين.', author: 'مزرعة الظفرة', comments: 4, t: Date.now() - 86400000 },
  { id: 's4', type: 'need', cat: 'أعلاف', loc: 'القوع', text: 'مطلوب مورّد أعلاف للإبل بأسعار جملة.', author: 'مزرعة الرمال', comments: 2, t: Date.now() - 172800000 },
  { id: 's5', type: 'need', cat: 'صيانة', loc: 'القوع', text: 'أحتاج فني صيانة لأفران المخبز بشكل دوري.', author: 'مخبز القوع', comments: 1, t: Date.now() - 86400000 },
];

const HEALTH_Q_FULL = [
  {
    id: "dailyCustomers",
    category: "customers",
    ar: "كم متوسط عدد العملاء الذين تخدمهم يومياً؟",
    en: "How many customers do you serve on an average day?",
    opts: [
      { ar: "أقل من 10", en: "Less than 10", v: 0 },
      { ar: "10 - 25", en: "10 - 25", v: 1 },
      { ar: "26 - 50", en: "26 - 50", v: 2 },
      { ar: "51 - 100", en: "51 - 100", v: 3 },
      { ar: "أكثر من 100", en: "More than 100", v: 4 },
    ]
  },

  {
    id: "returningCustomers",
    category: "customers",
    ar: "ما نسبة العملاء الذين يعودون للشراء مرة أخرى؟",
    en: "Approximately what percentage of your customers are returning customers?",
    opts: [
      { ar: "أقل من 20٪", en: "Less than 20%", v: 0 },
      { ar: "20٪ - 40٪", en: "20% - 40%", v: 1 },
      { ar: "40٪ - 60٪", en: "40% - 60%", v: 2 },
      { ar: "60٪ - 80٪", en: "60% - 80%", v: 3 },
      { ar: "أكثر من 80٪", en: "More than 80%", v: 4 },
      { ar: "غير متأكد", en: "Not sure", v: 1 }
    ]
  },

  {
    id: "salesTracking",
    category: "finance",
    ar: "كم مرة تقوم بتسجيل المبيعات؟",
    en: "How often do you record your sales?",
    opts: [
      { ar: "فوراً (لحظياً)", en: "Real-time", v: 4 },
      { ar: "يومياً", en: "Daily", v: 3 },
      { ar: "أسبوعياً", en: "Weekly", v: 2 },
      { ar: "شهرياً", en: "Monthly", v: 1 },
      { ar: "لا أسجلها", en: "Never", v: 0 }
    ]
  },

  {
    id: "profitMargin",
    category: "finance",
    ar: "ما متوسط هامش الربح الإجمالي لديك؟",
    en: "What is your average gross profit margin?",
    opts: [
      { ar: "أقل من 10٪", en: "Less than 10%", v: 0 },
      { ar: "10٪ - 20٪", en: "10% - 20%", v: 1 },
      { ar: "20٪ - 35٪", en: "20% - 35%", v: 2 },
      { ar: "35٪ - 50٪", en: "35% - 50%", v: 3 },
      { ar: "أكثر من 50٪", en: "More than 50%", v: 4 },
      { ar: "غير متأكد", en: "Not sure", v: 1 }
    ]
  },

  {
    id: "revenueTrend",
    category: "finance",
    ar: "كيف كان اتجاه المبيعات خلال آخر 3 أشهر؟",
    en: "How has your revenue changed over the last 3 months?",
    opts: [
      { ar: "انخفض كثيراً", en: "Decreased significantly", v: 0 },
      { ar: "انخفض قليلاً", en: "Decreased slightly", v: 1 },
      { ar: "مستقر", en: "Stayed about the same", v: 2 },
      { ar: "زاد قليلاً", en: "Increased slightly", v: 3 },
      { ar: "زاد بشكل كبير", en: "Increased significantly", v: 4 }
    ]
  },

  {
    id: "stockouts",
    category: "operations",
    ar: "كم مرة تنفد منتجاتك من المخزون؟",
    en: "How often do you run out of stock?",
    opts: [
      { ar: "كل أسبوع", en: "Weekly", v: 0 },
      { ar: "كل شهر", en: "Monthly", v: 1 },
      { ar: "عدة مرات في السنة", en: "A few times a year", v: 2 },
      { ar: "نادراً", en: "Rarely", v: 3 },
      { ar: "أبداً", en: "Never", v: 4 }
    ]
  },

  {
    id: "suppliers",
    category: "operations",
    ar: "كم مورداً موثوقاً تعتمد عليه؟",
    en: "How many reliable suppliers do you currently have?",
    opts: [
      { ar: "مورد واحد فقط", en: "Only one supplier", v: 0 },
      { ar: "2 - 3 موردين", en: "2 - 3 suppliers", v: 2 },
      { ar: "4 أو أكثر", en: "4 or more suppliers", v: 4 },
      { ar: "غير متأكد", en: "Not sure", v: 1 }
    ]
  },

  {
    id: "pricing",
    category: "market",
    ar: "كم مرة تراجع أسعار منافسيك؟",
    en: "How often do you review competitors' prices?",
    opts: [
      { ar: "كل أسبوع", en: "Weekly", v: 4 },
      { ar: "كل شهر", en: "Monthly", v: 3 },
      { ar: "كل عدة أشهر", en: "Every few months", v: 2 },
      { ar: "نادراً", en: "Rarely", v: 1 },
      { ar: "أبداً", en: "Never", v: 0 }
    ]
  },

  {
    id: "growth",
    category: "growth",
    ar: "هل تخطط لتوسيع نشاطك خلال الـ12 شهراً القادمة؟",
    en: "Are you planning to expand your business within the next 12 months?",
    opts: [
      { ar: "نعم، لدي خطة واضحة", en: "Yes, I have a clear plan", v: 4 },
      { ar: "أفكر بذلك", en: "I'm considering it", v: 2 },
      { ar: "ليس حالياً", en: "Not at the moment", v: 1 },
      { ar: "لا", en: "No", v: 0 }
    ]
  },

  {
    id: "digital",
    category: "operations",
    ar: "كيف تدير سجلات المبيعات والمخزون؟",
    en: "How do you manage your sales and inventory records?",
    opts: [
      { ar: "نظام رقمي أو نقطة بيع (POS)", en: "Digital system / POS", v: 4 },
      { ar: "Excel أو Google Sheets", en: "Excel / Google Sheets", v: 3 },
      { ar: "دفتر ورقي", en: "Paper notebook", v: 1 },
      { ar: "لا أحتفظ بسجلات", en: "I don't keep records", v: 0 }
    ]
  },

  {
    id: "supplierRisk",
    category: "risk",
    ar: "إذا توقف أكبر مورّد لديك غداً، كم يمكن أن يستمر عملك؟",
    en: "If your main supplier stopped supplying tomorrow, how long could your business continue operating?",
    opts: [
      { ar: "أقل من أسبوع", en: "Less than a week", v: 0 },
      { ar: "1 - 4 أسابيع", en: "1 - 4 weeks", v: 1 },
      { ar: "1 - 3 أشهر", en: "1 - 3 months", v: 3 },
      { ar: "أكثر من 3 أشهر", en: "More than 3 months", v: 4 }
    ]
  },

  {
    id: "bestSeller",
    category: "market",
    ar: "هل تعرف المنتج الأكثر مبيعاً لديك؟",
    en: "Do you know your current best-selling product?",
    opts: [
      { ar: "نعم، بناءً على بيانات المبيعات", en: "Yes, based on sales data", v: 4 },
      { ar: "أعتقد أنني أعرف", en: "I think so", v: 2 },
      { ar: "لا أعرف", en: "No", v: 0 }
    ]
  }
];

type HealthScores = {
  financial: number;
  customers: number;
  operations: number;
  growth: number;
  market: number;
  resilience: number;
};

type HealthResult = {
  overallScore: number;
  scores: HealthScores;
  strengths: string[];
  weaknesses: string[];
  insights: string[];
  recommendations: string[];
  opportunities: string[];
  summary: string;
  chatbotContext: string;
};

const HEALTH_DIMENSIONS: { key: keyof HealthScores; ar: string; en: string }[] = [
  { key: 'financial',   ar: 'المالية',         en: 'Financial' },
  { key: 'customers',   ar: 'العملاء',         en: 'Customers' },
  { key: 'operations',  ar: 'التشغيل',         en: 'Operations' },
  { key: 'growth',      ar: 'النمو',           en: 'Growth' },
  { key: 'market',      ar: 'السوق',           en: 'Market' },
  { key: 'resilience',  ar: 'المرونة',         en: 'Resilience' },
];

/* ─── STORAGE ────────────────────────────────────────────────────────────── */

function lsGet<T>(key: string, def: T): T {
  try {
    if (typeof window === 'undefined') return def;
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : def;
  } catch {
    return def;
  }
}

function lsSet<T>(key: string, val: T) {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(val));
    }
  } catch {}
}

type SaleEntry = { id: number; date: string; revenue: number; cost: number; note: string };

function todayISO() { return new Date().toISOString().slice(0, 10); }
function aggregateByDay(entries: SaleEntry[], days = 7) {
  const map: Record<string, { revenue: number; cost: number }> = {};
  entries.forEach(e => {
    if (!map[e.date]) map[e.date] = { revenue: 0, cost: 0 };
    map[e.date].revenue += e.revenue;
    map[e.date].cost += e.cost;
  });
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const day = map[iso] ?? { revenue: 0, cost: 0 };
    out.push({ label: d.toLocaleDateString('en-GB', { weekday: 'short' }), revenue: day.revenue, cost: day.cost, profit: day.revenue - day.cost });
  }
  return out;
}

/* ─── AI ─────────────────────────────────────────────────────────────────── */
import { GoogleGenerativeAI } from '@google/generative-ai';

const MODEL = 'gemini-1.5-flash';

const SUPPLIER_SYS = 'أنت خدمة "البحث الذكي عن الموردين" في تطبيق نبراس للأعمال الصغيرة في المناطق الريفية بالإمارات. استخدم البحث على الإنترنت لإيجاد موردين حقيقيين يوصّلون للموقع المطلوب. أعد فقط JSON بدون أي نص آخر، مصفوفة من ٣ نتائج كحد أقصى: [{"name":"اسم عربي","rating":4,"deliveryFee":80,"eta":"غداً","reason":"سبب قصير جداً","contact":"هاتف أو موقع"}]. rating رقم ١-٥. deliveryFee رقم بالدرهم. reason أقل من ١٢ كلمة. كل القيم بالعربية عدا الأرقام.';

const HEALTH_SYS = 'أنت محلل أعمال خبير في خدمة "تقييم العمل" بتطبيق نبراس لأصحاب الأعمال الصغيرة في الإمارات. بناءً على إجابات الاستبيان، أعد تقريراً تحليلياً كاملاً بصيغة JSON فقط بدون أي نص آخر، بالشكل التالي تماماً: {"overallScore":78,"scores":{"financial":70,"customers":80,"operations":65,"growth":75,"market":60,"resilience":55},"strengths":["نقطة قوة 1","نقطة قوة 2"],"weaknesses":["نقطة ضعف 1","نقطة ضعف 2"],"insights":["ملاحظة تحليلية 1","ملاحظة تحليلية 2"],"recommendations":["توصية قابلة للتنفيذ 1","توصية 2","توصية 3"],"opportunities":["فرصة من السوق المحلي 1"],"summary":"ملخص تنفيذي من 2-3 جمل يصف وضع العمل الحالي بشكل عام","chatbotContext":"ملخص داخلي مكثف لوضع هذا العمل (الأرقام، نقاط القوة والضعف، السياق) ليستخدمه مستشار AI آخر كذاكرة عند الإجابة على أسئلة صاحب العمل لاحقاً"}. كل الأرقام في scores وoverallScore من ٠ إلى ١٠٠. كل قائمة (عدا opportunities) من ٢ إلى ٤ عناصر قصيرة. حقل opportunities يربط وضع العمل تحديداً بما يطلبه السوق المحلي المذكور في الرسالة. كل النصوص بالعربية وواقعية ومخصصة لإجابات هذا العمل بالتحديد، لا نصائح عامة. حقل chatbotContext ليس للعرض المباشر للمستخدم بل سياق تقني مكثف.';

const ADVISOR_SYS = 'أنت خدمة "الإرشاد والدعم" في تطبيق نبراس. اقترح برامج/جهات حكومية حقيقية في الإمارات (صندوق خليفة، أدافسا، وزارة التغيير المناخي والبيئة، وزارة الاقتصاد). أعد فقط JSON: {"programs":[{"name":"اسم الجهة","eligible":"نعم/ربما","funding":"وصف مختصر","phone":"رقم إن تأكدت وإلا —","website":"الموقع الرسمي","note":"ملاحظة قصيرة"}]}. ٢-٣ برامج. لا تختلق أرقام هواتف؛ إن لم تتأكد ضع — واعتمد على الموقع الرسمي. بالعربية.';

const PULSE_SYS = 'أنت محلل بيانات السوق المحلي في تطبيق نبراس. حلّل الطلب وفجوات السوق بإيجاز لصاحب عمل صغير. أعد فقط JSON: {"summary":"جملتان كحد أقصى","opportunity":"فرصة عمل واحدة واضحة"}. بالعربية.';

const GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_KEY);

async function callAI(system: string, userMsg: string, webSearch = false): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction: system,
    ...(webSearch ? { tools: [{ googleSearch: {} }] } : {}),
  });
  const result = await model.generateContent(userMsg);
  return result.response.text();
}

function parseJSON<T>(text: string): T | null {
  if (!text) return null;
  let t = text
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .replace(/^[^{\[]*/, '')  // remove any text before the first { or [
    .replace(/[^}\]]*$/, '')  // remove any text after the last } or ]
    .trim();
  const fo = t.indexOf('{'), fa = t.indexOf('[');
  let s = -1, cl = '';
  if (fa !== -1 && (fo === -1 || fa < fo)) { s = fa; cl = ']'; } else if (fo !== -1) { s = fo; cl = '}'; }
  if (s === -1) return null;
  const e = t.lastIndexOf(cl);
  if (e < s) return null;
  try { return JSON.parse(t.slice(s, e + 1)); } catch { return null; }
}

/* ─── SHARED COMPONENTS ──────────────────────────────────────────────────── */

function IC({ icon, size = 22, variant = 'dark' }: { icon: string; size?: number; variant?: 'dark' | 'gold' | 'orange' }) {
  const bg = variant === 'gold' ? 'var(--n-gold)' : variant === 'orange' ? 'var(--n-orange)' : 'var(--n-dark)';
  return (
    <div style={{ width: 46, height: 46, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <IonIcon icon={icon} style={{ fontSize: size, color: '#fef1e2' }} />
    </div>
  );
}

function Stars({ n }: { n: number }) {
  const r = Math.max(1, Math.min(5, Math.round(n || 4)));
  return <span className="stars-gold">{'★'.repeat(r)}<span style={{ color: 'var(--n-border)' }}>{'★'.repeat(5 - r)}</span></span>;
}

function CategorySelect({ categories, value, onChange, addCategory }: { categories: string[]; value: string; onChange: (v: string) => void; addCategory: (c: string) => void }) {
  const { t, lang } = useLang();
  const [adding, setAdding] = useState(false);
  const [v, setV] = useState('');
  if (adding) return (
    <div style={{ display: 'flex', gap: 8, background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
      <IonItem lines="none" style={{ flex: 1 }}>
        <IonInput autoFocus value={v} placeholder={t('label_new_category')} onIonChange={e => setV(String(e.detail.value ?? ''))} />
      </IonItem>
      <IonButton fill="clear" onClick={() => { const x = v.trim(); if (x) { addCategory(x); onChange(x); } setV(''); setAdding(false); }}>{t('add')}</IonButton>
    </div>
  );
  return (
    <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
      <IonItem lines="none">
        <IonSelect value={value} onIonChange={e => { if (e.detail.value === '__new__') setAdding(true); else onChange(e.detail.value); }} interface="action-sheet">
          {categories.map(c => {
            const match = CATEGORIES.find(x => x.ar === c);
            const displayLabel = match ? label(match, lang) : c; // fallback for user-added custom categories
            return <IonSelectOption key={c} value={c}>{displayLabel}</IonSelectOption>;
          })}
          <IonSelectOption value="__new__">{t('add_new_category')}</IonSelectOption>
        </IonSelect>
      </IonItem>
    </div>
  );
}

function Checklist({ title, steps, active }: { title: string; steps: string[]; active: number }) {
  return (
    <div className="checklist-card">
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>{title}</div>
      {steps.map((s, i) => {
        const done = i < active, run = i === active;
        return (
          <div key={i} className={`check-step ${done ? 'done' : run ? 'run' : ''}`}>
            <div className="check-mk">{done ? '✓' : ''}</div>
            {s}
          </div>
        );
      })}
    </div>
  );
}

function useStepper(total: number, running: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!running) { setI(0); return; }
    setI(0);
    const id = setInterval(() => setI(p => Math.min(p + 1, total - 1)), 900);
    return () => clearInterval(id);
  }, [running, total]);
  return i;
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <button className="lang-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
      <IonIcon icon={languageOutline} style={{ fontSize: 14 }} />
      {lang === 'ar' ? 'EN' : 'عربي'}
    </button>
  );
}

function PageHeader({ title, icon, onBack, lang, setLang }: { title: string; icon?: string; onBack?: () => void; lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          {onBack ? (
            <IonButton onClick={onBack} style={{ '--color': '#fef1e2' }}>
              <IonIcon icon={lang === 'ar' ? arrowForwardOutline : arrowBackOutline} />
            </IonButton>
          ) : (
            <IonMenuButton style={{ '--color': '#fef1e2' }} />
          )}
        </IonButtons>
        <IonTitle style={{ color: '#fef1e2' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {icon && <IonIcon icon={icon} style={{ color: '#fef1e2', opacity: 0.7 }} />}
            <span style={{ fontWeight: 700 }}>{title}</span>
          </div>
        </IonTitle>
        <IonButtons slot="end">
          <div style={{ marginRight: 12 }}><LangToggle lang={lang} setLang={setLang} /></div>
        </IonButtons>
      </IonToolbar>
    </IonHeader>
  );
}

/* ─── TOAST ──────────────────────────────────────────────────────────────── */

function Toast({ msg }: { msg: string }) {
  if (!msg) return null;
  return <div className="n-toast">{msg}</div>;
}

/* ─── ONBOARDING ─────────────────────────────────────────────────────────── */

function OnboardingOverlay({ done, categories, addCategory }: { done: (p: Profile & { makeStore?: boolean }) => void; categories: string[]; addCategory: (c: string) => void }) {
  const { t, lang } = useLang();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [loc, setLoc] = useState(LOCS_AR[0]);
  const [cat, setCat] = useState(categories[0]);
  return (
    <div className="onboard-ov">
      <div className="onboard-box">
        {step === 0 ? (
          <>
            <p style={{ fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{t('welcome')}</p>
            <p style={{ fontSize: 13, color: 'var(--n-muted)', marginBottom: 16 }}>{t('welcome_subtitle')}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
              {[{ r: 'buyer', titleKey: 'role_buyer_title' as TranslationKey, descKey: 'role_buyer_desc' as TranslationKey, icon: cartOutline },
                { r: 'supplier', titleKey: 'role_supplier_title' as TranslationKey, descKey: 'role_supplier_desc' as TranslationKey, icon: storefrontOutline }].map(opt => (
                <button key={opt.r} onClick={() => setRole(opt.r)} style={{ display: 'flex', gap: 14, alignItems: 'center', border: `2px solid ${role === opt.r ? 'var(--n-green)' : 'var(--n-border)'}`, borderRadius: 18, padding: 16, background: role === opt.r ? 'var(--n-green-bg)' : '#fff', cursor: 'pointer', textAlign: 'right', width: '100%' }}>
                  <div style={{ width: 50, height: 50, borderRadius: 14, background: 'var(--n-green-bg)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <IonIcon icon={opt.icon} style={{ fontSize: 24, color: 'var(--n-green)' }} />
                  </div>
                  <div><b style={{ display: 'block', fontSize: 15, fontWeight: 700 }}>{t(opt.titleKey)}</b><span style={{ fontSize: 12, color: 'var(--n-muted)' }}>{t(opt.descKey)}</span></div>
                </button>
              ))}
            </div>
            <IonButton expand="block" color="primary" disabled={!role} onClick={() => setStep(1)}>{t('continue')}</IonButton>
            <IonButton expand="block" fill="clear" onClick={() => done({ name: 'ضيف', role: 'guest', loc: LOCS_AR[0], category: categories[0], saved: [] })}>{t('skip')}</IonButton>
          </>
        ) : (
          <>
            <button style={{ background: 'transparent', border: 'none', color: 'var(--n-green)', fontWeight: 700, fontSize: 14, marginBottom: 12, cursor: 'pointer' }} onClick={() => setStep(0)}>{t('back')}</button>
            <p style={{ fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{role === 'supplier' ? t('onboard_step2_supplier') : t('onboard_step2_buyer')}</p>
            <p style={{ fontSize: 13, color: 'var(--n-muted)', marginBottom: 16 }}>{role === 'supplier' ? t('onboard_step2_supplier_sub') : t('onboard_step2_buyer_sub')}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
                <IonItem lines="none"><IonInput label={role === 'supplier' ? t('label_store_name') : t('label_name_or_business')} labelPlacement="stacked" value={name} placeholder={role === 'supplier' ? t('ph_store_name') : t('ph_buyer_name')} onIonChange={e => setName(String(e.detail.value ?? ''))} /></IonItem>
              </div>
              <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
                <IonItem lines="none">
                  <IonSelect label={t('label_region')} labelPlacement="stacked" value={loc} onIonChange={e => setLoc(e.detail.value)} interface="action-sheet">
                    {LOCATIONS.map(c => (
                      <IonSelectOption key={c.id} value={c.ar}>{label(c, lang)}</IonSelectOption>
                    ))}
                  </IonSelect>
                </IonItem>
              </div>
              <CategorySelect categories={categories} value={cat} onChange={setCat} addCategory={addCategory} />
            </div>
            <div style={{ height: 16 }} />
            <IonButton expand="block" color="primary" disabled={!name.trim()} onClick={() => done({ name: name.trim(), role: role!, loc, category: cat, saved: [], makeStore: role === 'supplier' })}>
              {role === 'supplier' ? t('create_account_store') : t('create_account')}
            </IonButton>
          </>
        )}
      </div>
    </div>
  );
}

/* ─── SALES TRACKER ──────────────────────────────────────────────────────── */

function AddSaleModal({ isOpen, onClose, onSave }: { isOpen: boolean; onClose: () => void; onSave: (e: Omit<SaleEntry, 'id' | 'date'>) => void }) {
  const { t } = useLang();
  const [revenue, setRevenue] = useState('');
  const [cost, setCost] = useState('');
  const [note, setNote] = useState('');
  const submit = () => {
    const rev = parseFloat(revenue) || 0, c = parseFloat(cost) || 0;
    if (rev <= 0 && c <= 0) return;
    onSave({ revenue: rev, cost: c, note: note.trim() });
    setRevenue(''); setCost(''); setNote(''); onClose();
  };
  return (
    <IonModal isOpen={isOpen} onWillDismiss={onClose} initialBreakpoint={0.6} breakpoints={[0, 0.6]}>
      <IonHeader><IonToolbar>
        <IonButtons slot="start"><IonButton onClick={onClose}>{t('cancel')}</IonButton></IonButtons>
        <IonTitle>{t('page_log_sale')}</IonTitle>
        <IonButtons slot="end"><IonButton strong color="primary" onClick={submit}>{t('save')}</IonButton></IonButtons>
      </IonToolbar></IonHeader>
      <IonContent className="ion-padding page-bg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[{ label: t('label_total_revenue'), val: revenue, set: setRevenue },
            { label: t('label_total_cost'), val: cost, set: setCost }].map((f, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
              <IonItem lines="none"><IonInput label={f.label} labelPlacement="stacked" type="number" value={f.val} onIonChange={e => f.set(String(e.detail.value))} /></IonItem>
            </div>
          ))}
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none"><IonInput label={t('label_note')} labelPlacement="stacked" value={note} onIonChange={e => setNote(String(e.detail.value ?? ''))} /></IonItem>
          </div>
        </div>
      </IonContent>
    </IonModal>
  );
}

function SalesTracker() {
  const { t } = useLang();
  const [entries, setEntries] = useState<SaleEntry[]>([]);
  const [showModal, setShowModal] = useState(false);
  useEffect(() => { setEntries(lsGet('nabras_sales', [])); }, []);
  const addEntry = (e: Omit<SaleEntry, 'id' | 'date'>) => {
    const next = [...entries, { ...e, id: Date.now(), date: todayISO() }];
    setEntries(next); lsSet('nabras_sales', next);
  };
  const chartData = aggregateByDay(entries, 7);
  const weekRevenue = chartData.reduce((s, d) => s + d.revenue, 0);
  const weekCost = chartData.reduce((s, d) => s + d.cost, 0);
  const weekProfit = weekRevenue - weekCost;
  const margin = weekRevenue > 0 ? Math.round((weekProfit / weekRevenue) * 100) : 0;
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p className="section-title" style={{ margin: 0 }}>{t('section_weekly_sales')}</p>
        <IonButton size="small" fill="clear" color="primary" onClick={() => setShowModal(true)}>
          <IonIcon icon={addOutline} slot="start" />{t('log_sale')}
        </IonButton>
      </div>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--n-border)', padding: '12px 8px 4px', marginBottom: 12 }}>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dde8e4" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b7b74' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#6b7b74' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #dde8e4', fontSize: 12 }}
              formatter={(value, name) => [`${value} AED`, name === 'revenue' ? t('sales_revenue_chart') : t('sales_cost_chart')]} />
            <Bar dataKey="revenue" fill="#25715d" radius={[4, 4, 0, 0]} maxBarSize={18} />
            <Bar dataKey="cost" fill="#c0392b" radius={[4, 4, 0, 0]} maxBarSize={18} opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <IonGrid style={{ padding: 0 }}>
        <IonRow>
          {[{ val: weekRevenue.toFixed(0), color: 'var(--n-green)', label: t('stat_revenue') },
            { val: weekCost.toFixed(0), color: 'var(--n-red)', label: t('stat_cost') },
            { val: `${margin}%`, color: 'var(--n-dark)', label: t('stat_profit_margin') }].map((s, i) => (
            <IonCol key={i} size="4" style={{ padding: '0 4px' }}>
              <div className="stat-card">
                <div className="stat-value" style={{ color: s.color }}>{s.val}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </IonCol>
          ))}
        </IonRow>
      </IonGrid>
      <AddSaleModal isOpen={showModal} onClose={() => setShowModal(false)} onSave={addEntry} />
    </div>
  );
}

/* ─── HOME TAB ───────────────────────────────────────────────────────────── */

function HomeTab({ setActiveTab, profile, stores, groupbuys, posts, health, lang, setLang }:
  { setActiveTab: (t: string) => void; profile: Profile; stores: Store[]; groupbuys: GroupBuy[]; posts: Post[]; health: number | null; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const needs = posts.filter(p => p.type === 'need').length;
  return (
    <IonPage>
      <PageHeader title={t('app_tagline')} icon={sparklesOutline} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        {/* Hero */}
        <div className="hero-card" style={{ marginBottom: 16 }}>
          <p style={{ fontSize: 20, fontWeight: 800, margin: '0 0 6px', color: '#fff', position: 'relative', zIndex: 1 }}>
            {t('hello_user')} {profile.name}
          </p>
          <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.88)', margin: '0 0 14px', position: 'relative', zIndex: 1 }}>
            {t('hero_subtitle')}
          </p>
          <IonButton size="small" style={{ '--background': 'var(--n-orange)', position: 'relative', zIndex: 1 }} onClick={() => setActiveTab('market')}>
            <IonIcon icon={storefrontOutline} slot="start" />{t('open_market')}
          </IonButton>
        </div>

        {/* Stats row */}
        <IonGrid style={{ padding: 0, marginBottom: 16 }}>
          <IonRow>
            {[{ val: health !== null ? String(health) : '—', label: t('stat_health'), color: 'var(--n-green)' },
              { val: String(stores.length), label: t('stat_stores'), color: 'var(--n-dark)' },
              { val: String(groupbuys.length), label: t('stat_group_buys'), color: 'var(--n-gold)' },
              { val: String(needs), label: t('stat_local_needs'), color: 'var(--n-orange)' }].map((s, i) => (
              <IonCol key={i} size="3" style={{ padding: '0 3px' }}>
                <div className="stat-card">
                  <div className="stat-value" style={{ color: s.color, fontSize: 18 }}>{s.val}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        {/* Sales tracker */}
        <SalesTracker />

        {/* Services */}
        <p className="section-title">{t('section_services')}</p>
        <IonGrid style={{ padding: 0, marginBottom: 20 }}>
          <IonRow>
            {[
              { icon: searchOutline,       titleKey: 'svc_find_supplier' as TranslationKey,   descKey: 'svc_find_supplier_desc' as TranslationKey,   tab: 'nabras', v: 'dark' as const },
              { icon: pricetagOutline,     titleKey: 'svc_market_prices' as TranslationKey,   descKey: 'svc_market_prices_desc' as TranslationKey,   tab: 'market', v: 'orange' as const },
              { icon: peopleCircleOutline, titleKey: 'svc_group_buy' as TranslationKey,       descKey: 'svc_group_buy_desc' as TranslationKey,       tab: 'market', v: 'gold' as const },
              { icon: trendingUpOutline,   titleKey: 'svc_market_pulse' as TranslationKey,    descKey: 'svc_market_pulse_desc' as TranslationKey,    tab: 'market', v: 'dark' as const },
              { icon: analyticsOutline,    titleKey: 'svc_business_health' as TranslationKey, descKey: 'svc_business_health_desc' as TranslationKey, tab: 'nabras', v: 'dark' as const },
              { icon: bulbOutline,         titleKey: 'svc_advisor' as TranslationKey,         descKey: 'svc_advisor_desc' as TranslationKey,         tab: 'nabras', v: 'gold' as const },
            ].map(svc => (
              <IonCol key={svc.titleKey} size="6" style={{ padding: '0 4px 8px' }}>
                <button className="svc-card" onClick={() => setActiveTab(svc.tab)}>
                  <IC icon={svc.icon} variant={svc.v} />
                  <span className="svc-title">{t(svc.titleKey)}</span>
                  <span className="svc-desc">{t(svc.descKey)}</span>
                </button>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        {/* Recent Activity */}
        <p className="section-title">{t('section_recent_activity')}</p>
        <div style={{ background: '#fff', borderRadius: 16, padding: '4px 16px', border: '1px solid var(--n-border)' }}>
          {[
            { icon: checkmarkCircle, text: `${stores.length} ${t('activity_stores')}`, color: 'var(--n-green)' },
            { icon: checkmarkCircle, text: `${groupbuys.length} ${t('activity_group_buys')}`, color: 'var(--n-green)' },
            { icon: chatbubbleOutline, text: `${needs} ${t('activity_local_needs')}`, color: '#a0522d' },
          ].map((a, i) => (
            <div key={i} className="activity-item">
              <IonIcon icon={a.icon} style={{ fontSize: 20, color: a.color, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: 'var(--n-dark)' }}>{a.text}</span>
            </div>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
}

/* ─── STORE SHEET (modal) ────────────────────────────────────────────────── */

function StoreSheet({ store, close, saved, toggleSave, addOrder, toast, lang }: { store: Store; close: () => void; saved: boolean; toggleSave: (id: string) => void; addOrder: (o: Order) => void; toast: (m: string) => void; lang: Lang }) {
  const { t } = useLang();
  const [added, setAdded] = useState<Record<string, boolean>>({});
  function order(p: { n: string; p: number; u: string }) {
    addOrder({ store: store.name, product: p.n, price: p.p, unit: p.u, t: Date.now() });
    setAdded(a => ({ ...a, [p.n]: true }));
    toast(t('added_to_orders'));
  }
  return (
    <IonModal isOpen onWillDismiss={close} initialBreakpoint={0.85} breakpoints={[0, 0.85]}>
      <IonHeader><IonToolbar>
        <IonTitle>{store.name}</IonTitle>
        <IonButtons slot="end"><IonButton onClick={close}><IonIcon icon={closeOutline} /></IonButton></IonButtons>
      </IonToolbar></IonHeader>
      <IonContent className="ion-padding page-bg">
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 }}>
          <div className="store-logo" style={{ background: colorFor(store.name), width: 64, height: 64, fontSize: 26, borderRadius: 18 }}>{store.name[0]}</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: 18, margin: '0 0 4px' }}>{store.name}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px', fontSize: 12.5, color: 'var(--n-muted)' }}>
              <span><Stars n={store.rating} /></span>
              <span><IonIcon icon={locationOutline} style={{ fontSize: 12 }} /> {locLabel(store.loc, lang)}</span>
              <span><span className={`open-dot ${store.open ? '' : 'closed'}`} />{store.open ? t('store_open') : t('store_closed')}</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 12 }}>
          <span className="store-badge">{catLabel(store.cat, lang)}</span>
          <span className="store-badge orange">{store.fee === 0 ? t('store_free_delivery') : `${store.fee} ${t('store_delivery_fee')}`}</span>
          <span className="store-badge">{store.eta}</span>
        </div>
        <p style={{ fontSize: 14.5, lineHeight: 1.7, margin: '0 0 16px' }}>{store.desc}</p>
        {store.products?.length > 0 && <>
          <p style={{ fontWeight: 700, fontSize: 15, margin: '0 0 8px' }}>{t('section_products_prices')}</p>
          {store.products.map((p, i) => (
            <div className="prod-row" key={i}>
              <div><b style={{ fontSize: 14.5 }}>{p.n}</b><span style={{ fontSize: 12, color: 'var(--n-muted)' }}> · {p.u}</span></div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span className="prod-price">{p.p} {t('currency')}</span>
                <IonButton size="small" fill={added[p.n] ? 'solid' : 'outline'} color="primary" disabled={added[p.n]} onClick={() => order(p)}>
                  {added[p.n] ? <IonIcon icon={checkmarkOutline} /> : t('order')}
                </IonButton>
              </div>
            </div>
          ))}
        </>}
        {store.phone && (
          <div style={{ marginTop: 14 }}>
            <IonButton expand="block" fill="outline" color="primary">
              <IonIcon icon={callOutline} slot="start" />{store.phone}
            </IonButton>
          </div>
        )}
        <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
          <IonButton expand="block" color="primary" style={{ flex: 2 }}>
            <IonIcon icon={callOutline} slot="start" />{t('contact_store')}
          </IonButton>
          <IonButton expand="block" fill="outline" color="primary" style={{ flex: 1 }} onClick={() => toggleSave(store.id)}>
            <IonIcon icon={saved ? heartSharp : heartOutline} slot="icon-only" />
          </IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
}

/* ─── REGISTER STORE ─────────────────────────────────────────────────────── */

function RegisterStore({ categories, addCategory, profile, registerStore, onBack }: { categories: string[]; addCategory: (c: string) => void; profile: Profile; registerStore: (s: Store) => void; onBack: () => void }) {
  const { lang, t } = useLang();
  const [name, setName] = useState(profile.role === 'supplier' ? profile.name : '');
  const [cat, setCat] = useState(profile.category || categories[0]);
  const [loc, setLoc] = useState(profile.loc || LOCS_AR[0]);
  const [fee, setFee] = useState('80');
  const [eta, setEta] = useState('غداً');
  const [phone, setPhone] = useState('');
  const [desc, setDesc] = useState('');
  const [products, setProducts] = useState<{ n: string; p: number; u: string }[]>([]);
  const [pn, setPn] = useState('');
  const [pp, setPp] = useState('');
  const [pu, setPu] = useState('');
  const addProduct = () => { if (!pn.trim() || !pp) return; setProducts([...products, { n: pn.trim(), p: Number(pp), u: pu.trim() || 'حبة' }]); setPn(''); setPp(''); setPu(''); };
  const submit = () => {
    if (!name.trim()) return;
    registerStore({ id: 'st' + Date.now(), name: name.trim(), cat, loc, rating: 5, fee: Number(fee) || 0, eta: eta.trim() || 'حسب الطلب', open: true, desc: desc.trim() || 'متجر جديد على نبراس.', phone: phone.trim(), products, owner: true });
    onBack();
  };
  return (
    <IonPage>
      <IonHeader><IonToolbar>
        <IonButtons slot="start"><IonButton onClick={onBack} style={{ '--color': '#fef1e2' }}><IonIcon icon={lang === 'ar' ? arrowForwardOutline : arrowBackOutline} /></IonButton></IonButtons>
        <IonTitle style={{ color: '#fef1e2' }}>{t('page_register_store')}</IonTitle>
      </IonToolbar></IonHeader>
      <IonContent className="ion-padding page-bg">
        <p style={{ fontSize: 13.5, color: 'var(--n-muted)', marginBottom: 16 }}>{t('register_store_subtitle')}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[{ label: t('label_store_name'), val: name, set: setName, ph: t('ph_store_name') },
            { label: t('label_phone'), val: phone, set: setPhone, ph: t('ph_phone') }].map((f, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
              <IonItem lines="none"><IonInput label={f.label} labelPlacement="stacked" value={f.val} placeholder={f.ph} onIonChange={e => f.set(String(e.detail.value ?? ''))} /></IonItem>
            </div>
          ))}
          <CategorySelect categories={categories} value={cat} onChange={setCat} addCategory={addCategory} />
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonSelect label={t('label_region')} labelPlacement="stacked" value={loc} onIonChange={e => setLoc(e.detail.value)} interface="action-sheet">
                {LOCATIONS.map(c => (
                  <IonSelectOption key={c.id} value={c.ar}>{label(c, lang)}</IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ flex: 1, background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
              <IonItem lines="none"><IonInput label={t('label_delivery_fee')} labelPlacement="stacked" type="number" value={fee} onIonChange={e => setFee(String(e.detail.value))} /></IonItem>
            </div>
            <div style={{ flex: 1, background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
              <IonItem lines="none"><IonInput label={t('label_delivery_time')} labelPlacement="stacked" value={eta} onIonChange={e => setEta(String(e.detail.value ?? ''))} /></IonItem>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none"><IonTextarea label={t('label_store_desc')} labelPlacement="stacked" rows={2} value={desc} onIonChange={e => setDesc(e.detail.value ?? '')} placeholder={t('label_store_desc_ph')} /></IonItem>
          </div>
        </div>

        <p className="section-title">{t('section_store_products')}</p>
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
          {products.map((p, i) => (
            <div className="prod-row" key={i}>
              <div><b style={{ fontSize: 14 }}>{p.n}</b><span style={{ fontSize: 12, color: 'var(--n-muted)' }}> · {p.u}</span></div>
              <span className="prod-price">{p.p} {t('currency')}</span>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            <IonInput placeholder={t('ph_product_name')} value={pn} onIonChange={e => setPn(String(e.detail.value ?? ''))} style={{ flex: 2, background: 'var(--n-bg)', borderRadius: 10, padding: '8px 12px' }} />
            <IonInput type="number" placeholder={t('ph_price')} value={pp} onIonChange={e => setPp(String(e.detail.value ?? ''))} style={{ flex: 1, background: 'var(--n-bg)', borderRadius: 10, padding: '8px 12px' }} />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <IonInput placeholder={t('label_unit')} value={pu} onIonChange={e => setPu(String(e.detail.value ?? ''))} style={{ flex: 2, background: 'var(--n-bg)', borderRadius: 10, padding: '8px 12px' }} />
            <IonButton size="small" fill="outline" color="primary" onClick={addProduct}>{t('add_product')}</IonButton>
          </div>
        </div>
        <IonButton expand="block" color="primary" disabled={!name.trim()} onClick={submit}>{t('publish_store')}</IonButton>
      </IonContent>
    </IonPage>
  );
}

/* ─── MARKET TAB ─────────────────────────────────────────────────────────── */

type MarketView = 'main' | 'register' | 'prices' | 'groupbuy' | 'pulse';

function StoresView({ stores, categories, profile, toggleSave, openStore, goRegister, lang }:
  { stores: Store[]; categories: string[]; profile: Profile; toggleSave: (id: string) => void; openStore: (s: Store) => void; goRegister: () => void; lang: Lang }) {
  const { t } = useLang();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(t('all'));
  const allLabel = t('all');
  const shown = stores.filter(s => cat === allLabel || s.cat === cat).filter(s => !q || s.name.includes(q) || s.cat.includes(q) || s.loc.includes(q) || (s.products || []).some(p => p.n.includes(q)));
  const usedCats = [allLabel, ...categories.filter(c => stores.some(s => s.cat === c))];
  return (
    <div>
      <IonSearchbar placeholder={t('search_placeholder')} value={q} onIonInput={e => setQ(String(e.detail.value ?? ''))} style={{ '--background': '#fff', '--border-radius': '12px', marginBottom: 8, padding: 0 }} />
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8, marginBottom: 12, flexWrap: 'nowrap', WebkitOverflowScrolling: 'touch' }}>
        {usedCats.map(c => (
          <IonChip key={c} className={cat === c ? 'chip-sel' : ''} onClick={() => setCat(c)} style={{ flexShrink: 0, fontSize: 12 }}>
            {c === allLabel ? c : catLabel(c, lang)}
          </IonChip>
        ))}
      </div>
      {profile.role !== 'supplier' && (
        <div style={{ background: 'var(--n-green-bg)', border: '1px solid var(--n-border)', borderRadius: 16, padding: 16, marginBottom: 12 }}>
          <p style={{ fontWeight: 700, marginBottom: 4, fontSize: 15 }}>{t('promo_have_store')}</p>
          <p style={{ fontSize: 13, color: 'var(--n-muted)', marginBottom: 10 }}>{t('promo_have_store_desc')}</p>
          <IonButton size="small" color="primary" onClick={goRegister}>
            <IonIcon icon={addOutline} slot="start" />{t('register_store')}
          </IonButton>
        </div>
      )}
      {shown.length === 0 && <p style={{ color: 'var(--n-muted)', fontSize: 14, textAlign: 'center', padding: '30px 0' }}>{t('no_matching_stores')}</p>}
      {shown.map(s => (
        <div className="store-card" key={s.id}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 10 }}>
            <div className="store-logo" style={{ background: colorFor(s.name) }}>{s.name[0]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
                <span style={{ fontWeight: 700, fontSize: 16 }}>{s.name}</span>
                {s.owner && <span style={{ background: 'var(--n-orange-bg)', color: '#b05e1c', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999 }}>{t('your_store_badge')}</span>}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px', color: 'var(--n-muted)', fontSize: 12.5, marginBottom: 8 }}>
                <Stars n={s.rating} />
                <span><IonIcon icon={locationOutline} style={{ fontSize: 12 }} /> {locLabel(s.loc, lang)}</span>
                <span><span className={`open-dot ${s.open ? '' : 'closed'}`} />{s.open ? t('store_open') : t('store_closed')}</span>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="store-badge">{catLabel(s.cat, lang)}</span>
                <span className="store-badge orange">{s.fee === 0 ? t('store_free_delivery') : `${s.fee} ${t('currency')}`}</span>
                <span className="store-badge">{s.eta}</span>
              </div>
            </div>
            <button style={{ background: 'transparent', border: 'none', fontSize: 20, color: 'var(--n-gold)', cursor: 'pointer' }} onClick={() => toggleSave(s.id)}>
              {profile.saved?.includes(s.id) ? '♥' : '♡'}
            </button>
          </div>
          {s.products?.length > 0 && <p style={{ fontSize: 12.5, color: 'var(--n-muted)', margin: '0 0 8px' }}>{s.products.length} {t('stores_count')} {Math.min(...s.products.map(p => p.p))} {t('currency')}</p>}
          <IonButton expand="block" fill="outline" color="primary" onClick={() => openStore(s)}>{t('view_store')}</IonButton>
        </div>
      ))}
    </div>
  );
}

function PricesView({ stores, categories, lang }: { stores: Store[]; categories: string[]; lang: Lang }) {
  const { t } = useLang();
  const cats = categories.filter(c => stores.some(s => s.cat === c && s.products?.length));
  const [cat, setCat] = useState(cats[0] || categories[0]);
  const rows = useMemo(() => {
    const list: { n: string; p: number; u: string; store: string; loc: string }[] = [];
    stores.filter(s => s.cat === cat).forEach(s => (s.products || []).forEach(p => list.push({ ...p, store: s.name, loc: s.loc })));
    return list.sort((a, b) => a.p - b.p);
  }, [stores, cat]);
  const avg = rows.length ? Math.round(rows.reduce((a, r) => a + r.p, 0) / rows.length * 10) / 10 : 0;
  const min = rows.length ? rows[0].p : 0;
  return (
    <div>
      <p style={{ fontSize: 13.5, color: 'var(--n-muted)', marginBottom: 14 }}>{t('prices_subtitle')}</p>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8, marginBottom: 12, flexWrap: 'nowrap', WebkitOverflowScrolling: 'touch' }}>
        {cats.map(c => <IonChip key={c} className={cat === c ? 'chip-sel' : ''} onClick={() => setCat(c)} style={{ flexShrink: 0, fontSize: 12 }}>{catLabel(c, lang)}</IonChip>)}
      </div>
      {rows.length > 0 ? (<>
        <IonGrid style={{ padding: 0, marginBottom: 12 }}>
          <IonRow>
            <IonCol style={{ padding: '0 4px' }}>
              <div className="stat-card"><div className="stat-value" style={{ color: 'var(--n-green)' }}>{min}</div><div className="stat-label">{t('cheapest_price')}</div></div>
            </IonCol>
            <IonCol style={{ padding: '0 4px' }}>
              <div className="stat-card"><div className="stat-value">{avg}</div><div className="stat-label">{t('market_average')}</div></div>
            </IonCol>
          </IonRow>
        </IonGrid>
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--n-border)', padding: 16 }}>
          {rows.map((r, i) => (
            <div className="prod-row" key={i}>
              <div>
                <b style={{ fontSize: 14.5 }}>{r.n}</b>
                {i === 0 && <span className="cheap-tag">{t('cheapest_tag')}</span>}
                <div style={{ fontSize: 12, color: 'var(--n-muted)' }}>{r.store} · {locLabel(r.loc, lang)}</div>
              </div>
              <span className="prod-price">{r.p} <span style={{ fontSize: 11, color: 'var(--n-muted)' }}>/ {r.u}</span></span>
            </div>
          ))}
        </div>
      </>) : <p style={{ color: 'var(--n-muted)', fontSize: 14, textAlign: 'center', padding: '30px 0' }}>{t('no_products_category')}</p>}
    </div>
  );
}

function GroupBuyView({ groupbuys, joinGroup, createGroup, profile, categories, addCategory, toast, lang }: { groupbuys: GroupBuy[]; joinGroup: (id: string) => void; createGroup: (g: GroupBuy) => void; profile: Profile; categories: string[]; addCategory: (c: string) => void; toast: (m: string) => void; lang: Lang }) {
  const { t } = useLang();
  const [showCreate, setShowCreate] = useState(false);
  const me = profile?.name || 'أنت';
  return (
    <div>
      <p style={{ fontSize: 13.5, color: 'var(--n-muted)', marginBottom: 16 }}>{t('gb_subtitle')}</p>
      {groupbuys.map(g => {
        const joined = g.members.length, pct = Math.min(100, Math.round(joined / g.target * 100));
        const full = joined >= g.target, mine = g.members.includes(me);
        return (
          <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }} key={g.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{g.item}</span>
              <span className="badge-cat">{catLabel(g.cat, lang)}</span>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--n-muted)', margin: '0 0 10px' }}><IonIcon icon={locationOutline} style={{ fontSize: 12 }} /> {locLabel(g.loc, lang)} · {g.note}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontWeight: 600, fontSize: 13 }}>{joined} {t('gb_from')} {g.target} {t('gb_joined_count')}</span>
              <span style={{ fontWeight: 700, fontSize: 13, color: full ? 'var(--n-green)' : 'var(--n-orange)' }}>{full ? t('gb_complete') : `${g.target - joined} ${t('gb_missing')}`}</span>
            </div>
            <div className="gb-bar-track" style={{ marginBottom: 12 }}>
              <div className="gb-bar-fill" style={{ '--w': `${pct}%` } as React.CSSProperties} />
            </div>
            {full
              ? <div style={{ background: 'var(--n-green-bg)', color: 'var(--n-green)', fontWeight: 700, fontSize: 13, padding: 10, borderRadius: 12, textAlign: 'center' }}>{t('gb_complete_msg')}</div>
              : mine ? <IonButton expand="block" fill="outline" color="medium" disabled>{t('joined')}</IonButton>
              : <IonButton expand="block" color="primary" onClick={() => { joinGroup(g.id); toast(t('toast_joined_group')); }}>{t('join')}</IonButton>}
          </div>
        );
      })}
      <IonButton expand="block" fill="outline" color="primary" onClick={() => setShowCreate(true)}>
        <IonIcon icon={addOutline} slot="start" />{t('start_group_buy')}
      </IonButton>
      {showCreate && <CreateGroupModal close={() => setShowCreate(false)} create={createGroup} me={me} categories={categories} addCategory={addCategory} />}
    </div>
  );
}

function CreateGroupModal({ close, create, me, categories, addCategory }: { close: () => void; create: (g: GroupBuy) => void; me: string; categories: string[]; addCategory: (c: string) => void }) {
  const { t, lang } = useLang();
  const [item, setItem] = useState('');
  const [cat, setCat] = useState(categories[0]);
  const [loc, setLoc] = useState(LOCS_AR[0]);
  const [target, setTarget] = useState('5');
  const [note, setNote] = useState('');
  const submit = () => {
    if (!item.trim()) return;
    create({ id: 'g' + Date.now(), item: item.trim(), cat, loc, target: Number(target) || 3, note: note.trim() || 'طلب جماعي جديد.', members: [me], t: Date.now() });
    close();
  };
  return (
    <IonModal isOpen onWillDismiss={close} initialBreakpoint={0.85} breakpoints={[0, 0.85]}>
      <IonHeader><IonToolbar>
        <IonButtons slot="start"><IonButton onClick={close}>{t('cancel')}</IonButton></IonButtons>
        <IonTitle>{t('page_new_group_buy')}</IonTitle>
        <IonButtons slot="end"><IonButton strong color="primary" onClick={submit}>{t('create')}</IonButton></IonButtons>
      </IonToolbar></IonHeader>
      <IonContent className="ion-padding page-bg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none"><IonInput label={t('label_required_product')} labelPlacement="stacked" value={item} placeholder={t('ph_required_product')} onIonChange={e => setItem(String(e.detail.value ?? ''))} /></IonItem>
          </div>
          <CategorySelect categories={categories} value={cat} onChange={setCat} addCategory={addCategory} />
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonSelect label={t('label_region')} labelPlacement="stacked" value={loc} onIonChange={e => setLoc(e.detail.value)} interface="action-sheet">
                {LOCATIONS.map(c => (
                  <IonSelectOption key={c.id} value={c.ar}>{label(c, lang)}</IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none"><IonInput label={t('label_target_members')} labelPlacement="stacked" type="number" value={target} onIonChange={e => setTarget(String(e.detail.value))} /></IonItem>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none"><IonTextarea label={t('label_note_modal')} labelPlacement="stacked" rows={2} value={note} onIonChange={e => setNote(e.detail.value ?? '')} placeholder={t('ph_note')} /></IonItem>
          </div>
        </div>
      </IonContent>
    </IonModal>
  );
}

function PulseView({ posts, searches, stores }: { posts: Post[]; searches: { item: string; loc: string; t: number }[]; stores: Store[] }) {
  const { t, lang } = useLang();
  const [loc, setLoc] = useState(t('all'));
  const [insight, setInsight] = useState<{ summary: string; opportunity: string } | null>(null);
  const [loadingI, setLoadingI] = useState(false);
  const allLabel = t('all');
  const inLoc = (x: string) => loc === allLabel || x === loc;
  const demand = useMemo(() => {
    const m: Record<string, number> = {};
    posts.filter(p => p.type === 'need' && inLoc(p.loc)).forEach(p => m[p.cat] = (m[p.cat] || 0) + 1);
    searches.filter(s => inLoc(s.loc)).forEach(s => m[s.item] = (m[s.item] || 0) + 1);
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  }, [posts, searches, loc]);
  const maxD = demand.length ? demand[0][1] : 1;
  const total = demand.reduce((a, [, n]) => a + n, 0);
  const gaps = useMemo(() => demand.map(([c, n]) => ({ c, n, supply: stores.filter(s => s.cat === c && inLoc(s.loc)).length })).filter(g => g.n >= g.supply + 1).slice(0, 5), [demand, stores, loc]);
  const getInsight = async () => {
    setLoadingI(true); setInsight(null);
    try {
      const sum = demand.map(([c, n]) => `${c}: ${n}`).join('، ');
      const gapTxt = gaps.map(g => `${g.c} (طلب ${g.n}، متاجر ${g.supply})`).join('، ');
      const res = parseJSON<{ summary: string; opportunity: string }>(await callAI(PULSE_SYS, `المنطقة: ${loc}. الطلب: ${sum}. فجوات: ${gapTxt || 'لا يوجد'}.`));
      setInsight(res || { summary: 'تعذّر توليد التحليل الآن.', opportunity: '' });
    } catch { setInsight({ summary: 'تعذّر الاتصال. الأرقام أدناه دقيقة ومحدّثة.', opportunity: '' }); }
    finally { setLoadingI(false); }
  };
  return (
    <div>
      <p style={{ fontSize: 13.5, color: 'var(--n-muted)', marginBottom: 14 }}>{t('pulse_subtitle')}</p>
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden', marginBottom: 14 }}>
        <IonItem lines="none">
          <IonSelect label={t('label_region')} labelPlacement="stacked" value={loc} onIonChange={e => setLoc(e.detail.value)} interface="action-sheet">
            <IonSelectOption value={allLabel}>{allLabel}</IonSelectOption>
            {LOCATIONS.map(c => (
            <IonSelectOption key={c.id} value={c.ar}>{label(c, lang)}</IonSelectOption>
          ))}
          </IonSelect>
        </IonItem>
      </div>
      <div className="insight-box">
        <div className="insight-title">{t('pulse_insight_title')}</div>
        {insight ? (
          <>
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>{insight.summary}</p>
            {insight.opportunity && <div className="opp-box">{t('pulse_opportunity')} {insight.opportunity}</div>}
          </>
        ) : (
          <>
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>{t('pulse_this_month')} {loc}: {total} {t('pulse_signals')} {demand.length} {t('pulse_categories')}</p>
            <IonButton size="small" style={{ '--background': 'var(--n-gold)', '--color': '#3a2c08', marginTop: 10 }} onClick={getInsight} disabled={loadingI}>
              {loadingI ? <><IonSpinner name="crescent" style={{ '--color': '#3a2c08', marginLeft: 6 }} />{t('analyzing')}</> : t('analyze_ai')}
            </IonButton>
          </>
        )}
      </div>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
        <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>{t('pulse_top_demand')}</p>
        {demand.length ? demand.map(([c, n]) => (
          <div key={c} style={{ marginBottom: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{c}</span>
              <span style={{ fontWeight: 800, fontSize: 14, color: 'var(--n-orange)' }}>{n} {t('pulse_demand_label')}</span>
            </div>
            <div className="demand-bar-track"><div className="demand-bar-fill" style={{ '--w': `${Math.round(n / maxD * 100)}%` } as React.CSSProperties} /></div>
          </div>
        )) : <p style={{ color: 'var(--n-muted)', fontSize: 14 }}>{t('pulse_no_signals')}</p>}
      </div>
      {gaps.length > 0 && (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
          <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{t('pulse_market_gaps')}</p>
          <p style={{ fontSize: 13, color: 'var(--n-muted)', marginBottom: 8 }}>{t('pulse_gaps_subtitle')}</p>
          {gaps.map(g => (
            <div className="gap-row" key={g.c}>
              <span style={{ fontWeight: 700 }}>{g.c}</span>
              <span className="gap-val">{t('pulse_demand_label')} {g.n} · {t('pulse_stores_label')} {g.supply}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MarketTab({ stores, groupbuys, posts, categories, profile, orders, searches, toggleSave, addOrder, addCategory, persistStores, persistGB, toast, lang, setLang }:
  { stores: Store[]; groupbuys: GroupBuy[]; posts: Post[]; categories: string[]; profile: Profile; orders: Order[]; searches: { item: string; loc: string; t: number }[]; toggleSave: (id: string) => void; addOrder: (o: Order) => void; addCategory: (c: string) => void; persistStores: (s: Store[]) => void; persistGB: (g: GroupBuy[]) => void; toast: (m: string) => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const [view, setView] = useState<MarketView>('main');
  const [subTab, setSubTab] = useState<'stores' | 'prices' | 'groupbuy' | 'pulse'>('stores');
  const [activeStore, setActiveStore] = useState<Store | null>(null);

  const registerStore = (s: Store) => {
    persistStores([{ ...s, owner: true }, ...stores.map(x => ({ ...x, owner: false }))]);
    toast(t('toast_store_published'));
    setView('main');
  };
  const joinGroup = (id: string) => {
    const me = profile.name;
    persistGB(groupbuys.map(g => g.id === id && !g.members.includes(me) ? { ...g, members: [...g.members, me] } : g));
  };
  const createGroup = (g: GroupBuy) => { persistGB([g, ...groupbuys]); toast(t('toast_group_created')); };

  if (view === 'register') return <RegisterStore categories={categories} addCategory={addCategory} profile={profile} registerStore={registerStore} onBack={() => setView('main')} />;

  const SUB_TABS = [
    { k: 'stores' as const, labelKey: 'sub_stores' as TranslationKey, icon: storefrontOutline },
    { k: 'prices' as const, labelKey: 'sub_prices' as TranslationKey, icon: pricetagOutline },
    { k: 'groupbuy' as const, labelKey: 'sub_group' as TranslationKey, icon: peopleCircleOutline },
    { k: 'pulse' as const, labelKey: 'sub_pulse' as TranslationKey, icon: trendingUpOutline },
  ];

  return (
    <IonPage>
      <PageHeader title={t('page_market')} icon={storefrontOutline} lang={lang} setLang={setLang} />
      <IonContent className="page-bg">
        {/* Sub-tab bar */}
        <div style={{ display: 'flex', gap: 4, padding: '10px 16px 4px', background: 'var(--n-bg)', borderBottom: '1px solid var(--n-border)', position: 'sticky', top: 0, zIndex: 10 }}>
          {SUB_TABS.map(tab => (
            <button key={tab.k} onClick={() => setSubTab(tab.k)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '8px 4px', borderRadius: 12, border: 'none', cursor: 'pointer', background: subTab === tab.k ? 'var(--n-dark)' : 'transparent', transition: 'background 0.15s' }}>
              <IonIcon icon={tab.icon} style={{ fontSize: 18, color: subTab === tab.k ? '#fef1e2' : 'var(--n-muted)' }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: subTab === tab.k ? '#fef1e2' : 'var(--n-muted)' }}>{t(tab.labelKey)}</span>
            </button>
          ))}
        </div>
        <div style={{ padding: '16px 16px 80px' }}>
          {subTab === 'stores' && <StoresView stores={stores} categories={categories} profile={profile} toggleSave={toggleSave} openStore={setActiveStore} goRegister={() => setView('register')} lang={lang} />}
          {subTab === 'prices' && <PricesView stores={stores} categories={categories} lang={lang} />}
          {subTab === 'groupbuy' && <GroupBuyView groupbuys={groupbuys} joinGroup={joinGroup} createGroup={createGroup} profile={profile} categories={categories} addCategory={addCategory} toast={toast} lang={lang} />}
          {subTab === 'pulse' && <PulseView posts={posts} searches={searches} stores={stores} />}
        </div>
      </IonContent>
      {activeStore && <StoreSheet store={activeStore} close={() => setActiveStore(null)} saved={!!profile.saved?.includes(activeStore.id)} toggleSave={toggleSave} addOrder={addOrder} toast={toast} lang={lang} />}
    </IonPage>
  );
}

/* ─── NABRAS HUB (AI tools) ──────────────────────────────────────────────── */

type HubScreen = 'hub' | 'supplier' | 'health' | 'advisor';

function SupplierScreen({ onBack, lang, setLang, categories, addCategory, logSearch }: { onBack: () => void; lang: Lang; setLang: (l: Lang) => void; categories: string[]; addCategory: (c: string) => void; logSearch: (item: string, loc: string) => void }) {
  const { t } = useLang();
  const [step, setStep] = useState<'form' | 'loading' | 'results'>('form');
  const [item, setItem] = useState(categories[0]);
  const [loc, setLoc] = useState(LOCS_AR[0]);
  const [maxFee, setMaxFee] = useState('150');
  const [results, setResults] = useState<{ name: string; rating: number; deliveryFee: number; eta: string; reason: string; contact: string }[] | null>(null);
  const [err, setErr] = useState('');
  const steps = [t('supplier_step1'), t('supplier_step2'), t('supplier_step3'), t('supplier_step4')];
  const active = useStepper(steps.length, step === 'loading');

  const search = async () => {
    setStep('loading'); setErr(''); setResults(null); logSearch(item, loc);
    try {
      const raw = await callAI(SUPPLIER_SYS, `أحتاج: ${item}. موقعي: ${loc}. أقصى رسوم توصيل: ${maxFee} درهم.`, true);
      const data = parseJSON<{ name: string; rating: number; deliveryFee: number; eta: string; reason: string; contact: string }[]>(raw);
      if (!data || !Array.isArray(data) || !data.length) throw new Error('parse');
      setResults(data.slice(0, 3));
    } catch { setErr(t('supplier_error')); }
    setStep('results');
  };

  if (step === 'loading') return (
    <IonPage>
      <PageHeader title={t('page_searching')} onBack={() => setStep('form')} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg" style={{ textAlign: 'center' }}>
        <div style={{ paddingTop: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
          <IonSpinner name="crescent" style={{ '--color': 'var(--n-green)', transform: 'scale(2)' }} />
          <Checklist title={t('supplier_searching')} steps={steps} active={active} />
        </div>
      </IonContent>
    </IonPage>
  );

  if (step === 'results') return (
    <IonPage>
      <PageHeader title={t('page_results')} onBack={() => setStep('form')} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        {err && <div style={{ background: 'var(--n-red-bg)', border: '1px solid #fca5a5', borderRadius: 12, padding: 14, marginBottom: 12, color: 'var(--n-red)', fontSize: 13 }}>{err}</div>}
        {results && results.map((r, i) => (
          <div className="supplier-card" key={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 16 }}>{r.name}</p>
              <Stars n={r.rating} />
            </div>
            <IonGrid style={{ padding: 0, marginBottom: 12 }}>
              <IonRow>
                <IonCol style={{ background: 'var(--n-bg)', borderRadius: 10, padding: 10, marginLeft: 4 }}>
                  <p style={{ margin: 0, fontSize: 11, color: 'var(--n-muted)' }}>{t('supplier_delivery')}</p>
                  <p style={{ margin: '3px 0 0', fontWeight: 800, fontSize: 20 }}>{r.deliveryFee} <span style={{ fontSize: 12 }}>AED</span></p>
                </IonCol>
                <IonCol style={{ background: 'var(--n-bg)', borderRadius: 10, padding: 10, marginRight: 4 }}>
                  <p style={{ margin: 0, fontSize: 11, color: 'var(--n-muted)' }}>{t('supplier_eta')}</p>
                  <p style={{ margin: '3px 0 0', fontWeight: 800, fontSize: 20, color: 'var(--n-green)' }}>{r.eta}</p>
                </IonCol>
              </IonRow>
            </IonGrid>
            {r.reason && <p style={{ fontSize: 13, color: 'var(--n-muted)', background: 'var(--n-bg)', borderRadius: 10, padding: '8px 10px', marginBottom: 10 }}>{r.reason}</p>}
            <IonButton expand="block" fill="outline" color="primary">
              <IonIcon icon={callOutline} slot="start" />
              {r.contact || t('supplier_contact_fallback')}
            </IonButton>
          </div>
        ))}
      </IonContent>
    </IonPage>
  );

  return (
    <IonPage>
      <PageHeader title={t('page_find_supplier')} icon={searchOutline} onBack={onBack} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <p style={{ fontSize: 13.5, color: 'var(--n-muted)', marginBottom: 16 }}>{t('supplier_subtitle')}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
          <CategorySelect categories={categories} value={item} onChange={setItem} addCategory={addCategory} />
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonSelect label={t('label_where_location')} labelPlacement="stacked" value={loc} onIonChange={e => setLoc(e.detail.value)} interface="action-sheet">
                {LOCATIONS.map(c => (
                  <IonSelectOption key={c.id} value={c.ar}>{label(c, lang)}</IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none"><IonInput label={t('label_max_delivery_fee')} labelPlacement="stacked" type="number" value={maxFee} onIonChange={e => setMaxFee(String(e.detail.value))} /></IonItem>
          </div>
        </div>
        <IonButton expand="block" color="primary" onClick={search}>
          <IonIcon icon={searchOutline} slot="start" />{t('search_now')}
        </IonButton>
      </IonContent>
    </IonPage>
  );
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--n-dark)' }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color }}>{value}</span>
      </div>
      <div className="n-progress" style={{ marginBottom: 0 }}>
        <div className="n-progress-fill" style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }} />
      </div>
    </div>
  );
}

function HealthScreen({ onBack, lang, setLang, posts }: { onBack: () => void; lang: Lang; setLang: (l: Lang) => void; posts: Post[] }) {
  const { t } = useLang();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HealthResult | null>(null);
  const loadSteps = [t('health_step1'), t('health_step2'), t('health_step3'), t('health_step4')];
  const active = useStepper(loadSteps.length, loading);

  const fallbackResult = (local: number): HealthResult => {
    // Derive believable per-category scores from the actual answers instead of one flat number,
    // so the fallback still looks like real analysis if the AI call fails.
    const byCat: Record<string, number[]> = {};
    HEALTH_Q_FULL.forEach((q, i) => {
      const v = answers[i];
      if (v == null) return;
      (byCat[q.category] ||= []).push(v);
    });
    const avg = (cats: string[]) => {
      const vals = cats.flatMap(c => byCat[c] || []);
      if (!vals.length) return local;
      return Math.round((vals.reduce((s, x) => s + x, 0) / (vals.length * 4)) * 100);
    };
    return {
      overallScore: local,
      scores: {
        financial: avg(['finance']),
        customers: avg(['customers']),
        operations: avg(['operations']),
        growth: avg(['growth']),
        market: avg(['market']),
        resilience: avg(['risk']),
      },
      strengths: [lang === 'ar' ? 'معرفة مباشرة بزبائنك' : 'Direct knowledge of your customers'],
      weaknesses: [lang === 'ar' ? 'تنظيم البيانات' : 'Data organization'],
      insights: [lang === 'ar' ? 'تعذّر الوصول للتحليل الكامل، هذه نتيجة مبدئية بناءً على إجاباتك.' : "Couldn't reach full analysis — this is a preliminary result based on your answers."],
      recommendations: [
        lang === 'ar' ? 'سجّل المبيعات يومياً' : 'Log your sales daily',
        lang === 'ar' ? 'قارن أسعار الموردين' : 'Compare supplier prices',
      ],
      opportunities: [],
      summary: lang === 'ar' ? 'تقييم مبدئي لعملك بناءً على إجاباتك في الاستبيان.' : 'A preliminary assessment of your business based on your questionnaire answers.',
      chatbotContext: '',
    };
  };

  const pick = async (v: number) => {
    const newAns = [...answers, v];
    setAnswers(newAns);
    if (step < HEALTH_Q_FULL.length - 1) { setStep(step + 1); return; }
    setLoading(true);
    const local = Math.round(newAns.reduce((s, x) => s + x, 0) / (HEALTH_Q_FULL.length * 4) * 100);
    try {
      const qa = HEALTH_Q_FULL.map((q, i) => `${q.ar} → ${q.opts.find(o => o.v === newAns[i])?.ar || '—'}`).join('؛ ');
      const topNeeds = Object.entries(posts.filter(p => p.type === 'need').reduce((m: Record<string, number>, p) => { m[p.cat] = (m[p.cat] || 0) + 1; return m; }, {})).sort((x, y) => y[1] - x[1]).slice(0, 3).map(e => e[0]).join('، ');
      const raw = await callAI(HEALTH_SYS, `إجابات صاحب العمل: ${qa}. أكثر ما يطلبه السوق المحلي: ${topNeeds || 'غير متوفر'}.`);
      console.log('AI RAW RESPONSE:', raw); // ← add this to debug
      const data = parseJSON<HealthResult>(raw);
      console.log('PARSED DATA:', data); // ← and this
      setResult(data && data.overallScore != null && data.scores ? data : fallbackResult(local));
    } catch(err) { console.error('HEALTH AI ERROR:', err); setResult(fallbackResult(local)); }
    setLoading(false);
  };

  const reset = () => { setAnswers([]); setResult(null); setStep(0); };

  if (loading) return (
    <IonPage>
      <IonContent style={{ '--background': 'var(--n-bg)', textAlign: 'center' }}>
        <div style={{ paddingTop: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <IonSpinner name="crescent" style={{ '--color': 'var(--n-green)', transform: 'scale(2)' }} />
          <p style={{ fontWeight: 700, fontSize: 16, color: 'var(--n-dark)' }}>{t('health_analyzing')}</p>
          <div style={{ width: '100%', padding: '0 16px' }}><Checklist title={t('health_analyzing_checklist')} steps={loadSteps} active={active} /></div>
        </div>
      </IonContent>
    </IonPage>
  );

  if (result) {
    const deg = Math.round((result.overallScore || 0) * 3.6);
    const scoreColor = (v: number) => v >= 70 ? 'var(--n-green)' : v >= 40 ? 'var(--n-orange)' : 'var(--n-red)';
    return (
      <IonPage>
        <PageHeader title={t('page_health_result')} onBack={reset} lang={lang} setLang={setLang} />
        <IonContent className="ion-padding page-bg">
          <div className="score-ring" style={{ background: `conic-gradient(var(--n-green) ${deg}deg, var(--n-green-bg) 0)` }}>
            <div className="score-ring-inner"><div className="score-number">{result.overallScore}</div></div>
          </div>
          <p style={{ textAlign: 'center', color: 'var(--n-muted)', fontSize: 13, marginBottom: 20 }}>{t('health_out_of_100')}</p>

          {result.summary && (
            <div style={{ background: 'var(--n-dark)', borderRadius: 16, padding: 16, marginBottom: 14 }}>
              <p style={{ fontWeight: 700, color: '#fef1e2', margin: '0 0 8px', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.04em', opacity: 0.8 }}>{t('health_executive_summary')}</p>
              <p style={{ fontSize: 14.5, lineHeight: 1.7, color: '#fffff8', margin: 0 }}>{result.summary}</p>
            </div>
          )}

          {result.scores && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 16, border: '1px solid var(--n-border)', marginBottom: 14 }}>
              <p style={{ fontWeight: 700, margin: '0 0 12px' }}>{t('health_dimensions')}</p>
              {HEALTH_DIMENSIONS.map(d => (
                <ScoreBar key={d.key} label={lang === 'ar' ? d.ar : d.en} value={result.scores[d.key] ?? 0} color={scoreColor(result.scores[d.key] ?? 0)} />
              ))}
            </div>
          )}

          {[
            { titleKey: 'health_strengths' as TranslationKey, items: result.strengths, bg: 'var(--n-green-bg)', border: '#bbf7d0', color: 'var(--n-green)', icon: checkmarkCircle },
            { titleKey: 'health_weaknesses' as TranslationKey, items: result.weaknesses, bg: '#fffbeb', border: '#fde68a', color: '#d97706', icon: warningOutline },
          ].map(sec => sec.items?.length ? (
            <div key={sec.titleKey} style={{ background: sec.bg, borderRadius: 16, padding: 16, marginBottom: 12, border: `1px solid ${sec.border}` }}>
              <p style={{ fontWeight: 700, color: sec.color, margin: '0 0 10px' }}>{t(sec.titleKey)}</p>
              {sec.items.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
                  <IonIcon icon={sec.icon} style={{ color: sec.color, fontSize: 18, flexShrink: 0 }} />
                  <span style={{ fontSize: 14 }}>{s}</span>
                </div>
              ))}
            </div>
          ) : null)}

          {result.insights?.length > 0 && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 16, border: '1px solid var(--n-border)', marginBottom: 12 }}>
              <p style={{ fontWeight: 700, margin: '0 0 10px' }}>{t('health_insights')}</p>
              {result.insights.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '6px 0', borderBottom: i < result.insights.length - 1 ? '1px dashed var(--n-border)' : 'none' }}>
                  <IonIcon icon={bulbOutline} style={{ color: 'var(--n-gold)', fontSize: 16, flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 14, lineHeight: 1.6 }}>{s}</span>
                </div>
              ))}
            </div>
          )}

          {result.opportunities?.length > 0 && (
            <div className="insight-box">
              <div className="insight-title">{t('health_opportunities')}</div>
              {result.opportunities.map((s, i) => <p key={i} style={{ fontSize: 14, lineHeight: 1.7 }}>◆ {s}</p>)}
            </div>
          )}

          {result.recommendations?.length > 0 && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 16, border: '1px solid var(--n-border)', marginBottom: 12 }}>
              <p style={{ fontWeight: 700, margin: '0 0 10px' }}>{t('section_recommendations')}</p>
              {result.recommendations.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderBottom: i < result.recommendations.length - 1 ? '1px dashed var(--n-border)' : 'none' }}>
                  <IonIcon icon={sparklesOutline} style={{ color: 'var(--n-green)', fontSize: 16 }} />
                  <span style={{ fontSize: 14 }}>{s}</span>
                </div>
              ))}
            </div>
          )}

          <IonButton expand="block" fill="outline" color="primary" onClick={reset}>{t('retake_assessment')}</IonButton>
        </IonContent>
      </IonPage>
    );
  }

  const q = HEALTH_Q_FULL[step];
  return (
    <IonPage>
      <PageHeader title={t('page_business_health')} icon={analyticsOutline} onBack={() => step > 0 ? setStep(step - 1) : onBack()} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--n-muted)' }}>{t('health_question_label')} {step + 1} {t('health_of')} {HEALTH_Q_FULL.length}</span>
            <span style={{ fontSize: 13, color: 'var(--n-green)', fontWeight: 700 }}>{Math.round((step / HEALTH_Q_FULL.length) * 100)}%</span>
          </div>
          <div className="n-progress"><div className="n-progress-fill" style={{ width: `${(step / HEALTH_Q_FULL.length) * 100}%` }} /></div>
        </div>
        <div className="q-card">
          <p style={{ margin: '0 0 6px', fontSize: 12, color: '#7a9e95', fontWeight: 600 }}>{t('health_question_label')} {step + 1}</p>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 600, lineHeight: 1.5, color: '#fffff8' }}>{lang === 'ar' ? q.ar : q.en}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {q.opts.map((opt, i) => (
            <button key={i} onClick={() => pick(opt.v)} style={{ background: '#fff', border: '1.5px solid var(--n-border)', borderRadius: 14, padding: '14px 18px', fontWeight: 600, fontSize: 15, color: 'var(--n-dark)', cursor: 'pointer', textAlign: 'right', display: 'flex', alignItems: 'center', gap: 12, transition: 'background 0.12s' }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', border: '2px solid var(--n-border)', flexShrink: 0 }} />
              {lang === 'ar' ? opt.ar : opt.en}
            </button>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
}

type AdvisorMsg = { role: 'user' | 'assistant'; text: string };


function AdvisorScreen({ onBack, lang, setLang }: { onBack: () => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const cats = [
    { k: 'funding', lKey: 'advisor_cat_funding' as TranslationKey, icon: cashOutline },
    { k: 'license', lKey: 'advisor_cat_license' as TranslationKey, icon: documentTextOutline },
    { k: 'advice', lKey: 'advisor_cat_advice' as TranslationKey, icon: bulbOutline },
    { k: 'gov', lKey: 'advisor_cat_gov' as TranslationKey, icon: businessOutline },
  ];

  const FAKE_REPLIES: Record<string, { ar: string; en: string }> = {
    funding: {
      ar: 'صندوق خليفة لتطوير المشاريع يقدم قروضاً تصل إلى 3 مليون درهم للمشاريع الصغيرة والمتوسطة في الإمارات. يمكنك التقديم عبر الموقع الرسمي: khalifafund.ae — تحتاج سجل تجاري ساري وخطة عمل واضحة.',
      en: 'Khalifa Fund offers loans up to AED 3 million for SMEs in the UAE. Apply at khalifafund.ae — you need a valid trade license and a clear business plan.',
    },
    license: {
      ar: 'للحصول على رخصة تجارية في أبوظبي، تواصل مع دائرة التنمية الاقتصادية (ADDED) عبر added.gov.ae. الرسوم تبدأ من 1000 درهم حسب النشاط. يمكن إتمام الطلب إلكترونياً خلال 3-5 أيام عمل.',
      en: 'To get a trade license in Abu Dhabi, contact the Department of Economic Development (ADDED) at added.gov.ae. Fees start from AED 1,000 depending on the activity. Applications can be completed online in 3-5 business days.',
    },
    advice: {
      ar: 'توفر غرفة تجارة وصناعة أبوظبي استشارات مجانية لأصحاب الأعمال الصغيرة. يمكنك حجز موعد عبر abudhabichamber.ae. كما تقدم أدافسا (ADAFSA) دعماً للمشاريع الزراعية والغذائية في المناطق الريفية.',
      en: 'Abu Dhabi Chamber of Commerce offers free consultations for small business owners. Book an appointment at abudhabichamber.ae. ADAFSA also supports agricultural and food businesses in rural areas.',
    },
    gov: {
      ar: 'برامج حكومية متاحة لك:\n• صندوق خليفة: تمويل المشاريع — khalifafund.ae\n• أدافسا: دعم الأعمال الزراعية — adafsa.gov.ae\n• وزارة الاقتصاد: تسجيل الأعمال — economy.gov.ae\n• ADDED: رخص أبوظبي — added.gov.ae',
      en: 'Available government programs:\n• Khalifa Fund: Business financing — khalifafund.ae\n• ADAFSA: Agricultural business support — adafsa.gov.ae\n• Ministry of Economy: Business registration — economy.gov.ae\n• ADDED: Abu Dhabi licenses — added.gov.ae',
    },
  };

  const [msgs, setMsgs] = useState<AdvisorMsg[]>([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, loading]);

  const sendMessage = (catKey: string, label: string) => {
    if (loading) return;
    const userMsg: AdvisorMsg = { role: 'user', text: label };
    setMsgs(prev => [...prev, userMsg]);
    setLoading(true);
    setTimeout(() => {
      const reply = FAKE_REPLIES[catKey];
      const replyMsg: AdvisorMsg = { role: 'assistant', text: reply ? (lang === 'ar' ? reply.ar : reply.en) : (lang === 'ar' ? 'سنتواصل معك قريباً.' : 'We will get back to you soon.') };
      setMsgs(prev => [...prev, replyMsg]);
      setLoading(false);
    }, 1200);
  };

  const sendFreeText = () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    const userMsg: AdvisorMsg = { role: 'user', text };
    setMsgs(prev => [...prev, userMsg]);
    setLoading(true);
    setTimeout(() => {
      const replyMsg: AdvisorMsg = {
        role: 'assistant',
        text: lang === 'ar'
          ? 'شكراً على سؤالك! للمزيد من المساعدة المتخصصة، تواصل مع غرفة تجارة أبوظبي عبر abudhabichamber.ae أو اتصل بصندوق خليفة على khalifafund.ae'
          : 'Thanks for your question! For more specialized help, contact Abu Dhabi Chamber at abudhabichamber.ae or reach Khalifa Fund at khalifafund.ae',
      };
      setMsgs(prev => [...prev, replyMsg]);
      setLoading(false);
    }, 1000);
  };

  return (
    <IonPage>
      <PageHeader title={t('page_advisor')} icon={bulbOutline} onBack={onBack} lang={lang} setLang={setLang} />
      <IonContent className="page-bg">
        <div style={{ padding: '16px 16px 120px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {msgs.length === 0 && (
            <div style={{ alignSelf: 'flex-start', maxWidth: '92%', background: '#fff', border: '1px solid var(--n-border)', borderRadius: '18px 18px 18px 4px', padding: '14px 16px', boxShadow: '0 1px 4px rgba(36,64,57,0.07)' }}>
              <p style={{ margin: '0 0 4px', fontSize: 14.5, fontWeight: 700, color: 'var(--n-dark)' }}>
                {lang === 'ar' ? 'كيف يمكنني مساعدتك؟' : 'What can I help you with?'}
              </p>
              <p style={{ margin: '0 0 12px', fontSize: 12.5, color: 'var(--n-muted)' }}>
                {lang === 'ar' ? 'اختر موضوعاً للبدء:' : 'Choose a topic to get started:'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {cats.map((c, i) => (
                  <button key={c.k} type="button" onClick={() => sendMessage(c.k, t(c.lKey))}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--n-bg)', border: '1px solid var(--n-border)', borderRadius: 12, padding: '10px 12px', cursor: 'pointer', textAlign: lang === 'ar' ? 'right' : 'left', fontFamily: 'inherit', width: '100%' }}>
                    <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--n-dark)', color: '#fef1e2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                    <IonIcon icon={c.icon} style={{ fontSize: 16, color: 'var(--n-green)', flexShrink: 0 }} />
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--n-dark)' }}>{t(c.lKey)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {msgs.map((m, i) => (
            <div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%', background: m.role === 'user' ? 'var(--n-dark)' : '#fff', color: m.role === 'user' ? '#fef1e2' : 'var(--n-dark)', borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px', padding: '12px 14px', fontSize: 14, lineHeight: 1.6, border: m.role === 'assistant' ? '1px solid var(--n-border)' : 'none', boxShadow: '0 1px 4px rgba(36,64,57,0.07)', whiteSpace: 'pre-line' }}>
              {m.text}
            </div>
          ))}

          {loading && (
            <div style={{ alignSelf: 'flex-start', background: '#fff', borderRadius: '18px 18px 18px 4px', padding: '12px 14px', border: '1px solid var(--n-border)' }}>
              <IonSpinner name="dots" style={{ '--color': 'var(--n-green)' }} />
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </IonContent>

      <div style={{ position: 'fixed', bottom: 60, left: 0, right: 0, background: '#fff', borderTop: '1px solid var(--n-border)', padding: '10px 12px', display: 'flex', gap: 8, alignItems: 'center', zIndex: 100 }}>
        <IonInput value={input} placeholder={t('advisor_chat_ph')} onIonChange={e => setInput(String(e.detail.value ?? ''))} onKeyDown={e => { if (e.key === 'Enter') sendFreeText(); }}
          style={{ flex: 1, background: 'var(--n-bg)', borderRadius: 12, padding: '8px 12px', border: '1px solid var(--n-border)', fontSize: 14 }} />
        <IonButton color="primary" onClick={sendFreeText} disabled={loading || !input.trim()} style={{ '--border-radius': '12px', height: 42 }}>
          <IonIcon icon={lang === 'ar' ? arrowForwardOutline : arrowBackOutline} />
        </IonButton>
      </div>
    </IonPage>
  );
}
function NabrasHub({ lang, setLang, categories, addCategory, logSearch, posts }: { lang: Lang; setLang: (l: Lang) => void; categories: string[]; addCategory: (c: string) => void; logSearch: (item: string, loc: string) => void; posts: Post[] }) {
  const { t } = useLang();
  const [screen, setScreen] = useState<HubScreen>('hub');

  if (screen === 'supplier') return <SupplierScreen onBack={() => setScreen('hub')} lang={lang} setLang={setLang} categories={categories} addCategory={addCategory} logSearch={logSearch} />;
  if (screen === 'health') return <HealthScreen onBack={() => setScreen('hub')} lang={lang} setLang={setLang} posts={posts} />;
  if (screen === 'advisor') return <AdvisorScreen onBack={() => setScreen('hub')} lang={lang} setLang={setLang} />;

  const SERVICES = [
    { id: 'supplier' as const, icon: searchOutline,   titleKey: 'svc_find_supplier' as TranslationKey,   descKey: 'svc_ai_supplier_desc' as TranslationKey,    v: 'dark' as const },
    { id: 'health' as const,   icon: analyticsOutline, titleKey: 'svc_business_health' as TranslationKey, descKey: 'svc_business_health_desc' as TranslationKey, v: 'dark' as const },
    { id: 'advisor' as const,  icon: bulbOutline,      titleKey: 'svc_advisor' as TranslationKey,         descKey: 'svc_advisor_desc' as TranslationKey,         v: 'gold' as const },
  ];

  return (
    <IonPage>
      <PageHeader title={t('page_nabras_ai')} icon={sparklesOutline} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <div className="insight-box" style={{ marginBottom: 20 }}>
          <div className="insight-title">{t('advisor_ai_desc')}</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7 }}>{t('advisor_ai_subtitle')}</p>
        </div>
        {SERVICES.map(svc => (
          <button key={svc.id} className="svc-row" onClick={() => setScreen(svc.id)}>
            <IC icon={svc.icon} size={22} variant={svc.v} />
            <div style={{ flex: 1, textAlign: lang === 'ar' ? 'right' : 'left' }}>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 16, color: 'var(--n-dark)' }}>{t(svc.titleKey)}</p>
              <p style={{ margin: '3px 0 0', fontSize: 13, color: 'var(--n-muted)' }}>{t(svc.descKey)}</p>
            </div>
            <IonIcon icon={lang === 'ar' ? arrowForwardOutline : arrowBackOutline} style={{ color: 'var(--n-muted)', fontSize: 18, flexShrink: 0 }} />
          </button>
        ))}
      </IonContent>
    </IonPage>
  );
}

/* ─── COMMUNITY TAB ──────────────────────────────────────────────────────── */

function CommunityTab({ posts, addPost, deletePost, categories, addCategory, lang, setLang }: { posts: Post[]; addPost: (p: Post) => void; deletePost: (id: string) => void; categories: string[]; addCategory: (c: string) => void; lang: Lang; setLang: (l: Lang) => void }) {  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newType, setNewType] = useState<'need' | 'offer'>('need');
  const [newCat, setNewCat] = useState(categories[0]);
  const [newLoc, setNewLoc] = useState(LOCS_AR[0]);
  const [newText, setNewText] = useState('');

  const shown = posts.filter(p => filter === 'all' || p.type === filter).filter(p => !q || p.text.includes(q) || p.cat.includes(q) || p.loc.includes(q));

  const submit = () => {
    if (!newText.trim()) return;
    addPost({ id: 'u' + Date.now(), type: newType, cat: newCat, loc: newLoc, text: newText.trim(), author: 'أنت', comments: 0, t: Date.now() });
    setNewText(''); setShowModal(false);
  };

  return (
    <IonPage>
      <PageHeader title={t('tab_community')} icon={peopleOutline} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        <IonSearchbar placeholder={t('search_posts_placeholder')} value={q} onIonInput={e => setQ(String(e.detail.value ?? ''))} style={{ '--background': '#fff', '--border-radius': '12px', marginBottom: 8, padding: 0 }} />
        <div className="seg-ctrl">
          {[['all', t('all')], ['need', t('filter_need')], ['offer', t('filter_offer')]].map(([val, label]) => (
            <button key={val} className={`seg-btn ${filter === val ? 'on' : ''}`} onClick={() => setFilter(val)}>{label}</button>
          ))}
        </div>
        {shown.length === 0 && <p style={{ color: 'var(--n-muted)', fontSize: 14, textAlign: 'center', padding: '30px 0' }}>{t('community_no_posts')}</p>}
        {shown.map(post => (
          <div key={post.id} className="post-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <IonIcon icon={locationOutline} style={{ fontSize: 12, color: 'var(--n-muted)' }} />
                <span style={{ fontSize: 12, color: 'var(--n-muted)' }}>{locLabel(post.loc, lang)}</span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <span className="badge-cat">{catLabel(post.cat, lang)}</span>
                <span className={post.type === 'need' ? 'badge-need' : 'badge-offer'}>{post.type === 'need' ? t('post_need') : t('post_offer')}</span>
              </div>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.6 }}>{post.text}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <IonIcon icon={chatbubbleOutline} style={{ fontSize: 13, color: 'var(--n-muted)' }} />
                <span style={{ fontSize: 12, color: 'var(--n-muted)' }}>{post.comments} {t('post_replies')}</span>
                <span style={{ fontSize: 12, color: 'var(--n-muted)', marginRight: 8 }}>· {post.author}</span>
              </div>
              {post.author === 'أنت' ? (
                <IonButton fill="clear" size="small" color="danger" onClick={() => deletePost(post.id)}>
                  <IonIcon icon={trashOutline} slot="icon-only" />
                </IonButton>
              ) : (
                <IonButton fill="outline" size="small" color="primary">
                  {post.type === 'need' ? t('reply') : t('contact_seller')}
                </IonButton>
              )}
            </div>
          </div>
        ))}
      </IonContent>
      <IonFab vertical="bottom" horizontal="end" slot="fixed" style={{ marginBottom: '60px' }}>
        <IonFabButton color="primary" onClick={() => setShowModal(true)}><IonIcon icon={addOutline} /></IonFabButton>
      </IonFab>
      <IonModal isOpen={showModal} onWillDismiss={() => setShowModal(false)} initialBreakpoint={0.85} breakpoints={[0, 0.85]}>
        <IonHeader><IonToolbar>
          <IonButtons slot="start"><IonButton onClick={() => setShowModal(false)}>{t('cancel')}</IonButton></IonButtons>
          <IonTitle>{t('page_new_post')}</IonTitle>
          <IonButtons slot="end"><IonButton strong onClick={submit} color="primary">{t('post')}</IonButton></IonButtons>
        </IonToolbar></IonHeader>
        <IonContent className="ion-padding page-bg">
          <div className="seg-ctrl">
            <button className={`seg-btn ${newType === 'need' ? 'on' : ''}`} onClick={() => setNewType('need')}>{t('filter_need')}</button>
            <button className={`seg-btn ${newType === 'offer' ? 'on' : ''}`} onClick={() => setNewType('offer')}>{t('filter_offer')}</button>
          </div>
          <CategorySelect categories={categories} value={newCat} onChange={setNewCat} addCategory={addCategory} />
          <div style={{ height: 10 }} />
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden', marginBottom: 10 }}>
            <IonItem lines="none">
              <IonSelect label={t('label_location_select')} value={newLoc} onIonChange={e => setNewLoc(e.detail.value)} interface="action-sheet">
                {LOCATIONS.map(c => (
                  <IonSelectOption key={c.id} value={c.ar}>{label(c, lang)}</IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
          </div>
          <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
            <IonItem lines="none">
              <IonTextarea label={t('label_details')} labelPlacement="stacked" rows={4} value={newText} onIonChange={e => setNewText(e.detail.value ?? '')} placeholder={t('ph_post_details')} />
            </IonItem>
          </div>
        </IonContent>
      </IonModal>
    </IonPage>
  );
}

/* ─── PROFILE TAB ────────────────────────────────────────────────────────── */

function ProfileTab({ profile, stores, posts, orders, persistProfile, categories, addCategory, openStore, lang, setLang }:
  { profile: Profile; stores: Store[]; posts: Post[]; orders: Order[]; persistProfile: (p: Profile) => void; categories: string[]; addCategory: (c: string) => void; openStore: (s: Store) => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  const [editing, setEditing] = useState(false);
  const myStore = stores.find(s => s.owner);
  const saved = stores.filter(s => profile.saved?.includes(s.id));
  const myPosts = posts.filter(p => p.author === 'أنت');
  const roleLabel = ({
    buyer: t('role_buyer_label'),
    supplier: t('role_supplier_label'),
    guest: t('role_guest_label'),
  } as Record<string, string>)[profile.role] || t('role_guest_label');

  return (
    <IonPage>
      <PageHeader title={t('page_my_account')} icon={personOutline} lang={lang} setLang={setLang} />
      <IonContent className="ion-padding page-bg">
        {/* Profile card */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div className="p-avatar">{profile.name[0]}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 800, fontSize: 19, margin: 0 }}>{profile.name}</p>
              <p style={{ fontSize: 13, color: 'var(--n-muted)', margin: '2px 0 0' }}>{roleLabel} · <IonIcon icon={locationOutline} style={{ fontSize: 12 }} /> {locLabel(profile.loc, lang)}</p>
            </div>
            <IonButton size="small" fill="outline" color="primary" onClick={() => setEditing(true)}>
              <IonIcon icon={createOutline} slot="icon-only" />
            </IonButton>
          </div>
        </div>

        {/* My store */}
        {profile.role === 'supplier' ? (myStore ? (
          <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
            <p style={{ fontWeight: 700, marginBottom: 10 }}>{t('section_my_store')}</p>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
              <div className="store-logo" style={{ background: colorFor(myStore.name), width: 46, height: 46, borderRadius: 13 }}>{myStore.name[0]}</div>
              <div><b style={{ fontSize: 15 }}>{myStore.name}</b><div style={{ fontSize: 12, color: 'var(--n-muted)' }}>{catLabel(myStore.cat, lang)} · {locLabel(myStore.loc, lang)} · {myStore.products?.length || 0} {t('product_label')}</div></div>
            </div>
            <IonButton expand="block" fill="outline" color="primary" onClick={() => openStore(myStore)}>{t('view_my_store')}</IonButton>
          </div>
        ) : (
          <div style={{ background: 'var(--n-green-bg)', borderRadius: 18, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
            <p style={{ fontWeight: 700, marginBottom: 4 }}>{t('profile_no_store')}</p>
            <p style={{ fontSize: 13, color: 'var(--n-muted)', marginBottom: 10 }}>{t('profile_no_store_desc')}</p>
          </div>
        )) : (
          <div style={{ background: 'var(--n-orange-bg)', borderRadius: 18, border: '1px solid #f3d9bd', padding: 16, marginBottom: 12 }}>
            <p style={{ fontWeight: 700, marginBottom: 4 }}>{t('profile_have_offer')}</p>
            <p style={{ fontSize: 13, color: 'var(--n-muted)', marginBottom: 10 }}>{t('profile_have_offer_desc')}</p>
          </div>
        )}

        {/* Orders */}
        {orders.length > 0 && (
          <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
            <p style={{ fontWeight: 700, marginBottom: 10 }}>{t('section_my_orders')} ({orders.length})</p>
            {orders.slice(0, 5).map((o, i) => (
              <div className="prod-row" key={i}>
                <div><b style={{ fontSize: 14 }}>{o.product}</b><div style={{ fontSize: 12, color: 'var(--n-muted)' }}>{o.store}</div></div>
                <span className="prod-price">{o.price} {t('currency')}</span>
              </div>
            ))}
          </div>
        )}

        {/* Saved stores */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
          <p style={{ fontWeight: 700, marginBottom: 10 }}>{t('section_saved_stores')} ({saved.length})</p>
          {saved.length ? saved.map(s => (
            <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px dashed var(--n-border)' }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div className="store-logo" style={{ background: colorFor(s.name), width: 38, height: 38, fontSize: 16, borderRadius: 11 }}>{s.name[0]}</div>
                <div><b style={{ fontSize: 14 }}>{s.name}</b><div style={{ fontSize: 12, color: 'var(--n-muted)' }}>{catLabel(s.cat, lang)}</div></div>
              </div>
              <IonButton size="small" fill="outline" color="primary" onClick={() => openStore(s)}>{t('view')}</IonButton>
            </div>
          )) : <p style={{ color: 'var(--n-muted)', fontSize: 13.5 }}>{t('profile_no_saved')}</p>}
        </div>

        {/* My posts */}
        {myPosts.length > 0 && (
          <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12 }}>
            <p style={{ fontWeight: 700, marginBottom: 10 }}>{t('section_my_posts')} ({myPosts.length})</p>
            {myPosts.map(p => (
              <div key={p.id} style={{ padding: '8px 0', borderBottom: '1px dashed var(--n-border)' }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                  <span className={p.type === 'need' ? 'badge-need' : 'badge-offer'}>{p.type === 'need' ? t('post_need') : t('post_offer')}</span>
                  <span className="badge-cat">{catLabel(p.cat, lang)}</span>
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.5, margin: 0 }}>{p.text}</p>
              </div>
            ))}
          </div>
        )}
      </IonContent>

      {/* Edit Profile Modal */}
      <IonModal isOpen={editing} onWillDismiss={() => setEditing(false)} initialBreakpoint={0.75} breakpoints={[0, 0.75]}>
        <IonHeader><IonToolbar>
          <IonButtons slot="start"><IonButton onClick={() => setEditing(false)}>{t('cancel')}</IonButton></IonButtons>
          <IonTitle>{t('page_edit_account')}</IonTitle>
        </IonToolbar></IonHeader>
        <IonContent className="ion-padding page-bg">
          <EditProfileForm profile={profile} save={p => { persistProfile(p); setEditing(false); }} categories={categories} addCategory={addCategory} />
        </IonContent>
      </IonModal>
    </IonPage>
  );
}

function EditProfileForm({ profile, save, categories, addCategory }: { profile: Profile; save: (p: Profile) => void; categories: string[]; addCategory: (c: string) => void }) {
  const { t, lang } = useLang();
  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role === 'guest' ? 'buyer' : profile.role);
  const [loc, setLoc] = useState(profile.loc);
  const [cat, setCat] = useState(profile.category || categories[0]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
        <IonItem lines="none"><IonInput label={t('label_name')} labelPlacement="stacked" value={name} onIonChange={e => setName(String(e.detail.value ?? ''))} /></IonItem>
      </div>
      <div className="seg-ctrl">
        <button className={`seg-btn ${role === 'buyer' ? 'on' : ''}`} onClick={() => setRole('buyer')}>{t('role_buyer_short')}</button>
        <button className={`seg-btn ${role === 'supplier' ? 'on' : ''}`} onClick={() => setRole('supplier')}>{t('role_supplier_short')}</button>
      </div>
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', overflow: 'hidden' }}>
        <IonItem lines="none">
          <IonSelect label={t('label_region')} labelPlacement="stacked" value={loc} onIonChange={e => setLoc(e.detail.value)} interface="action-sheet">
            {LOCATIONS.map(c => (
              <IonSelectOption key={c.id} value={c.ar}>{label(c, lang)}</IonSelectOption>
            ))}
          </IonSelect>
        </IonItem>
      </div>
      <CategorySelect categories={categories} value={cat} onChange={setCat} addCategory={addCategory} />
      <div style={{ height: 8 }} />
      <IonButton expand="block" color="primary" onClick={() => save({ ...profile, name: name.trim() || profile.name, role, loc, category: cat })}>{t('save')}</IonButton>
    </div>
  );
}

function SettingsModal({ close, lang, setLang }: { close: () => void; lang: Lang; setLang: (l: Lang) => void }) {
  const { t } = useLang();
  return (
    <IonModal isOpen onWillDismiss={close} initialBreakpoint={0.5} breakpoints={[0, 0.5]}>
      <IonHeader><IonToolbar>
        <IonButtons slot="start"><IonButton onClick={close}>{t('cancel')}</IonButton></IonButtons>
        <IonTitle>{t('menu_settings')}</IonTitle>
      </IonToolbar></IonHeader>
      <IonContent className="ion-padding page-bg">
        <div style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', padding: 16, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 600, fontSize: 15 }}>{t('settings_language')}</span>
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <p style={{ fontSize: 12, color: 'var(--n-muted)', textAlign: 'center', marginTop: 20 }}>{t('menu_version')}</p>
      </IonContent>
    </IonModal>
  );
}

function HelpModal({ close }: { close: () => void }) {
  const { t } = useLang();
  const faqs: { qKey: TranslationKey; aKey: TranslationKey }[] = [
    { qKey: 'help_q1' as TranslationKey, aKey: 'help_a1' as TranslationKey },
    { qKey: 'help_q2' as TranslationKey, aKey: 'help_a2' as TranslationKey },
    { qKey: 'help_q3' as TranslationKey, aKey: 'help_a3' as TranslationKey },
  ];
  return (
    <IonModal isOpen onWillDismiss={close} initialBreakpoint={0.75} breakpoints={[0, 0.75]}>
      <IonHeader><IonToolbar>
        <IonButtons slot="start"><IonButton onClick={close}>{t('cancel')}</IonButton></IonButtons>
        <IonTitle>{t('menu_help')}</IonTitle>
      </IonToolbar></IonHeader>
      <IonContent className="ion-padding page-bg">
        <p style={{ fontSize: 13.5, color: 'var(--n-muted)', marginBottom: 16 }}>{t('help_subtitle')}</p>
        {faqs.map((f, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--n-border)', padding: 14, marginBottom: 10 }}>
            <p style={{ fontWeight: 700, fontSize: 14.5, margin: '0 0 6px' }}>{t(f.qKey)}</p>
            <p style={{ fontSize: 13.5, color: 'var(--n-muted)', lineHeight: 1.6, margin: 0 }}>{t(f.aKey)}</p>
          </div>
        ))}
        <IonButton expand="block" fill="outline" color="primary" style={{ marginTop: 10 }}>
          <IonIcon icon={callOutline} slot="start" />{t('help_contact')}
        </IonButton>
      </IonContent>
    </IonModal>
  );
}

function CategoryManagerModal({ categories, addCategory, close, lang }: { categories: string[]; addCategory: (c: string) => void; close: () => void; lang: Lang }) {
  const { t } = useLang();
  const [newCat, setNewCat] = useState('');
  const submit = () => { const x = newCat.trim(); if (x) addCategory(x); setNewCat(''); };
  return (
    <IonModal isOpen onWillDismiss={close} initialBreakpoint={0.7} breakpoints={[0, 0.7]}>
      <IonHeader><IonToolbar>
        <IonButtons slot="start"><IonButton onClick={close}>{t('cancel')}</IonButton></IonButtons>
        <IonTitle>{t('menu_categories')}</IonTitle>
      </IonToolbar></IonHeader>
      <IonContent className="ion-padding page-bg">
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--n-border)', padding: 16, marginBottom: 14 }}>
          {categories.map(c => {
            const match = CATEGORIES.find(x => x.ar === c);
            const displayLabel = match ? label(match, lang) : c;
            return (
              <div key={c} className="prod-row">
                <span style={{ fontSize: 14.5 }}>{displayLabel}</span>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <IonInput
            placeholder={t('label_new_category')}
            value={newCat}
            onIonChange={e => setNewCat(String(e.detail.value ?? ''))}
            style={{ flex: 1, background: '#fff', borderRadius: 10, border: '1px solid var(--n-border)', padding: '8px 12px' }}
          />
          <IonButton color="primary" onClick={submit}>{t('add')}</IonButton>
        </div>
      </IonContent>
    </IonModal>
  );
}

/* ─── ROOT APP ───────────────────────────────────────────────────────────── */

export default function App() {
  const [lang, setLangState] = useState<Lang>(() => (lsGet<Lang>('nabras_lang', 'ar')));
  const tabsRef = useRef<IonTabs>(null);

  // RTL/LTR + persist language
  const setLang = (l: Lang) => {
    setLangState(l);
    lsSet('nabras_lang', l);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Translation function
  const t = (key: TranslationKey): string => translations[key]?.[lang] ?? key;

  // State
  const [posts, setPosts] = useState<Post[]>(SEED_POSTS);
  const [stores, setStores] = useState<Store[]>(SEED_STORES);
  const [groupbuys, setGroupbuys] = useState<GroupBuy[]>(SEED_GROUPBUYS);
  const [categories, setCategories] = useState<string[]>(BASE_CATS);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searches, setSearches] = useState<{ item: string; loc: string; t: number }[]>([]);
  const [health, setHealth] = useState<number | null>(null);
  const [activeStore, setActiveStore] = useState<Store | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [ready, setReady] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>([]);
  const toggleSection = (key: string) =>
    setOpenSections(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [unreadPosts, setUnreadPosts] = useState(false);
  useEffect(() => {
    const p = lsGet<Post[] | null>('dlk_posts', null);
    const st = lsGet<Store[] | null>('dlk_stores', null);
    const gb = lsGet<GroupBuy[] | null>('dlk_gb', null);
    const s = lsGet<{ item: string; loc: string; t: number }[]>('dlk_searches', []);
    const o = lsGet<Order[]>('dlk_orders', []);
    const c = lsGet<string[] | null>('dlk_cats', null);
    const pr = lsGet<Profile | null>('dlk_profile', null);
    if (p?.length) setPosts(p); else lsSet('dlk_posts', SEED_POSTS);
    if (st?.length) setStores(st); else lsSet('dlk_stores', SEED_STORES);
    if (gb?.length) setGroupbuys(gb); else lsSet('dlk_gb', SEED_GROUPBUYS);
    setSearches(s); setOrders(o);
    if (c?.length) setCategories(c);
    setProfile(pr);
    setReady(true);
  }, []);

  const persistPosts = (n: Post[]) => { setPosts(n); lsSet('dlk_posts', n); };
  const persistStores = (n: Store[]) => { setStores(n); lsSet('dlk_stores', n); };
  const persistGB = (n: GroupBuy[]) => { setGroupbuys(n); lsSet('dlk_gb', n); };
  const persistProfile = (n: Profile) => { setProfile(n); lsSet('dlk_profile', n); };

  function toast(m: string) { setToastMsg(m); setTimeout(() => setToastMsg(''), 2000); }
  function addPost(p: Post) { persistPosts([p, ...posts]); setUnreadPosts(true); }
  function deletePost(id: string) { persistPosts(posts.filter(p => p.id !== id)); }
  function addOrder(o: Order) { const n = [o, ...orders]; setOrders(n); lsSet('dlk_orders', n); }
  function logSearch(item: string, loc: string) { const n = [{ item, loc, t: Date.now() }, ...searches]; setSearches(n); lsSet('dlk_searches', n); }
  function addCategory(c: string) { if (categories.includes(c)) return; const n = [...categories, c]; setCategories(n); lsSet('dlk_cats', n); }
  function toggleSave(id: string) {
    const sv = profile?.saved || [];
    persistProfile({ ...(profile || { name: 'ضيف', role: 'guest', loc: LOCS_AR[0], category: categories[0], saved: [] }), saved: sv.includes(id) ? sv.filter(x => x !== id) : [...sv, id] });
  }
  function finishOnboarding(p: Profile & { makeStore?: boolean }) {
    const { makeStore, ...prof } = p;
    persistProfile(prof);
  }

  const goToTab = (tab: string) => {
    (tabsRef.current as unknown as { select: (tab: string) => void })?.select(tab);
  };

  const pf: Profile = profile || {
    name: 'ضيف',
    role: 'guest',
    loc: LOCS_AR[0],
    category: categories[0],
    saved: [],
  };

  if (!ready) return (
    <LangCtx.Provider value={{ lang, setLang, t }}>
      <IonApp>
        <style>{THEME}</style>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: 'var(--n-bg)' }}>
          <IonSpinner name="crescent" style={{ '--color': 'var(--n-green)', transform: 'scale(2)' }} />
        </div>
      </IonApp>
    </LangCtx.Provider>
  );

  return (
    <LangCtx.Provider value={{ lang, setLang, t }}>
      <IonApp>
        <style>{THEME}</style>

        {/* Side Menu */}
        <IonMenu contentId="main-content" side={lang === 'ar' ? 'end' : 'start'}>
          <IonHeader>
            <IonToolbar style={{ '--background': 'var(--n-dark)' }}>
              <IonTitle style={{ color: '#fef1e2' }}>{t('app_tagline')}</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding page-bg">
            {/* Profile section */}
            <div style={{ textAlign: 'center', marginBottom: 24, marginTop: 12 }}>
              <div className="p-avatar" style={{ margin: '0 auto 12px' }}>{pf.name[0]}</div>
              <p style={{ fontWeight: 700, fontSize: 16, margin: 0 }}>{pf.name}</p>
              <p style={{ fontSize: 12, color: 'var(--n-muted)', margin: '2px 0 0' }}>
                {({ buyer: t('menu_buyer_role'), supplier: t('role_supplier_short'), guest: t('role_guest_label') } as Record<string, string>)[pf.role] || ''} · {LOCATIONS.find(l => l.ar === pf.loc) ? label(LOCATIONS.find(l => l.ar === pf.loc)!, lang) : pf.loc}
              </p>
            </div>

            {/* Menu items */}
            {(() => {
  // Each entry is either a flat link (`action`) or a section with `children` that expands/collapses.
  const MENU_SECTIONS: {
    key: string;
    labelKey: TranslationKey;
    icon: string;
    action?: () => void;
    children?: { labelKey: TranslationKey; action: () => void }[];
  }[] = [
    { key: 'my_store',   labelKey: 'menu_my_store' as TranslationKey,   icon: storefrontOutline, action: () => goToTab('profile') },
    {
      key: 'orders_payments',
      labelKey: 'menu_orders_payments' as TranslationKey,
      icon: cashOutline,
      children: [
        { labelKey: 'menu_my_orders' as TranslationKey, action: () => goToTab('profile') },
        { labelKey: 'menu_saved_stores' as TranslationKey, action: () => goToTab('market') },
      ],
    },
    {
      key: 'inventory',
      labelKey: 'menu_inventory' as TranslationKey,
      icon: pricetagOutline,
      children: [
        { labelKey: 'menu_categories' as TranslationKey, action: () => setShowCategoryManager(true) },
        { labelKey: 'menu_products' as TranslationKey, action: () => goToTab('profile') },
      ],
    },
    { key: 'business_health', labelKey: 'menu_business_health' as TranslationKey, icon: analyticsOutline, action: () => goToTab('home') },
    { key: 'settings', labelKey: 'menu_settings' as TranslationKey, icon: createOutline, action: () => setShowSettings(true) },
    { key: 'help', labelKey: 'menu_help' as TranslationKey, icon: chatbubbleOutline, action: () => setShowHelp(true) },
    { key: 'log_out', labelKey: 'menu_log_out' as TranslationKey, icon: logOutOutline, action: () => persistProfile(null) },
  ];

  return (
    <IonList lines="none" style={{ background: 'transparent' }}>
      {MENU_SECTIONS.map(item => {
        const hasChildren = !!item.children?.length;
        const isOpen = openSections.includes(item.key);
        return (
          <div key={item.key}>
            {/* Parent row — either navigates directly, or expands/collapses */}
            {hasChildren ? (
              <div className="menu-item" onClick={() => toggleSection(item.key)}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--n-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <IonIcon icon={item.icon} style={{ fontSize: 18, color: '#fef1e2' }} />
                </div>
                <span className="menu-item-label" style={{ flex: 1 }}>{t(item.labelKey)}</span>
                <IonIcon
                  icon={chevronDownOutline}
                  style={{
                    fontSize: 16,
                    color: 'var(--n-muted)',
                    transition: 'transform 0.2s ease',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </div>
            ) : (
              <IonMenuToggle>
                <div className="menu-item" onClick={item.action}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--n-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <IonIcon icon={item.icon} style={{ fontSize: 18, color: '#fef1e2' }} />
                  </div>
                  <span className="menu-item-label">{t(item.labelKey)}</span>
                </div>
              </IonMenuToggle>
            )}

            {/* Sub-items — only rendered when expanded */}
            {hasChildren && isOpen && (
              <div style={{ paddingInlineStart: 48, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {item.children!.map((child, i) => (
                  <IonMenuToggle key={i}>
                    <div
                      className="menu-item"
                      onClick={child.action}
                      style={{ padding: '8px 12px', fontSize: 14 }}
                    >
                      <span className="menu-item-label">{t(child.labelKey)}</span>
                    </div>
                  </IonMenuToggle>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </IonList>
  );
})()}

            <div style={{ margin: '20px 0', borderTop: '1px solid var(--n-border)' }} />
            <p style={{ fontSize: 12, color: 'var(--n-muted)', textAlign: 'center' }}>{t('menu_version')}</p>
          </IonContent>
        </IonMenu>

        <div id="main-content" style={{ height: '100%', position: 'relative' }}>
          <IonTabs ref={tabsRef}>
            <IonTab tab="home">
              <HomeTab setActiveTab={goToTab} profile={pf} stores={stores} groupbuys={groupbuys} posts={posts} health={health} lang={lang} setLang={setLang} />
            </IonTab>
            <IonTab tab="market">
              <MarketTab stores={stores} groupbuys={groupbuys} posts={posts} categories={categories} profile={pf} orders={orders} searches={searches} toggleSave={toggleSave} addOrder={addOrder} addCategory={addCategory} persistStores={persistStores} persistGB={persistGB} toast={toast} lang={lang} setLang={setLang} />
            </IonTab>
            <IonTab tab="nabras">
              <NabrasHub lang={lang} setLang={setLang} categories={categories} addCategory={addCategory} logSearch={logSearch} posts={posts} />
            </IonTab>
            <IonTab tab="community">
              <CommunityTab posts={posts} addPost={addPost} deletePost={deletePost} categories={categories} addCategory={addCategory} lang={lang} setLang={setLang} />
            </IonTab>
            <IonTab tab="profile">
              <ProfileTab profile={pf} stores={stores} posts={posts} orders={orders} persistProfile={persistProfile} categories={categories} addCategory={addCategory} openStore={setActiveStore} lang={lang} setLang={setLang} />
            </IonTab>

            <IonTabBar slot="bottom">
              <IonTabButton tab="home">
                <IonIcon icon={homeOutline} />
                <IonLabel>{t('tab_home')}</IonLabel>
              </IonTabButton>
              <IonTabButton tab="market">
                <IonIcon icon={storefrontOutline} />
                <IonLabel>{t('tab_market')}</IonLabel>
              </IonTabButton>
              <IonTabButton tab="nabras">
                <IonIcon icon={sparklesOutline} />
                <IonLabel>{t('tab_ai')}</IonLabel>
              </IonTabButton>
              <IonTabButton tab="community" onClick={() => setUnreadPosts(false)}>
                <IonIcon icon={peopleOutline} />
                <IonLabel>{t('tab_community')}</IonLabel>
                {unreadPosts && <IonBadge color="danger"> </IonBadge>}
              </IonTabButton>
              <IonTabButton tab="profile">
                <IonIcon icon={personOutline} />
                <IonLabel>{t('tab_profile')}</IonLabel>
              </IonTabButton>
            </IonTabBar>
          </IonTabs>
        </div>

        {/* Global overlays */}
        {activeStore && <StoreSheet store={activeStore} close={() => setActiveStore(null)} saved={!!pf.saved?.includes(activeStore.id)} toggleSave={toggleSave} addOrder={addOrder} toast={toast} />}
        {!profile && <OnboardingOverlay done={finishOnboarding} categories={categories} addCategory={addCategory} />}
        {showSettings && <SettingsModal close={() => setShowSettings(false)} lang={lang} setLang={setLang} />}
        {showHelp && <HelpModal close={() => setShowHelp(false)} />}
        {showCategoryManager && <CategoryManagerModal categories={categories} addCategory={addCategory} close={() => setShowCategoryManager(false)} lang={lang} />}
        <Toast msg={toastMsg} />
      </IonApp>
    </LangCtx.Provider>
  );
}