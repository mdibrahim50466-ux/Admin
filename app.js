(function mountAdminShell() {
  const adminMount = document.getElementById('admin-root');
  if (!adminMount) return;
  adminMount.outerHTML = `
  <div id="toast" class="toast">Saved!</div>

  <div id="login-screen">
    <div class="login-card">
      <div class="login-icon-box"><i class="fas fa-user-shield"></i></div>
      <div class="login-title">Admin Worker Login</div>
      <div class="login-sub">এডমিন ইমেইল এবং পাসওয়ার্ড দিয়ে লগইন করুন</div>
      <div id="login-error" class="login-err"></div>
      <div class="form-group">
        <label><i class="fas fa-envelope" style="color:var(--rose); margin-right:5px;"></i> Admin Email</label>
        <input type="email" id="login-email" placeholder="admin@example.com">
      </div>
      <div class="form-group" style="margin-bottom:18px;">
        <label><i class="fas fa-lock" style="color:var(--rose); margin-right:5px;"></i> Password</label>
        <input type="password" id="login-password" placeholder="••••••••" onkeydown="if(event.key==='Enter')loginAdmin()">
      </div>
      <button id="login-btn" class="btn" onclick="loginAdmin()"><i class="fas fa-right-to-bracket"></i> Sign In</button>
    </div>
  </div>

  <div id="admin-app-root">
    <div id="drawer-backdrop" class="drawer-backdrop" onclick="toggleDrawer(false)"></div>

    <aside id="sidebar-drawer" class="sidebar-drawer">
      <div>
        <div class="drawer-hero-card">
          <div class="drawer-hero-icon"><i class="fas fa-user-shield"></i></div>
          <h3>Admin Worker</h3>
          <p id="admin-logged-email">Control &amp; Management Center</p>
        </div>

        <div class="drawer-menu-list">
          <div class="drawer-item active" data-view="dashboard" onclick="openView('dashboard', 'ড্যাশবোর্ড')">
            <div class="drawer-item-left"><i class="fas fa-chart-pie"></i><span>Dashboard</span></div>
          </div>
          <div class="drawer-item" data-view="users" onclick="openView('users', 'ইউজার ম্যানেজমেন্ট')">
            <div class="drawer-item-left"><i class="fas fa-users"></i><span>Users</span></div>
            <span class="drawer-badge" id="nav-badge-users">0</span>
          </div>
          <div class="drawer-item" data-view="withdrawals" onclick="openView('withdrawals', 'উত্তোলন রিকুয়েস্ট')">
            <div class="drawer-item-left"><i class="fas fa-wallet"></i><span>Withdrawals</span></div>
            <span class="drawer-badge" id="nav-badge-wd">0</span>
          </div>
          <div class="drawer-item" data-view="methods" onclick="openView('methods', 'পেমেন্ট মেথড')">
            <div class="drawer-item-left"><i class="fas fa-credit-card"></i><span>Payment Methods</span></div>
          </div>
          <div class="drawer-item" data-view="channels" onclick="openView('channels', 'ফোর্স চ্যানেল জয়েন')">
            <div class="drawer-item-left"><i class="fab fa-telegram-plane"></i><span>Force Channels</span></div>
          </div>
          <div class="drawer-item" data-view="tasks" onclick="openView('tasks', 'টাস্ক ম্যানেজার')">
            <div class="drawer-item-left"><i class="fas fa-list-check"></i><span>Tasks Manager</span></div>
          </div>
          <div class="drawer-item" data-view="ads" onclick="openView('ads', 'অ্যাড ও অ্যান্টি-স্কিপ')">
            <div class="drawer-item-left"><i class="fas fa-rectangle-ad"></i><span>Ads & Anti-Skip</span></div>
          </div>
          <div class="drawer-item" data-view="notifications" onclick="openView('notifications', 'নোটিফিকেশন ও ব্রডকাস্ট')">
            <div class="drawer-item-left"><i class="fas fa-bell"></i><span>Notifications</span></div>
          </div>
          <div class="drawer-item" data-view="settings" onclick="openView('settings', 'অ্যাপ সেটিংস')">
            <div class="drawer-item-left"><i class="fas fa-sliders"></i><span>App Settings</span></div>
          </div>
        </div>
      </div>

      <div style="border-top:1px dashed #FECDD3; padding-top:12px;">
        <button class="btn btn-red" onclick="logoutAdmin()"><i class="fas fa-power-off"></i> Logout</button>
      </div>
    </aside>

    <div class="app-shell">
      <div class="header-wrap">
        <div class="top-pill-bar">
          <div class="header-left">
            <div class="header-brand-icon"><i class="fas fa-shield-halved"></i></div>
            <div class="header-title-wrap">
              <h3 id="page-title">ড্যাশবোর্ড</h3>
              <p>Admin Worker Panel</p>
            </div>
          </div>
          <div class="header-actions">
            <button id="btn-admin-refresh" class="dots-menu-btn" onclick="refreshCurrentData()" title="Sync Latest Data">
              <i class="fas fa-rotate"></i>
            </button>
            <button class="dots-menu-btn" onclick="toggleDrawer(true)" title="Open Menu">
              <i class="fas fa-ellipsis-vertical"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="container">

        <div id="view-dashboard" class="view-section active">
          <div class="kpi-grid">
            <div class="kpi-card kpi-users" onclick="openView('users', 'ইউজার ম্যানেজমেন্ট')">
              <div class="kpi-icon"><i class="fas fa-users"></i></div>
              <div class="kpi-val" id="kpi-total-users">0</div>
              <div class="kpi-label">Total Users</div>
              <div class="kpi-sub">সর্বমোট মেম্বার</div>
            </div>
            <div class="kpi-card kpi-pending" onclick="openView('withdrawals', 'উত্তোলন রিকুয়েস্ট')">
              <div class="kpi-icon"><i class="fas fa-clock"></i></div>
              <div class="kpi-val" id="kpi-pending-wd">0</div>
              <div class="kpi-label">Pending Withdraw</div>
              <div class="kpi-sub" id="kpi-pending-amt">0.00 TK</div>
            </div>
            <div class="kpi-card kpi-complete" onclick="openView('withdrawals', 'উত্তোলন রিকুয়েস্ট')">
              <div class="kpi-icon"><i class="fas fa-circle-check"></i></div>
              <div class="kpi-val" id="kpi-complete-wd">0</div>
              <div class="kpi-label">Complete Withdraw</div>
              <div class="kpi-sub" id="kpi-complete-amt">0.00 TK</div>
            </div>
            <div class="kpi-card kpi-tasks" onclick="openView('tasks', 'টাস্ক ম্যানেজার')">
              <div class="kpi-icon"><i class="fas fa-list-check"></i></div>
              <div class="kpi-val" id="kpi-complete-tasks">0</div>
              <div class="kpi-label">Complete Tasks</div>
              <div class="kpi-sub" id="kpi-active-tasks">0 টি সক্রিয় টাস্ক</div>
            </div>
          </div>
        </div>

        <div id="view-users" class="view-section">
          <div class="card">
            <div class="card-head">
              <div class="card-head-left"><i class="fas fa-magnifying-glass"></i> ইউজার খুঁজুন, ব্যালেন্স ও ব্যান/আনব্যান করুন</div>
            </div>
            <div class="search-row">
              <input type="text" id="user-search-input" placeholder="ইউজার আইডি বা নাম দিয়ে সার্চ..." oninput="renderUsersList()" onkeydown="if(event.key==='Enter')searchUserByIdDirect()">
              <button class="btn btn-sm" onclick="searchUserByIdDirect()" title="ID দিয়ে সরাসরি খুঁজুন (1 Read)"><i class="fas fa-search"></i> Find ID</button>
            </div>
            <div id="users-list-container">লোড হচ্ছে...</div>
            <div id="users-load-more-wrap"></div>
          </div>
        </div>

        <div id="view-withdrawals" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-wallet"></i> উত্তোলন ম্যানেজমেন্ট</div></div>
            <div class="filter-row">
              <div class="filter-chip active" onclick="setWdFilter('pending', this)">Pending</div>
              <div class="filter-chip" onclick="setWdFilter('approved', this)">Completed</div>
              <div class="filter-chip" onclick="setWdFilter('rejected', this)">Rejected</div>
            </div>
            <div id="wd-list-container">লোড হচ্ছে...</div>
            <div id="wd-load-more-wrap"></div>
          </div>
        </div>

        <div id="view-methods" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-plus-circle"></i> নতুন পেমেন্ট মেথড যোগ করুন</div></div>
            <div class="form-group"><label>মেথড নাম (Bkash, Nagad, Binance)</label><input type="text" id="pm-name" placeholder="যেমন: Bkash"></div>
            <div class="form-group"><label>লোগো / ইমেজ URL</label><input type="text" id="pm-image" placeholder="https://.../logo.png"></div>
            <div class="row-2">
              <div class="form-group"><label>Minimum Withdraw</label><input type="number" id="pm-min" placeholder="50"></div>
              <div class="form-group"><label>Maximum Withdraw (0 = Unlimited)</label><input type="number" id="pm-max" placeholder="5000"></div>
            </div>
            <button class="btn btn-green" onclick="addPaymentMethod()"><i class="fas fa-plus"></i> Add Payment Method</button>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-credit-card"></i> যুক্ত করা মেথডসমূহ</div></div>
            <div id="pm-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-channels" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-robot"></i> টেলিগ্রাম লাইভ ভেরিফিকেশন (Bot Token)</div></div>
            <div class="form-group">
              <label>Bot Token (লাইভ জয়েন চেকের জন্য - বট চ্যানেলে এডমিন থাকতে হবে)</label>
              <input type="text" id="cfg-bot-token" placeholder="123456789:AAH...">
            </div>
            <button class="btn" onclick="saveBotToken()"><i class="fas fa-floppy-disk"></i> Save Bot Token</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-bullhorn"></i> নতুন ফোর্স জয়েন চ্যানেল যোগ করুন</div></div>
            <div class="form-group"><label>চ্যানেল / গ্রুপের নাম</label><input type="text" id="fc-name" placeholder="যেমন: Official Channel"></div>
            <div class="form-group"><label>চ্যানেল লিংক</label><input type="text" id="fc-link" placeholder="https://t.me/your_channel"></div>
            <div class="form-group"><label>Chat ID বা @Username (প্রাইভেট চ্যানেলের জন্য -100... দিন)</label><input type="text" id="fc-chatid" placeholder="@your_channel বা -100123456789"></div>
            <button class="btn btn-green" onclick="addForceChannel()"><i class="fas fa-plus"></i> Add Force Channel</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-shield-check"></i> চলমান ফোর্স জয়েন চ্যানেলসমূহ</div></div>
            <div id="fc-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-tasks" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-stopwatch"></i> টাস্ক টাইমার সেটিংস (Task Duration)</div></div>
            <div class="form-group">
              <label>টাস্ক টাইমার সময় (সেকেন্ড — যেমন: 5, 10, 15, 20)</label>
              <input type="number" min="1" id="cfg-task-duration" placeholder="15">
            </div>
            <button class="btn" onclick="saveTaskSettings()"><i class="fas fa-floppy-disk"></i> Save Task Timer</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-circle-plus"></i> নতুন টাস্ক যোগ করুন</div></div>
            <div class="form-group"><label>টাস্কের নাম</label><input type="text" id="t-name" placeholder="যেমন: Join Telegram Channel"></div>
            <div class="form-group">
              <label>ভেরিফিকেশন টাইপ (টেলিগ্রাম চ্যানেল/গ্রুপের জন্য Bot Verify দিন)</label>
              <select id="t-verify-type" onchange="toggleTaskChatIdField()">
                <option value="tg_join">Telegram Channel / Group (Bot Verify)</option>
                <option value="web">Normal Link / Website (Timer Only)</option>
              </select>
            </div>
            <div class="row-2">
              <div class="form-group">
                <label>টাস্কের ধরন</label>
                <select id="t-type"><option value="onetime">One-Time (সর্বোচ্চ ১ বার)</option><option value="daily">Daily (প্রতিদিন ১ বার)</option></select>
              </div>
              <div class="form-group"><label>রিওয়ার্ড পরিমাণ</label><input type="number" step="0.01" id="t-reward" placeholder="0.50"></div>
            </div>
            <div class="row-2">
              <div class="form-group"><label>মেম্বার লিমিট (0 = Unlimited)</label><input type="number" id="t-max-limit" placeholder="1000"></div>
              <div class="form-group"><label>কাস্টম টাইমার সেঃ (ঐচ্ছিক)</label><input type="number" min="1" id="t-duration" placeholder="Default"></div>
            </div>
            <div class="form-group"><label>টাস্ক লিংক (URL)</label><input type="text" id="t-url" placeholder="https://t.me/..."></div>
            <div class="form-group" id="t-chatid-wrap">
              <label>Telegram Chat ID / @Username (বটকে চ্যানেলে Admin রাখুন)</label>
              <input type="text" id="t-chatid" placeholder="@your_channel বা প্রাইভেট হলে -100123456789">
            </div>
            <div class="form-group"><label>আইকন ইমেজ URL (ঐচ্ছিক)</label><input type="text" id="t-icon" placeholder="https://.../icon.png"></div>
            <button class="btn btn-green" onclick="addTask()"><i class="fas fa-plus"></i> Add Task</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-list-check"></i> সবগুলো টাস্ক</div></div>
            <div id="tasks-list-container">লোড হচ্ছে...</div>
          </div>
        </div>

        <div id="view-ads" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-shield-cat"></i> অ্যাড সিস্টেম ও অ্যান্টি-স্কিপ কনফিগ</div></div>
            <div class="switch-row">
              <span><i class="fas fa-power-off" style="color:var(--rose); margin-right:6px;"></i> অ্যাড সিস্টেম চালু রাখুন (Ads On/Off)</span>
              <label class="switch"><input type="checkbox" id="cfg-ads-enabled" checked><span class="slider"></span></label>
            </div>
            <div class="row-2">
              <div class="form-group"><label>ডিফল্ট ডেইলি লিমিট</label><input type="number" id="cfg-daily-ad-limit" placeholder="10"></div>
              <div class="form-group"><label>ডিফল্ট রিওয়ার্ড</label><input type="number" step="0.01" id="cfg-ad-reward" placeholder="0.5"></div>
            </div>
            <div class="form-group"><label>🛡️ অ্যান্টি-স্কিপ সময় (সেকেন্ড)</label><input type="number" id="cfg-ad-duration" placeholder="15"></div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin: 16px 0 10px;">
              <b style="font-size:0.9rem; color:var(--text);">অ্যাড স্লটসমূহ (যতগুলো ইচ্ছা যোগ/রিমুভ করুন)</b>
              <button class="btn btn-green btn-sm" onclick="addAdSlotRow()"><i class="fas fa-plus"></i> Add Slot</button>
            </div>
            <div id="ad-slots-editor"></div>
            <div class="row-2" style="margin-top:12px;">
              <button class="btn" onclick="saveAdsConfig()"><i class="fas fa-floppy-disk"></i> Save Ads Config</button>
              <button class="btn btn-red" onclick="clearAllAdSlots()"><i class="fas fa-trash"></i> Remove All Slots</button>
            </div>
          </div>
        </div>

        <div id="view-notifications" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fab fa-telegram-plane"></i> চ্যানেল ও অটো-নোটিফিকেশন সেটিংস</div></div>
            <div class="form-group"><label>Telegram Bot Token (BotFather)</label><input type="text" id="cfg-notif-bot-token" placeholder="123456789:AAH..."></div>
            <div class="form-group"><label>Admin Telegram Chat ID (জয়েন ও উইথড্র অ্যালার্টের জন্য)</label><input type="text" id="cfg-admin-chat-id" placeholder="যেমন: 6110356128"></div>
            <div class="form-group"><label>Payment Proof Channel ID / @Username (Pending ও Paid পোস্টের জন্য)</label><input type="text" id="cfg-payment-channel-id" placeholder="@payment_proof বা -100123456789"></div>

            <div class="switch-row">
              <span><i class="fas fa-user-plus" style="color:var(--rose); margin-right:6px;"></i> নতুন ইউজার জয়েন -> Admin অ্যালার্ট</span>
              <label class="switch"><input type="checkbox" id="cfg-notif-new-user" checked><span class="slider"></span></label>
            </div>
            <div class="switch-row">
              <span><i class="fas fa-list-check" style="color:var(--rose); margin-right:6px;"></i> টাস্ক কমপ্লিট -> User নোটিফিকেশন</span>
              <label class="switch"><input type="checkbox" id="cfg-notif-task-user" checked><span class="slider"></span></label>
            </div>
            <div class="switch-row">
              <span><i class="fas fa-bell" style="color:var(--rose); margin-right:6px;"></i> উইথড্র সাবমিট -> Admin অ্যালার্ট</span>
              <label class="switch"><input type="checkbox" id="cfg-notif-wd-admin" checked><span class="slider"></span></label>
            </div>
            <div class="switch-row">
              <span><i class="fas fa-wallet" style="color:var(--rose); margin-right:6px;"></i> উইথড্র Pending/Paid -> User নোটিফিকেশন</span>
              <label class="switch"><input type="checkbox" id="cfg-notif-wd-user" checked><span class="slider"></span></label>
            </div>
            <div class="switch-row">
              <span><i class="fas fa-bullhorn" style="color:var(--rose); margin-right:6px;"></i> পেমেন্ট প্রুফ চ্যানেল (Pending & Paid)</span>
              <label class="switch"><input type="checkbox" id="cfg-notif-pm-channel" checked><span class="slider"></span></label>
            </div>

            <button class="btn btn-green" onclick="saveNotificationSettings()"><i class="fas fa-floppy-disk"></i> Save Notification Settings</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-paper-plane"></i> ব্রডকাস্ট মেসেজ পাঠান (Broadcast)</div></div>
            <div class="form-group">
              <label>কাদের পাঠাবেন?</label>
              <select id="bc-target" onchange="toggleBroadcastTarget()">
                <option value="all">সব Active ইউজারকে পাঠান (All Users)</option>
                <option value="single">নির্দিষ্ট ১ জন ইউজারকে পাঠান (Single ID)</option>
              </select>
            </div>
            <div class="form-group" id="bc-single-wrap" style="display:none;">
              <label>ইউজার টেলিগ্রাম ID</label>
              <input type="text" id="bc-single-uid" placeholder="যেমন: 6110356128">
            </div>
            <div class="form-group">
              <label>মেসেজ লিখুন (HTML বোল্ড &lt;b&gt;...&lt;/b&gt; সাপোর্ট করে)</label>
              <textarea id="bc-message" rows="4" placeholder="সবাইকে শুভেচ্ছা! নতুন টাস্ক যুক্ত হয়েছে, এখনই চেক করুন..."></textarea>
            </div>
            <div class="row-2">
              <div class="form-group"><label>বাটন নাম (ঐচ্ছিক)</label><input type="text" id="bc-btn-text" placeholder="যেমন: Open App"></div>
              <div class="form-group"><label>বাটন লিংক (ঐচ্ছিক)</label><input type="text" id="bc-btn-url" placeholder="https://t.me/..."></div>
            </div>
            <div id="bc-status-box" style="display:none; background:var(--rose-tint); border:1px solid #FECDD3; border-radius:12px; padding:10px 12px; font-size:0.82rem; font-weight:700; color:var(--rose); margin-bottom:12px; text-align:center;"></div>
            <button id="btn-bc-send" class="btn" onclick="sendBroadcast()"><i class="fas fa-bullhorn"></i> Send Broadcast</button>
          </div>
        </div>

        <div id="view-settings" class="view-section">
          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-screwdriver-wrench"></i> অ্যাপ আপডেট / মেইনটেন্যান্স মোড</div></div>
            <div class="switch-row">
              <span><i class="fas fa-lock" style="color:var(--rose); margin-right:6px;"></i> আপডেটের জন্য অ্যাপ বন্ধ রাখুন</span>
              <label class="switch"><input type="checkbox" id="cfg-maintenance-mode"><span class="slider"></span></label>
            </div>
            <div class="form-group">
              <label>আপডেট নোটিশ মেসেজ</label>
              <textarea id="cfg-maintenance-msg" rows="2" placeholder="সিস্টেম আপডেটের জন্য অ্যাপটি সাময়িকভাবে বন্ধ রাখা হয়েছে।"></textarea>
            </div>
            <button class="btn btn-red" onclick="saveMaintenanceSettings()"><i class="fas fa-floppy-disk"></i> Save Maintenance Status</button>
          </div>

          <div class="card">
            <div class="card-head"><div class="card-head-left"><i class="fas fa-robot"></i> জেনারেল অ্যাপ সেটিংস</div></div>
            <div class="form-group"><label>Bot Username (@ ছাড়া)</label><input type="text" id="cfg-bot-user" placeholder="your_bot"></div>
            <div class="row-2">
              <div class="form-group"><label>Currency Symbol</label><input type="text" id="cfg-currency" placeholder="TK"></div>
              <div class="form-group"><label>Bonus Per Referral</label><input type="number" step="0.01" id="cfg-ref-bonus" placeholder="5"></div>
            </div>
            <div class="row-2">
              <div class="form-group"><label>Default Min Withdraw</label><input type="number" id="cfg-min-wd" placeholder="10"></div>
              <div class="form-group"><label>Min Referrals for Withdraw</label><input type="number" id="cfg-min-wd-ref" placeholder="0"></div>
            </div>
            <div class="form-group"><label>Withdraw Notice Text</label><textarea id="cfg-wd-notice" rows="2" placeholder="২৪ ঘণ্টার মধ্যে পেমেন্ট পাঠানো হবে"></textarea></div>
            <div class="form-group"><label>Tutorial Video Link (YouTube)</label><input type="text" id="cfg-tutorial" placeholder="https://youtube.com/..."></div>
            <div class="form-group"><label>Support Group / Channel Link</label><input type="text" id="cfg-support" placeholder="https://t.me/..."></div>
            <button class="btn" onclick="saveGeneralSettings()"><i class="fas fa-floppy-disk"></i> Save App Settings</button>
          </div>
        </div>

      </div>
    </div>
  </div>`;
})();

