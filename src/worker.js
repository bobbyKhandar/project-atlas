const htmlRaw = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>Projects</title>
  <style>
    :root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#152038;background:#f4f6fa;font-synthesis:none;text-rendering:optimizeLegibility;--ink:#152038;--muted:#61708a;--line:#e1e6ef;--surface:#fff;--canvas:#f4f6fa;--accent:#5045e8;--accent-soft:#efeeff;--green:#137a59;--green-soft:#e8f6ef;--amber:#97620b;--amber-soft:#fff5dd;--red:#a7333d;--red-soft:#fff0f1;--shadow:0 10px 26px rgba(23,34,61,.06)}
    *{box-sizing:border-box}body{margin:0;min-height:100vh;font-size:15px;line-height:1.5}button,input,textarea,select{font:inherit}button{cursor:pointer}a{color:inherit}::selection{background:#dbd9ff;color:#1d1c53} :focus-visible{outline:3px solid #847cff;outline-offset:2px}
    .app{min-height:100vh;display:grid;grid-template-columns:252px minmax(0,1fr)}.sidebar{background:#fff;border-right:1px solid var(--line);padding:26px 16px 20px;display:flex;flex-direction:column;gap:28px}.brand{display:flex;align-items:center;gap:11px;padding:0 8px;font-weight:720;letter-spacing:-.025em;font-size:18px}.brand-mark{width:32px;height:32px;border-radius:10px;background:#282567;color:#fff;display:grid;place-items:center}.brand-mark svg{width:18px;height:18px}.side-label{padding:0 10px;color:#78849a;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.project-nav{display:grid;gap:4px}.project-link{display:flex;align-items:center;gap:10px;min-height:42px;padding:8px 10px;text-decoration:none;border-radius:9px;color:#3c4962;font-size:14px;overflow:hidden}.project-link:hover{background:#f5f6fb}.project-link.active{background:var(--accent-soft);color:#342ca8;font-weight:650}.project-dot{width:9px;height:9px;border:2px solid #8c97aa;border-radius:50%;flex:none}.project-link.active .project-dot{border-color:var(--accent);background:var(--accent)}.project-link span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.side-bottom{margin-top:auto;border-top:1px solid var(--line);padding:16px 8px 0;display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:12px;gap:12px}.online{display:flex;align-items:center;gap:7px}.online-dot{width:7px;height:7px;border-radius:50%;background:#22a577}
    main{min-width:0;padding:36px clamp(22px,4vw,64px) 60px}.content{max-width:1180px;margin:0 auto}.topline{display:flex;justify-content:space-between;align-items:center;gap:18px;margin-bottom:31px}.crumb{color:var(--muted);font-size:13px}.top-actions{display:flex;align-items:center;gap:12px}.avatar{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e5e8f5;color:#41405d;font-weight:700;font-size:13px}.page-title{font-size:31px;line-height:1.16;letter-spacing:-.035em;margin:0;font-weight:720}.lede{margin:9px 0 0;color:var(--muted);max-width:68ch}.head-row{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;margin-bottom:24px}.button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid transparent;border-radius:9px;padding:10px 14px;min-height:40px;background:#fff;color:var(--ink);font-size:14px;font-weight:630;text-decoration:none;transition:background .16s ease,border-color .16s ease,transform .16s ease}.button svg{width:16px;height:16px}.button:hover{transform:translateY(-1px)}.button:disabled{opacity:.5;cursor:not-allowed;transform:none}.primary{background:var(--accent);color:#fff}.primary:hover{background:#4035d2}.secondary{border-color:var(--line);background:#fff}.secondary:hover{background:#f7f8fc}.subtle{background:transparent;color:#53617b}.subtle:hover{background:#f2f4f9}.danger{color:#a7333d;border-color:#efd4d7}.small{min-height:32px;padding:6px 10px;font-size:13px}.icon-button{display:inline-grid;place-items:center;width:34px;height:34px;border:1px solid var(--line);border-radius:8px;background:#fff;color:#53617b}.icon-button svg{width:16px;height:16px}
    .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--line);border-radius:13px;background:#fff;margin-bottom:27px;overflow:hidden}.stat{padding:15px 20px;display:flex;align-items:center;gap:13px}.stat+.stat{border-left:1px solid var(--line)}.stat-value{font-size:22px;letter-spacing:-.03em;font-weight:720;line-height:1}.stat-label{color:var(--muted);font-size:13px;margin-top:4px}.stat-mark{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#eef0ff;color:#5045e8}.stat-mark.warn{background:var(--amber-soft);color:var(--amber)}.stat-mark svg{width:17px;height:17px}
    .section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 13px}.section-head h2{font-size:17px;letter-spacing:-.02em;margin:0;font-weight:690}.section-note{color:var(--muted);font-size:13px}.project-table{border:1px solid var(--line);border-radius:13px;background:#fff;overflow:hidden}.table-head,.project-row{display:grid;grid-template-columns:minmax(210px,1.6fr) minmax(110px,.7fr) minmax(140px,1fr) minmax(130px,.8fr);align-items:center;gap:16px;padding:14px 18px}.table-head{color:#718099;background:#fafbfe;font-size:12px;font-weight:700;border-bottom:1px solid var(--line);letter-spacing:.035em}.project-row+.project-row{border-top:1px solid #edf0f5}.project-row:hover{background:#fcfcff}.row-project{display:flex;align-items:center;gap:11px;min-width:0}.project-symbol{width:34px;height:34px;border-radius:9px;background:#eeefff;color:#4338c6;display:grid;place-items:center;font-size:12px;font-weight:750;flex:none}.project-name{font-weight:660;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.project-desc{color:var(--muted);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}.status-pill{display:inline-flex;align-items:center;gap:6px;border-radius:20px;background:#edf7f2;color:#15724f;padding:4px 9px;font-size:12px;font-weight:650;white-space:nowrap}.status-pill.paused{background:#f0f2f6;color:#5e6a7f}.status-pill.blocked{background:var(--red-soft);color:var(--red)}.status-pill.pending{background:var(--amber-soft);color:var(--amber)}.row-muted{font-size:13px;color:#56647b}.row-updated{font-size:12px;color:#76839a}.empty{padding:52px 25px;text-align:center}.empty-mark{width:48px;height:48px;border-radius:14px;margin:0 auto 15px;background:#efefff;color:#5045e8;display:grid;place-items:center}.empty-mark svg{width:23px;height:23px}.empty h2{font-size:19px;margin:0 0 7px;letter-spacing:-.025em}.empty p{color:var(--muted);max-width:54ch;margin:0 auto 20px}
    .details-head{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:25px}.details-main{min-width:0}.details-title{display:flex;align-items:center;gap:12px}.details-title h1{font-size:29px;letter-spacing:-.035em;margin:0;line-height:1.2}.details-description{color:var(--muted);margin:10px 0 0;max-width:75ch}.details-tools{display:flex;gap:8px;align-items:center;flex:none}.grid-two{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(280px,.85fr);gap:20px;align-items:start}.stack{display:grid;gap:20px;min-width:0}.panel{background:#fff;border:1px solid var(--line);border-radius:13px;overflow:hidden}.panel-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:17px 19px 14px;border-bottom:1px solid #edf0f5}.panel-header h2{font-size:16px;margin:0;font-weight:690;letter-spacing:-.015em}.panel-header p{font-size:12px;color:var(--muted);margin:4px 0 0}.panel-body{padding:17px 19px}.summary-copy{font-size:15px;color:#34415a;margin:0;max-width:72ch}.list{display:grid;gap:0;margin:0;padding:0;list-style:none}.list li{display:flex;gap:10px;padding:10px 0;align-items:flex-start;color:#34415a}.list li+li{border-top:1px solid #f0f2f6}.bullet{width:7px;height:7px;border:2px solid #929bb0;border-radius:50%;margin-top:7px;flex:none}.bullet.red{border-color:#c15b63}.bullet.green{border-color:#1a966d}.empty-line{color:#8290a5;padding:5px 0;font-size:13px}.blockers .panel-body{background:linear-gradient(0deg,#fff,#fff)}.blocker-text{color:#81353b}
    .roadmap-release{padding:17px 19px}.roadmap-release+.roadmap-release{border-top:1px solid #edf0f5}.release-top{display:flex;justify-content:space-between;align-items:center;gap:12px}.release-name{font-weight:680;display:flex;align-items:center;gap:9px}.release-name::before{content:"";display:block;width:8px;height:8px;border-radius:50%;background:#5449e7}.release-meta{font-size:12px;color:var(--muted)}.release-top select{font-size:12px;color:#53617b;background:#fff;border:1px solid var(--line);border-radius:7px;padding:6px 9px;max-width:140px}.release-items{margin:10px 0 0 17px;padding:0 0 0 14px;border-left:1px solid #dfe3ec;list-style:none}.release-item{display:flex;align-items:flex-start;gap:10px;padding:8px 0;position:relative}.release-item:before{content:"";position:absolute;left:-18px;top:17px;width:7px;height:7px;border:1px solid #adb6c7;border-radius:50%;background:#fff}.release-item.done:before{background:#1d9b70;border-color:#1d9b70}.release-item-copy{min-width:0;flex:1}.release-item-title{font-size:13px;font-weight:570;color:#34415a}.release-item-desc{font-size:12px;color:#76839a;margin-top:2px}.release-item select{font-size:12px;color:#61708a;border:0;background:transparent;padding:3px 2px;border-radius:4px}.release-add{padding:0 19px 15px}
    .suggestion{padding:14px 0}.suggestion+.suggestion{border-top:1px solid #edf0f5}.suggestion-tag{font-size:11px;text-transform:uppercase;letter-spacing:.055em;font-weight:700;color:#737f97}.suggestion h3{font-size:14px;margin:5px 0 3px}.suggestion p{font-size:13px;color:var(--muted);margin:0 0 10px}.suggestion-actions{display:flex;gap:8px}.suggestion-state{font-size:12px;font-weight:650}.suggestion-state.approved{color:var(--green)}.suggestion-state.dismissed{color:#718099}
    .timeline{display:grid}.event{position:relative;padding:1px 0 16px 22px}.event:before{content:"";position:absolute;left:4px;top:7px;width:7px;height:7px;border-radius:50%;background:#6259e7}.event:not(:last-child):after{content:"";position:absolute;left:7px;top:17px;bottom:0;width:1px;background:#dfe3ec}.event-title{font-size:13px;color:#33415b;font-weight:590}.event-meta{display:flex;gap:8px;align-items:center;margin-top:4px;color:#78859a;font-size:11px}.event-summary{font-size:12px;color:#596880;margin-top:5px}
    details.setup,details.edit{border:1px solid var(--line);border-radius:12px;background:#fff}.setup summary,.edit summary{list-style:none;cursor:pointer;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:650;font-size:14px}.setup summary::-webkit-details-marker,.edit summary::-webkit-details-marker{display:none}.setup summary:after,.edit summary:after{content:"";width:8px;height:8px;border-right:1.5px solid #68758b;border-bottom:1.5px solid #68758b;transform:rotate(45deg);margin-right:3px;margin-top:-4px}.setup[open] summary:after,.edit[open] summary:after{transform:rotate(225deg);margin-top:4px}.setup-content,.edit-content{border-top:1px solid #edf0f5;padding:16px}.setup-content p{font-size:13px;color:var(--muted);margin:0 0 12px}.code{display:block;overflow:auto;white-space:pre-wrap;word-break:break-word;background:#11192b;color:#e2e7f2;padding:12px;border-radius:8px;font:12px/1.6 "SFMono-Regular",Consolas,monospace}.copy-row{display:flex;justify-content:flex-end;margin-top:8px}
    .form{display:grid;gap:12px}.form.two-col{grid-template-columns:repeat(2,minmax(0,1fr))}.field{display:grid;gap:5px}.field.full{grid-column:1/-1}.field label{font-size:12px;font-weight:650;color:#56647b}.field input,.field textarea,.field select{width:100%;border:1px solid #d8deea;border-radius:8px;padding:9px 11px;background:#fff;color:#202b43;min-height:39px}.field textarea{min-height:78px;resize:vertical}.field input::placeholder,.field textarea::placeholder{color:#8490a4}.form-actions{display:flex;justify-content:flex-end;gap:8px}.form-note{font-size:12px;color:var(--muted);margin:0}.notice{padding:11px 13px;border-radius:8px;background:#f2f4f9;color:#4f5d74;font-size:13px}.notice.error{background:var(--red-soft);color:#882e36}.notice.success{background:var(--green-soft);color:#176b4e}.token-box{padding:12px;background:#f6f7fb;border:1px solid var(--line);border-radius:9px;margin-top:12px}.token-box p{font-size:12px;color:var(--muted);margin:0 0 7px}.token-list{display:grid;gap:0}.token-row{padding:10px 0;display:flex;justify-content:space-between;align-items:center;gap:10px}.token-row+.token-row{border-top:1px solid #edf0f5}.token-row span{font-size:13px}.token-row small{display:block;color:#75829a;font-size:11px;margin-top:3px}
    .notice-bar{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);padding:11px 16px;background:#17223b;color:white;border-radius:9px;box-shadow:var(--shadow);font-size:13px;z-index:10;max-width:min(92vw,600px)}.loading{padding:55px;text-align:center;color:var(--muted)}.mobile-brand{display:none}.hidden{display:none!important}.auth-screen{min-height:100vh;display:grid;place-items:center;padding:24px}.auth-panel{width:min(100%,460px);background:#fff;border:1px solid var(--line);border-radius:16px;padding:30px;box-shadow:var(--shadow)}.auth-mark{width:42px;height:42px;border-radius:12px;background:#282567;color:#fff;display:grid;place-items:center;margin-bottom:18px}.auth-panel h1{margin:0;font-size:25px;letter-spacing:-.03em}.auth-panel p{color:var(--muted);margin:9px 0 20px}.auth-panel .form{margin-top:18px}.auth-panel .button{width:100%}.auth-hint{font-size:13px;color:var(--muted);margin-top:14px!important}
    @media(max-width:980px){.app{grid-template-columns:220px minmax(0,1fr)}main{padding:28px 24px 48px}.table-head,.project-row{grid-template-columns:minmax(180px,1.4fr) minmax(100px,.7fr) minmax(130px,1fr)}.table-head>*:last-child,.project-row>*:last-child{display:none}.grid-two{grid-template-columns:minmax(0,1.3fr) minmax(245px,.8fr)}}
    @media(max-width:720px){.app{display:block}.sidebar{display:flex;position:sticky;top:0;z-index:2;flex-direction:row;align-items:center;gap:8px;overflow-x:auto;padding:8px 12px;border-right:0;border-bottom:1px solid var(--line)}.sidebar .brand,.sidebar .side-label,.sidebar .side-bottom{display:none}.sidebar>div:nth-child(2){flex:none}.sidebar .project-nav{display:flex;gap:2px}.sidebar .project-link{flex:none}.sidebar>button{flex:none}main{padding:16px 16px 40px}.mobile-brand{display:flex;align-items:center;justify-content:space-between;margin:0 0 22px}.mobile-brand .brand{padding:0}.topline{margin-bottom:21px}.head-row{align-items:flex-start;flex-direction:column}.head-row .button{width:100%}.page-title{font-size:27px}.details-head{flex-direction:column}.details-tools{width:100%}.details-tools .button{flex:1}.grid-two{grid-template-columns:1fr}.grid-two>.stack>.stack{grid-template-columns:1fr!important}.stats{grid-template-columns:1fr}.stat+.stat{border-left:0;border-top:1px solid var(--line)}.stat{padding:12px 15px}.table-head{display:none}.project-row{grid-template-columns:minmax(0,1fr) auto;gap:7px;padding:14px}.project-row>*:nth-child(2){grid-column:2;grid-row:1}.project-row>*:nth-child(3){grid-column:1;grid-row:2}.project-row>*:last-child{display:block;grid-column:2;grid-row:2;text-align:right}.form.two-col{grid-template-columns:1fr}.field.full{grid-column:auto}.top-actions{gap:8px}.crumb{max-width:45vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important}}
  </style>
</head>
<body>
  <div id="root"><div class="loading">Opening your projects…</div></div>
  <script id="app-source" type="application/json">
  const icons={mark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="m4.4 7.7 7.6 4.4 7.6-4.4M12 12v8.5"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></svg>',alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 2.8 20h18.4z"/><path d="M12 9v5m0 3h.01"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>',repo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.5 6h4a3 3 0 0 1 3 3v.5a3 3 0 0 1-3 3h-1a3 3 0 0 0-3 3v.1"/></svg>'};
  const root=document.getElementById('root');const sessionKey='projects.dashboard.session';let state={projects:[],selected:null,detail:null,identity:null,config:null,authSession:null,authNotice:'',authSent:false,loading:true,error:'',agentCredential:null,tab:'overview'};
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const date=value=>value?new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',year:new Date(value).getFullYear()!==new Date().getFullYear()?'numeric':undefined}).format(new Date(value)):'No reports yet';
  const timeAgo=value=>{if(!value)return 'No updates yet';const mins=Math.max(0,Math.floor((Date.now()-new Date(value).getTime())/60000));if(mins<1)return 'Just now';if(mins<60)return mins+'m ago';const hrs=Math.floor(mins/60);if(hrs<24)return hrs+'h ago';const days=Math.floor(hrs/24);return days===1?'Yesterday':days+'d ago'};
  function loadSession(){try{return JSON.parse(localStorage.getItem(sessionKey)||'null')}catch{return null}}
  function saveSession(session){if(!session?.access_token||!session?.refresh_token)throw new Error('Supabase did not return a complete sign-in session.');state.authSession={...session,expires_at:Date.now()+Number(session.expires_in||3600)*1000};localStorage.setItem(sessionKey,JSON.stringify(state.authSession));return state.authSession}
  function clearSession(){state.authSession=null;localStorage.removeItem(sessionKey)}
  async function authApi(action,data={}){const response=await fetch('/api/auth/'+action,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});const payload=await response.json().catch(()=>({error:'The sign-in service returned an unreadable response.'}));if(!response.ok)throw new Error(payload.error||'Sign-in failed.');return payload}
  async function activeSession(forceRefresh=false){let session=state.authSession||loadSession();if(!session?.refresh_token)throw new Error('Sign in with Supabase to continue.');if(!forceRefresh&&Number(session.expires_at||0)>Date.now()+30000){state.authSession=session;return session}try{session=saveSession(await authApi('refresh',{refresh_token:session.refresh_token}));return session}catch{clearSession();throw new Error('Your Supabase sign-in expired. Sign in again.')}}
  async function api(action,data={}){let session=await activeSession();const send=()=>fetch('/api',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+session.access_token},body:JSON.stringify({action,...data})});let response=await send();if(response.status===401){session=await activeSession(true);response=await send()}const payload=await response.json().catch(()=>({error:'The server returned an unreadable response.'}));if(!response.ok)throw new Error(payload.error||'Request failed.');return payload}
  function toast(message){const old=document.querySelector('.notice-bar');if(old)old.remove();const el=document.createElement('div');el.className='notice-bar';el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.textContent=message;document.body.append(el);setTimeout(()=>el.remove(),3200)}
  async function readSupabaseUser(accessToken){const response=await fetch('/api/auth/user',{headers:{authorization:'Bearer '+accessToken}});const payload=await response.json().catch(()=>({error:'Could not verify the Supabase account.'}));if(!response.ok)throw new Error(payload.error||'Could not verify the Supabase account.');return payload.user}
  function renderAuth(){const notice=state.authNotice?\`<div class="notice \${state.authSent?'success':'error'}" role="status">\${esc(state.authNotice)}</div>\`:'';root.innerHTML=\`<main class="auth-screen"><section class="auth-panel"><div class="auth-mark">\${icons.mark}</div><h1>Sign in to Projects</h1><p>Use a one-time link sent to your ChatGPT account email. This connects your dashboard to its private Supabase data.</p>\${notice}<form id="auth-form" class="form"><div class="field"><label for="auth-email">Email address</label><input id="auth-email" name="email" type="email" autocomplete="email" required value="\${esc(state.identity?.email||'')}" placeholder="you@example.com"></div><button class="button primary" type="submit">Email me a sign-in link</button></form><p class="auth-hint">Your ChatGPT sign-in still protects access to this private Site. Supabase adds a verified account for data and agent updates.</p></section></main>\`;const form=root.querySelector('#auth-form');if(form)form.addEventListener('submit',async event=>{event.preventDefault();const button=form.querySelector('button[type="submit"]');button.disabled=true;state.authNotice='';state.authSent=false;try{await authApi('signin',{email:formData(form).email});state.authNotice='Check your inbox for a one-time sign-in link. Return here after opening it.';state.authSent=true}catch(error){state.authNotice=error.message}renderAuth()})}
  function captureMagicLink(){const url=new URL(location.href);const hashParams=new URLSearchParams(url.hash.replace(/^#/,''));const tokenHash=url.searchParams.get('token_hash');const errorMessage=url.searchParams.get('error_description')||hashParams.get('error_description');const hasSession=hashParams.has('access_token')&&hashParams.has('refresh_token');if(tokenHash)sessionStorage.setItem('projects.pending.magic',JSON.stringify({token_hash:tokenHash,type:url.searchParams.get('type')||'magiclink'}));if(errorMessage)sessionStorage.setItem('projects.pending.magic.error',errorMessage);if(hasSession){saveSession({access_token:hashParams.get('access_token'),refresh_token:hashParams.get('refresh_token'),expires_in:Number(hashParams.get('expires_in')||3600),token_type:hashParams.get('token_type')||'bearer'});sessionStorage.removeItem('projects.pending.magic')}if(tokenHash||errorMessage||hasSession||url.pathname==='/auth/callback')history.replaceState({},'','/')}
  async function finishMagicLink(){const pendingError=sessionStorage.getItem('projects.pending.magic.error');if(pendingError){sessionStorage.removeItem('projects.pending.magic.error');throw new Error(pendingError)}const pending=(()=>{try{return JSON.parse(sessionStorage.getItem('projects.pending.magic')||'null')}catch{return null}})();let session=state.authSession||loadSession();if(pending?.token_hash){session=await authApi('verify',pending);sessionStorage.removeItem('projects.pending.magic')}if(!session?.access_token)return false;session=await activeSession();const user=await readSupabaseUser(session.access_token);if(state.identity?.email&&user?.email?.toLowerCase()!==state.identity.email.toLowerCase()){clearSession();throw new Error('Use the email address on your signed-in ChatGPT account.')}saveSession(session);return true}

  function button(label,action,kind='secondary',extra=''){return \`<button class="button \${kind} \${extra}" data-action="\${action}">\${label}</button>\`}
  function badge(status){const cls=status==='paused'?'paused':status==='blocked'?'blocked':'';const label=status==='active'?'In progress':status==='completed'?'Complete':status==='paused'?'Paused':'Blocked';return \`<span class="status-pill \${cls}">\${esc(label)}</span>\`}
  function sidebar(){const items=state.projects.map(project=>\`<a href="#\${esc(project.id)}" data-project="\${esc(project.id)}" class="project-link \${state.selected===project.id?'active':''}"><i class="project-dot"></i><span>\${esc(project.name)}</span></a>\`).join('');return \`<aside class="sidebar"><div class="brand"><span class="brand-mark">\${icons.mark}</span>Projects</div><div><div class="side-label">Workspace</div><nav class="project-nav" aria-label="Projects"><a href="#" data-project="all" class="project-link \${state.selected==='all'?'active':''}"><i class="project-dot"></i><span>All projects</span></a>\${items}</nav></div><button class="button secondary small" data-action="show-create">\${icons.plus} New project</button><div class="side-bottom"><span class="online"><i class="online-dot"></i>Private to you</span><span>\${state.projects.length} project\${state.projects.length===1?'':'s'}</span></div></aside>\`}
  function renderHeader(){return \`<div class="mobile-brand"><div class="brand"><span class="brand-mark">\${icons.mark}</span>Projects</div><button class="icon-button" aria-label="New project" data-action="show-create">\${icons.plus}</button></div><div class="topline"><div class="crumb">Workspace / \${state.selected&&state.selected!=='all'?esc(state.detail?.project?.name||'Project'):'Projects'}</div><div class="top-actions"><span class="online"><i class="online-dot"></i><span class="section-note">Private workspace</span></span><span class="avatar" aria-label="Signed in">\${esc((state.identity?.name||state.identity?.email||'Y').slice(0,1).toUpperCase())}</span><button class="button subtle small" data-action="sign-out">Sign out</button></div></div>\`}
  function projectTable(){if(!state.projects.length)return \`<div class="project-table"><div class="empty"><div class="empty-mark">\${icons.layers}</div><h2>Your project list starts here</h2><p>Add a project to track what’s done, what’s left, and where the roadmap is heading. Codex can send updates from its CLI hook or after a Cloud PR merges.</p>\${button(\`\${icons.plus} Add a project\`,'show-create','primary')}</div></div>\`;const rows=state.projects.map(project=>{const blocked=Array.isArray(project.blockers)?project.blockers.length:0;return \`<div class="project-row" data-open-project="\${esc(project.id)}" tabindex="0" role="link"><div class="row-project"><span class="project-symbol">\${esc(project.name.slice(0,2).toUpperCase())}</span><div style="min-width:0"><div class="project-name">\${esc(project.name)}</div><div class="project-desc">\${esc(project.description||project.repository_url||'No description yet')}</div></div></div><div>\${badge(blocked?'blocked':project.status)}</div><div class="row-muted">\${blocked?\`\${blocked} blocker\${blocked===1?'':'s'}\`:(project.next_steps?.[0]?esc(project.next_steps[0]):'No next step set')}</div><div class="row-updated">\${esc(timeAgo(project.last_report_at))}</div></div>\`}).join('');return \`<div class="project-table"><div class="table-head"><span>Project</span><span>Status</span><span>Next up</span><span>Last update</span></div>\${rows}</div>\`}
  function dashboard(){const blockers=state.projects.reduce((n,p)=>n+(Array.isArray(p.blockers)?p.blockers.length:0),0);const updated=state.projects.filter(p=>p.last_report_at&&Date.now()-new Date(p.last_report_at).getTime()<86400000).length;return \`<div class="head-row"><div><h1 class="page-title">Projects</h1><p class="lede">A clear view of what’s moving, what’s stuck, and what’s coming next.</p></div>\${button(\`\${icons.plus} New project\`,'show-create','primary')}</div><div class="stats"><div class="stat"><span class="stat-mark">\${icons.layers}</span><div><div class="stat-value">\${state.projects.length}</div><div class="stat-label">Tracked projects</div></div></div><div class="stat"><span class="stat-mark warn">\${icons.alert}</span><div><div class="stat-value">\${blockers}</div><div class="stat-label">Open blockers</div></div></div><div class="stat"><span class="stat-mark">\${icons.clock}</span><div><div class="stat-value">\${updated}</div><div class="stat-label">Updated today</div></div></div></div><div class="section-head"><h2>All projects</h2><span class="section-note">Progress from your connected coding agents</span></div>\${projectTable()}\`}
  function list(values,kind=''){if(!values?.length)return '<div class="empty-line">Nothing reported here.</div>';return \`<ul class="list">\${values.map(value=>\`<li><i class="bullet \${kind}"></i><span class="\${kind==='red'?'blocker-text':''}">\${esc(value)}</span></li>\`).join('')}</ul>\`}
  function roadmap(){const d=state.detail;const releases=d.releases||[];if(!releases.length&&!d.items?.length)return \`<div class="panel-body"><div class="empty-line">Your version plan will show here. Add a release to map out what comes next.</div></div>\`;return \`<div>\${releases.map(release=>{const items=d.items.filter(item=>item.release_id===release.id);return \`<section class="roadmap-release"><div class="release-top"><div><div class="release-name">\${esc(release.version_name)}</div><div class="release-meta">\${esc(release.description||'Planned release')}\${release.target_date?' · '+esc(date(release.target_date)):''}</div></div><select data-release-status="\${esc(release.id)}" aria-label="Status for \${esc(release.version_name)}"><option value="planned" \${release.status==='planned'?'selected':''}>Planned</option><option value="in_progress" \${release.status==='in_progress'?'selected':''}>In progress</option><option value="completed" \${release.status==='completed'?'selected':''}>Complete</option></select></div><ul class="release-items">\${items.map(item=>\`<li class="release-item \${item.status==='done'?'done':''}"><div class="release-item-copy"><div class="release-item-title">\${esc(item.title)}</div>\${item.description?\`<div class="release-item-desc">\${esc(item.description)}</div>\`:''}</div><select aria-label="Status for \${esc(item.title)}" data-item-status="\${esc(item.id)}"><option value="todo" \${item.status==='todo'?'selected':''}>To do</option><option value="in_progress" \${item.status==='in_progress'?'selected':''}>In progress</option><option value="done" \${item.status==='done'?'selected':''}>Done</option></select></li>\`).join('')||'<li class="empty-line">No items in this release yet.</li>'}</ul></section>\`}).join('')}\${d.items.filter(i=>!i.release_id).length?\`<section class="roadmap-release"><div class="release-name">Unscheduled</div><ul class="release-items">\${d.items.filter(i=>!i.release_id).map(item=>\`<li class="release-item \${item.status==='done'?'done':''}"><div class="release-item-copy"><div class="release-item-title">\${esc(item.title)}</div></div><select data-item-status="\${esc(item.id)}" aria-label="Status for \${esc(item.title)}"><option value="todo" \${item.status==='todo'?'selected':''}>To do</option><option value="in_progress" \${item.status==='in_progress'?'selected':''}>In progress</option><option value="done" \${item.status==='done'?'selected':''}>Done</option></select></li>\`).join('')}</ul></section>\`:''}<div class="release-add"><button class="button secondary small" data-action="show-roadmap">\${icons.plus} Add release or item</button></div></div>\`}
  function suggestions(){const pending=(state.detail.suggestions||[]).filter(s=>s.status==='pending');const reviewed=(state.detail.suggestions||[]).filter(s=>s.status!=='pending').slice(0,3);return \`<div class="panel-body">\${pending.length?pending.map(s=>\`<article class="suggestion"><div class="suggestion-tag">Suggested for \${esc(s.release_name)}</div><h3>\${esc(s.title)}</h3>\${s.description?\`<p>\${esc(s.description)}</p>\`:''}<div class="suggestion-actions"><button class="button primary small" data-review="approved" data-id="\${esc(s.id)}">Approve</button><button class="button secondary small" data-review="dismissed" data-id="\${esc(s.id)}">Dismiss</button></div></article>\`).join(''):''}\${reviewed.map(s=>\`<div class="suggestion"><div class="suggestion-tag">\${esc(s.release_name)}</div><h3>\${esc(s.title)}</h3><span class="suggestion-state \${s.status}">\${s.status==='approved'?'Added to roadmap':'Dismissed'}</span></div>\`).join('')||(!pending.length?'<div class="empty-line">No roadmap suggestions waiting for review.</div>':'')}</div>\`}
  function timeline(){const reports=state.detail.reports||[];return \`<div class="panel-body">\${reports.length?\`<div class="timeline">\${reports.slice(0,8).map(report=>\`<div class="event"><div class="event-title">\${esc(report.summary)}</div><div class="event-meta"><span>\${esc(report.source.replace('codex-','Codex '))}</span><span>·</span><span>\${esc(timeAgo(report.occurred_at))}</span></div>\${report.next_steps?.length?\`<div class="event-summary">Next: \${esc(report.next_steps[0])}</div>\`:''}</div>\`).join('')}</div>\`:'<div class="empty-line">Agent updates will appear here as they arrive.</div>'}</div>\`}
  const workflow=\`name: Project progress report
on:
  push:
    branches: [main]
    paths: [.projects/reports/*.json]
permissions:
  contents: read
jobs:
  report:
    if: github.event.deleted == false
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Publish merged Codex reports
        env:
          AGENT_EMAIL: __PROJECTS_AGENT_EMAIL__
          AGENT_PASSWORD: __PROJECTS_AGENT_PASSWORD__
          SUPABASE_URL: __SUPABASE_URL__
          SUPABASE_PUBLISHABLE_KEY: __SUPABASE_PUBLISHABLE_KEY__
          EVENT_BEFORE: __GITHUB_EVENT_BEFORE__
          EVENT_SHA: __GITHUB_SHA__
        run: |
          auth_response="$(curl --fail-with-body --silent --show-error \\
            "$SUPABASE_URL/auth/v1/token?grant_type=password" \\
            -H "apikey: $SUPABASE_PUBLISHABLE_KEY" \\
            -H 'content-type: application/json' \\
            --data "$(jq -nc --arg email "$AGENT_EMAIL" --arg password "$AGENT_PASSWORD" '{email:$email,password:$password}')")"
          access_token="$(jq -er '.access_token' <<< "$auth_response")"
          if [ "$EVENT_BEFORE" = "0000000000000000000000000000000000000000" ]; then
            changed="$(git ls-tree -r --name-only "$EVENT_SHA" -- '.projects/reports/*.json')"
          else
            changed="$(git diff --name-only --diff-filter=AM "$EVENT_BEFORE" "$EVENT_SHA" -- '.projects/reports/*.json')"
          fi
          while IFS= read -r file; do
            [ -n "$file" ] && [ -f "$file" ] || continue
            report="$(jq -c '. + {action:"submit_agent_report"}' "$file")"
            curl --fail-with-body --silent --show-error \\
              "$SUPABASE_URL/functions/v1/projects-api" \\
              -H "apikey: $SUPABASE_PUBLISHABLE_KEY" \\
              -H "authorization: Bearer $access_token" \\
              -H 'content-type: application/json' \\
              --data-binary "$report"
          done <<EOF
          $changed
          EOF\`;
  const hookConfig=['[[hooks.Stop]]','[[hooks.Stop.hooks]]','type = "command"',"command = 'python3 \"$(git rev-parse --show-toplevel)/.projects/report_on_stop.py\"'",'timeout = 3'].join('\n');
  function workflowForDisplay(){return workflow.replaceAll("__PROJECTS_AGENT_EMAIL__", "\${{ secrets.PROJECTS_AGENT_EMAIL }}").replaceAll("__PROJECTS_AGENT_PASSWORD__", "\${{ secrets.PROJECTS_AGENT_PASSWORD }}").replaceAll("__GITHUB_EVENT_BEFORE__", "\${{ github.event.before }}").replaceAll("__GITHUB_SHA__", "\${{ github.sha }}").replaceAll("__SUPABASE_URL__",state.config?.supabase_url||"YOUR_SUPABASE_URL").replaceAll("__SUPABASE_PUBLISHABLE_KEY__",state.config?.publishable_key||"YOUR_SUPABASE_PUBLISHABLE_KEY") }
  function cliEnvironment(){const base=(state.config?.supabase_url||'YOUR_SUPABASE_URL').replace(/\/$/,'');const credential=state.agentCredential||{};return 'export PROJECTS_API_URL="'+base+'/functions/v1/projects-api"\nexport SUPABASE_URL="'+base+'"\nexport SUPABASE_PUBLISHABLE_KEY="'+(state.config?.publishable_key||'YOUR_SUPABASE_PUBLISHABLE_KEY')+'"\nexport PROJECTS_AGENT_EMAIL="'+(credential.email||'CREATE A CREDENTIAL ABOVE')+'"\nexport PROJECTS_AGENT_PASSWORD="'+(credential.password||'CREATE A CREDENTIAL ABOVE')+'"'}
  function setup(){const tokens=state.detail?.tokens||[];const credential=state.agentCredential;return \`<details class="setup"><summary>Connect a coding agent</summary><div class="setup-content"><p>Progress reports update the current summary, remaining work, blockers, and next steps. Version ideas stay in review until you approve them.</p><form id="token-form" class="form two-col"><div class="field"><label for="token-label">Credential label</label><input id="token-label" name="label" value="Codex CLI" maxlength="120"></div><div class="form-actions" style="align-self:end"><button class="button primary small" type="submit">Create credential</button></div></form>\${credential?\`<div class="token-box"><p>Copy these credentials now. The password is shown once.</p><code class="code" id="raw-token">Email: \${esc(credential.email)}\nPassword: \${esc(credential.password)}</code><div class="copy-row"><button class="button secondary small" data-action="copy-token">Copy credentials</button></div></div>\`:''}\${tokens.length?\`<div class="token-list">\${tokens.map(t=>\`<div class="token-row"><span>\${esc(t.label)}<small>\${t.revoked_at?'Revoked':t.last_used_at?'Last used '+timeAgo(t.last_used_at):'Created '+date(t.created_at)}</small></span>\${t.revoked_at?'':\`<button class="button secondary small" data-revoke="\${esc(t.id)}">Revoke</button>\`}</div>\`).join('')}</div>\`:''}<p style="margin-top:16px"><strong>Codex CLI</strong> Add this Stop hook to your Codex config. In each task, have Codex write a structured report to <code>.projects/report.json</code> before finishing. The hook exchanges the agent credentials for a short-lived Supabase session, then sends the report.</p><pre class="code">\${esc(cliEnvironment())}</pre><div class="copy-row"><button class="button secondary small" data-action="copy-cli-env">Copy CLI environment</button></div><pre class="code">\${esc(hookConfig)}</pre><p><strong>Codex Cloud</strong> Commit JSON reports to <code>.projects/reports/</code>. The repository workflow publishes them after they merge to the default branch. Store <code>PROJECTS_AGENT_EMAIL</code> and <code>PROJECTS_AGENT_PASSWORD</code> as repository secrets; add the API URL and publishable key as repository variables.</p><pre class="code" id="workflow-code">\${esc(workflowForDisplay())}</pre><div class="copy-row"><button class="button secondary small" data-action="copy-workflow">Copy workflow</button><a class="button secondary small" href="/downloads/projects-report.yml" download>Download workflow</a><a class="button secondary small" href="/downloads/AGENTS.md" download>Download agent instructions</a></div><p>Report fields: <code>report_id</code>, <code>source</code>, <code>occurred_at</code>, <code>summary</code>, <code>remaining_work</code>, <code>blockers</code>, <code>next_steps</code>, optional <code>links</code> and <code>suggestions</code>. Suggestions use <code>release_name</code>, <code>title</code>, and <code>description</code>.</p></div></details>\`}
  function detail(){const d=state.detail,p=d.project;const blockers=p.blockers||[];return \`<div class="details-head"><div class="details-main"><div class="details-title"><span class="project-symbol">\${esc(p.name.slice(0,2).toUpperCase())}</span><h1>\${esc(p.name)}</h1>\${badge(blockers.length?'blocked':p.status)}</div><p class="details-description">\${esc(p.description||'Add a description to tell your agents what this project does.')}\${p.repository_url?\` · <a href="\${esc(p.repository_url)}" target="_blank" rel="noreferrer">\${esc(p.repository_url.replace(/^https?:\/\//,''))}</a>\`:''}</p></div><div class="details-tools">\${button(\`\${icons.repo} Agent setup\`,'open-setup','secondary')}\${button('Edit details','open-edit','secondary')}</div></div><div class="grid-two"><div class="stack"><section class="panel"><div class="panel-header"><div><h2>Current progress</h2><p>\${p.last_report_at?'Updated '+esc(timeAgo(p.last_report_at))+' by '+esc((p.last_report_source||'agent').replace('codex-','Codex ')):'No agent report yet'}</p></div></div><div class="panel-body"><p class="summary-copy">\${esc(p.current_summary||'Connect Codex to send the first progress update.')}</p></div></section><div class="stack" style="grid-template-columns:repeat(2,minmax(0,1fr))"><section class="panel"><div class="panel-header"><h2>What’s left</h2></div><div class="panel-body">\${list(p.remaining_work)}</div></section><section class="panel blockers"><div class="panel-header"><h2>Blockers</h2></div><div class="panel-body">\${list(blockers,'red')}</div></section></div><section class="panel"><div class="panel-header"><div><h2>Roadmap</h2><p>Approved work by release</p></div></div>\${roadmap()}</section><section class="panel"><div class="panel-header"><div><h2>Update history</h2><p>Recent agent progress reports</p></div></div>\${timeline()}</section></div><div class="stack"><section class="panel"><div class="panel-header"><div><h2>Next up</h2><p>Immediate work on this project</p></div></div><div class="panel-body">\${list(p.next_steps)}</div></section><section class="panel"><div class="panel-header"><div><h2>Roadmap suggestions</h2><p>Review before adding future work</p></div><span class="status-pill pending">\${(d.suggestions||[]).filter(x=>x.status==='pending').length} to review</span></div>\${suggestions()}</section>\${setup()}<details class="edit"><summary>Edit project details</summary><div class="edit-content"><form id="edit-form" class="form"><div class="field"><label for="edit-name">Project name</label><input id="edit-name" name="name" required maxlength="120" value="\${esc(p.name)}"></div><div class="field"><label for="edit-description">What is this project?</label><textarea id="edit-description" name="description" maxlength="4000">\${esc(p.description||'')}</textarea></div><div class="field"><label for="edit-repo">GitHub repository URL</label><input id="edit-repo" name="repository_url" type="url" value="\${esc(p.repository_url||'')}" placeholder="https://github.com/owner/repo"></div><div class="field"><label for="edit-branch">Default branch</label><input id="edit-branch" name="default_branch" value="\${esc(p.default_branch||'main')}"></div><div class="form-actions"><button class="button primary small" type="submit">Save changes</button></div></form></div></details></div></div>\`}
  function createForm(){return \`<div class="head-row"><div><h1 class="page-title">New project</h1><p class="lede">Give your agents enough context to report useful progress.</p></div>\${button('Back to projects','back','secondary')}</div><section class="panel"><div class="panel-body"><form id="create-form" class="form two-col"><div class="field"><label for="name">Project name</label><input id="name" name="name" required maxlength="120" placeholder="e.g. Customer portal"></div><div class="field"><label for="branch">Default branch</label><input id="branch" name="default_branch" value="main"></div><div class="field full"><label for="description">What is this project?</label><textarea id="description" name="description" maxlength="4000" placeholder="What it does, who it serves, and its current goal"></textarea></div><div class="field full"><label for="repo">GitHub repository URL <span class="section-note">Optional</span></label><input id="repo" name="repository_url" type="url" placeholder="https://github.com/owner/repo"></div><p class="form-note field full">Your project will be private to you. Add version releases and roadmap items after it’s created.</p><div class="form-actions field full"><button class="button secondary" type="button" data-action="back">Cancel</button><button class="button primary" type="submit">Create project</button></div></form></div></section>\`}
  function roadmapForm(){return \`<div class="head-row"><div><h1 class="page-title">Plan the roadmap</h1><p class="lede">Group upcoming work into releases such as v2.0.</p></div>\${button('Back to project','back-detail','secondary')}</div><div class="grid-two"><section class="panel"><div class="panel-header"><h2>Add a release</h2></div><div class="panel-body"><form id="release-form" class="form"><div class="field"><label for="version">Release name</label><input id="version" name="version_name" required placeholder="v2.0"></div><div class="field"><label for="release-desc">Focus</label><textarea id="release-desc" name="description" placeholder="What this release is working toward"></textarea></div><div class="field"><label for="target">Target date <span class="section-note">Optional</span></label><input id="target" name="target_date" type="date"></div><div class="form-actions"><button class="button primary" type="submit">Add release</button></div></form></div></section><section class="panel"><div class="panel-header"><h2>Add a roadmap item</h2></div><div class="panel-body"><form id="item-form" class="form"><div class="field"><label for="item-title">What’s planned?</label><input id="item-title" name="title" required placeholder="Multi-tenant workspaces"></div><div class="field"><label for="item-desc">Details</label><textarea id="item-desc" name="description"></textarea></div><div class="field"><label for="release-id">Release</label><select id="release-id" name="release_id"><option value="">Unscheduled</option>\${(state.detail?.releases||[]).map(r=>\`<option value="\${esc(r.id)}">\${esc(r.version_name)}</option>\`).join('')}</select></div><div class="form-actions"><button class="button primary" type="submit">Add to roadmap</button></div></form></div></section></div>\`}
  function render(){const content=state.tab==='create'?createForm():state.tab==='roadmap'?roadmapForm():state.detail?detail():dashboard();root.innerHTML=\`<div class="app">\${sidebar()}<main><div class="content">\${renderHeader()}\${state.error?\`<div class="notice error" role="alert">\${esc(state.error)} <button class="button secondary small" data-action="retry">Retry</button></div>\`:''}\${content}</div></main></div>\`;bind()}
  async function reload(){state.loading=true;try{const data=await api('list_projects');state.projects=data.projects||[];if(state.selected&&state.selected!=='all'){await loadDetail(state.selected)}else{state.detail=null;state.selected='all'}state.error=''}catch(error){state.error=error.message}finally{state.loading=false;render()}}
  async function loadDetail(id){const data=await api('read_project',{project_id:id});state.detail=data;state.selected=id;state.tab='overview'}
  async function showProject(id){try{state.error='';await loadDetail(id);render()}catch(error){state.error=error.message;render()}}
  function formData(form){return Object.fromEntries(new FormData(form).entries())}
  async function act(fn){try{await fn()}catch(error){toast(error.message)}}
  function bind(){root.querySelectorAll('[data-open-project]').forEach(el=>{const open=()=>showProject(el.dataset.openProject);el.addEventListener('click',open);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open()}})});root.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',event=>{event.preventDefault();const id=el.dataset.project;if(id==='all'){state.selected='all';state.detail=null;state.tab='overview';render()}else showProject(id)}));root.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',()=>act(async()=>{switch(el.dataset.action){case'sign-out':clearSession();state.authNotice='You are signed out.';state.authSent=false;renderAuth();return;case'show-create':state.tab='create';state.detail=null;break;case'back':state.tab='overview';state.detail=null;state.selected='all';break;case'back-detail':state.tab='overview';break;case'show-roadmap':state.tab='roadmap';break;case'open-setup':document.querySelector('.setup')?.scrollIntoView({behavior:'smooth',block:'center'});document.querySelector('.setup')?.setAttribute('open','');return;case'open-edit':document.querySelector('.edit')?.scrollIntoView({behavior:'smooth',block:'center'});document.querySelector('.edit')?.setAttribute('open','');return;case'retry':await reload();return;case'copy-token':await navigator.clipboard.writeText(state.agentCredential?'PROJECTS_AGENT_EMAIL='+state.agentCredential.email+'\nPROJECTS_AGENT_PASSWORD='+state.agentCredential.password:'');toast('Credentials copied');return;case'copy-workflow':await navigator.clipboard.writeText(workflowForDisplay());toast('Workflow copied');return;case'copy-hook':await navigator.clipboard.writeText(hookConfig);toast('Hook config copied');return;case'copy-cli-env':await navigator.clipboard.writeText(cliEnvironment());toast('CLI environment copied');return}render()})));const create=root.querySelector('#create-form');if(create)create.addEventListener('submit',event=>act(async()=>{event.preventDefault();const data=formData(create);const result=await api('create_project',{name:data.name,description:data.description,default_branch:data.default_branch,repository_url:data.repository_url});state.projects.unshift(result.project);state.detail=await api('read_project',{project_id:result.project.id});state.selected=result.project.id;state.tab='overview';render();toast('Project created')}));const edit=root.querySelector('#edit-form');if(edit)edit.addEventListener('submit',event=>act(async()=>{event.preventDefault();await api('update_project',{project_id:state.selected,...formData(edit)});await reload();toast('Project details saved')}));const tokenForm=root.querySelector('#token-form');if(tokenForm)tokenForm.addEventListener('submit',event=>act(async()=>{event.preventDefault();const result=await api('create_agent_token',{project_id:state.selected,label:formData(tokenForm).label});state.agentCredential=result.credential;await loadDetail(state.selected);render();document.querySelector('.setup')?.setAttribute('open','')}));root.querySelectorAll('[data-review]').forEach(el=>el.addEventListener('click',()=>act(async()=>{await api('review_suggestion',{project_id:state.selected,suggestion_id:el.dataset.id,decision:el.dataset.review});await loadDetail(state.selected);render();toast(el.dataset.review==='approved'?'Added to roadmap':'Suggestion dismissed')})));root.querySelectorAll('[data-revoke]').forEach(el=>el.addEventListener('click',()=>act(async()=>{await api('revoke_agent_token',{project_id:state.selected,token_id:el.dataset.revoke});await loadDetail(state.selected);render();toast('Credential revoked')})));root.querySelectorAll('[data-release-status]').forEach(el=>el.addEventListener('change',()=>act(async()=>{await api('update_release',{project_id:state.selected,release_id:el.dataset.releaseStatus,status:el.value});await loadDetail(state.selected);render()})));root.querySelectorAll('[data-item-status]').forEach(el=>el.addEventListener('change',()=>act(async()=>{await api('update_item',{project_id:state.selected,item_id:el.dataset.itemStatus,status:el.value});await loadDetail(state.selected);render()})));const release=root.querySelector('#release-form');if(release)release.addEventListener('submit',event=>act(async()=>{event.preventDefault();await api('create_release',{project_id:state.selected,...formData(release)});await loadDetail(state.selected);state.tab='overview';render();toast('Release added')}));const item=root.querySelector('#item-form');if(item)item.addEventListener('submit',event=>act(async()=>{event.preventDefault();await api('create_item',{project_id:state.selected,...formData(item)});await loadDetail(state.selected);state.tab='overview';render();toast('Roadmap item added')}))}
  async function start(){try{captureMagicLink();const response=await fetch('/api/whoami');if(response.status===401){root.innerHTML='<main class="auth-screen"><section class="auth-panel"><div class="auth-mark">'+icons.mark+'</div><h1>Sign in to Projects</h1><p>Use your ChatGPT account to open your private dashboard.</p><a class="button primary" href="/signin-with-chatgpt?returnTo=%2F" target="_top">Sign in with ChatGPT</a></section></main>';return}state.identity=await response.json();const configResponse=await fetch('/api/config');if(configResponse.ok)state.config=await configResponse.json();try{await finishMagicLink()}catch(error){clearSession();state.authNotice=error.message;state.authSent=false;renderAuth();return}if(!state.authSession){renderAuth();return}await reload()}catch(error){state.error=error.message;state.loading=false;if(!state.authSession)renderAuth();else render()}}start();
  </script>
</body>
</html>`;
const html = htmlRaw.replaceAll("\\`", "`").replaceAll("\\${", "${");
const appSourceTag = '<script id="app-source" type="application/json">';
const appSourceStart = html.indexOf(appSourceTag);
const appSourceBodyStart = appSourceStart + appSourceTag.length;
const appSourceEnd = html.indexOf("</script>", appSourceBodyStart);
if (appSourceStart < 0 || appSourceEnd < 0) throw new Error("Could not extract the dashboard client script.");
const clientScript = html.slice(appSourceBodyStart, appSourceEnd);
const pageHtml = html.slice(0, appSourceStart) + '<script src="/app.js" defer></script>' + html.slice(appSourceEnd + "</script>".length);

const downloads = {
  "report_on_stop.py": "__REPORT_HOOK__",
  "AGENTS.md": "__AGENTS_INSTRUCTIONS__",
  "projects-report.yml": "__REPORT_WORKFLOW__",
};

const headers = {
  "content-type": "text/html; charset=utf-8",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'self'; connect-src 'self'; img-src data:; base-uri 'none'; frame-ancestors 'self'; form-action 'self'",
};

const clientScriptHeaders = {
  "content-type": "text/javascript; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function siteIdentity(request) {
  return {
    id: request.headers.get("oai-authenticated-user-id")?.trim() ?? "",
    name: request.headers.get("oai-authenticated-user-full-name") ?? "",
    email: request.headers.get("oai-authenticated-user-email")?.trim().toLowerCase() ?? "",
  };
}

async function requestJson(request, maxBytes = 100_000) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > maxBytes) return { error: json({ error: "Request is too large." }, 413) };
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) return { error: json({ error: "Send a JSON object." }, 400) };
    return { body };
  } catch {
    return { error: json({ error: "Send a JSON request body." }, 400) };
  }
}

function supabaseConfig(env) {
  const url = String(env.SUPABASE_URL || "").replace(/\/$/, "");
  const key = String(env.SUPABASE_PUBLISHABLE_KEY || "");
  if (!url || !key) return null;
  return { url, key };
}

async function authFetch(config, path, body, method = "POST") {
  let response;
  try {
    response = await fetch(`${config.url}/auth/v1/${path}`, {
      method,
      headers: { apikey: config.key, ...(body === undefined ? {} : { "content-type": "application/json" }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    return json({ error: "The sign-in service could not be reached. Try again shortly." }, 502);
  }
  const raw = await response.text();
  if (!response.ok) {
    let message = "The sign-in request could not be completed.";
    try {
      const details = JSON.parse(raw);
      message = details.msg || details.message || details.error_description || message;
    } catch {}
    return json({ error: message }, response.status);
  }
  return new Response(raw || "{}", {
    status: response.status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

async function verifySupabaseIdentity(config, request, expectedEmail) {
  const authorization = request.headers.get("authorization") || "";
  if (!/^Bearer\s+\S+/i.test(authorization)) return { response: json({ error: "Sign in to Supabase to continue." }, 401) };
  let response;
  try {
    response = await fetch(`${config.url}/auth/v1/user`, { headers: { apikey: config.key, authorization } });
  } catch {
    return { response: json({ error: "The sign-in service could not be reached. Try again shortly." }, 502) };
  }
  if (!response.ok) return { response: json({ error: "Your Supabase session is invalid. Sign in again." }, 401) };
  const user = await response.json();
  if (!expectedEmail || user.email?.trim().toLowerCase() !== expectedEmail) {
    return { response: json({ error: "Use the email address on your signed-in ChatGPT account." }, 403) };
  }
  return { user };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const identity = siteIdentity(request);
    const requireSiteIdentity = () => identity.id && identity.email
      ? null
      : json({ error: "Sign in to your private ChatGPT Site to continue." }, 401);

    if (url.pathname === "/api/whoami" && request.method === "GET") {
      if (!identity.id) return json({ error: "Sign in with ChatGPT to continue." }, 401);
      return json({ id: identity.id, name: identity.name, email: identity.email });
    }

    if (url.pathname === "/api/config" && request.method === "GET") {
      const denied = requireSiteIdentity();
      if (denied) return denied;
      const config = supabaseConfig(env);
      if (!config) return json({ error: "The Supabase connection is not configured yet." }, 503);
      return json({ supabase_url: config.url, publishable_key: config.key });
    }

    if (url.pathname === "/api/auth/user" && request.method === "GET") {
      const denied = requireSiteIdentity();
      if (denied) return denied;
      const config = supabaseConfig(env);
      if (!config) return json({ error: "The Supabase connection is not configured yet." }, 503);
      const result = await verifySupabaseIdentity(config, request, identity.email);
      return result.response || json({ user: { id: result.user.id, email: result.user.email } });
    }

    if (url.pathname.startsWith("/api/auth/") && request.method === "POST") {
      const denied = requireSiteIdentity();
      if (denied) return denied;
      const config = supabaseConfig(env);
      if (!config) return json({ error: "The Supabase connection is not configured yet." }, 503);
      const parsed = await requestJson(request, 10_000);
      if (parsed.error) return parsed.error;
      const body = parsed.body;
      if (url.pathname === "/api/auth/signin") {
        const email = String(body.email || "").trim().toLowerCase();
        if (!email || email !== identity.email) return json({ error: "Use the email address on your signed-in ChatGPT account." }, 403);
        const response = await authFetch(config, `otp?redirect_to=${encodeURIComponent(`${url.origin}/auth/callback`)}`, { email, create_user: true });
        return response;
      }
      if (url.pathname === "/api/auth/verify") {
        const tokenHash = String(body.token_hash || "").trim();
        const type = String(body.type || "magiclink");
        if (!tokenHash || tokenHash.length > 2048 || !["email", "magiclink", "signup"].includes(type)) {
          return json({ error: "The sign-in link is invalid. Request a new link." }, 400);
        }
        return authFetch(config, "verify", { token_hash: tokenHash, type });
      }
      if (url.pathname === "/api/auth/refresh") {
        const refreshToken = String(body.refresh_token || "").trim();
        if (!refreshToken || refreshToken.length > 2048) return json({ error: "The Supabase session cannot be refreshed. Sign in again." }, 400);
        return authFetch(config, "token?grant_type=refresh_token", { refresh_token: refreshToken });
      }
      return json({ error: "Not found." }, 404);
    }

    if (url.pathname === "/api" && request.method === "POST") {
      const denied = requireSiteIdentity();
      if (denied) return denied;
      const config = supabaseConfig(env);
      if (!config) return json({ error: "The Supabase connection is not configured yet." }, 503);
      const parsed = await requestJson(request);
      if (parsed.error) return parsed.error;
      const auth = await verifySupabaseIdentity(config, request, identity.email);
      if (auth.response) return auth.response;
      const authorization = request.headers.get("authorization") || "";
      try {
        const endpoint = `${config.url}/functions/v1/projects-api`;
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            apikey: config.key,
            authorization,
            "content-type": "application/json",
          },
          body: JSON.stringify(parsed.body),
        });
        const payload = await response.text();
        return new Response(payload, {
          status: response.status,
          headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
        });
      } catch {
        return json({ error: "The database service could not be reached. Try again shortly." }, 502);
      }
    }

    if (url.pathname === "/app.js" && request.method === "GET") {
      if (!identity.id) return Response.redirect(new URL(`/signin-with-chatgpt?returnTo=${encodeURIComponent(url.pathname)}`, request.url), 302);
      return new Response(clientScript, { headers: clientScriptHeaders });
    }
    if (url.pathname.startsWith("/api/")) return json({ error: "Not found." }, 404);
    if (url.pathname === "/auth/callback") return new Response(pageHtml, { headers });
    if (url.pathname.startsWith("/downloads/")) {
      if (!identity.id) return Response.redirect(new URL(`/signin-with-chatgpt?returnTo=${encodeURIComponent(url.pathname + url.search)}`, request.url), 302);
      const fileName = url.pathname.slice("/downloads/".length);
      if (Object.hasOwn(downloads, fileName)) {
        return new Response(downloads[fileName], { headers: { "content-type": "text/plain; charset=utf-8", "content-disposition": `attachment; filename="${fileName}"`, "x-content-type-options": "nosniff" } });
      }
      return json({ error: "Not found." }, 404);
    }
    if (!identity.id) return Response.redirect(new URL(`/signin-with-chatgpt?returnTo=${encodeURIComponent(url.pathname + url.search)}`, request.url), 302);
    return new Response(pageHtml, { headers });
  },
};
