// ============================================================
// COMPLAINT MANAGEMENT SYSTEM — Shared Data Store
// ============================================================

const CMS = {
  // ──────────────────────────────────────────
  // Complaints Database (mock)
  // ──────────────────────────────────────────
  complaints: [
    { id: 'CMP-2024-001', title: 'Payment not processed after 3 attempts', category: 'billing', priority: 'critical', status: 'open', agent: 'Sarah Chen', dept: 'Finance', created: '2024-04-14T08:22:00', updated: '2024-04-14T09:10:00', customer: 'Alicia Monroe', email: 'a.monroe@email.com', description: 'Customer made 3 payment attempts on April 13. All were declined despite valid card. Bank confirmed no blocks.', resolution: null, votes: 12 },
    { id: 'CMP-2024-002', title: 'App crashes on iOS 17 when uploading images', category: 'technical', priority: 'high', status: 'in_progress', agent: 'Marcus Webb', dept: 'Engineering', created: '2024-04-13T14:10:00', updated: '2024-04-14T11:30:00', customer: 'Dev Team - Reported by James L.', email: 'james.l@startup.io', description: 'On iOS 17.4+, the app crashes with SIGABRT when opening the image picker from the profile section.', resolution: null, votes: 34 },
    { id: 'CMP-2024-003', title: 'Order delivered to wrong address', category: 'delivery', priority: 'high', status: 'under_review', agent: 'Nina Patel', dept: 'Logistics', created: '2024-04-13T09:05:00', updated: '2024-04-13T16:00:00', customer: 'Thomas Grant', email: 'tgrant@mail.com', description: 'Order #ORD-99821 was delivered to a different address. Customer home address was correct in the system.', resolution: null, votes: 8 },
    { id: 'CMP-2024-004', title: 'Subscription plan downgrade not reflecting', category: 'billing', priority: 'medium', status: 'resolved', agent: 'Sarah Chen', dept: 'Finance', created: '2024-04-12T11:30:00', updated: '2024-04-13T10:00:00', customer: 'Lucille Hartman', email: 'l.hartman@biz.com', description: 'Plan was downgraded from Pro to Basic on the 10th but billing still shows Pro rate.', resolution: 'Refund issued. Billing cycle corrected manually.', votes: 5 },
    { id: 'CMP-2024-005', title: 'Search results returning irrelevant products', category: 'product', priority: 'medium', status: 'in_progress', agent: 'Alex Rivera', dept: 'Product', created: '2024-04-12T08:00:00', updated: '2024-04-13T08:45:00', customer: 'Multiple users', email: 'support@cms.io', description: 'Search indexing appears broken after latest deployment. "laptop" query returns "chair" products.', resolution: null, votes: 47 },
    { id: 'CMP-2024-006', title: 'Customer support chat not connecting', category: 'service', priority: 'low', status: 'resolved', agent: 'Oliver Kim', dept: 'Support', created: '2024-04-11T15:22:00', updated: '2024-04-12T09:00:00', customer: 'Emily Zhao', email: 'emily.z@connect.net', description: 'Chat widget fails to load on Chrome 124. Works on Firefox and Safari.', resolution: 'Identified Chrome 124 CSP issue. Updated headers deployed.', votes: 3 },
    { id: 'CMP-2024-007', title: 'Invoice PDF not generating for EU customers', category: 'billing', priority: 'high', status: 'open', agent: null, dept: null, created: '2024-04-14T10:00:00', updated: '2024-04-14T10:00:00', customer: 'Pierre Leblanc', email: 'pierre@eucomp.eu', description: 'EU customers cannot download invoice PDFs. Error: "Locale not supported".', resolution: null, votes: 19 },
    { id: 'CMP-2024-008', title: 'Dark mode toggling causes UI flicker', category: 'technical', priority: 'low', status: 'open', agent: null, dept: null, created: '2024-04-14T07:45:00', updated: '2024-04-14T07:45:00', customer: 'Yuki Tanaka', email: 'yuki.t@designco.jp', description: 'When toggling dark mode, the UI flickers for ~500ms. Reproducible on all browsers.', resolution: null, votes: 7 },
    { id: 'CMP-2024-009', title: 'API rate limit too restrictive for enterprise', category: 'product', priority: 'medium', status: 'under_review', agent: 'Alex Rivera', dept: 'Product', created: '2024-04-12T16:00:00', updated: '2024-04-13T12:00:00', customer: 'DataSync Corp', email: 'tech@datasync.com', description: 'Enterprise plan allows 1000 req/min but our integration requires 3000 req/min during peak hours.', resolution: null, votes: 22 },
    { id: 'CMP-2024-010', title: 'Password reset email not arriving', category: 'service', priority: 'medium', status: 'resolved', agent: 'Oliver Kim', dept: 'Support', created: '2024-04-11T09:00:00', updated: '2024-04-11T11:30:00', customer: 'Robert Nguyen', email: 'rob.n@email.com', description: 'Password reset emails going to spam on Gmail.', resolution: 'Updated DKIM/SPF records. Email deliverability confirmed.', votes: 11 },
  ],

  // ──────────────────────────────────────────
  // Agents
  // ──────────────────────────────────────────
  agents: [
    { id: 'AGT-001', name: 'Sarah Chen', dept: 'Finance', avatar: 'SC', active: 12, resolved: 248, rating: 4.9 },
    { id: 'AGT-002', name: 'Marcus Webb', dept: 'Engineering', avatar: 'MW', active: 8, resolved: 193, rating: 4.7 },
    { id: 'AGT-003', name: 'Nina Patel', dept: 'Logistics', avatar: 'NP', active: 6, resolved: 175, rating: 4.8 },
    { id: 'AGT-004', name: 'Alex Rivera', dept: 'Product', avatar: 'AR', active: 9, resolved: 211, rating: 4.6 },
    { id: 'AGT-005', name: 'Oliver Kim', dept: 'Support', avatar: 'OK', active: 5, resolved: 304, rating: 4.9 },
  ],

  // ──────────────────────────────────────────
  // Timeline events per complaint
  // ──────────────────────────────────────────
  timelines: {
    'CMP-2024-001': [
      { time: 'Apr 14, 08:22', text: 'Complaint submitted by customer', type: 'indigo', icon: '📋' },
      { time: 'Apr 14, 08:35', text: 'Auto-triaged as Critical priority by AI classifier', type: 'red', icon: '🤖' },
      { time: 'Apr 14, 09:00', text: 'Assigned to Sarah Chen (Finance)', type: 'indigo', icon: '👤' },
      { time: 'Apr 14, 09:10', text: 'Agent contacted payment gateway team. Investigating…', type: 'amber', icon: '🔍' },
    ],
    'CMP-2024-002': [
      { time: 'Apr 13, 14:10', text: 'Complaint submitted with crash log attached', type: 'indigo', icon: '📋' },
      { time: 'Apr 13, 14:30', text: 'Reviewed by Engineering triage bot. Classified as High', type: 'amber', icon: '🤖' },
      { time: 'Apr 13, 15:00', text: 'Assigned to Marcus Webb', type: 'indigo', icon: '👤' },
      { time: 'Apr 13, 17:00', text: 'Root cause identified: AVAssetWriter conflict in iOS 17.4', type: 'green', icon: '✅' },
      { time: 'Apr 14, 11:30', text: 'Fix deployed to staging. QA in progress', type: 'amber', icon: '🔧' },
    ],
  },

  // ──────────────────────────────────────────
  // Notifications
  // ──────────────────────────────────────────
  notifications: [
    { id: 1, title: 'New Critical Complaint', desc: 'CMP-2024-001 requires immediate attention', icon: '🚨', time: '2m ago', unread: true },
    { id: 2, title: 'Complaint Escalated', desc: 'CMP-2024-005 escalated by customer', icon: '⬆️', time: '11m ago', unread: true },
    { id: 3, title: 'SLA Breach Warning', desc: 'CMP-2024-007 approaching 4h SLA limit', icon: '⏰', time: '32m ago', unread: true },
    { id: 4, title: 'Complaint Resolved', desc: 'CMP-2024-006 marked resolved by Oliver Kim', icon: '✅', time: '1h ago', unread: false },
    { id: 5, title: 'Agent Assigned', desc: 'Sarah Chen picked up 3 new complaints', icon: '👤', time: '2h ago', unread: false },
  ],

  // ──────────────────────────────────────────
  // Categories
  // ──────────────────────────────────────────
  categories: [
    { id: 'billing', label: 'Billing', icon: '💳', class: 'cat-billing' },
    { id: 'technical', label: 'Technical', icon: '🔧', class: 'cat-technical' },
    { id: 'delivery', label: 'Delivery', icon: '📦', class: 'cat-delivery' },
    { id: 'product', label: 'Product', icon: '🏷️', class: 'cat-product' },
    { id: 'service', label: 'Customer Service', icon: '🎧', class: 'cat-service' },
    { id: 'other', label: 'Other', icon: '📝', class: 'cat-other' },
  ],

  // ──────────────────────────────────────────
  // Helpers
  // ──────────────────────────────────────────
  getStats() {
    const all = this.complaints;
    return {
      total: all.length,
      open: all.filter(c => c.status === 'open').length,
      inProgress: all.filter(c => c.status === 'in_progress').length,
      resolved: all.filter(c => c.status === 'resolved').length,
      critical: all.filter(c => c.priority === 'critical').length,
    };
  },

  getStatusLabel(s) {
    return { open: 'Open', in_progress: 'In Progress', under_review: 'Under Review', resolved: 'Resolved' }[s] || s;
  },

  getStatusClass(s) {
    return { open: 'badge-open', in_progress: 'badge-progress', under_review: 'badge-review', resolved: 'badge-resolved' }[s] || '';
  },

  getPriorityClass(p) {
    return { critical: 'badge-critical', high: 'badge-high', medium: 'badge-medium', low: 'badge-low' }[p] || '';
  },

  getCategoryInfo(id) {
    return this.categories.find(c => c.id === id) || { label: id, icon: '📝', class: 'cat-other' };
  },

  generateId() {
    const next = this.complaints.length + 1;
    return `CMP-2024-0${String(next).padStart(2, '0')}`;
  },

  addComplaint(data) {
    const c = {
      id: `CMP-2024-0${String(this.complaints.length + 1).padStart(2, '0')}`,
      ...data,
      status: 'open',
      agent: null,
      dept: null,
      created: new Date().toISOString(),
      updated: new Date().toISOString(),
      resolution: null,
      votes: 0,
    };
    this.complaints.unshift(c);
    this.timelines[c.id] = [
      { time: new Date().toLocaleTimeString(), text: 'Complaint submitted', type: 'indigo', icon: '📋' },
    ];
    return c;
  },

  formatDate(iso) {
    return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  },
};
