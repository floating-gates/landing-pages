# UX Advice - Floating Gates App

By Manuranga , 19 Dec 2026

## Intro

This file is my UX review of app.floating-gates.com. I used the app like a brand new factory owner on the Basic (free) plan. started from floating-gates.com , went to demo , pricing , sign up with Google , set up the factory from zero (features , machines , materials , economics , logo) , found my portal link , uploaded a part as a customer , then checked what the factory see. No help from docs. Just what I see on screen.

Main question I asked on every screen: **"Do I know what to do next?"** If answer is no , I wrote it down here.

How I tested:
- Browser: Brave on macOS , desktop 1456px. no mobile
- Plan: Basic (free) , 1 full test from start to end
- Test files: NIST STEP + PDF with same name (`nist_ctc_01_asme1_ap242-e1`)
- Enterprise plan is not tested in this file

How to read this file:
- Summary first , worst problems on top. if u have little time read only that
- Then the findings in the order a new user will hit them , start from the website
- Every finding have a screenshot from `shots/` folder (same place as this file)
- Cosmetic things (sev 1) are only in a short table at the end , so they dont take time from the big ones

## How I rate issues

Every issue I give a **severity** 0 to 4 (Nielsen scale). So team can fix the worst ones first , not waste time on small things.

| Severity | Meaning |
|---|---|
| 0 | Not a real problem, just my feeling |
| 1 | Cosmetic. fix if have time |
| 2 | Minor. user get confuse but can go forward |
| 3 | Major. user stuck or do wrong thing. fix soon |
| 4 | Blocker. user cant finish the task. must fix before release |

Also every issue say which **usability rule** its breaking. I used Nielsen 10 heuristics , this is the one most UX people use:

1. Visibility of system status - app should tell user whats happening
2. Match with real world - use words user know, not dev words
3. User control and freedom - easy to undo , go back
4. Consistency and standards - same thing should look and work same everywhere
5. Error prevention - stop the mistake before it happen
6. Recognition rather than recall - show the options, dont make user remember
7. Flexibility and efficiency - fast for pro users, simple for new ones
8. Minimal design - show only whats needed
9. Help users with errors - error message should say what wrong and how to fix
10. Help and documentation - help should be easy to find

2 findings are about security and privacy. thats not in Nielsen list but I put them bc factories will care.

## Summary

Total : 1 blocker , 11 major , 27 minor , 39 cosmetic , and 6 things that work well.

Big picture : the Basic flow have 3 big holes.
1. customer upload never finish (stuck on render) , so the Basic flow dont end
2. the portal link , the main thing a Basic factory need , is hidden
3. new customer projects are hidden by a filter , so factory think nobody uploaded

Worst problems on top. full details in Findings.

| # | Issue | Screen | Severity | Heuristic |
|---|---|---|---|---|
| 1 | customer project stuck on "Rendering 3D body" , never open | Customer portal | 4 | 1 , 9 |
| 2 | portal link hidden in a "here" word in upgrade page | Update to Pro | 3 | 6 , 7 |
| 3 | "share your link" but no link | Projects | 3 | 6 , 10 |
| 4 | new customer project hidden by default filter | Projects | 3 | 1 |
| 5 | filters not remembered , Committed ON every visit | Projects | 3 | 1 |
| 6 | price 0€ even economics is set | Project card | 3 | 2 |
| 7 | anyone can see projects just with email | Customer portal | 3 | security , 5 |
| 8 | no onboarding , no first step | Dashboard | 3 | 6 , 10 |
| 9 | how to select a material is hidden | Materials | 3 | 6 |
| 10 | leave page without save = choice lost , no warning | Machines | 3 | 3 , 5 |
| 11 | country list missing lot of countries | Sign up | 3 | 5 |
| 12 | stuck on profile page , no way back | Profile | 3 | 3 |
| 13 | "Projects available to AI training" on free plan , no explain | Pricing | 2 | 10 |
| 14 | negative cost and 150% discount accepted | Machines , Economics | 2 | 5 |
| 15 | "are you sure?" popup for normal save , then no saved msg | Machines , Materials | 2 | 1 |
| 16 | grey menu items , no reason | Dashboard | 2 | 1 |
| 17 | no clear "send quote" action | Project card | 2 | 7 , 10 |
| 18 | customer cant pick material / qty before send | Customer portal | 2 | 2 , 3 |