const ALLOWED_ADMIN_UID = "7WGmLY3w8aWLR1zldl6XVsXqnP73".trim();
const ALLOWED_ADMIN_EMAIL = "violite@wab.com".trim().toLowerCase();

const firebaseConfig = {
  apiKey: "AIzaSyCG4ugKe8fLO3lRgjj1KKXvalV5GGjjIJY",
  authDomain: "violite-fb7ed.firebaseapp.com",
  projectId: "violite-fb7ed",
  storageBucket: "violite-fb7ed.firebasestorage.app",
  messagingSenderId: "601078688876",
  appId: "1:601078688876:web:6a9a12460711833ae2bc49",
  measurementId: "G-8XXJ02NQQY"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const fs = firebase.firestore();
const SETTINGS_DOC = fs.collection('settings').doc('main');

let isRealAdminVerified = false;
let currentViewId = 'dashboard';
let loadedUsers = {};
let lastUserDocSnap = null;
let hasMoreUsers = false;
let totalUsersCount = 0;

let wdLists = { pending: [], approved: [], rejected: [] };
let wdLoaded = { pending: false, approved: false, rejected: false };
let totalApprovedCountServer = null;

let allTaskCounts = {};
let configData = { adSlots: [], webTasks: {}, forceChannels: {}, paymentMethodsList: {} };
let editableSlots = [];
let lastAdSlotsJson = '';
let wdFilter = 'pending';
let lastRefreshAt = 0;
let broadcastUsersCache = null;
let broadcastUsersCacheTs = 0;

const roundAmt = (n) => Math.round(Number(n || 0) * 10000) / 10000;
const escHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function maskAccount(acc) {
  const s = String(acc || '').trim();
  if (s.length <= 5) return s;
  return s.slice(0, 4) + '****' + s.slice(-2);
}

function setVal(id, v) {
  const el = document.getElementById(id);
  if (el && document.activeElement !== el) el.value = (v === undefined || v === null) ? '' : v;
}

function setChk(id, val) {
  const el = document.getElementById(id);
  if (el && document.activeElement !== el) el.checked = val;
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function showLoginError(msg) {
  const errBox = document.getElementById('login-error');
  errBox.innerText = msg;
  errBox.style.display = 'block';
}

function toggleTaskChatIdField() {
  const vt = document.getElementById('t-verify-type')?.value;
  const wrap = document.getElementById('t-chatid-wrap');
  if (wrap) wrap.style.display = (vt === 'tg_join') ? 'block' : 'none';
}

function toggleBroadcastTarget() {
  const t = document.getElementById('bc-target')?.value;
  const wrap = document.getElementById('bc-single-wrap');
  if (wrap) wrap.style.display = (t === 'single') ? 'block' : 'none';
}

function forceLockAdminScreen(reason) {
  isRealAdminVerified = false;
  loadedUsers = {};
  lastUserDocSnap = null;
  hasMoreUsers = false;
  totalUsersCount = 0;
  wdLists = { pending: [], approved: [], rejected: [] };
  wdLoaded = { pending: false, approved: false, rejected: false };
  totalApprovedCountServer = null;
  allTaskCounts = {};
  configData = { adSlots: [], webTasks: {}, forceChannels: {}, paymentMethodsList: {} };
  editableSlots = [];
  broadcastUsersCache = null;

  ['users-list-container', 'users-load-more-wrap', 'wd-list-container', 'wd-load-more-wrap', 'pm-list-container', 'fc-list-container', 'tasks-list-container', 'ad-slots-editor'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = '';
  });
  ['kpi-total-users', 'kpi-pending-wd', 'kpi-complete-wd', 'kpi-complete-tasks', 'nav-badge-users', 'nav-badge-wd'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerText = '0';
  });

  toggleDrawer(false);
  document.getElementById('admin-app-root').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
  if (reason) showLoginError(reason);
  if (auth.currentUser) auth.signOut().catch(() => {});
}

