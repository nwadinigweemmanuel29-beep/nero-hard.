const quotes = [
  // NERO HARD original reflections
  {category:"discipline",text:"Discipline is choosing the life you want over the comfort you want today.",source:"NERO HARD Original"},
  {category:"discipline",text:"Your habits are quietly voting for the person you are becoming.",source:"NERO HARD Original"},
  {category:"discipline",text:"Do it with low motivation. Keep your word to yourself.",source:"NERO HARD Original"},
  {category:"discipline",text:"Consistency turns ordinary effort into uncommon progress.",source:"NERO HARD Original"},
  {category:"discipline",text:"The standard you keep when nobody is watching is the standard that shapes you.",source:"NERO HARD Original"},
  {category:"discipline",text:"Stop negotiating with the work you know you need to do.",source:"NERO HARD Original"},
  {category:"discipline",text:"A focused hour can do more than a distracted day.",source:"NERO HARD Original"},
  {category:"discipline",text:"You do not need a perfect mood to make a meaningful move.",source:"NERO HARD Original"},
  {category:"discipline",text:"Protect your time like it is part of your future. It is.",source:"NERO HARD Original"},
  {category:"discipline",text:"Let your routine carry you on the days inspiration does not show up.",source:"NERO HARD Original"},
  {category:"discipline",text:"Every promise you keep to yourself builds self-respect.",source:"NERO HARD Original"},
  {category:"discipline",text:"Progress is often quiet, repetitive and worth it.",source:"NERO HARD Original"},
  {category:"strength",text:"You were not built to surrender every time the road gets difficult.",source:"NERO HARD Original"},
  {category:"strength",text:"A hard season can shape you without defining you.",source:"NERO HARD Original"},
  {category:"strength",text:"Rest if you need to. Do not mistake a pause for the end.",source:"NERO HARD Original"},
  {category:"strength",text:"Courage is taking the next step while the whole path is still unclear.",source:"NERO HARD Original"},
  {category:"strength",text:"You have survived days you once thought would break you. Keep growing.",source:"NERO HARD Original"},
  {category:"strength",text:"Be calm under pressure and honest about what needs to change.",source:"NERO HARD Original"},
  {category:"strength",text:"Your setbacks are chapters, not your whole story.",source:"NERO HARD Original"},
  {category:"strength",text:"Strong people ask for help, learn, recover and rise again.",source:"NERO HARD Original"},
  {category:"strength",text:"Do not let one difficult moment make a decision for your whole life.",source:"NERO HARD Original"},
  {category:"strength",text:"Carry your lessons forward, not your shame.",source:"NERO HARD Original"},
  {category:"legacy",text:"Build quietly. Let the fruit of your work introduce you.",source:"NERO HARD Original"},
  {category:"legacy",text:"Make choices your future self will be grateful for.",source:"NERO HARD Original"},
  {category:"legacy",text:"A meaningful legacy is built in the small things done with care.",source:"NERO HARD Original"},
  {category:"legacy",text:"Do not chase applause at the cost of your purpose.",source:"NERO HARD Original"},
  {category:"legacy",text:"Leave people better, build things that matter and keep your values.",source:"NERO HARD Original"},
  {category:"legacy",text:"Your name gains meaning through the way you live.",source:"NERO HARD Original"},
  {category:"legacy",text:"Think beyond today, but honour the work today requires.",source:"NERO HARD Original"},
  {category:"legacy",text:"Success means little if you lose the character that brought you there.",source:"NERO HARD Original"},
  {category:"legacy",text:"Build a life that reflects your values, not just your image.",source:"NERO HARD Original"},
  {category:"legacy",text:"Let purpose be louder than your need to prove yourself.",source:"NERO HARD Original"},
  // Bible verses: King James Version (KJV)
  {category:"faith",text:"Trust in the LORD with all thine heart; and lean not unto thine own understanding.",source:"Proverbs 3:5 (KJV)"},
  {category:"faith",text:"In all thy ways acknowledge him, and he shall direct thy paths.",source:"Proverbs 3:6 (KJV)"},
  {category:"faith",text:"I can do all things through Christ which strengtheneth me.",source:"Philippians 4:13 (KJV)"},
  {category:"faith",text:"The LORD is my shepherd; I shall not want.",source:"Psalm 23:1 (KJV)"},
  {category:"faith",text:"The LORD is my light and my salvation; whom shall I fear?",source:"Psalm 27:1 (KJV)"},
  {category:"faith",text:"Wait on the LORD: be of good courage, and he shall strengthen thine heart.",source:"Psalm 27:14 (KJV)"},
  {category:"faith",text:"Be still, and know that I am God.",source:"Psalm 46:10 (KJV)"},
  {category:"faith",text:"God is our refuge and strength, a very present help in trouble.",source:"Psalm 46:1 (KJV)"},
  {category:"faith",text:"Thy word is a lamp unto my feet, and a light unto my path.",source:"Psalm 119:105 (KJV)"},
  {category:"faith",text:"Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",source:"Psalm 37:5 (KJV)"},
  {category:"faith",text:"They that wait upon the LORD shall renew their strength.",source:"Isaiah 40:31 (KJV)"},
  {category:"faith",text:"Fear thou not; for I am with thee: be not dismayed; for I am thy God.",source:"Isaiah 41:10 (KJV)"},
  {category:"faith",text:"When thou passest through the waters, I will be with thee.",source:"Isaiah 43:2 (KJV)"},
  {category:"faith",text:"For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil.",source:"Jeremiah 29:11 (KJV)"},
  {category:"faith",text:"The joy of the LORD is your strength.",source:"Nehemiah 8:10 (KJV)"},
  {category:"faith",text:"With God all things are possible.",source:"Matthew 19:26 (KJV)"},
  {category:"faith",text:"Seek ye first the kingdom of God, and his righteousness.",source:"Matthew 6:33 (KJV)"},
  {category:"faith",text:"Ask, and it shall be given you; seek, and ye shall find.",source:"Matthew 7:7 (KJV)"},
  {category:"faith",text:"Come unto me, all ye that labour and are heavy laden, and I will give you rest.",source:"Matthew 11:28 (KJV)"},
  {category:"faith",text:"Let not your heart be troubled: ye believe in God, believe also in me.",source:"John 14:1 (KJV)"},
  {category:"faith",text:"Peace I leave with you, my peace I give unto you.",source:"John 14:27 (KJV)"},
  {category:"faith",text:"And we know that all things work together for good to them that love God.",source:"Romans 8:28 (KJV)"},
  {category:"faith",text:"If God be for us, who can be against us?",source:"Romans 8:31 (KJV)"},
  {category:"faith",text:"Be not overcome of evil, but overcome evil with good.",source:"Romans 12:21 (KJV)"},
  {category:"faith",text:"Walk by faith, not by sight.",source:"2 Corinthians 5:7 (KJV)"},
  {category:"faith",text:"My grace is sufficient for thee: for my strength is made perfect in weakness.",source:"2 Corinthians 12:9 (KJV)"},
  {category:"faith",text:"Be strong in the Lord, and in the power of his might.",source:"Ephesians 6:10 (KJV)"},
  {category:"faith",text:"I have fought a good fight, I have finished my course, I have kept the faith.",source:"2 Timothy 4:7 (KJV)"},
  {category:"faith",text:"Let us not be weary in well doing: for in due season we shall reap, if we faint not.",source:"Galatians 6:9 (KJV)"},
  {category:"faith",text:"The LORD is good, a strong hold in the day of trouble; and he knoweth them that trust in him.",source:"Nahum 1:7 (KJV)"},
  {category:"faith",text:"If any of you lack wisdom, let him ask of God.",source:"James 1:5 (KJV)"},
  {category:"faith",text:"Cast all your care upon him; for he careth for you.",source:"1 Peter 5:7 (KJV)"},
  {category:"faith",text:"The LORD shall fight for you, and ye shall hold your peace.",source:"Exodus 14:14 (KJV)"},
  {category:"faith",text:"Be strong and of a good courage; be not afraid, neither be thou dismayed.",source:"Joshua 1:9 (KJV)"},
  {category:"faith",text:"I will bless the LORD at all times: his praise shall continually be in my mouth.",source:"Psalm 34:1 (KJV)"},
  {category:"faith",text:"Create in me a clean heart, O God; and renew a right spirit within me.",source:"Psalm 51:10 (KJV)"},
  {category:"faith",text:"The steps of a good man are ordered by the LORD.",source:"Psalm 37:23 (KJV)"},
  {category:"faith",text:"But they that seek the LORD shall not want any good thing.",source:"Psalm 34:10 (KJV)"},
  {category:"faith",text:"Let all that you do be done with charity.",source:"1 Corinthians 16:14 (KJV)"},
  {category:"faith",text:"Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",source:"Philippians 4:6 (KJV)"},
  {category:"faith",text:"And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",source:"Philippians 4:7 (KJV)"},
  {category:"faith",text:"The LORD is nigh unto all them that call upon him.",source:"Psalm 145:18 (KJV)"},
  {category:"faith",text:"Blessed are the pure in heart: for they shall see God.",source:"Matthew 5:8 (KJV)"},
  {category:"faith",text:"Let your light so shine before men, that they may see your good works.",source:"Matthew 5:16 (KJV)"},
  {category:"faith",text:"For we walk by faith, not by sight.",source:"2 Corinthians 5:7 (KJV)"},
  {category:"faith",text:"The LORD is my strength and my shield; my heart trusted in him, and I am helped.",source:"Psalm 28:7 (KJV)"}
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/quotes") {
      const category = url.searchParams.get("category");
      const selected = category && category !== "all"
        ? quotes.filter(quote => quote.category === category)
        : quotes;
      return Response.json(
        { brand: "NERO HARD", total: selected.length, quotes: selected },
        { headers: { "Cache-Control": "public, max-age=300" } }
      );
    }
    if (url.pathname === "/api/health") {
      return Response.json({ status: "ok", service: "NERO HARD Worker", quoteCount: quotes.length });
    }
    return env.ASSETS.fetch(request);
  }
};