rest of minor ones are in Findings , cosmetic in the table at the end.

## Findings

All findings follow same format:

```
### Short title of problem
Severity: 0-4
Heuristic: number + name
Where: screen > button or field
What happen: what I did and what I seen
Why its problem: how it effect the user
Fix: what to change
Screenshot: shots/xx-name.jpg
```

---

### 1. Website home

![website home](shots/basic-01-website-home.jpg)

#### Who is it for not clear
Severity: 2
Heuristic: 2 match with real world
Where: floating-gates.com > first section and mission part
What happen: top talk about design departments. mission part talk about idle machines and makers ("bridge between unused production capacity and customer abundance"). 2 different users on 1 page
Why its problem: factory owner and designer both not sure "is this for me"
Fix: 1 line under title like "For factories that get CAD from customers" , keep mission text in Mission page
Screenshot: shots/basic-01-website-home.jpg

---

### 2. Demo

![demo page](shots/basic-02-demo-page.jpg)

#### Broken logo top left
Severity: 2
Heuristic: 4 consistency and standards
Where: demo.floating-gates.com > top left
What happen: top left show text "Uploaded Logo" with broken image icon
Why its problem: demo is the sales window , first thing look broken
Fix: put a demo logo or hide the slot when no logo
Screenshot: shots/basic-02-demo-page.jpg

#### Background mixed with UI , look messy
Severity: 2
Heuristic: 8 minimal design
Where: demo.floating-gates.com > whole page
What happen: big line drawing in background (monitor , circles , dashed lines) go under and behind the real UI. Materials and Machines cards sit on top of the monitor drawing , dashed lines run across cards and upload boxes
Why its problem: cant tell what is UI and what is just drawing. page look busy and not finished , eye dont know where to start
Fix: make background much lighter or remove it behind the work area. give cards solid background and some space
Screenshot: shots/basic-02-demo-page.jpg

#### Demo is a dead end
Severity: 2
Heuristic: 3 user control and freedom
Where: demo.floating-gates.com > DEMO MODE bar
What happen: no link back to website , no Start for Free , no explain. only browser back
Why its problem: guy who like the demo have no next step
Fix: button in DEMO MODE bar "Create your free portal ->" and a back link
Screenshot: shots/basic-02-demo-page.jpg

---

### 3. Pricing

![pricing](shots/basic-03-pricing.jpg)

#### "Projects available to AI training" on free plan , no explain
Severity: 2
Heuristic: 10 help and documentation
Where: Pricing > Basic plan feature list
What happen: Basic list it with a tick like a feature. no link , no detail
Why its problem: factory get customer CAD , so customer IP go to AI training? thats big for a engineering company , and it look hidden in a feature list
Fix: make it a note not a tick , link what is used and how to opt out
Screenshot: shots/basic-03-pricing.jpg

#### Get Started dont carry the plan
Severity: 2
Heuristic: 1 visibility of system status
Where: Pricing > Get Started (Basic and Standard)
What happen: both buttons open same sign up at /login. nothing say "you are signing up for Basic"
Why its problem: Standard guy dont know he pay later or its free
Fix: plan in the URL , show "Plan: Basic (free)" top of form
Screenshot: shots/basic-03-pricing.jpg

---

### 4. Sign up page

![sign up form](shots/basic-04-signup-form.jpg)

#### Country list missing lot of countries
Severity: 3
Heuristic: 5 error prevention
Where: Sign up > Country dropdown
What happen: dropdown have around 110 countries. no Egypt , Kenya , Pakistan , Malaysia , South Korea , Peru , Nepal ...
Why its problem: Country is required. factory in Pakistan or Korea cant finish email sign up , no other option , no msg
Fix: full country list , or make country optional
Screenshot: shots/basic-05-signup-bottom.jpg

