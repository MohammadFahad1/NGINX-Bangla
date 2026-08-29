// এই ফাইলে পুরো Nginx কোর্সের অধ্যায় তালিকা সংরক্ষিত আছে — সব পেজ এটি শেয়ার করে
const COURSE_MODULES = [
  {
    group: "শুরুর কথা",
    items: [
      { id: "home", title: "হোম", file: "index.html", level: null },
    ],
  },
  {
    group: "পর্ব ১ · ভিত্তি",
    items: [
      { id: "ch01", title: "ভূমিকা ও ইনস্টলেশন", file: "pages/01-porichiti.html", level: "বেসিক" },
      { id: "ch02", title: "কনফিগারেশনের গঠন", file: "pages/02-config-basics.html", level: "বেসিক" },
      { id: "ch03", title: "সার্ভার ব্লক ও ভার্চুয়াল হোস্টিং", file: "pages/03-server-blocks.html", level: "বেসিক" },
      { id: "ch04", title: "Location ব্লক ও রাউটিং", file: "pages/04-location-routing.html", level: "বেসিক→মধ্যম" },
    ],
  },
  {
    group: "পর্ব ২ · কোর ফিচার",
    items: [
      { id: "ch05", title: "স্ট্যাটিক ফাইল ও পারফরম্যান্স", file: "pages/05-static-performance.html", level: "মধ্যম" },
      { id: "ch06", title: "রিভার্স প্রক্সি", file: "pages/06-reverse-proxy.html", level: "মধ্যম" },
      { id: "ch07", title: "লোড ব্যালেন্সিং", file: "pages/07-load-balancing.html", level: "মধ্যম→অ্যাডভান্সড" },
    ],
  },
  {
    group: "পর্ব ৩ · নিরাপত্তা ও স্পিড",
    items: [
      { id: "ch08", title: "SSL/TLS ও HTTPS", file: "pages/08-ssl-tls.html", level: "মধ্যম→অ্যাডভান্সড" },
      { id: "ch09", title: "ক্যাশিং", file: "pages/09-caching.html", level: "অ্যাডভান্সড" },
      { id: "ch10", title: "সিকিউরিটি ও হার্ডেনিং", file: "pages/10-security.html", level: "অ্যাডভান্সড" },
    ],
  },
  {
    group: "পর্ব ৪ · রিয়েল-ওয়ার্ল্ড ডিপ্লয়মেন্ট",
    items: [
      { id: "ch11", title: "WebSocket ও রিয়েলটাইম প্রক্সিং", file: "pages/11-websocket-proxy.html", level: "মধ্যম→অ্যাডভান্সড" },
      { id: "ch12", title: "প্রফেশনাল প্রজেক্ট স্ট্রাকচার", file: "pages/12-project-structure.html", level: "মধ্যম→অ্যাডভান্সড" },
      { id: "ch13", title: "লগিং, মনিটরিং ও ডিবাগিং", file: "pages/13-logging-debugging.html", level: "অ্যাডভান্সড" },
    ],
  },
];
