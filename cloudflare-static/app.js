const tools = [
["Unpaywall","Research & Learning","বিনামূল্যের scholarly article খুঁজতে সহায়তা করে।","https://unpaywall.org/"],
["Open Library","Research & Learning","অনলাইনে বই খোঁজা ও ধার নেওয়ার ডিজিটাল লাইব্রেরি।","https://openlibrary.org/"],
["DOAJ","Research & Learning","Open-access academic journal directory।","https://doaj.org/"],
["AlternativeTo","Research & Learning","সফটওয়্যার ও অ্যাপের বিকল্প খুঁজুন।","https://alternativeto.net/"],
["JustWatch","Research & Learning","কোন streaming service-এ কোন title আছে দেখুন।","https://www.justwatch.com/"],
["Internet Archive","Research & Learning","ওয়েব, বই, অডিও ও অন্যান্য ডিজিটাল আর্কাইভ।","https://archive.org/"],
["Project Gutenberg","Research & Learning","Public-domain ই-বুকের সংগ্রহ।","https://www.gutenberg.org/"],
["OpenStax","Research & Learning","বিনামূল্যের peer-reviewed textbook।","https://openstax.org/"],
["Open Culture","Research & Learning","বিনামূল্যের কোর্স, শিক্ষা ও সাংস্কৃতিক রিসোর্স।","https://www.openculture.com/"],
["WolframAlpha","Research & Learning","গণনা, তথ্য ও জ্ঞানভিত্তিক প্রশ্নের computational engine।","https://www.wolframalpha.com/"],
["Photopea","Image, Video & Design","ব্রাউজারে image editing tool।","https://www.photopea.com/"],
["Squoosh","Image, Video & Design","ছবি compress ও format optimize করুন।","https://squoosh.app/"],
["remove.bg","Image, Video & Design","ছবির background অপসারণের টুল।","https://www.remove.bg/"],
["Cleanup.pictures","Image, Video & Design","ছবির অনাকাঙ্ক্ষিত বস্তু সরানোর editor।","https://cleanup.pictures/"],
["Unscreen","Image, Video & Design","ভিডিও background removal service।","https://www.unscreen.com/"],
["Carbon","Image, Video & Design","সুন্দর code screenshot তৈরি করুন।","https://carbon.now.sh/"],
["Ray.so","Image, Video & Design","কোডের visual snippet তৈরি করুন।","https://ray.so/"],
["Shots","Image, Video & Design","ডিজিটাল পণ্যের mockup ও presentation visual।","https://shots.so/"],
["Smartmockups","Image, Video & Design","ডিভাইস ও প্রোডাক্ট mockup তৈরি করুন।","https://smartmockups.com/"],
["Have I Been Pwned","Security & Privacy","ইমেইল address পরিচিত data breach-এ আছে কি না যাচাই করুন।","https://haveibeenpwned.com/"],
["VirusTotal","Security & Privacy","ফাইল ও URL-এর security reputation পরীক্ষা করুন।","https://www.virustotal.com/"],
["Privnote","Security & Privacy","একবার পড়ার পর মুছে যায় এমন note link তৈরি করে। সংবেদনশীল তথ্যের জন্য ঝুঁকি বিবেচনা করুন।","https://privnote.com/"],
["Temp-Mail","Security & Privacy","সাময়িক email inbox service; গুরুত্বপূর্ণ account-এর জন্য নয়।","https://temp-mail.org/"],
["File.io","Security & Privacy","সাময়িক file sharing service।","https://www.file.io/"],
["Archive.today","Security & Privacy","ওয়েবপেজের snapshot সংরক্ষণের সেবা।","https://archive.ph/"],
["Radio Garden","Music & Focus","বিশ্বজুড়ে radio station শুনুন।","https://radio.garden/"],
["Every Noise","Music & Focus","বিভিন্ন music genre অন্বেষণ করুন।","https://everynoise.com/"],
["Tunefind","Music & Focus","টিভি শো ও সিনেমার soundtrack খুঁজুন।","https://www.tunefind.com/"],
["Music for Programming","Music & Focus","কাজের সময় শোনার জন্য curated music stream।","https://musicforprogramming.net/"],
["myNoise","Music & Focus","কাস্টমাইজযোগ্য ambient sound তৈরি করুন।","https://mynoise.net/"],
["Coffitivity","Music & Focus","ক্যাফের ambience sound শুনুন।","https://coffitivity.com/"],
["Elicit","AI & Research","গবেষণাভিত্তিক প্রশ্ন ও paper review-এ সহায়ক AI tool।","https://elicit.org/"],
["Consensus","AI & Research","বৈজ্ঞানিক গবেষণার ভিত্তিতে উত্তর খুঁজুন।","https://consensus.app/"],
["Connected Papers","AI & Research","গবেষণাপত্রের মধ্যে সম্পর্কের visual graph।","https://www.connectedpapers.com/"],
["Semantic Scholar","AI & Research","AI-সহায়ক academic search engine।","https://www.semanticscholar.org/"],
["SciSpace","AI & Research","গবেষণাপত্র পড়া ও বোঝার সহায়ক টুল।","https://scispace.com/"],
["Summarize.tech","AI & Research","দীর্ঘ ভিডিওর সংক্ষিপ্তসার পেতে সহায়ক সেবা।","https://www.summarize.tech/"],
["Phind","Developer Tools","ডেভেলপারদের জন্য AI-সহায়ক search।","https://www.phind.com/"],
["Regex101","Developer Tools","Regular expression লিখুন, পরীক্ষা করুন ও ব্যাখ্যা দেখুন।","https://regex101.com/"],
["Code Beautify","Developer Tools","কোড ও ডেটা format/beautify করুন।","https://codebeautify.org/"],
["JSON Formatter","Developer Tools","JSON format ও validate করুন।","https://jsonformatter.org/"],
["ExplainShell","Developer Tools","Linux shell command-এর অংশগুলো ব্যাখ্যা করে।","https://explainshell.com/"],
["SimilarSites","Productivity","একটি ওয়েবসাইটের মতো আরও সাইট খুঁজে পেতে সাহায্য করে।","https://www.similarsites.com/"],
["Raindrop.io","Productivity","Bookmarks সংগ্রহ ও সংগঠিত করুন।","https://raindrop.io/"],
["Downdetector","Productivity","অনলাইন service outage report দেখুন।","https://downdetector.com/"],
["TinEye","Productivity","Reverse image search দিয়ে ছবির অনলাইন উপস্থিতি খুঁজুন।","https://tineye.com/"],
["Fast.com","Productivity","ইন্টারনেট download speed পরীক্ষা করুন।","https://fast.com/"],
["Smallpdf","Productivity","PDF-এর সাধারণ কাজের অনলাইন টুল; কিছু ফিচার সীমিত হতে পারে।","https://smallpdf.com/"],
["iLovePDF","Productivity","PDF merge, split ও convert করার টুল।","https://www.ilovepdf.com/"],
["10 Minute Mail","Productivity","স্বল্প সময়ের জন্য temporary email inbox।","https://10minutemail.com/"]
];
const categories=["সবগুলো","Research & Learning","AI & Research","Image, Video & Design","Security & Privacy","Music & Focus","Developer Tools","Productivity"];
let activeCategory="সবগুলো";
const grid=document.getElementById("toolGrid");
const search=document.getElementById("toolSearch");
const count=document.getElementById("resultCount");
const empty=document.getElementById("emptyState");
const filters=document.getElementById("categoryFilters");
const categoryFor=t=>t[1]==="Research & Learning"?"Research & Learning":t[1];
function renderFilters(){filters.innerHTML=categories.map(c=>'<button class="filter-chip '+(c===activeCategory?'active':'')+'" type="button" data-category="'+c+'">'+(c==="সবগুলো"?"সবগুলো":c)+'</button>').join("");}
function renderTools(){
 const q=search.value.trim().toLocaleLowerCase();
 const shown=tools.filter(t=>(activeCategory==="সবগুলো"||t[1]===activeCategory)&&t.join(" ").toLocaleLowerCase().includes(q));
 grid.innerHTML=shown.map((t,i)=>'<article class="tool-card"><div class="tool-icon">'+String(t[0].replace(/[^A-Za-z0-9]/g,"").slice(0,1)||"✦").toUpperCase()+'</div><div class="tool-content"><h3>'+t[0]+'</h3><p>'+t[2]+'</p><a href="'+t[3]+'" target="_blank" rel="noopener noreferrer">ওয়েবসাইট খুলুন ↗</a></div></article>').join("");
 count.textContent=shown.length+" / "+tools.length+"টি টুল";
 empty.hidden=shown.length!==0;
}
filters.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;renderFilters();renderTools();});
search.addEventListener("input",renderTools);
document.addEventListener("keydown",e=>{if(e.key==="/"&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();search.focus();}});
document.getElementById("year").textContent=new Date().getFullYear();
renderFilters();renderTools();