#### URL /login but its sign up
Severity: 2
Heuristic: 4 consistency and standards
Where: Sign up > whole page
What happen: Pricing Get Started , website Login and Start for Free all land on same /login page with sign up form first. "Login" is small link at bottom
Why its problem: old user click Login , see big sign up form , think he need new account
Fix: seperate /signup and /login , Login button go to login
Screenshot: shots/basic-04-signup-form.jpg

#### Sign up ask too much before I see anything
Severity: 2
Heuristic: 8 minimal design
Where: Sign up > Postal Code , Logo , Public URL
What happen: postal code , logo , public URL on first screen. logo can add later in Brand anyway. Google sign up skip all of them , so they are not really needed
Why its problem: more fields = more people leave. postal code for a free plan feel strange
Fix: only name , email , password. rest later in setup
Screenshot: shots/basic-05-signup-bottom.jpg

---

### 5. Dashboard after Google sign in

![first dashboard](shots/basic-08-dashboard-first.jpg)

#### No onboarding , no first step
Severity: 3
Heuristic: 6 recognition rather than recall / 10 help and documentation
Where: Dashboard > first screen after sign up
What happen: after sign up I land on numbers that are all 0. no welcome , no checklist. real setup order (features -> machines -> materials -> economics -> brand -> share link) is nowhere. first hint what to do ("Setup Needed" in orange) is in Projects , not dashboard
Why its problem: new factory owner dont know what first , and the main goal (get the customer link) is hidden
Fix: "Get started" checklist on dashboard : 1 pick machines 2 pick materials 3 set prices 4 add logo 5 copy your portal link. tick each when done
Screenshot: shots/basic-08-dashboard-first.jpg

#### Grey menu items , no reason
Severity: 2
Heuristic: 1 visibility of system status
Where: Left menu > Economics , Endpoints , Design Playbook
What happen: grey items , click do nothing , no tooltip
Why its problem: I think app is broken. Economics only need Economic Analysis ON in Factory Features but nobody tell that
Fix: tooltip "Turn on Economic Analysis in Factory Features" / "Pro plan" + link
Screenshot: shots/basic-09-grey-menu-no-reason.jpg

---

### 6. Factory Features

![factory features](shots/basic-11-factory-features.jpg)

#### No description on features
Severity: 2
Heuristic: 2 match with real world / 10 help and documentation
Where: Factory Features > feature names
What happen: only names. "Parse your Network for Manufacturability" what is that?
Why its problem: cant decide turn on or upgrade if I dont know what it do
Fix: 1 line under each name + "Pro" badge on locked ones
Screenshot: shots/basic-11-factory-features.jpg

#### Locked toggle do nothing when click
Severity: 2
Heuristic: 1 visibility of system status
Where: Factory Features > Manufacturing Features Discovery toggle
What happen: click locked one = no feedback at all
Why its problem: user dont know if its locked , broken or need something
Fix: small popup "Available on Standard , see plans"
Screenshot: shots/basic-11-factory-features.jpg

#### Turning feature on dont say what it unlock
Severity: 2
Heuristic: 1 visibility of system status
Where: Factory Features > Economic Analysis toggle
What happen: Economic Analysis ON -> Economics menu unlock silently , machine cards also get cost fields. no msg
Why its problem: user dont know there is a new page to set prices , so quotes stay empty
Fix: small msg "Economics unlocked , set your prices ->" with link
Screenshot: shots/basic-12-economic-analysis-on.jpg

---

### 7. Machines

![machines page](shots/basic-13-machines-page.jpg)

#### Leave page without save = choice lost , no warning
Severity: 3
Heuristic: 3 user control and freedom / 5 error prevention
Where: Machines > machine card , then any other menu
What happen: selected CNC 3-Axis , didnt save , went to Materials , came back. CNC 3-Axis not selected anymore. no "unsaved changes" warning
Why its problem: user think he selected it. later customer portal show no machines and he dont know why
Fix: auto save when select , or "you have unsaved changes" popup
Screenshot: shots/basic-15-selection-lost.jpg

