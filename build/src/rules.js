// Dad's temporary Roblox rules, changed from chat. Times are UTC (Pakistan time is UTC+5).
// rbxResetAt: Roblox minutes earned before this moment no longer count.
// only: list of windows; between from and until, only that subject's exams earn Roblox time.
const RULES={
  rbxResetAt:Date.parse('2026-12-11T16:58:00Z'),
  // Exam dates (Pakistan dates). Used when the settings sheet has no date for that subject.
  exams:[{child:'*',subject:'Urdu',examDate:'2026-12-08'},{child:'*',subject:'English',examDate:'2026-12-09'},{child:'*',subject:'Science',examDate:'2026-12-10'},{child:'*',subject:'Social Studies',examDate:'2026-12-11'},{child:'*',subject:'Islamiyat',examDate:'2026-12-14'}],
  only:[
    {subject:'urdu',name:'Urdu',until:Date.parse('2026-12-08T08:45:00Z')},
    {subject:'english',name:'English',from:Date.parse('2026-12-08T08:45:00Z'),until:Date.parse('2026-12-08T19:00:00Z')},
    {subject:'science',name:'Science',from:Date.parse('2026-12-08T19:00:00Z'),until:Date.parse('2026-12-10T09:00:00Z')},
    {subject:'social-studies',name:'Social Studies',from:Date.parse('2026-12-10T09:00:00Z'),until:Date.parse('2026-12-11T07:00:00Z')},
    {subject:'islamiyat',name:'Islamiyat',from:Date.parse('2026-12-11T07:00:00Z'),until:Date.parse('2026-12-14T07:00:00Z')}
  ]
};
