// Dad's temporary Roblox rules, changed from chat. Times are UTC (Pakistan time is UTC+5).
// rbxResetAt: Roblox minutes earned before this moment no longer count.
// only: until this moment, only this subject's exams earn Roblox time.
const RULES={
  rbxResetAt:Date.parse('2026-12-07T10:14:00Z'),
  // Exam dates (Pakistan dates). Used when the settings sheet has no date for that subject.
  exams:[{child:'*',subject:'Urdu',examDate:'2026-12-08'},{child:'*',subject:'English',examDate:'2026-12-09'}],
  only:{subject:'urdu',name:'Urdu',until:Date.parse('2026-12-08T09:00:00Z')}
};