#### Negative cost accepted and saved
Severity: 2
Heuristic: 5 error prevention
Where: Machines > Cost of Operation field
What happen: typed -5 , saved , reload -> -5 €/hour is saved. no error
Why its problem: quote price can go wrong and nobody notice
Fix: min 0 on field + red msg
Screenshot: shots/basic-17-negative-cost-saved.png

#### "Are you sure?" popup for normal save , then nothing
Severity: 2
Heuristic: 1 visibility of system status
Where: Machines > UPDATE MACHINE FLEET
What happen: browser confirm box "Are you sure you want to update your machine fleet?" for a normal save. after OK no "saved" msg. I had to reload to check
Why its problem: scary question for nothing , and the real feedback (saved) is missing
Fix: remove confirm , show "Machines saved" msg
Screenshot: shots/basic-18-after-save-no-message.jpg

#### Cards dont look clickable
Severity: 2
Heuristic: 6 recognition rather than recall
Where: Machines > machine cards
What happen: no checkbox , no Select button. only way to know is click and see it go dark. faded cost numbers look like placeholder but they become real values when u select
Why its problem: new user dont know he need to click the card
Fix: checkbox or "Add to my fleet" toggle on card
Screenshot: shots/basic-14-cnc3-selected.jpg

---

### 8. Materials

![materials page](shots/basic-21-materials-page.jpg)

#### How to select a material is hidden
Severity: 3
Heuristic: 6 recognition rather than recall
Where: Materials > material card > small machine chip
What happen: clicked Al 6061 card -> nothing. u must click the small "CNC 3-AXIS" chip inside , not the card. nothing say that. in Machines u click the card , here card do nothing. 2 pages 2 different ways
Why its problem: I clicked cards and thought its broken. new user will leave materials empty and portal show nothing
Fix: hint "Click a machine to offer this material on it" under COMPATIBLE MACHINES , or make whole card + checkbox work
Screenshot: shots/basic-22-material-selected-card-jump.jpg

#### Page white while loading
Severity: 2
Heuristic: 1 visibility of system status
Where: Materials > page load
What happen: full blank page , even no menu , ~2 sec
Why its problem: look like app crashed
Fix: keep menu , show grey card shapes / spinner
Screenshot: shots/basic-20-materials-blank-loading.jpg

#### Same "are you sure" popup + no saved msg
Severity: 2
Heuristic: 1 visibility of system status
Where: Materials > UPDATE MATERIALS
What happen: like Machines , confirm box for normal save and no msg after. Economics have no popup , Factory Features save instant. 3 ways to save and 0 saved msgs
Why its problem: user never sure it saved
Fix: one way everywhere : no confirm , small "Saved" msg
Screenshot: shots/basic-23-materials-saved.jpg

---

### 9. Economics

![economics page](shots/basic-24-economics-page.jpg)

#### Discount over 100% accepted
Severity: 2
Heuristic: 5 error prevention
Where: Economics > Quantity > discount %
What happen: typed qty 10 , discount 150 % , saved , reload -> 150 % is saved , no error
Why its problem: price can go minus or 0 , factory send wrong quote
Fix: max 100 on field + msg
Screenshot: shots/basic-27-discount-150-saved.jpg

#### No help text on fields
Severity: 2
Heuristic: 10 help and documentation / 2 match with real world
Where: Economics > all 5 boxes
What happen: what is "Business Overhead" , added on top of what? Quantity row "10" mean exactly 10 or 10 and more? Specifications row , what I type there? no examples
Why its problem: factory put numbers without knowing the formula , quote come wrong
Fix: 1 example line per box , like "Orders of 10+ pieces get 5% off"
Screenshot: shots/basic-24-economics-page.jpg

---

### 10. Projects

![projects empty](shots/basic-31-projects-empty.jpg)