function requireVerifiedAdmin() {
  const u = auth.currentUser;
  if (!isRealAdminVerified || !u || u.uid !== ALLOWED_ADMIN_UID || String(u.email || '').toLowerCase() !== ALLOWED_ADMIN_EMAIL) {
    forceLockAdminScreen('অ্যাক্সেস অনুমোদিত নয়! আসল এডমিন ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করুন।');
    return false;
  }
  return true;
}

setInterval(() => {
  const rootEl = document.getElementById('admin-app-root');
  const loginEl = document.getElementById('login-screen');
  const rootVisible = getComputedStyle(rootEl).display !== 'none';
  const loginHidden = getComputedStyle(loginEl).display === 'none';
  const u = auth.currentUser;
  const validUser = u && u.uid === ALLOWED_ADMIN_UID && String(u.email || '').toLowerCase() === ALLOWED_ADMIN_EMAIL;

  if (!isRealAdminVerified || !validUser) {
    if (rootVisible || loginHidden) forceLockAdminScreen('সেশন অবৈধ! আসল এডমিন হিসেবে লগইন করুন।');
  }
}, 1500);

// Token verification with 0 Firestore reads
setInterval(async () => {
  if (!isRealAdminVerified || !auth.currentUser) return;
  try {
    await auth.currentUser.getIdToken(true);
  } catch (e) {
    forceLockAdminScreen('আপনার এডমিন সেশন বাতিল হয়েছে।');
  }
}, 60000);

auth.onAuthStateChanged(async user => {
  if (!user) { forceLockAdminScreen(); return; }
  if (user.uid !== ALLOWED_ADMIN_UID || String(user.email || '').toLowerCase() !== ALLOWED_ADMIN_EMAIL) {
    forceLockAdminScreen('অ্যাক্সেস ডিনাইড! এটি আসল এডমিন অ্যাকাউন্ট নয়।');
    return;
  }
  try {
    await fs.collection('adminOnly').doc('verify').set({ uid: user.uid, email: user.email || '', lastLogin: Date.now() }, { merge: true });
    isRealAdminVerified = true;
    document.getElementById('login-error').style.display = 'none';
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-app-root').style.display = 'block';
    document.getElementById('admin-logged-email').innerText = user.email || 'Admin Authenticated';
    toggleTaskChatIdField();
    toggleBroadcastTarget();
    await loadAdminInitialData();
  } catch (e) {
    forceLockAdminScreen('অ্যাক্সেস ডিনাইড! Firestore Rules-এ আপনার UID/Email মেলেনি।');
  }
});

async function loginAdmin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;
  const errBox = document.getElementById('login-error');
  const btn = document.getElementById('login-btn');
  errBox.style.display = 'none';

  if (!email || !pass) return showLoginError('দয়া করে ইমেইল এবং পাসওয়ার্ড দিন।');
  if (email.toLowerCase() !== ALLOWED_ADMIN_EMAIL) return showLoginError('শুধুমাত্র আসল এডমিনের ইমেইল দিয়ে লগইন করা যাবে!');

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> লগইন হচ্ছে...';
  try {
    await auth.signInWithEmailAndPassword(email, pass);
  } catch (e) {
    showLoginError(e.message || 'ইমেইল বা পাসওয়ার্ড সঠিক নয়!');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-right-to-bracket"></i> Sign In';
  }
}

function logoutAdmin() {
  if (confirm('আপনি কি লগআউট করতে চান?')) {
    document.getElementById('login-error').style.display = 'none';
    forceLockAdminScreen();
  }
}

function toggleDrawer(open) {
  const drawer = document.getElementById('sidebar-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (open) {
    if (!requireVerifiedAdmin()) return;
    drawer.classList.add('open');
    backdrop.classList.add('show');
  } else {
    drawer.classList.remove('open');
    backdrop.classList.remove('show');
  }
}

