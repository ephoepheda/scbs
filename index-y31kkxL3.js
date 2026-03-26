(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={currentView:`home`,isBalanceVisible:!0,balance:45620.5,historyFilter:`all`,notifications:[{id:1,title:`Bill Reminder`,body:`Your electricity bill is due tomorrow`,icon:`zap`,time:`2h ago`},{id:2,title:`Money Received`,body:`Abebe sent you ETB 1,200`,icon:`arrow-down-left`,time:`5h ago`},{id:3,title:`Security Alert`,body:`New login from Addis Ababa, Ethiopia`,icon:`shield`,time:`1d ago`}],transactions:[{id:1,name:`Transfer to Abebe`,date:`20 Mar, 02:30 PM`,amount:-650,type:`sent`,icon:`arrow-up-right`},{id:2,name:`Salary Deposit`,date:`15 Mar, 09:15 AM`,amount:28e3,type:`received`,icon:`arrow-down-left`},{id:3,name:`Internet Bill`,date:`10 Mar, 11:00 AM`,amount:-450,type:`sent`,icon:`wifi`},{id:4,name:`Airtime Top Up`,date:`05 Mar, 06:45 PM`,amount:-100,type:`sent`,icon:`smartphone`}],language:`EN`,user:{name:`EFREM ESHETU AYELA`,accountNo:`1000123456789`}},t={EN:{welcome:`Welcome!`,bankName:`Commercial Bank of Ethiopia`,slogan:`The Bank You Can Always Rely On!`,balance:`Total Balance`,send:`Send`,receive:`Receive`,services:`Quick Services`,topup:`Airtime`,transfer:`Transfer`,banking:`Banking`,utility:`Utility`,gov:`Gov Services`,travel:`Travel`,history:`History`,pay:`Pay`,profile:`Profile`,logout:`Logout`,security:`Security & PIN`,lang:`Language (English)`,langSwitch:`Switch to Amharic`},AM:{welcome:`እንኳን ደህና መጡ!`,bankName:`የኢትዮጵያ ንግድ ባንክ`,slogan:`ሁልጊዜ የሚታመኑበት ባንክ!`,balance:`ቀሪ ሂሳብ`,send:`አስተላልፍ`,receive:`ተቀበል`,services:`ፈጣን አገልግሎቶች`,topup:`ሞላ`,transfer:`አስተላልፍ`,banking:`ባንኪንግ`,utility:`ክፍያ`,gov:`መንግስታዊ`,travel:`ጉዞ`,history:`ታሪክ`,pay:`ክፈል`,profile:`መገለጫ`,logout:`ውጣ`,security:`ደህንነት እና ፒን`,lang:`ቋንቋ (አማርኛ)`,langSwitch:`ወደ እንግሊዝኛ ቀይር`}};function n(e=`#004b92`){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="150" height="150" fill="${e}">${[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,0],[1,6],[2,0],[2,2],[2,3],[2,4],[2,6],[3,0],[3,2],[3,4],[3,6],[4,0],[4,2],[4,3],[4,4],[4,6],[5,0],[5,6],[6,0],[6,1],[6,2],[6,3],[6,4],[6,5],[6,6],[2,8],[2,9],[3,8],[4,9],[5,8],[5,9],[8,0],[8,1],[9,0],[9,2],[10,0],[10,1],[8,4],[8,5],[8,6],[9,4],[9,6],[10,5],[10,6],[8,8],[8,9],[8,10],[9,10],[10,8],[10,9],[3,3],[4,3],[5,3],[6,3],[7,7],[7,8],[7,9]].map(([e,t])=>`<rect x="${t*8}" y="${e*8}" width="7" height="7" rx="1"/>`).join(``)}</svg>`}var r={home:()=>{let n=t[e.language],r=e.transactions.slice(0,3);return`
        <div class="view-enter">
            <!-- Balance Card -->
            <div class="card-balance">
                <div style="font-size:0.72rem;opacity:0.8;margin-bottom:0.3rem;">${n.bankName}</div>
                <div style="font-size:0.68rem;opacity:0.65;margin-bottom:1rem;">${n.slogan}</div>
                <div style="font-size:0.8rem;opacity:0.85;">${n.balance}</div>
                <div class="balance-amount">
                    ${e.isBalanceVisible?`ETB ${e.balance.toLocaleString(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:2})}`:`•••••••••`}
                    <span id="toggle-balance" style="cursor:pointer;line-height:0;">
                        <i data-lucide="${e.isBalanceVisible?`eye-off`:`eye`}" style="width:20px;height:20px;opacity:0.8;"></i>
                    </span>
                </div>
                <div class="account-number">Savings · ${e.user.accountNo.slice(0,4)} **** ${e.user.accountNo.slice(-4)}</div>
                <div style="font-size:0.68rem;opacity:0.5;margin-top:0.3rem;">${new Date().toLocaleDateString(`en-GB`,{weekday:`short`,day:`2-digit`,month:`short`,year:`numeric`})}</div>
                <div class="balance-actions">
                    <button class="balance-btn" onclick="app.openModal('send')">
                        <i data-lucide="arrow-up-right"></i> ${n.send}
                    </button>
                    <button class="balance-btn" onclick="app.openModal('receive')">
                        <i data-lucide="arrow-down-left"></i> ${n.receive}
                    </button>
                </div>
            </div>

            <!-- Quick Services -->
            <div class="services-title">${n.services}</div>
            <div class="actions-grid">
                <div class="action-item" onclick="app.openModal('airtime')">
                    <div class="action-icon"><i data-lucide="smartphone"></i></div>
                    <span class="action-label">${n.topup}</span>
                </div>
                <div class="action-item" onclick="app.openModal('send')">
                    <div class="action-icon"><i data-lucide="repeat"></i></div>
                    <span class="action-label">${n.transfer}</span>
                </div>
                <div class="action-item" onclick="app.navigateTo('history')">
                    <div class="action-icon"><i data-lucide="landmark"></i></div>
                    <span class="action-label">${n.banking}</span>
                </div>
                <div class="action-item" onclick="app.navigateTo('payments')">
                    <div class="action-icon"><i data-lucide="zap"></i></div>
                    <span class="action-label">${n.utility}</span>
                </div>
                <div class="action-item" onclick="app.toast('${n.gov} coming soon!')">
                    <div class="action-icon"><i data-lucide="building-2"></i></div>
                    <span class="action-label">${n.gov}</span>
                </div>
                <div class="action-item" onclick="app.toast('${n.travel} coming soon!')">
                    <div class="action-icon"><i data-lucide="plane"></i></div>
                    <span class="action-label">${n.travel}</span>
                </div>
            </div>

            <!-- Recent Transactions -->
            <div class="recent-section">
                <div class="section-header">
                    <span class="section-title">Recent Transactions</span>
                    <span class="view-all" onclick="app.navigateTo('history')">See All</span>
                </div>
                <div class="transaction-list">
                    ${r.length===0?`<div style="text-align:center;padding:2rem;color:var(--text-secondary);">No transactions yet</div>`:r.map(e=>i(e)).join(``)}
                </div>
            </div>
        </div>`},history:()=>{let t=e.historyFilter===`all`?e.transactions:e.transactions.filter(t=>t.type===e.historyFilter);return`
        <div class="view-enter">
            <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1rem;">History</h2>
            <div class="filter-tabs">
                <button class="chip ${e.historyFilter===`all`?`active`:``}"
                    onclick="app.setFilter('all')">All</button>
                <button class="chip ${e.historyFilter===`sent`?`active`:``}"
                    onclick="app.setFilter('sent')">Sent</button>
                <button class="chip ${e.historyFilter===`received`?`active`:``}"
                    onclick="app.setFilter('received')">Received</button>
            </div>
            <div class="history-list">
                <div class="transaction-list" style="padding:0.5rem 0;">
                ${t.length===0?`<div style="text-align:center;padding:2rem;color:var(--text-secondary);">No transactions</div>`:t.map(e=>i(e)).join(``)}
                </div>
            </div>
        </div>`},payments:()=>`
        <div class="view-enter">
            <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1rem;">Bill Payments</h2>
            <div class="payments-grid">
                <div class="action-item" onclick="app.openModal('bill', {type:'Electricity'})">
                    <div class="action-icon"><i data-lucide="zap"></i></div>
                    <span class="action-label">Electricity</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Water'})">
                    <div class="action-icon"><i data-lucide="droplets"></i></div>
                    <span class="action-label">Water</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Internet'})">
                    <div class="action-icon"><i data-lucide="wifi"></i></div>
                    <span class="action-label">Internet</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'TV'})">
                    <div class="action-icon"><i data-lucide="tv-2"></i></div>
                    <span class="action-label">DSTV / TV</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Telephone'})">
                    <div class="action-icon"><i data-lucide="phone"></i></div>
                    <span class="action-label">Telephone</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Tax'})">
                    <div class="action-icon"><i data-lucide="receipt"></i></div>
                    <span class="action-label">Tax</span>
                </div>
            </div>
        </div>`,notifications:()=>`
        <div class="view-enter">
            <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1rem;">Notifications</h2>
            ${e.notifications.map(e=>`
                <div class="notification-card">
                    <div style="width:42px;height:42px;background:linear-gradient(135deg,#e0f2fe,#dbeafe);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--cbe-blue);flex-shrink:0;">
                        <i data-lucide="${e.icon}" style="width:20px;height:20px;"></i>
                    </div>
                    <div style="flex:1;min-width:0;">
                        <div style="font-weight:700;font-size:0.92rem;">${e.title}</div>
                        <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">${e.body}</div>
                    </div>
                    <div style="font-size:0.72rem;color:var(--text-secondary);white-space:nowrap;">${e.time}</div>
                </div>
            `).join(``)}
        </div>`,profile:()=>{let n=t[e.language];return`
        <div class="view-enter">
            <div class="profile-header">
                <div style="width:80px;height:80px;background:rgba(255,255,255,0.2);border-radius:50%;margin:0 auto 1rem;display:flex;align-items:center;justify-content:center;border:3px solid rgba(255,255,255,0.4);">
                    <i data-lucide="user" style="width:40px;height:40px;color:white;"></i>
                </div>
                <h2 style="color:white;font-size:1.25rem;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;" onclick="app.editName()">
                    ${e.user.name}
                    <i data-lucide="edit-3" style="width:16px;height:16px;opacity:0.7;"></i>
                </h2>
                <p style="color:rgba(255,255,255,0.7);font-size:0.85rem;margin-top:4px;">${e.user.accountNo}</p>
            </div>
            <div class="menu-list">
                <div class="menu-item" onclick="app.openModal('security')">
                    <i data-lucide="shield-check"></i>
                    <span>${n.security}</span>
                    <i data-lucide="chevron-right" class="ml-auto" style="color:var(--text-secondary);"></i>
                </div>
                <div class="menu-item" onclick="app.toggleLanguage()">
                    <i data-lucide="languages"></i>
                    <span>${n.lang}</span>
                    <i data-lucide="chevron-right" class="ml-auto" style="color:var(--text-secondary);"></i>
                </div>
                <div class="menu-item" onclick="app.openModal('receive')">
                    <i data-lucide="qr-code"></i>
                    <span>My QR Code</span>
                    <i data-lucide="chevron-right" class="ml-auto" style="color:var(--text-secondary);"></i>
                </div>
                <div class="menu-item" onclick="app.toast('Logged out')" style="color:var(--error);">
                    <i data-lucide="log-out" style="color:var(--error);"></i>
                    <span>${n.logout}</span>
                </div>
            </div>
        </div>`}};function i(e){return`
    <div class="transaction-item">
        <div class="tx-icon" style="background:${e.type===`sent`?`#fef2f2`:`#f0fdf4`};color:${e.type===`sent`?`var(--error)`:`var(--success)`};">
            <i data-lucide="${e.icon}"></i>
        </div>
        <div class="tx-details">
            <div class="tx-name">${e.name}</div>
            <div class="tx-date">${e.date}</div>
        </div>
        <div class="tx-amount ${e.type}">${e.amount>0?`+`:``}ETB ${Math.abs(e.amount).toFixed(2)}</div>
    </div>`}var a={send:()=>`
        <div class="modal-content">
            <button class="btn-close" onclick="app.closeModal()"><i data-lucide="x"></i></button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:1.5rem;">Send Money</h2>
            <div class="form-group">
                <label class="form-label">Recipient Phone / Account No.</label>
                <input type="text" class="form-input" id="send-to-input" placeholder="0911... or 1000..." autocomplete="off">
            </div>
            <div class="form-group">
                <label class="form-label">Recipient Name</label>
                <input type="text" class="form-input" id="recipient-name-input" placeholder="Enter full name of Person X" autocomplete="off">
            </div>
            <div class="form-group">
                <label class="form-label">Amount (ETB)</label>
                <input type="number" class="form-input" id="tx-amount-input" placeholder="0.00" min="1">
            </div>
            <div class="form-group">
                <label class="form-label">Note (Optional)</label>
                <input type="text" class="form-input" placeholder="e.g. For lunch...">
            </div>
            <button class="btn-primary" id="send-btn" onclick="app.handleTransaction('send')">
                <i data-lucide="send"></i> Confirm Transfer
            </button>
        </div>`,receive:()=>`
        <div class="modal-content" style="text-align:center;">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:0.5rem;">Receive Money</h2>
            <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:1rem;">Scan to send money to this account</p>
            <div class="qr-box">
                ${n()}
            </div>
            <p style="font-weight:700;font-family:monospace;font-size:1.05rem;letter-spacing:1px;margin:0.75rem 0;">
                ${e.user.accountNo}
            </p>
            <p style="font-size:0.82rem;color:var(--text-secondary);">${e.user.name}</p>
            <div style="display:flex;gap:12px;margin-top:1.25rem;">
                <button class="btn-primary" style="flex:1;background:#f1f5f9;color:var(--text-primary);" onclick="app.copyAccount()">
                    <i data-lucide="copy"></i> Copy Number
                </button>
                <button class="btn-primary" style="flex:1;" onclick="app.toast('Share coming soon!')">
                    <i data-lucide="share-2"></i> Share
                </button>
            </div>
        </div>`,bill:e=>`
        <div class="modal-content">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:1.25rem;">Pay ${e.type}</h2>
            <div class="form-group">
                <label class="form-label">Customer Number</label>
                <input type="text" class="form-input" id="bill-id-input" placeholder="e.g. 12345678" autocomplete="off">
            </div>
            <div id="bill-details" class="bill-details-card hidden">
                <div class="bill-row">
                    <span style="color:var(--text-secondary);">Customer</span>
                    <span style="font-weight:600;">Ephrem T.</span>
                </div>
                <div class="bill-row">
                    <span style="color:var(--text-secondary);">Service</span>
                    <span style="font-weight:600;">${e.type}</span>
                </div>
                <div class="bill-row" style="border-top:1px solid #e2e8f0;margin-top:0.5rem;padding-top:0.5rem;">
                    <span style="color:var(--text-secondary);">Amount Due</span>
                    <span style="font-weight:700;color:var(--cbe-blue);font-size:1rem;">ETB 450.00</span>
                </div>
            </div>
            <button class="btn-primary" id="bill-action-btn" onclick="app.fetchBill()">
                <i data-lucide="search"></i> Fetch Bill
            </button>
        </div>`,airtime:()=>`
        <div class="modal-content">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:1.25rem;">Buy Airtime</h2>
            <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="text" class="form-input" placeholder="09..." autocomplete="off">
            </div>
            <div class="form-group">
                <label class="form-label">Amount (ETB)</label>
                <input type="number" class="form-input" id="airtime-amount" placeholder="25, 50, 100...">
            </div>
            <div style="display:flex;gap:8px;margin-bottom:1.25rem;">
                ${[25,50,100,200].map(e=>`
                    <button onclick="document.getElementById('airtime-amount').value='${e}'" 
                        style="flex:1;padding:8px;border-radius:10px;border:1.5px solid #e2e8f0;background:white;font-weight:600;cursor:pointer;font-size:0.85rem;">
                        ${e}
                    </button>`).join(``)}
            </div>
            <button class="btn-primary" id="airtime-btn" onclick="app.handleTransaction('airtime')">
                <i data-lucide="smartphone"></i> Buy Now
            </button>
        </div>`,security:()=>`
        <div class="modal-content" style="text-align:center;">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <div style="width:64px;height:64px;background:linear-gradient(135deg,var(--cbe-blue),var(--cbe-purple));border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;">
                <i data-lucide="shield-check" style="width:32px;height:32px;color:white;"></i>
            </div>
            <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:0.3rem;">Security & PIN</h2>
            <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:0.5rem;">Enter your 4-digit PIN</p>
            <div class="pin-dots">
                <div class="pin-dot" id="pin-0"></div>
                <div class="pin-dot" id="pin-1"></div>
                <div class="pin-dot" id="pin-2"></div>
                <div class="pin-dot" id="pin-3"></div>
            </div>
            <p id="pin-hint" style="font-size:0.78rem;color:var(--text-secondary);min-height:18px;margin-bottom:0.5rem;"></p>
            <div class="pin-keypad">
                ${[1,2,3,4,5,6,7,8,9,``,`0`,`⌫`].map(e=>`
                    <button class="pin-key" onclick="app.pinKey('${e}')">${e}</button>
                `).join(``)}
            </div>
        </div>`,success:t=>`
        <div class="modal-content receipt-modal" style="animation:none;">
            <!-- Floating Black Toast Notification overlay -->
            <div style="position:fixed; top:20px; left:50%; transform:translateX(-50%); background:#0a0a0a; color:white; width:90%; max-width:400px; border-radius:12px; padding:1.2rem; z-index:200; box-shadow:0 10px 25px rgba(0,0,0,0.5);">
                <div style="font-weight:700; margin-bottom:4px; font-size:1rem;">Transaction Completed</div>
                <div style="font-size:0.85rem; opacity:0.8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                    ETB ${window.lastAmount||`0.00`} debited from ${e.user.name.toUpperCase()} f..
                </div>
            </div>

            <!-- Main White Card -->
            <div style="background:white; margin:110px 1rem 2rem 1rem; box-shadow:0 4px 20px rgba(0,0,0,0.08);">
                <!-- Green Header -->
                <div class="success-modal-header">
                    <div style="background:white; color:#a2d167; width:48px; height:48px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin-bottom:0.75rem;">
                        <i data-lucide="check" style="width:28px; height:28px; stroke-width:3px;"></i>
                    </div>
                    <div style="font-size:1.15rem; font-weight:600;">Success</div>
                    <button class="btn-close" onclick="app.closeModal()"><i data-lucide="x"></i></button>
                </div>
                
                <!-- Content Body -->
                <div style="padding:1.5rem;">
                    <div style="color:#9ca3af; font-size:0.9rem; margin-bottom:0.4rem;">Message</div>
                    <div style="color:#374151; font-weight:700; font-size:1.1rem; line-height:1.45; margin-bottom:1.5rem; word-break:break-word;">
                        ETB ${window.lastAmount||`0.00`} debited from ${e.user.name.toUpperCase()} for ${String(window.lastRecipient||t).toUpperCase()}${window.lastAccSuffix?` -ETB-`+window.lastAccSuffix:``} on ${new Date().toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`,year:`numeric`}).replace(/ /g,`-`)} with transaction ID: FT${Date.now().toString().slice(-10)}VLQN. Total Amount Debited ETB ${(parseFloat(window.lastAmount||0)+.58).toFixed(2)} with commission of ETB 0.50 and 15% VAT of ETB0.08.
                    </div>

                    <!-- QR Code with Shadow -->
                    <div style="background:white; box-shadow:0 4px 15px rgba(0,0,0,0.1); padding:1rem; border-radius:4px; display:flex; justify-content:center; margin-bottom:2rem; width:fit-content; margin-left:auto; margin-right:auto; position:relative;">
                        ${n(`black`)}
                        <div style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); background:white; padding:3px; border-radius:4px; display:flex; align-items:center; justify-content:center;">
                            <img src="public/assets/logo.jpg" style="width:28px; height:28px; object-fit:cover; border-radius:4px;">
                        </div>
                    </div>

                    <!-- Button -->
                    <div style="display:flex; justify-content:center; padding-bottom:1rem;">
                        <button style="background:#cc9d53; color:black; border:none; padding:0.8rem 1.6rem; border-radius:24px; font-weight:700; display:flex; align-items:center; gap:8px; font-size:0.95rem; box-shadow:0 6px 12px rgba(204,157,83,0.3); cursor:pointer; letter-spacing:0.5px;" onclick="app.closeModal()">
                            <i data-lucide="receipt" style="width:18px; height:18px;"></i> VIEW RECEIPT
                        </button>
                    </div>
                </div>

                <!-- Footer -->
                <div class="cbe-brand-footer" style="padding:1.25rem; border-bottom-left-radius:0; border-bottom-right-radius:0;">
                    <img src="public/assets/logo.jpg" style="width:48px; height:48px; object-fit:contain; border-radius:8px;">
                    <div>
                        <div style="font-weight:700; font-size:0.95rem; color:#1e293b;">Commercial Bank of Ethiopia</div>
                        <div style="font-size:0.8rem; color:#9ca3af;">The Bank You can always Rely on!</div>
                    </div>
                </div>
            </div>
            
            <!-- Close trigger at bottom empty space -->
            <div style="flex:1;" onclick="app.closeModal()"></div>
        </div>`};function o(e){let t=document.getElementById(`toast-msg`);t&&t.remove();let n=document.createElement(`div`);n.id=`toast-msg`,n.textContent=e,Object.assign(n.style,{position:`fixed`,bottom:`80px`,left:`50%`,transform:`translateX(-50%)`,background:`#1e293b`,color:`white`,padding:`10px 20px`,borderRadius:`24px`,fontSize:`0.85rem`,fontWeight:`600`,zIndex:`9999`,boxShadow:`0 4px 20px rgba(0,0,0,0.3)`,animation:`fadeIn 0.2s ease`}),document.body.appendChild(n),setTimeout(()=>n.remove(),2500)}var s=``,c={init(){setTimeout(()=>{let e=document.getElementById(`splash`);e&&(e.style.opacity=`0`,setTimeout(()=>e.style.display=`none`,500))},2200),this.render(),this.setupEventListeners()},render(){let t=document.getElementById(`view-container`);r[e.currentView]&&(t.innerHTML=r[e.currentView](),document.querySelectorAll(`.nav-item`).forEach(t=>{t.classList.toggle(`active`,t.dataset.view===e.currentView)}),window.lucide&&lucide.createIcons(),this.attachViewListeners())},attachViewListeners(){e.currentView===`home`&&document.getElementById(`toggle-balance`)?.addEventListener(`click`,()=>{e.isBalanceVisible=!e.isBalanceVisible,this.render()})},navigateTo(t){e.currentView=t,this.render()},setFilter(t){e.historyFilter=t,this.render()},openModal(e,t={}){let n=document.getElementById(`modal-container`);a[e]&&(n.innerHTML=a[e](t),n.classList.remove(`hidden`),window.lucide&&lucide.createIcons(),e===`security`&&(s=``))},closeModal(){let e=document.getElementById(`modal-container`);e.innerHTML=``,e.classList.add(`hidden`),s=``},fetchBill(){let e=document.getElementById(`bill-action-btn`),t=document.getElementById(`bill-details`);if(!document.getElementById(`bill-id-input`).value.trim()){o(`Please enter a customer number`);return}e.innerHTML=`<span class="spinner"></span> Searching...`,e.disabled=!0,setTimeout(()=>{t.classList.remove(`hidden`),e.innerHTML=`<i data-lucide="credit-card"></i> Pay ETB 450.00`,e.disabled=!1,e.onclick=()=>this.handleTransaction(`bill`),window.lucide&&lucide.createIcons()},1300)},handleTransaction(t){let n=document.getElementById(`tx-amount-input`)||document.getElementById(`airtime-amount`)||{value:`450.00`},r=parseFloat(n.value)||450;if(r<=0){o(`Please enter a valid amount`);return}if(r>e.balance){o(`Insufficient balance`);return}window.lastAmount=r.toFixed(2);let i=document.getElementById(`send-to-input`)?.value||document.getElementById(`bill-id-input`)?.value||``;window.lastAccSuffix=i.length>=4?i.slice(-4):i,window.lastRecipient=document.getElementById(`recipient-name-input`)?.value||document.getElementById(`send-to-input`)?.value||t;let a=document.querySelector(`.modal-content .btn-primary`);a&&(a.innerHTML=`<span class="spinner"></span> Processing...`,a.disabled=!0),setTimeout(()=>{e.transactions.unshift({id:Date.now(),name:t===`airtime`?`Airtime Purchase`:t===`bill`?`Bill Payment`:`Money Transfer`,date:new Date().toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`})+`, `+new Date().toLocaleTimeString(`en-GB`,{hour:`2-digit`,minute:`2-digit`}),amount:-r,type:`sent`,icon:t===`airtime`?`smartphone`:t===`bill`?`zap`:`repeat`}),e.balance-=r,this.openModal(`success`,t),this.render()},1500)},toggleLanguage(){e.language=e.language===`EN`?`AM`:`EN`,this.render()},editName(){let t=prompt(`Enter your Name:`,e.user.name);t&&t.trim()!==``&&(e.user.name=t.trim(),this.render(),o(`Profile name updated!`))},copyAccount(){navigator.clipboard?.writeText(e.user.accountNo).then(()=>o(`Account number copied!`)).catch(()=>o(`Copy not supported`))},toast(e){o(e)},pinKey(e){if(e===`⌫`)s=s.slice(0,-1);else if(e===``)return;else s.length<4&&(s+=e);for(let e=0;e<4;e++){let t=document.getElementById(`pin-${e}`);t&&t.classList.toggle(`filled`,e<s.length)}s.length===4&&setTimeout(()=>{let e=document.getElementById(`pin-hint`);s===`1234`?(e&&(e.textContent=`✅ PIN Verified!`,e.style.color=`var(--success)`),setTimeout(()=>{o(`PIN verified successfully`),this.closeModal()},700)):(e&&(e.textContent=`❌ Incorrect PIN. Try again.`,e.style.color=`var(--error)`),setTimeout(()=>{s=``;for(let e=0;e<4;e++){let t=document.getElementById(`pin-${e}`);t&&t.classList.remove(`filled`)}e&&(e.textContent=``)},1e3))},200)},setupEventListeners(){document.getElementById(`notification-btn`).onclick=()=>{let e=document.querySelector(`.badge`);e&&(e.style.display=`none`),this.navigateTo(`notifications`)},document.querySelectorAll(`.nav-item`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),this.navigateTo(e.dataset.view)})}),document.getElementById(`modal-container`).addEventListener(`click`,e=>{e.target.id===`modal-container`&&this.closeModal()})}};window.app=c,document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>c.init()):c.init();