#### "Share your link" but no link
Severity: 3
Heuristic: 6 recognition rather than recall / 10 help and documentation
Where: Projects > empty state
What happen: page say "No projects from Customers are found yet. Share your platform link with them". no link , no copy button , no "where is it"
Why its problem: this is the ONE thing a Basic factory need to do to get customers. I had to search all menus to find it
Fix: put the link right there + Copy button + "Open portal" button
Screenshot: shots/basic-31-projects-empty.jpg

#### Filters not remembered , Committed ON by default
Severity: 3
Heuristic: 1 visibility of system status
Where: Projects > Show Committed Only , Source filter
What happen: picked "From Huckster Interface Only" , went Machines , came back -> filters back to Committed ON + Source All. also menu and dashboard card open same page with different filters
Why its problem: later this hide my real new project (see Factory sees project). factory miss customer uploads , think nobody use the portal
Fix: default show all , remember the filter , show "2 hidden by filter" when filter hide things
Screenshot: shots/basic-32-filters-reset.png

---

### 11. Update to Pro (where the portal link is)

![update to pro](shots/basic-33-update-to-pro.jpg)

#### Portal link hidden in upgrade page
Severity: 3
Heuristic: 6 recognition rather than recall / 7 flexibility and efficiency
Where: sidebar > Update to Pro > "here" word in title
What happen: title say "Your Factory is online at the random URL: **here**". the word "here" is my portal link. other copy is Hub URL in a page called "API keys & Licences". Projects , dashboard , Brand dont have it
Why its problem: Basic plan whole value = this link. most users never click "Update to Pro" bc they dont want to pay , so they never find it
Fix: "Your portal" card on dashboard with link + Copy + QR , and same in Projects empty page
Screenshot: shots/basic-33-update-to-pro.jpg

#### Plans dont match pricing page , no price
Severity: 2
Heuristic: 4 consistency and standards
Where: Update to Pro > Select Your Plan dropdown
What happen: dropdown = Standard / Pro / Enterprise. website = Basic / Standard / Enterprise. "Pro" not exist in website. no price in dropdown , but button say "Update to Pro"
Why its problem: user dont know what he buy and how much
Fix: same plan names everywhere , show price next to each
Screenshot: shots/basic-33-update-to-pro.jpg

---

### 12. Profile and Download Center

![profile page](shots/basic-35-profile-page.jpg)

#### Stuck on profile , no way back
Severity: 3
Heuristic: 3 user control and freedom
Where: account menu > API keys & Licences (/profile)
What happen: whole app layout gone , no sidebar. clicked Gates logo -> nothing. PROFILE menu top right have only Logout. only way back is browser back or type the URL
Why its problem: user think he must logout and login to go back. real dead end
Fix: logo -> dashboard , "Back to factory" link , keep the sidebar
Screenshot: shots/basic-37-profile-menu-only-logout.jpg

#### SUSPEND with no explain
Severity: 2
Heuristic: 5 error prevention / 10 help and documentation
Where: Profile > SUSPEND button
What happen: big orange SUSPEND next to free plan. suspend what? portal? account? can I undo? (I didnt click it)
Why its problem: scary button , look like the main action
Fix: text "Pause your portal , customers cant upload untill you resume" + grey style
Screenshot: shots/basic-35-profile-page.jpg

#### Portal link hidden in "API keys & Licences"
Severity: 2
Heuristic: 6 recognition rather than recall
Where: Profile > Hub URL
What happen: Hub URL is here but menu name say API keys. no copy button
Why its problem: nobody look for the customer link under API keys
Fix: rename page "Account & Portal" , add Copy
Screenshot: shots/basic-35-profile-page.jpg

---

### 13. Customer portal (Huckster) as a customer

![portal home](shots/basic-38-portal-home.jpg)

#### Customer project never open , stuck on "Rendering 3D body"
Severity: 4
Heuristic: 1 visibility of system status / 9 help users with errors
Where: Customer portal > + New project > "Project is loading" popup
What happen: uploaded NIST step + pdf with same name , pressed + New project. loader stuck on 7/8 Rendering 3D body , waited ~2 min. reload , waited more -> stuck again (6/8). 2 of 2 tries. no error , no timeout , no retry. console have no app error
Why its problem: this is the end of whole Basic flow. customer cant see result or price , factory get nothing useful. customer will think site is broken and leave
Fix: fix the render (pls check in Chrome/Safari also , I tested only Brave). and always : timeout after ~30s with msg "Preview failed , your files are received by ACME" + retry
Screenshot: shots/basic-42-stuck-rendering-3d.jpg , shots/basic-43-stuck-after-reload.jpg