function openView(viewId, titleText) {
  if (!requireVerifiedAdmin()) return;
  currentViewId = viewId;
  document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.drawer-item').forEach(i => i.classList.remove('active'));
  document.getElementById('view-' + viewId).classList.add('active');
  const navItem = document.querySelector(`.drawer-item[data-view="${viewId}"]`);
  if (navItem) navItem.classList.add('active');
  if (titleText) document.getElementById('page-title').innerText = titleText;
  toggleDrawer(false);

  if (viewId === 'users' && Object.keys(loadedUsers).length === 0) {
    loadUsersPage(true);
  }
  if (viewId === 'withdrawals') {
    loadWithdrawalsByStatus(wdFilter, false);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =====================================================
// ⚡ AGGREGATION COUNT (1 READ PER 1,000 DOCS)
// =====================================================
async function runFirestoreCount(collectionId, filterField, filterVal) {
  try {
    const user = auth.currentUser;
    if (!user) return null;
    const token = await user.getIdToken();
    const structuredQuery = { from: [{ collectionId }] };
    if (filterField && filterVal !== undefined) {
      structuredQuery.where = {
        fieldFilter: {
          field: { fieldPath: filterField },
          op: 'EQUAL',
          value: { stringValue: String(filterVal) }
        }
      };
    }
    const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents:runAggregationQuery`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        structuredAggregationQuery: {
          structuredQuery,
          aggregations: [{ alias: 'total', count: {} }]
        }
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && data[0] && data[0].result && data[0].result.aggregateFields && data[0].result.aggregateFields.total) {
      return Number(data[0].result.aggregateFields.total.integerValue || 0);
    }
    return null;
  } catch (e) {
    return null;
  }
}

// =====================================================
// 🚀 SMART ON-DEMAND DATA LOADING (NO onSnapshot!)
// =====================================================
function applyConfigToForms() {
  setVal('cfg-bot-user', configData.botUsername || '');
  setVal('cfg-currency', configData.currencySymbol || 'TK');
  setVal('cfg-ref-bonus', configData.refBonus !== undefined ? configData.refBonus : 5);
  setVal('cfg-min-wd', configData.minWithdraw !== undefined ? configData.minWithdraw : 10);
  setVal('cfg-min-wd-ref', configData.minWithdrawReferrals !== undefined ? configData.minWithdrawReferrals : 0);
  setVal('cfg-wd-notice', configData.withdrawNotice || '');
  setVal('cfg-tutorial', configData.tutorialLink || '');
  setVal('cfg-support', configData.supportLink || '');
  setVal('cfg-bot-token', configData.botToken || '');
  setVal('cfg-notif-bot-token', configData.botToken || '');
  setVal('cfg-admin-chat-id', configData.adminChatId || '');
  setVal('cfg-payment-channel-id', configData.paymentChannelId || '');
  setVal('cfg-task-duration', configData.taskDuration !== undefined ? configData.taskDuration : 15);
  setVal('cfg-maintenance-msg', configData.maintenanceMsg || '');

  setChk('cfg-maintenance-mode', configData.maintenanceMode === true);
  setChk('cfg-ads-enabled', configData.adsEnabled !== false);
  setChk('cfg-notif-new-user', configData.notifNewUserAdmin !== false);
  setChk('cfg-notif-task-user', configData.notifTaskUser !== false);
  setChk('cfg-notif-wd-admin', configData.notifWdAdmin !== false);
  setChk('cfg-notif-wd-user', configData.notifWdUser !== false);
  setChk('cfg-notif-pm-channel', configData.notifPaymentChannel !== false);

  setVal('cfg-daily-ad-limit', configData.dailyAdLimit !== undefined ? configData.dailyAdLimit : 10);
  setVal('cfg-ad-reward', configData.adReward !== undefined ? configData.adReward : 0.5);
  setVal('cfg-ad-duration', configData.adDuration !== undefined ? configData.adDuration : 15);

  const curSlotsJson = JSON.stringify(configData.adSlots || null);
  const isEditingSlots = document.activeElement && document.getElementById('ad-slots-editor')?.contains(document.activeElement);
  if (curSlotsJson !== lastAdSlotsJson && !isEditingSlots) {
    lastAdSlotsJson = curSlotsJson;
    syncEditableSlotsFromConfig();
    renderAdSlotsEditor();
  }

  renderPaymentMethods();
  renderForceChannels();
  renderTasksList();
  updateTaskKPIs();
}

async function fetchActiveTaskCounts() {
  const tasks = configData.webTasks || {};
  const activeIds = Object.keys(tasks).filter(k => tasks[k] && tasks[k].name);
  allTaskCounts = {};
  if (activeIds.length === 0) {
    renderTasksList();
    updateTaskKPIs();
    return;
  }
  try {
    const idsCopy = [...activeIds];
    const batches = [];
    while (idsCopy.length > 0) {
      const batch = idsCopy.splice(0, 10);
      batches.push(
        fs.collection('taskCounts')
          .where(firebase.firestore.FieldPath.documentId(), 'in', batch)
          .get()
      );
    }
    const snaps = await Promise.all(batches);
    snaps.forEach(snap => {
      snap.forEach(doc => {
        allTaskCounts[doc.id] = Number((doc.data() && doc.data().count) || 0);
      });
    });
  } catch (e) {}
  renderTasksList();
  updateTaskKPIs();
}

async function loadAdminInitialData() {
  if (!requireVerifiedAdmin()) return;
  try {
    const [cfgSnap, uCount, appCount] = await Promise.all([
      SETTINGS_DOC.get(),
      runFirestoreCount('users'),
      runFirestoreCount('withdrawals', 'status', 'approved')
    ]);

    configData = cfgSnap.exists ? cfgSnap.data() : { adSlots: [], webTasks: {}, forceChannels: {}, paymentMethodsList: {} };
    applyConfigToForms();

    if (typeof uCount === 'number') {
      totalUsersCount = uCount;
      document.getElementById('kpi-total-users').innerText = uCount;
      document.getElementById('nav-badge-users').innerText = uCount;
    }
    if (typeof appCount === 'number') {
      totalApprovedCountServer = appCount;
    }

    await Promise.all([
      fetchActiveTaskCounts(),
      loadWithdrawalsByStatus('pending', true),
      loadWithdrawalsByStatus('approved', true)
    ]);

    if (typeof uCount !== 'number') {
      await loadUsersPage(true);
    }
  } catch (e) {
    forceLockAdminScreen('ডাটা পড়ার অনুমতি নেই বা নেটওয়ার্ক সমস্যা!');
  }
}

async function refreshCurrentData() {
  if (!requireVerifiedAdmin()) return;
  if (Date.now() - lastRefreshAt < 4000) return toast('কিছুক্ষণ পর আবার রিফ্রেশ করুন');
  lastRefreshAt = Date.now();

  const btn = document.getElementById('btn-admin-refresh');
  if (btn) btn.disabled = true;

  try {
    const cfgSnap = await SETTINGS_DOC.get();
    if (cfgSnap.exists) {
      configData = cfgSnap.data();
      applyConfigToForms();
    }

    if (currentViewId === 'dashboard') {
      const [uCount, appCount] = await Promise.all([
        runFirestoreCount('users'),
        runFirestoreCount('withdrawals', 'status', 'approved'),
        fetchActiveTaskCounts(),
        loadWithdrawalsByStatus('pending', true),
        loadWithdrawalsByStatus('approved', true)
      ]);
      if (typeof uCount === 'number') {
        totalUsersCount = uCount;
        document.getElementById('kpi-total-users').innerText = uCount;
        document.getElementById('nav-badge-users').innerText = uCount;
      }
      if (typeof appCount === 'number') totalApprovedCountServer = appCount;
      updateWithdrawKPIs();
    } else if (currentViewId === 'users') {
      const uCount = await runFirestoreCount('users');
      if (typeof uCount === 'number') {
        totalUsersCount = uCount;
        document.getElementById('kpi-total-users').innerText = uCount;
        document.getElementById('nav-badge-users').innerText = uCount;
      }
      await loadUsersPage(true);
    } else if (currentViewId === 'withdrawals') {
      await loadWithdrawalsByStatus(wdFilter, true);
    } else if (currentViewId === 'tasks') {
      await fetchActiveTaskCounts();
    }
    toast('ডাটা আপডেট হয়েছে!');
  } catch (e) {
    toast('রিফ্রেশ করতে সমস্যা হয়েছে!');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function updateWithdrawKPIs() {
  const sym = configData.currencySymbol || 'TK';
  let pCount = 0, pAmt = 0, cCount = 0, cAmt = 0;

  wdLists.pending.forEach(w => {
    if (w.status === 'pending') { pCount++; pAmt += Number(w.amount || 0); }
  });
  wdLists.approved.forEach(w => {
    if (w.status === 'approved') { cCount++; cAmt += Number(w.amount || 0); }
  });

  const displayCompleteCount = (typeof totalApprovedCountServer === 'number' && totalApprovedCountServer >= cCount)
    ? totalApprovedCountServer
    : cCount;

  document.getElementById('kpi-pending-wd').innerText = pCount;
  document.getElementById('kpi-pending-amt').innerText = `${pAmt.toFixed(2)} ${sym}`;
  document.getElementById('kpi-complete-wd').innerText = displayCompleteCount;
  document.getElementById('kpi-complete-amt').innerText = (displayCompleteCount > cCount)
    ? `Recent ${cCount}: ${cAmt.toFixed(2)} ${sym}`
    : `${cAmt.toFixed(2)} ${sym}`;
  document.getElementById('nav-badge-wd').innerText = pCount;
}

function getAdminTaskDone(taskId, taskObj) {
  return Math.max(Number((taskObj && taskObj.completedCount) || 0), Number(allTaskCounts[taskId] || 0));
}

function updateTaskKPIs() {
  const tasks = configData.webTasks || {};
  const keys = Object.keys(tasks);
  let totalCompleted = 0;
  keys.forEach(k => { totalCompleted += getAdminTaskDone(k, tasks[k]); });
  document.getElementById('kpi-complete-tasks').innerText = totalCompleted;
  document.getElementById('kpi-active-tasks').innerText = `${keys.length} টি সক্রিয় টাস্ক`;
}

// =====================================================
// 💸 WITHDRAWALS + BOT NOTIFY + PAYMENT PROOF CHANNEL
// =====================================================
async function loadWithdrawalsByStatus(status, force = false) {
  if (!requireVerifiedAdmin()) return;
  if (!force && wdLoaded[status]) {
    if (status === wdFilter) renderWithdrawals();
    return;
  }

  const container = document.getElementById('wd-list-container');
  if (status === wdFilter && container) {
    container.innerHTML = '<p style="text-align:center; padding:18px; color:var(--text-muted); font-weight:700;">লোড হচ্ছে...</p>';
  }

  try {
    let q = fs.collection('withdrawals').where('status', '==', status);
    if (status !== 'pending') q = q.limit(100);
    const snap = await q.get();
    const arr = [];
    snap.forEach(doc => arr.push({ key: doc.id, ...doc.data() }));
    arr.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    wdLists[status] = arr;
    wdLoaded[status] = true;
    updateWithdrawKPIs();
    if (status === wdFilter) renderWithdrawals();
  } catch (e) {
    if (status === wdFilter && container) {
      container.innerHTML = '<p style="text-align:center; padding:18px; color:var(--rose); font-weight:700;">লোড করতে সমস্যা হয়েছে!</p>';
    }
  }
}

function setWdFilter(status, el) {
  if (!requireVerifiedAdmin()) return;
  wdFilter = status;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  if (!wdLoaded[status]) loadWithdrawalsByStatus(status, true);
  else renderWithdrawals();
}

function buildWdCardHtml(w) {
  const sym = configData.currencySymbol || 'TK';
  const date = new Date(w.timestamp || Date.now()).toLocaleString();
  const safeKey = escHtml(w.key);
  const safeUid = escHtml(w.userId);
  const actionBtns = w.status === 'pending'
    ? `<div class="wd-actions">
         <button class="btn btn-green btn-sm" style="flex:1" onclick="approveWd('${safeKey}')"><i class="fas fa-check"></i> Approve</button>
         <button class="btn btn-red btn-sm" style="flex:1" onclick="rejectWd('${safeKey}', '${safeUid}', ${Number(w.amount || 0)})"><i class="fas fa-xmark"></i> Reject</button>
       </div>`
    : `<div style="font-size:0.75rem; font-weight:800; color:${w.status==='approved'?'var(--emerald-dark)':'var(--rose)'}">Status: ${escHtml(w.status.toUpperCase())}</div>`;

  return `
    <div class="wd-card">
      <div class="wd-top">
        <span class="wd-method-pill">${escHtml(w.method)}</span>
        <span class="wd-amt">${Number(w.amount || 0)} ${escHtml(sym)}</span>
      </div>
      <div class="wd-details">
        <b>Account:</b> <span style="color:var(--rose); font-weight:800;">${escHtml(w.account)}</span><br>
        <b>User:</b> ${escHtml(w.userName || 'User')} (ID: ${safeUid})<br>
        <small>Date: ${escHtml(date)}</small>
      </div>
      ${actionBtns}
    </div>`;
}

function renderWithdrawals() {
  const el = document.getElementById('wd-list-container');
  const list = wdLists[wdFilter] || [];
  if (list.length === 0) {
    el.innerHTML = `<p style="text-align:center; padding:20px; color:var(--text-muted); font-weight:700;">এই ক্যাটাগরিতে কোনো রিকুয়েস্ট নেই।</p>`;
    return;
  }
  el.innerHTML = list.map(buildWdCardHtml).join('');
}

function notifyUserBot(userId, text) {
  const bt = String(configData.botToken || '').trim();
  if (!bt || !userId || !/^\d+$/.test(String(userId))) return;
  fetch(`https://api.telegram.org/bot${encodeURIComponent(bt)}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: String(userId), text: text, parse_mode: 'HTML' })
  }).catch(() => {});
}

function notifyPaymentProofChannelComplete(w) {
  if (configData.notifPaymentChannel === false) return;
  const bt = String(configData.botToken || '').trim();
  const chRaw = String(configData.paymentChannelId || '').trim();
  if (!bt || !chRaw) return;
  const chatTarget = (!chRaw.startsWith('@') && !chRaw.startsWith('-')) ? ('@' + chRaw) : chRaw;
  const sym = configData.currencySymbol || 'TK';
  const msg =
    `✅ <b>Payment Completed (Paid)!</b>\n\n` +
    `👤 <b>User:</b> ${escHtml(w.userName || 'User')} (<code>${escHtml(w.userId)}</code>)\n` +
    `💳 <b>Method:</b> ${escHtml(w.method)}\n` +
    `📱 <b>Account:</b> <code>${escHtml(maskAccount(w.account))}</code>\n` +
    `💸 <b>Amount:</b> ${w.amount} ${escHtml(sym)}\n` +
    `🧾 <b>ID:</b> <code>${escHtml(w.key)}</code>\n` +
    `📌 <b>Status:</b> Paid ✅`;

  fetch(`https://api.telegram.org/bot${encodeURIComponent(bt)}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatTarget, text: msg, parse_mode: 'HTML', disable_web_page_preview: true })
  }).catch(() => {});
}

async function approveWd(id) {
  if (!requireVerifiedAdmin()) return;
  const w = wdLists.pending.find(x => x.key === id);
  if (!w || w.status !== 'pending') return;
  if (!confirm('আপনি কি এই পেমেন্টটি Approve করতে চান?')) return;

  const sym = configData.currencySymbol || 'TK';
  try {
    const wdRef = fs.collection('withdrawals').doc(id);
    await fs.runTransaction(async tx => {
      const snap = await tx.get(wdRef);
      if (!snap.exists || snap.data().status !== 'pending') throw new Error('ইতিমধ্যে প্রসেস করা হয়েছে!');
      tx.update(wdRef, { status: 'approved' });
    });

    // Update local lists & KPIs immediately (0 extra reads)
    wdLists.pending = wdLists.pending.filter(x => x.key !== id);
    const updatedItem = { ...w, status: 'approved' };
    wdLists.approved = [updatedItem, ...wdLists.approved];
    if (typeof totalApprovedCountServer === 'number') totalApprovedCountServer += 1;

    updateWithdrawKPIs();
    renderWithdrawals();

    if (configData.notifWdUser !== false) {
      notifyUserBot(w.userId, `✅ <b>পেমেন্ট সফল (Approved)!</b>\n\nআপনার <b>${w.amount} ${escHtml(sym)}</b> (${escHtml(w.method)}) উইথড্র রিকুয়েস্ট অ্যাপ্রুভ করে পাঠানো হয়েছে।`);
    }
    notifyPaymentProofChannelComplete(w);
    toast('Payment Approved!');
  } catch (e) {
    toast(e.message || 'Approve করতে সমস্যা হয়েছে!');
  }
}

async function rejectWd(id, userId, amount) {
  if (!requireVerifiedAdmin()) return;
  const w = wdLists.pending.find(x => x.key === id);
  if (!w || w.status !== 'pending') return;
  if (!confirm('রিজেক্ট করে ইউজারের ব্যালেন্স ফেরত দেবেন?')) return;

  const sym = configData.currencySymbol || 'TK';
  try {
    const wdRef = fs.collection('withdrawals').doc(id);
    const userRef = fs.collection('users').doc(String(userId));

    let refundedBal = null;
    await fs.runTransaction(async tx => {
      const wdSnap = await tx.get(wdRef);
      const uSnap = await tx.get(userRef);
      if (!wdSnap.exists || wdSnap.data().status !== 'pending') throw new Error('ইতিমধ্যে প্রসেস করা হয়েছে!');
      tx.update(wdRef, { status: 'rejected' });
      if (uSnap.exists) {
        const cur = Number(uSnap.data().balance || 0);
        refundedBal = roundAmt(cur + Number(amount || 0));
        tx.update(userRef, { balance: refundedBal });
      }
    });

    // Update local lists & user cache immediately (0 extra reads)
    wdLists.pending = wdLists.pending.filter(x => x.key !== id);
    if (wdLoaded.rejected) {
      wdLists.rejected = [{ ...w, status: 'rejected' }, ...wdLists.rejected];
    }
    if (refundedBal !== null && loadedUsers[String(userId)]) {
      loadedUsers[String(userId)].balance = refundedBal;
      renderUsersList();
    }

    updateWithdrawKPIs();
    renderWithdrawals();

    if (configData.notifWdUser !== false) {
      notifyUserBot(userId, `❌ <b>পেমেন্ট বাতিল (Rejected)</b>\n\nআপনার <b>${amount} ${escHtml(sym)}</b> (${escHtml(w.method)}) উইথড্র রিকুয়েস্ট বাতিল করা হয়েছে এবং ব্যালেন্স ফেরত দেওয়া হয়েছে।`);
    }
    toast('Rejected & Balance Refunded!');
  } catch (e) {
    toast(e.message || 'রিজেক্ট করতে সমস্যা হয়েছে!');
  }
}

// =====================================================
// 👥 USERS MANAGEMENT (PAGINATED + DIRECT 1-READ ID SEARCH)
// =====================================================
async function loadUsersPage(reset = false) {
  if (!requireVerifiedAdmin()) return;
  const container = document.getElementById('users-list-container');
  const moreWrap = document.getElementById('users-load-more-wrap');

  if (reset) {
    loadedUsers = {};
    lastUserDocSnap = null;
    hasMoreUsers = false;
    if (container) container.innerHTML = '<p style="text-align:center; padding:18px; color:var(--text-muted); font-weight:700;">লোড হচ্ছে...</p>';
    if (moreWrap) moreWrap.innerHTML = '';
  }

  try {
    let q = fs.collection('users').orderBy('balance', 'desc').limit(30);
    if (!reset && lastUserDocSnap) q = q.startAfter(lastUserDocSnap);

    const snap = await q.get();
    snap.forEach(doc => {
      loadedUsers[doc.id] = doc.data();
    });

    if (snap.docs.length > 0) {
      lastUserDocSnap = snap.docs[snap.docs.length - 1];
    }
    hasMoreUsers = snap.docs.length === 30;

    if (!totalUsersCount || Object.keys(loadedUsers).length > totalUsersCount) {
      const countDisplay = hasMoreUsers ? `${Object.keys(loadedUsers).length}+` : `${Object.keys(loadedUsers).length}`;
      if (!totalUsersCount) {
        document.getElementById('kpi-total-users').innerText = countDisplay;
        document.getElementById('nav-badge-users').innerText = countDisplay;
      }
    }

    renderUsersList();
  } catch (e) {
    if (container) container.innerHTML = '<p style="text-align:center; color:var(--rose); padding:15px;">ইউজার লোড করতে সমস্যা হয়েছে।</p>';
  }
}

async function searchUserByIdDirect() {
  if (!requireVerifiedAdmin()) return;
  const rawQ = (document.getElementById('user-search-input').value || '').trim();
  if (!rawQ) return toast('সার্চ করার জন্য ইউজার ID লিখুন');
  if (rawQ.includes('/')) return toast('সঠিক ইউজার ID লিখুন');

  try {
    const snap = await fs.collection('users').doc(rawQ).get();
    if (!snap.exists) {
      toast('এই ID-তে কোনো ইউজার পাওয়া যায়নি!');
      return;
    }
    loadedUsers[snap.id] = snap.data();
    renderUsersList();
    toast('ইউজার পাওয়া গেছে!');
  } catch (e) {
    toast('ইউজার খুঁজতে সমস্যা হয়েছে!');
  }
}

function renderUsersList() {
  const el = document.getElementById('users-list-container');
  const moreWrap = document.getElementById('users-load-more-wrap');
  const q = (document.getElementById('user-search-input').value || '').toLowerCase().trim();
  const sym = configData.currencySymbol || 'TK';

  let list = Object.keys(loadedUsers).map(k => ({ key: k, ...loadedUsers[k] }));
  if (q) {
    list = list.filter(u => String(u.id || u.key).toLowerCase().includes(q) || String(u.name || '').toLowerCase().includes(q));
  }
  list.sort((a, b) => Number(b.balance || 0) - Number(a.balance || 0));

  if (list.length === 0) {
    el.innerHTML = q
      ? '<p style="text-align:center; color:var(--text-muted); padding:15px;">লোড করা লিস্টে পাওয়া যায়নি। পুরো ID লিখে <b>Find ID</b> বাটনে ক্লিক করুন।</p>'
      : '<p style="text-align:center; color:var(--text-muted); padding:15px;">কোনো ইউজার পাওয়া যায়নি।</p>';
    if (moreWrap) moreWrap.innerHTML = '';
    return;
  }

  el.innerHTML = list.map(u => {
    const isBanned = u.banned === true;
    const statusPill = isBanned ? '<span class="pill-tag tag-rose">Banned</span>' : '<span class="pill-tag tag-blue">Active</span>';
    const safeKey = escHtml(u.key);
    const banBtn = isBanned
      ? `<button class="btn btn-green btn-sm" onclick="toggleUserBan('${safeKey}', false)" title="Unban User"><i class="fas fa-unlock"></i></button>`
      : `<button class="btn btn-dark btn-sm" onclick="toggleUserBan('${safeKey}', true)" title="Ban User"><i class="fas fa-ban"></i></button>`;

    return `
      <div class="item-box">
        <div class="item-left">
          <img src="${escHtml(u.photo || 'https://via.placeholder.com/42')}" onerror="this.src='https://via.placeholder.com/42'">
          <div class="item-info">
            <b>${escHtml(u.name || 'User')}</b>
            <small>ID: ${escHtml(u.id || u.key)} • Ref: ${u.referrals || 0}</small>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <span class="pill-tag tag-green">Bal: ${Number(u.balance || 0).toFixed(2)} ${escHtml(sym)}</span>
              ${statusPill}
            </div>
          </div>
        </div>
        <div style="display:flex; gap:5px; flex-shrink:0;">
          <button class="btn btn-green btn-sm" onclick="editUserBalance('${safeKey}', 1)" title="Add Balance"><i class="fas fa-plus"></i></button>
          <button class="btn btn-red btn-sm" onclick="editUserBalance('${safeKey}', -1)" title="Deduct Balance"><i class="fas fa-minus"></i></button>
          ${banBtn}
        </div>
      </div>`;
  }).join('');

  if (moreWrap) {
    moreWrap.innerHTML = (hasMoreUsers && !q)
      ? `<button class="btn btn-load-more" onclick="loadUsersPage(false)"><i class="fas fa-angles-down"></i> Load More Users (+30)</button>`
      : '';
  }
}

async function toggleUserBan(uid, makeBan) {
  if (!requireVerifiedAdmin()) return;
  const msg = makeBan ? 'আপনি কি এই ইউজারকে Ban করতে চান?' : 'আপনি কি এই ইউজারকে Unban করতে চান?';
  if (!confirm(msg)) return;
  try {
    await fs.collection('users').doc(String(uid)).update({ banned: makeBan });
    if (loadedUsers[uid]) loadedUsers[uid].banned = makeBan;
    renderUsersList();
    notifyUserBot(uid, makeBan ? '⛔ আপনার অ্যাকাউন্টটি ব্যান করা হয়েছে!' : '✅ আপনার অ্যাকাউন্টটি পুনরায় চালু (Unban) করা হয়েছে!');
    toast(makeBan ? 'ইউজার ব্যান করা হয়েছে!' : 'ইউজার আনব্যান করা হয়েছে!');
  } catch (e) {
    toast('স্ট্যাটাস পরিবর্তন করতে সমস্যা হয়েছে!');
  }
}

async function editUserBalance(uid, dir) {
  if (!requireVerifiedAdmin()) return;
  const promptTxt = dir > 0 ? 'কত টাকা যোগ করতে চান?' : 'কত টাকা কাটতে চান?';
  const val = Number(prompt(promptTxt));
  if (!val || val <= 0 || !Number.isFinite(val)) return;

  const userRef = fs.collection('users').doc(String(uid));
  try {
    let newBal = 0;
    let newEarn = 0;
    await fs.runTransaction(async tx => {
      const snap = await tx.get(userRef);
      if (!snap.exists) throw new Error('ইউজার পাওয়া যায়নি!');
      const u = snap.data();
      const cur = Number(u.balance || 0);
      newBal = roundAmt(dir > 0 ? (cur + val) : Math.max(0, cur - val));
      const upd = { balance: newBal };
      if (dir > 0) {
        newEarn = roundAmt(Number(u.totalEarned || 0) + val);
        upd.totalEarned = newEarn;
      } else {
        newEarn = Number(u.totalEarned || 0);
      }
      tx.update(userRef, upd);
    });

    if (loadedUsers[uid]) {
      loadedUsers[uid].balance = newBal;
      if (dir > 0) loadedUsers[uid].totalEarned = newEarn;
      renderUsersList();
    }
    toast(dir > 0 ? `+${val} যোগ হয়েছে!` : `-${val} কাটা হয়েছে!`);
  } catch (e) {
    toast(e.message || 'ব্যালেন্স আপডেট করতে সমস্যা হয়েছে!');
  }
}

// =====================================================
// 💳 PAYMENT METHODS
// =====================================================
function addPaymentMethod() {
  if (!requireVerifiedAdmin()) return;
  const name = document.getElementById('pm-name').value.trim();
  const image = document.getElementById('pm-image').value.trim() || 'https://cdn-icons-png.flaticon.com/512/888/888870.png';
  const minWd = Number(document.getElementById('pm-min').value) || 10;
  const maxWd = Number(document.getElementById('pm-max').value) || 0;
  if (!name) return toast('মেথডের নাম লিখুন');

  const id = 'pm_' + Date.now();
  const pmObj = { name, image, minWithdraw: minWd, maxWithdraw: maxWd };
  SETTINGS_DOC.set({ paymentMethodsList: { [id]: pmObj } }, { merge: true }).then(() => {
    if (!configData.paymentMethodsList) configData.paymentMethodsList = {};
    configData.paymentMethodsList[id] = pmObj;
    renderPaymentMethods();
    toast('পেমেন্ট মেথড যোগ হয়েছে!');
    ['pm-name', 'pm-image', 'pm-min', 'pm-max'].forEach(i => document.getElementById(i).value = '');
  }).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function renderPaymentMethods() {
  const el = document.getElementById('pm-list-container');
  const list = configData.paymentMethodsList || {};
  const sym = configData.currencySymbol || 'TK';
  const keys = Object.keys(list);

  if (keys.length === 0) {
    el.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding:15px;">কোনো পেমেন্ট মেথড যোগ করা হয়নি।</p>';
    return;
  }

  el.innerHTML = keys.map(k => {
    const pm = list[k];
    const maxTxt = Number(pm.maxWithdraw || 0) > 0 ? `${pm.maxWithdraw}` : '∞';
    return `
      <div class="item-box">
        <div class="item-left">
          <img src="${escHtml(pm.image || 'https://cdn-icons-png.flaticon.com/512/888/888870.png')}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/888/888870.png'">
          <div class="item-info">
            <b>${escHtml(pm.name)}</b>
            <span class="pill-tag tag-rose">Min ${pm.minWithdraw || 10} • Max ${maxTxt} ${escHtml(sym)}</span>
          </div>
        </div>
        <button class="btn btn-red btn-sm" onclick="deletePaymentMethod('${escHtml(k)}')"><i class="fas fa-trash"></i></button>
      </div>`;
  }).join('');
}

function deletePaymentMethod(id) {
  if (!requireVerifiedAdmin()) return;
  if (confirm('এই পেমেন্ট মেথডটি ডিলিট করবেন?')) {
    SETTINGS_DOC.update({ [`paymentMethodsList.${id}`]: firebase.firestore.FieldValue.delete() })
      .then(() => {
        if (configData.paymentMethodsList) delete configData.paymentMethodsList[id];
        renderPaymentMethods();
        toast('মেথড ডিলিট হয়েছে!');
      }).catch(() => toast('ডিলিট করতে সমস্যা হয়েছে!'));
  }
}

// =====================================================
// 📢 FORCE JOIN CHANNELS & BOT TOKEN
// =====================================================
function saveBotToken() {
  if (!requireVerifiedAdmin()) return;
  const token = document.getElementById('cfg-bot-token').value.trim();
  SETTINGS_DOC.set({ botToken: token }, { merge: true }).then(() => {
    configData.botToken = token;
    const notifEl = document.getElementById('cfg-notif-bot-token');
    if (notifEl) notifEl.value = token;
    toast('Bot Token সংরক্ষণ হয়েছে!');
  }).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function addForceChannel() {
  if (!requireVerifiedAdmin()) return;
  const name = document.getElementById('fc-name').value.trim();
  const link = document.getElementById('fc-link').value.trim();
  const chatId = document.getElementById('fc-chatid').value.trim();
  if (!name || !link) return toast('চ্যানেলের নাম ও লিংক লিখুন');

  const id = 'ch_' + Date.now();
  const chObj = { name, link, chatId };
  SETTINGS_DOC.set({ forceChannels: { [id]: chObj } }, { merge: true }).then(() => {
    if (!configData.forceChannels) configData.forceChannels = {};
    configData.forceChannels[id] = chObj;
    renderForceChannels();
    toast('ফোর্স জয়েন চ্যানেল যোগ হয়েছে!');
    ['fc-name', 'fc-link', 'fc-chatid'].forEach(i => document.getElementById(i).value = '');
  }).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function renderForceChannels() {
  const el = document.getElementById('fc-list-container');
  const raw = configData.forceChannels || {};
  const keys = Object.keys(raw);
  if (keys.length === 0) {
    el.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding:15px;">কোনো ফোর্স চ্যানেল নেই (এখন অ্যাপ সরাসরি ওপেন হবে)।</p>';
    return;
  }

  el.innerHTML = keys.map(k => {
    const ch = raw[k];
    return `
      <div class="item-box">
        <div class="item-left">
          <div style="width:42px;height:42px;border-radius:12px;background:var(--rose-tint);color:var(--rose);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0;">
            <i class="fab fa-telegram-plane"></i>
          </div>
          <div class="item-info">
            <b>${escHtml(ch.name)}</b>
            <small>${escHtml(ch.link)}</small>
            ${ch.chatId ? `<span class="pill-tag tag-blue">ID: ${escHtml(ch.chatId)}</span>` : ''}
          </div>
        </div>
        <button class="btn btn-red btn-sm" onclick="deleteForceChannel('${escHtml(k)}')"><i class="fas fa-trash"></i></button>
      </div>`;
  }).join('');
}

function deleteForceChannel(id) {
  if (!requireVerifiedAdmin()) return;
  if (confirm('এই চ্যানেলটি রিমুভ করবেন?')) {
    SETTINGS_DOC.update({ [`forceChannels.${id}`]: firebase.firestore.FieldValue.delete() })
      .then(() => {
        if (configData.forceChannels) delete configData.forceChannels[id];
        renderForceChannels();
        toast('চ্যানেল রিমুভ হয়েছে!');
      }).catch(() => toast('রিমুভ করতে সমস্যা হয়েছে!'));
  }
}

// =====================================================
// ✅ TASKS MANAGER + TASK TIMER
// =====================================================
function saveTaskSettings() {
  if (!requireVerifiedAdmin()) return;
  const dur = Math.max(1, parseInt(document.getElementById('cfg-task-duration').value) || 15);
  SETTINGS_DOC.set({ taskDuration: dur }, { merge: true })
    .then(() => {
      configData.taskDuration = dur;
      toast(`টাস্ক টাইমার ${dur} সেকেন্ড সেভ হয়েছে!`);
    })
    .catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function addTask() {
  if (!requireVerifiedAdmin()) return;
  const name = document.getElementById('t-name').value.trim();
  const verifyType = document.getElementById('t-verify-type').value;
  const type = document.getElementById('t-type').value;
  const reward = Number(document.getElementById('t-reward').value);
  const maxLimit = Number(document.getElementById('t-max-limit').value) || 0;
  const durationVal = parseInt(document.getElementById('t-duration').value);
  const duration = (durationVal && durationVal > 0) ? durationVal : null;
  const url = document.getElementById('t-url').value.trim();
  let chatId = document.getElementById('t-chatid').value.trim();
  const icon = document.getElementById('t-icon').value.trim() || 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png';

  if (!name || !url || !reward) return toast('নাম, রিওয়ার্ড ও লিংক পূরণ করুন');

  if (verifyType === 'tg_join') {
    if (!chatId) {
      const m = url.match(/^https?:\/\/(?:t\.me|telegram\.me)\/([a-zA-Z0-9_]{4,})(?:\/\d+)?\/?$/i);
      if (m && m[1]) {
        const uname = m[1].toLowerCase();
        if (!['joinchat', 'addlist', 'share', 'proxy', 'iv', 's', 'c'].includes(uname) && !uname.endsWith('bot')) {
          chatId = '@' + m[1];
        }
      }
      if (!chatId) return toast('প্রাইভেট চ্যানেল/গ্রুপের জন্য Chat ID (-100...) লিখুন!');
    }
  } else {
    chatId = '';
  }

  const id = 'task_' + Date.now();
  const taskObj = { name, verifyType, chatId, type, reward, maxLimit, duration, completedCount: 0, url, icon };
  SETTINGS_DOC.set({ webTasks: { [id]: taskObj } }, { merge: true }).then(() => {
    if (!configData.webTasks) configData.webTasks = {};
    configData.webTasks[id] = taskObj;
    renderTasksList();
    updateTaskKPIs();
    toast('নতুন টাস্ক যোগ হয়েছে!');
    ['t-name', 't-reward', 't-max-limit', 't-duration', 't-url', 't-chatid', 't-icon'].forEach(i => document.getElementById(i).value = '');
  }).catch(() => toast('টাস্ক যোগ করতে সমস্যা হয়েছে!'));
}

function renderTasksList() {
  const el = document.getElementById('tasks-list-container');
  const tasks = configData.webTasks || {};
  const sym = configData.currencySymbol || 'TK';
  const keys = Object.keys(tasks);

  if (keys.length === 0) {
    el.innerHTML = '<p style="text-align:center; color:var(--text-muted); padding:15px;">কোনো টাস্ক নেই।</p>';
    return;
  }

  el.innerHTML = keys.map(k => {
    const t = tasks[k];
    const done = getAdminTaskDone(k, t);
    const max = Number(t.maxLimit || 0);
    const typeTag = t.type === 'daily' ? '<span class="pill-tag tag-blue">Daily</span>' : '<span class="pill-tag tag-rose">One-Time</span>';
    const limitTag = max > 0 ? `<span class="pill-tag tag-green">${done}/${max} জন</span>` : `<span class="pill-tag tag-amber">${done}/∞ জন</span>`;
    const tgTag = (t.verifyType === 'tg_join' || t.chatId) ? `<span class="pill-tag tag-blue"><i class="fab fa-telegram-plane"></i> TG Verify${t.chatId ? ' (' + escHtml(t.chatId) + ')' : ''}</span>` : '';
    const durTag = t.duration ? `<span class="pill-tag tag-amber">${t.duration}s</span>` : '';

    return `
      <div class="item-box">
        <div class="item-left">
          <img src="${escHtml(t.icon || 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png')}" onerror="this.src='https://cdn-icons-png.flaticon.com/512/2111/2111646.png'">
          <div class="item-info">
            <b>${escHtml(t.name)} (+${t.reward} ${escHtml(sym)})</b>
            <small>${escHtml(t.url)}</small>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">${typeTag}${limitTag}${tgTag}${durTag}</div>
          </div>
        </div>
        <button class="btn btn-red btn-sm" onclick="deleteTask('${escHtml(k)}')"><i class="fas fa-trash"></i></button>
      </div>`;
  }).join('');
}

function deleteTask(id) {
  if (!requireVerifiedAdmin()) return;
  if (confirm('এই টাস্কটি ডিলিট করবেন?')) {
    SETTINGS_DOC.update({ [`webTasks.${id}`]: firebase.firestore.FieldValue.delete() }).then(() => {
      if (configData.webTasks) delete configData.webTasks[id];
      delete allTaskCounts[id];
      renderTasksList();
      updateTaskKPIs();
      fs.collection('taskCounts').doc(String(id)).delete().catch(() => {});
      toast('টাস্ক ডিলিট হয়েছে!');
    }).catch(() => toast('টাস্ক ডিলিট করতে সমস্যা হয়েছে!'));
  }
}

// =====================================================
// 🎬 DYNAMIC AD SLOTS MANAGER
// =====================================================
function syncEditableSlotsFromConfig() {
  const raw = configData.adSlots;
  editableSlots = [];
  if (Array.isArray(raw)) {
    raw.forEach((s, idx) => {
      if (s) editableSlots.push({ key: String(idx), name: s.name || '', network: s.network || 'none', id: s.id || '', reward: s.reward || '', limit: s.limit || '' });
    });
  } else if (raw && typeof raw === 'object') {
    Object.keys(raw).forEach(k => {
      const s = raw[k];
      if (s) editableSlots.push({ key: k, name: s.name || '', network: s.network || 'none', id: s.id || '', reward: s.reward || '', limit: s.limit || '' });
    });
  }
}

function captureCurrentSlotInputs() {
  editableSlots = editableSlots.map((s, idx) => ({
    key: s.key,
    name: document.getElementById(`slot-name-${idx}`)?.value.trim() || '',
    network: document.getElementById(`slot-net-${idx}`)?.value || 'none',
    id: document.getElementById(`slot-id-${idx}`)?.value.trim() || '',
    reward: document.getElementById(`slot-rew-${idx}`)?.value || '',
    limit: document.getElementById(`slot-lim-${idx}`)?.value || ''
  }));
}

function addAdSlotRow() {
  if (!requireVerifiedAdmin()) return;
  captureCurrentSlotInputs();
  editableSlots.push({ key: 'slot_' + Date.now(), name: `Ad Slot ${editableSlots.length + 1}`, network: 'monetag', id: '', reward: '', limit: '' });
  renderAdSlotsEditor();
}

function removeAdSlotRow(idx) {
  if (!requireVerifiedAdmin()) return;
  captureCurrentSlotInputs();
  editableSlots.splice(idx, 1);
  renderAdSlotsEditor();
}

function renderAdSlotsEditor() {
  const container = document.getElementById('ad-slots-editor');
  if (editableSlots.length === 0) {
    container.innerHTML = '<div style="text-align:center; padding:18px; background:var(--rose-tint); border-radius:14px; color:var(--rose); font-weight:700; font-size:0.84rem;">কোনো অ্যাড স্লট নেই। নতুন যোগ করতে "+ Add Slot" বাটনে ক্লিক করুন।</div>';
    return;
  }

  container.innerHTML = editableSlots.map((slot, idx) => `
    <div class="slot-editor">
      <div class="slot-editor-head">
        <b><i class="fas fa-layer-group"></i> Slot #${idx + 1}</b>
        <button class="btn btn-red btn-sm" onclick="removeAdSlotRow(${idx})"><i class="fas fa-trash"></i></button>
      </div>
      <div class="row-2">
        <div class="form-group"><label>Slot Name</label><input type="text" id="slot-name-${idx}" value="${escHtml(slot.name || '')}" placeholder="Ad Slot ${idx + 1}"></div>
        <div class="form-group">
          <label>Network</label>
          <select id="slot-net-${idx}">
            <option value="none" ${slot.network==='none'?'selected':''}>Disabled</option>
            <option value="monetag" ${slot.network==='monetag'?'selected':''}>Monetag</option>
            <option value="adsgram" ${slot.network==='adsgram'?'selected':''}>Adsgram</option>
            <option value="gigapub" ${slot.network==='gigapub'?'selected':''}>GigaPub</option>
          </select>
        </div>
      </div>
      <div class="form-group"><label>Zone ID / Block ID</label><input type="text" id="slot-id-${idx}" value="${escHtml(slot.id || '')}" placeholder="Zone ID বা Block ID লিখুন"></div>
      <div class="row-2">
        <div class="form-group" style="margin-bottom:0;"><label>Custom Reward (ঐচ্ছিক)</label><input type="number" step="0.01" id="slot-rew-${idx}" value="${escHtml(slot.reward || '')}" placeholder="Default"></div>
        <div class="form-group" style="margin-bottom:0;"><label>Custom Limit (ঐচ্ছিক)</label><input type="number" id="slot-lim-${idx}" value="${escHtml(slot.limit || '')}" placeholder="Default"></div>
      </div>
    </div>
  `).join('');
}

function saveAdsConfig() {
  if (!requireVerifiedAdmin()) return;
  captureCurrentSlotInputs();
  const slotsObj = {};
  editableSlots.forEach((s, idx) => {
    const key = s.key || ('slot_' + idx);
    slotsObj[key] = { name: s.name || `Ad Slot ${idx + 1}`, network: s.network, id: s.id, reward: s.reward ? Number(s.reward) : null, limit: s.limit ? Number(s.limit) : null };
  });

  const adsEnabled = document.getElementById('cfg-ads-enabled').checked;
  const dailyAdLimit = Number(document.getElementById('cfg-daily-ad-limit').value) || 10;
  const adReward = Number(document.getElementById('cfg-ad-reward').value) || 0.5;
  const adDuration = Number(document.getElementById('cfg-ad-duration').value) || 15;

  lastAdSlotsJson = JSON.stringify(slotsObj);
  SETTINGS_DOC.set({ adsEnabled, dailyAdLimit, adReward, adDuration }, { merge: true })
    .then(() => SETTINGS_DOC.update({ adSlots: slotsObj }))
    .then(() => {
      configData.adsEnabled = adsEnabled;
      configData.dailyAdLimit = dailyAdLimit;
      configData.adReward = adReward;
      configData.adDuration = adDuration;
      configData.adSlots = slotsObj;
      toast('অ্যাড সেটিংস সফলভাবে সেভ হয়েছে!');
    })
    .catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function clearAllAdSlots() {
  if (!requireVerifiedAdmin()) return;
  if (!confirm('সবগুলো অ্যাড স্লট রিমুভ করে অ্যাড সিস্টেম বন্ধ করবেন?')) return;
  editableSlots = [];
  lastAdSlotsJson = '{}';
  renderAdSlotsEditor();
  SETTINGS_DOC.set({ adsEnabled: false }, { merge: true })
    .then(() => SETTINGS_DOC.update({ adSlots: {} }))
    .then(() => {
      configData.adsEnabled = false;
      configData.adSlots = {};
      document.getElementById('cfg-ads-enabled').checked = false;
      toast('সব অ্যাড স্লট রিমুভ ও অ্যাড বন্ধ করা হয়েছে!');
    }).catch(() => toast('আপডেট করতে সমস্যা হয়েছে!'));
}

// =====================================================
// 🔔 DEDICATED NOTIFICATIONS & BROADCAST ENGINE
// =====================================================
function saveNotificationSettings() {
  if (!requireVerifiedAdmin()) return;
  const token = document.getElementById('cfg-notif-bot-token').value.trim();
  const adminChatId = document.getElementById('cfg-admin-chat-id').value.trim();
  const paymentChannelId = document.getElementById('cfg-payment-channel-id').value.trim();
  const notifNewUserAdmin = document.getElementById('cfg-notif-new-user').checked;
  const notifTaskUser = document.getElementById('cfg-notif-task-user').checked;
  const notifWdAdmin = document.getElementById('cfg-notif-wd-admin').checked;
  const notifWdUser = document.getElementById('cfg-notif-wd-user').checked;
  const notifPaymentChannel = document.getElementById('cfg-notif-pm-channel').checked;

  SETTINGS_DOC.set({
    botToken: token,
    adminChatId,
    paymentChannelId,
    notifNewUserAdmin,
    notifTaskUser,
    notifWdAdmin,
    notifWdUser,
    notifPaymentChannel
  }, { merge: true })
    .then(() => {
      Object.assign(configData, {
        botToken: token,
        adminChatId,
        paymentChannelId,
        notifNewUserAdmin,
        notifTaskUser,
        notifWdAdmin,
        notifWdUser,
        notifPaymentChannel
      });
      const fcTokenEl = document.getElementById('cfg-bot-token');
      if (fcTokenEl) fcTokenEl.value = token;
      toast('সবগুলো নোটিফিকেশন ও চ্যানেল সেটিংস সেভ হয়েছে!');
    })
    .catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

async function sendTelegramBroadcastMsg(token, chatId, text, btnText, btnUrl) {
  const payload = {
    chat_id: String(chatId),
    text: text,
    parse_mode: 'HTML',
    disable_web_page_preview: true
  };
  if (btnText && btnUrl) {
    payload.reply_markup = { inline_keyboard: [[{ text: btnText, url: btnUrl }]] };
  }

  const sendReq = async (bodyObj) => {
    const res = await fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyObj)
    });
    return await res.json();
  };

  let data = await sendReq(payload);
  if (data && !data.ok && data.error_code === 429) {
    const waitMs = ((data.parameters && data.parameters.retry_after) ? data.parameters.retry_after : 2) * 1000;
    await new Promise(r => setTimeout(r, waitMs));
    data = await sendReq(payload);
  } else if (data && !data.ok && String(data.description || '').toLowerCase().includes('parse')) {
    delete payload.parse_mode;
    data = await sendReq(payload);
  }
  return Boolean(data && data.ok);
}

async function sendBroadcast() {
  if (!requireVerifiedAdmin()) return;
  const token = String(configData.botToken || document.getElementById('cfg-notif-bot-token').value || '').trim();
  if (!token) return toast('প্রথমে উপরে Bot Token সেভ করুন!');

  const targetType = document.getElementById('bc-target').value;
  const singleUid = document.getElementById('bc-single-uid').value.trim();
  const msgText = document.getElementById('bc-message').value.trim();
  const btnText = document.getElementById('bc-btn-text').value.trim();
  const btnUrl = document.getElementById('bc-btn-url').value.trim();

  if (!msgText) return toast('ব্রডকাস্ট করার জন্য মেসেজ লিখুন!');
  if (targetType === 'single' && !singleUid) return toast('ইউজারের টেলিগ্রাম ID লিখুন!');

  const btn = document.getElementById('btn-bc-send');
  const statusBox = document.getElementById('bc-status-box');

  let targets = [];
  if (targetType === 'single') {
    targets = [singleUid];
    if (!confirm(`আপনি কি ইউজার ID ${singleUid}-কে এই মেসেজ পাঠাতে চান?`)) return;
  } else {
    if (!confirm('আপনি কি সব Active ইউজারকে এই ব্রডকাস্ট মেসেজ পাঠাতে চান?')) return;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ইউজার লিস্ট লোড হচ্ছে...';
    statusBox.style.display = 'block';
    statusBox.innerText = 'Active ইউজারদের তালিকা সংগ্রহ করা হচ্ছে...';

    try {
      if (!broadcastUsersCache || (Date.now() - broadcastUsersCacheTs > 5 * 60 * 1000)) {
        const snap = await fs.collection('users').get();
        const ids = [];
        snap.forEach(doc => {
          const u = doc.data();
          const uid = String((u && u.id) || doc.id);
          if (u && u.banned !== true && /^\d+$/.test(uid)) ids.push(uid);
        });
        broadcastUsersCache = ids;
        broadcastUsersCacheTs = Date.now();
      }
      targets = broadcastUsersCache;
    } catch (e) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-bullhorn"></i> Send Broadcast';
      statusBox.style.display = 'none';
      return toast('ইউজার তালিকা আনতে সমস্যা হয়েছে!');
    }
  }

  if (targets.length === 0) {
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-bullhorn"></i> Send Broadcast';
    statusBox.style.display = 'none';
    return toast('মেসেজ পাঠানোর মতো কোনো ইউজার পাওয়া যায়নি!');
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> পাঠানো হচ্ছে...';
  statusBox.style.display = 'block';

  let okCount = 0;
  let failCount = 0;

  for (let i = 0; i < targets.length; i++) {
    statusBox.innerText = `পাঠানো হচ্ছে: ${i + 1} / ${targets.length} (সফল: ${okCount} • ব্যর্থ: ${failCount})`;
    try {
      const ok = await sendTelegramBroadcastMsg(token, targets[i], msgText, btnText, btnUrl);
      if (ok) okCount++;
      else failCount++;
    } catch (e) {
      failCount++;
    }
    if (i < targets.length - 1) await new Promise(r => setTimeout(r, 50));
  }

  statusBox.innerText = `ব্রডকাস্ট সম্পন্ন! মোট: ${targets.length} • সফল: ${okCount} • ব্যর্থ/ব্লকড: ${failCount}`;
  toast(`ব্রডকাস্ট শেষ! ${okCount} জনের কাছে পৌঁছেছে।`);
  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-bullhorn"></i> Send Broadcast';
}

// =====================================================
// ⚙️ MAINTENANCE & GENERAL APP SETTINGS
// =====================================================
function saveMaintenanceSettings() {
  if (!requireVerifiedAdmin()) return;
  const mode = document.getElementById('cfg-maintenance-mode').checked;
  const msg = document.getElementById('cfg-maintenance-msg').value.trim();
  SETTINGS_DOC.set({ maintenanceMode: mode, maintenanceMsg: msg }, { merge: true })
    .then(() => {
      configData.maintenanceMode = mode;
      configData.maintenanceMsg = msg;
      toast(mode ? 'অ্যাপ আপডেট/মেইনটেন্যান্স মোড চালু হয়েছে!' : 'অ্যাপ আবার সবার জন্য চালু হয়েছে!');
    })
    .catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}

function saveGeneralSettings() {
  if (!requireVerifiedAdmin()) return;
  const updates = {
    botUsername: document.getElementById('cfg-bot-user').value.trim().replace(/^@+/, ''),
    currencySymbol: document.getElementById('cfg-currency').value.trim() || 'TK',
    refBonus: Number(document.getElementById('cfg-ref-bonus').value) || 0,
    minWithdraw: Number(document.getElementById('cfg-min-wd').value) || 10,
    minWithdrawReferrals: Number(document.getElementById('cfg-min-wd-ref').value) || 0,
    withdrawNotice: document.getElementById('cfg-wd-notice').value.trim(),
    tutorialLink: document.getElementById('cfg-tutorial').value.trim(),
    supportLink: document.getElementById('cfg-support').value.trim()
  };

  SETTINGS_DOC.set(updates, { merge: true }).then(() => {
    Object.assign(configData, updates);
    updateWithdrawKPIs();
    renderPaymentMethods();
    renderTasksList();
    if (Object.keys(loadedUsers).length > 0) renderUsersList();
    toast('জেনারেল সেটিংস সেভ হয়েছে!');
  }).catch(() => toast('সেভ করতে সমস্যা হয়েছে!'));
}