#### Anyone can see projects just with email
Severity: 3
Heuristic: security / 5 error prevention
Where: Customer portal > email box > Ongoing Projects
What happen: only email to "see your projects" , no code sent , no password. tested : new tab , typed only the email -> list with my project , price , state
Why its problem: if I know a customer email I can see his projects. customer CAD is IP , factories will not trust this
Fix: send magic link / code to email before showing projects
Screenshot: shots/basic-47-email-only-shows-projects.jpg

#### Customer email in URL
Severity: 2
Heuristic: privacy
Where: Customer portal > address bar after New project
What happen: URL become `?client_mail=...@gmail.com`
Why its problem: email go to history , shared links , analytics
Fix: use session/token not email in URL
Screenshot: shots/basic-41-loading-out-of-order.jpg

#### No choice of material / machine / quantity before send
Severity: 2
Heuristic: 2 match with real world / 3 user control and freedom
Where: Customer portal > upload boxes > + New project
What happen: portal list materials and machines but customer cant pick before New project. quantity is nowhere
Why its problem: factory set qty discount in Economics but customer cant say qty when upload
Fix: small step after upload : material , qty , deadline (Urgency from Economics)
Screenshot: shots/basic-40-portal-files-matched.jpg

---

### 14. Factory sees the project

![projects say none](shots/basic-44-projects-says-none.jpg)

#### Filter hide new projects every visit
Severity: 3
Heuristic: 1 visibility of system status
Where: Projects > Show Committed Only (ON by default)
What happen: customer just uploaded but page say "No projects from Customers are found yet" , Waiting Decision 0. turned Committed Only OFF -> project come
Why its problem: factory open app , see nothing , never answer the customer. lost order
Fix: default show all , badge "1 new" , and "X hidden by filters" text
Screenshot: shots/basic-45-filter-off-project-shows.jpg

#### Price 0€ when economics is set
Severity: 3
Heuristic: 2 match with real world
Where: Projects > project card > price
What happen: min payment 50€ , CNC 60€/h , Al 1.25 €/cm³ all set , card show 0€
Why its problem: Economic Analysis is the main Basic feature I turned on. 0€ = it dont work (maybe bc render is stuck , but no msg say that)
Fix: at least show min payment , or "price pending - model still processing"
Screenshot: shots/basic-46-project-card-open-0-euro.jpg

#### Project name = date + email domain
Severity: 2
Heuristic: 2 match with real world / 6 recognition rather than recall
Where: Projects > project name
What happen: name "2026-12-17-gmail.com". every gmail customer same day = same name. no file name , no customer name
Why its problem: factory cant tell projects apart
Fix: use file name or customer email
Screenshot: shots/basic-45-filter-off-project-shows.jpg

#### Icon only buttons , delete is the strongest
Severity: 2
Heuristic: 6 recognition rather than recall / 5 error prevention
Where: Projects > project card > 4 icons
What happen: 4 icons , no text. delete is dark filled = look like the main action. hand is grey (disabled?) no tooltip why. open icon look like "external link" but it just open the card
Why its problem: easy to delete a customer project by mistake , and hard to find the right action
Fix: text labels , delete as small red outline , tooltip on disabled ones
Screenshot: shots/basic-46-project-card-open-0-euro.jpg

#### No clear quote / answer action
Severity: 2
Heuristic: 7 flexibility and efficiency / 10 help and documentation
Where: Projects > project card
What happen: I dont know wich button send price to customer. "Send an Email" just open mail?
Why its problem: factory get the order but dont know how to answer it
Fix: clear "Send quote" button with the price
Screenshot: shots/basic-46-project-card-open-0-euro.jpg

---

### Cosmetic (severity 1)

small things , fix if have time.

| Issue | Screen | Fix |
|---|---|---|
| typos "sofware" , "deparments" , "are either green lit" | Website home | fix spelling |
| passed checks shown crossed out in "Spotted Problems" | Website home | green tick , no strike |
| home dont say what free plan give | Website home | 1 line near Start for Free |
| demo ask my email , not clear if I am factory or customer | Demo | "you are seeing what your customers see" |
| jargon in plan features (Software Defined Factory , MCP server for Agent) | Pricing | tooltip or 1 line under each |
| Enterprise no price | Pricing | "from €..." or "price on call" |
| after submit errors are at top , out of view | Sign up | scroll and focus first wrong field |
| password rules not shown | Sign up | show rules under field |
| typo "Do you a want to become a partner?" | Sign up | "Do you want to become a partner?" |
| card say 7 features , page list 6 | Dashboard | same number both places |
| full bar on 0 projects | Dashboard | empty bar when 0 |
| toggle colors : OFF orange , ON dark , locked grey | Factory Features | ON brand color , OFF grey , locked + lock icon |
| "Allow file receive" ON but look disabled | Factory Features | lock icon + "always on in Basic" |
| Create New Machine : "artisan" , locked Playbook , no cancel | Machines | explain kinds , hide playbook , add Cancel |
| button say machines AND materials , open only machines | Dashboard > Machines | after save "Next : pick materials ->" |
| save button far bottom right | Machines , Materials | save bar that stay on screen |
| selected card jump + name cut "CNC 3-A..." | Materials | same card size , tick in corner |
| plastics show CNC like normal choice | Materials | only show machines that can do it |
| Tab from discount go to red delete button | Economics | delete after Add in tab order |
| new row start with 0 / 0 | Economics | empty fields with hint "e.g. 10" |
| dont show where logo will show | Brand | portal preview or "See it on your portal ->" |
| sidebar still Gates icon after logo upload | Brand | show factory logo/name |
| remove logo no confirm / no undo | Brand | undo for few sec |
| only logo , no factory name or contact | Brand | add name + contact email |
| same page , different filter by menu or dashboard card | Projects | same default |
| "Internal Endpoints" filter on Basic | Projects | hide for Basic |
| every circle say "Active Status" | Projects | real labels |
| random link is long id `01a28016-...` | Update to Pro | short name from factory name |
| page dont change URL (?menu=Projects) | Update to Pro | ?menu=Upgrade |
| text "at which you Platform URL" | Update to Pro | "your" , split the sentence |
| download center say unavailable , no plan , no link | Download Center | "Available on Enterprise -> Talk to us" |
| 3 names 1 page (API keys & Licences , /profile , PROFILE) | Profile | one name |
| PROFILE button look disabled | Profile | normal contrast |
| email locked after Continue , typo = reload | Customer portal | "not you? change email" |
| loader ticks out of order | Customer portal | real order or 1 progress bar |
| "Huckster" mean pushy seller in english | Customer portal | "Upload your parts to ACME PRECISION" |
| status "seed" is dev word | Project card | "New" |
| time is UTC , no label | Project card | local time |
| Waiting Decision still 0 with new project | Projects | count uncommitted as waiting |

---

## What works well

- empty sign up form check is clear , every field get own red msg in plain words
- Google sign in fast , 2 clicks and im in
- Brand wrong file error is clear , say what is allowed
- logo upload fast with preview , no extra save step
- portal show my setup correct , logo , materials , machines all match
- "MATCHED BY FILE NAME" + green pdf name when it match , clear

## Test notes

- Brave only , desktop 1456px. no mobile , no Chrome/Safari
- my Google account already existed , so email sign up I only checked the form , didnt finish it
- I didnt click SUSPEND , Delete , GENERATE API key or the accept button on project
- account at the end : Economic Analysis ON , CNC 3-Axis (60/200/100) , Al 6061 + SS 304 , min 50€ , overhead 15% , qty 10 -> 5% , ACME logo , 1 test project "2026-12-17-gmail.com"
